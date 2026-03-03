import { useEffect, useMemo, useRef, useState } from "react";
import {
  ApiChatMessage,
  ChatsIndex,
  LastPreview,
  Person,
  UiMessage,
} from "../types";
import { DEMO_MODE, LS } from "../constants";
import { mockApi, getHeaders, loadProfile } from "../utils/api";
import { seedDemoIfNeeded } from "../utils/demo";
import { presence, configurePresence } from "../../../utils/presence";


function useChat() {
  const [meId, setMeId] = useState<number | null>(null);

  const [peopleById, setPeopleById] = useState<Record<number, Person>>({});
  const [connections, setConnections] = useState<number[]>([]);
  const [chatsIndex, setChatsIndex] = useState<ChatsIndex>({});
  const [lastPreview, setLastPreview] = useState<LastPreview>({});
  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<Set<number>>(new Set());
  const [error, setError] = useState("");

  // unread counters per thread
  const [unreadById, setUnreadById] = useState<Record<number, number>>({});

  // typing indicator state
  const [draft, setDraft] = useState("");
  const [partnerTypingById, setPartnerTypingById] = useState<
    Record<number, boolean>
  >({});

  const wsRef = useRef<WebSocket | null>(null);
  const chatBoxRef = useRef<HTMLDivElement | null>(null);

  // outgoing typing control
  const typingStopTimerRef = useRef<number | null>(null);
  const typingActiveRef = useRef(false);
  const prevChatIdRef = useRef<number | null>(null);

  // incoming typing auto-expire per partner
  const partnerTypingTimersRef = useRef<Record<number, number>>({});

  // keeping fresh values inside ws handlers (avoid stale closures)
  const meIdRef = useRef<number | null>(null);
  useEffect(() => {
    meIdRef.current = meId;
  }, [meId]);

  const selectedChatIdRef = useRef<number | null>(null);
  useEffect(() => {
    selectedChatIdRef.current = selectedChatId;
  }, [selectedChatId]);

  // pagination state
  const PAGE_SIZE = 50;
  type PageMeta = {
    offset: number;
    limit: number;
    total: number;
    hasMore: boolean;
    loading: boolean;
  };
  const [pageById, setPageById] = useState<Record<number, PageMeta>>({});
  const suppressAutoScrollRef = useRef(false);

  const getWsUrl = (token: string) => {
    const base = (import.meta as any)?.env?.VITE_WS_BASE as string | undefined;
    if (base) {
      const trimmed = base.replace(/\/$/, "");
      return `${trimmed}/api/ws?token=${encodeURIComponent(token)}`;
    }
    const scheme = window.location.protocol === "https:" ? "wss" : "ws";
    const host = "localhost:8080"; // Backend WebSocket server
    return `${scheme}://${host}/api/ws?token=${encodeURIComponent(token)}`;
  };

  const upsertLastPreview = (targetId: number, text: string, ts: number) => {
    setLastPreview((prev) => {
      const cur = prev[targetId];
      if (!cur || ts >= cur.ts) {
        return { ...prev, [targetId]: { text, ts } };
      }
      return prev;
    });
  };

  const sendWS = (obj: any) => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    try {
      ws.send(JSON.stringify(obj));
    } catch {}
  };

  const signalTypingKeystroke = () => {
    if (!selectedChatId) return;
    if (!typingActiveRef.current) {
      typingActiveRef.current = true;
      sendWS({ type: "typing", target_id: selectedChatId });
    }
    if (typingStopTimerRef.current)
      window.clearTimeout(typingStopTimerRef.current);
    typingStopTimerRef.current = window.setTimeout(() => {
      typingActiveRef.current = false;
      sendWS({ type: "stop_typing", target_id: selectedChatId });
    }, 2500);
  };

  const stopTypingNow = (targetId?: number | null) => {
    const to = targetId ?? selectedChatId;
    if (typingStopTimerRef.current)
      window.clearTimeout(typingStopTimerRef.current);
    if (typingActiveRef.current && to)
      sendWS({ type: "stop_typing", target_id: to });
    typingActiveRef.current = false;
  };

  // scroll bottom on thread change/new messages
  useEffect(() => {
    if (!chatBoxRef.current) return;
    if (suppressAutoScrollRef.current) return;
    chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
  }, [selectedChatId, chatsIndex[selectedChatId ?? -1]?.length]);

  // reset typing when switching chats
  useEffect(() => {
    const prev = prevChatIdRef.current;
    if (prev && prev !== selectedChatId) stopTypingNow(prev);
    prevChatIdRef.current = selectedChatId;
    setDraft("");
  }, [selectedChatId]);

  // bootstrap + one persistent WS connection (no dependency on selectedChatId)
  useEffect(() => {
    seedDemoIfNeeded();

    const loadDemo = async () => {
      const demoPeople = await mockApi.getPeople();
      setPeopleById(Object.fromEntries(demoPeople.map((p) => [p.id, p])));

      const cons = await mockApi.getConnections();
      const ids = cons.connections.map((c) => c.id);
      setConnections(ids);

      // read full chats and slice to last page for each, so demo shows the button
      const allChatMap = await mockApi.getChats();
      const previews: LastPreview = {};
      const initial: Record<number, UiMessage[]> = {};
      const initialMeta: Record<number, PageMeta> = {};

      ids.forEach((id) => {
        const all: UiMessage[] = (allChatMap[String(id)] ?? []) as UiMessage[];
        const total = all.length;
        if (total) {
          const last = all[total - 1]!;
          previews[id] = { text: last.text, ts: last.ts };
        }
        const limit = PAGE_SIZE;
        const startOffset = Math.max(total - limit, 0);
        initial[id] = all.slice(startOffset);
        initialMeta[id] = {
          offset: startOffset,
          limit,
          total,
          hasMore: startOffset > 0,
          loading: false,
        };
      });

      setChatsIndex(initial);
      setLastPreview(previews);
      setPageById(initialMeta);

      const rawUnread = await mockApi.getUnread();
      const unread: Record<number, number> = {};
      Object.entries(rawUnread).forEach(([k, v]) => {
        const n = Number(v);
        unread[Number(k)] = Number.isFinite(n) ? n : 0;
      });
      setUnreadById(unread);

      const me = JSON.parse(localStorage.getItem(LS.me) || '{"id":1}');
      const myId = Number(me?.id ?? 1);
      setMeId(myId);
      meIdRef.current = myId;

      if (!selectedChatId && ids.length > 0) setSelectedChatId(ids[0]);
      setOnlineUsers(new Set(ids)); // pretend all online in demo
presence.set(ids);
      setError("Demo mode: showing local dummy data.");
    };

    const loadLiveAndOpenWS = async () => {
      try {
        const { headers, token } = getHeaders();
		configurePresence({ getHeaders: () => headers });

        // me
        const meRes = await fetch("/api/me", { headers });
        if (meRes.status === 401) {
          setError("Unauthorized. Please log in.");
          window.location.href = "/login";
          return;
        }
        if (!meRes.ok) throw new Error("Failed to load /api/me");
        const meData = await meRes.json();
        const myId = Number(meData?.id ?? -1);
        if (!Number.isFinite(myId) || myId <= 0)
          throw new Error("Invalid /api/me");
        setMeId(myId);
        meIdRef.current = myId;

        // connections
        const consRes = await fetch("/api/connections", { headers });
        if (consRes.status === 401) {
          setError("Unauthorized. Please log in.");
          window.location.href = "/login";
          return;
        }
        if (!consRes.ok) throw new Error("Failed to load connections");
        const consData = await consRes.json();
        const connIds: number[] = Array.isArray(consData?.connections)
          ? consData.connections
              .map((c: any) => Number(c?.id))
              .filter(Number.isFinite)
          : [];
        setConnections(connIds);

        // profiles
        const profs = await Promise.all(
          connIds.map((id) => loadProfile(id, headers))
        );
        const peopleMap: Record<number, Person> = {};
        profs.forEach((p) => {
          if (p) peopleMap[p.id] = p;
        });
        setPeopleById(peopleMap);

        // chats list -> last msg per target (previews)
        const chatsRes = await fetch("/api/chats", { headers });
        if (chatsRes.ok) {
          const payload = await chatsRes.json();
          const chats: ApiChatMessage[] = Array.isArray(payload?.chats)
            ? payload.chats
            : [];
          const previews: LastPreview = {};
          chats.forEach((m) => {
            const otherId = m.user_id === myId ? m.target_id : m.user_id;
            const ts = new Date(m.created_at).getTime();
            if (!previews[otherId] || ts >= previews[otherId].ts) {
              previews[otherId] = { text: m.message, ts };
            }
          });
          setLastPreview(previews);
        }

        // online users
        const onlineRes = await fetch("/api/online-users", { headers });
        if (onlineRes.ok) {
          const o = await onlineRes.json();
          const ids: number[] = Array.isArray(o?.online_users)
            ? o.online_users
            : [];
          setOnlineUsers(new Set(ids));
		  presence.set(ids);
        }

        // open WS (persistent)
        if (wsRef.current) {
          wsRef.current.close();
          wsRef.current = null;
        }
        const ws = new WebSocket(getWsUrl(token));
        wsRef.current = ws;

        ws.onmessage = (evt) => {
          try {
            const msg = JSON.parse(evt.data);

            if (msg?.type === "chat") {
              const sender = Number(msg.user_id);
              const target = Number(msg.target_id);
              const content = String(msg.content ?? msg.message ?? "");
              const ts = new Date(
                String(msg.timestamp ?? new Date().toISOString())
              ).getTime();
              const meNow = meIdRef.current ?? -9999;
              const otherId = sender === meNow ? target : sender;

              if (sender === meNow) return; // skip own

              setChatsIndex((prev) => {
                const cur = (prev[otherId] ?? []) as UiMessage[];
                const next: UiMessage[] = [
                  ...cur,
                  { from: "them", text: content, ts },
                ];
                return { ...prev, [otherId]: next };
              });
              upsertLastPreview(otherId, content, ts);

              const sel = selectedChatIdRef.current;
              setUnreadById((prev) => {
                if (sel === otherId) return prev;
                const n = (prev[otherId] ?? 0) + 1;
                return { ...prev, [otherId]: n };
              });

              setPartnerTypingById((prev) => ({ ...prev, [sender]: false }));
              const t = partnerTypingTimersRef.current[sender];
              if (t) {
                window.clearTimeout(t);
                delete partnerTypingTimersRef.current[sender];
              }
              return;
            }

            if (msg?.type === "join" || msg?.type === "leave") {
              setOnlineUsers((prev) => {
                const copy = new Set(prev);
                const uid = Number(msg.user_id);
                if (msg.type === "join") copy.add(uid);
                else copy.delete(uid);
				presence.set(copy);
                return copy;
              });
              return;
            }

            if (msg?.type === "typing" || msg?.type === "stop_typing") {
              const sender = Number(msg.user_id);
              const target = Number(msg.target_id);
              const meNow = meIdRef.current ?? -9999;
              if (target !== meNow) return;

              const isTyping = msg.type === "typing";
              setPartnerTypingById((prev) => ({ ...prev, [sender]: isTyping }));

              const existing = partnerTypingTimersRef.current[sender];
              if (existing) window.clearTimeout(existing);
              if (isTyping) {
                partnerTypingTimersRef.current[sender] = window.setTimeout(
                  () => {
                    setPartnerTypingById((prev) => ({
                      ...prev,
                      [sender]: false,
                    }));
                    delete partnerTypingTimersRef.current[sender];
                  },
                  5000
                );
              } else {
                delete partnerTypingTimersRef.current[sender];
              }
              return;
            }
          } catch {}
        };

        ws.onerror = () => {};
        ws.onclose = () => {
          wsRef.current = null;
        };

        if (!selectedChatId && connIds.length > 0)
          setSelectedChatId(connIds[0]);
        setError("");
      } catch (e: any) {
        console.warn(e);
        setError(e?.message || "Unable to load chat. Please log in again.");
      }
    };

    if (DEMO_MODE) loadDemo();
    else loadLiveAndOpenWS();

    return () => {
      stopTypingNow();
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
      Object.values(partnerTypingTimersRef.current).forEach((t) =>
        window.clearTimeout(t)
      );
      partnerTypingTimersRef.current = {};
    };
  }, [DEMO_MODE]);

  // ===== Initial page load for a selected thread (LIVE) =====
  useEffect(() => {
    const ensureInitialLive = async () => {
      if (DEMO_MODE) return;
      if (!selectedChatId || !meId) return;
      if (chatsIndex[selectedChatId]) return;

      setPageById((prev) => ({
        ...prev,
        [selectedChatId]: {
          offset: 0,
          limit: PAGE_SIZE,
          total: 0,
          hasMore: false,
          loading: true,
        },
      }));

      try {
        const { headers } = getHeaders();
        const probe = await fetch(
          `/api/chats/${selectedChatId}?limit=1&offset=0`,
          { headers }
        );
        if (probe.status === 401) {
          setError("Unauthorized. Please log in.");
          window.location.href = "/login";
          return;
        }
        if (probe.status === 403) {
          setError("No connection with this user.");
          return;
        }
        if (!probe.ok) throw new Error("Failed to load chat meta");
        const probeData = await probe.json();
        const total = Number(probeData?.total_count ?? 0);
        const limit = PAGE_SIZE;
        const startOffset = Math.max(total - limit, 0);

        const r = await fetch(
          `/api/chats/${selectedChatId}?limit=${limit}&offset=${startOffset}`,
          { headers }
        );
        if (!r.ok) throw new Error("Failed to load chat messages");
        const data = await r.json();
        const arr: ApiChatMessage[] = Array.isArray(data?.messages)
          ? data.messages
          : [];

        const ui: UiMessage[] = arr
          .slice()
          .sort(
            (a, b) =>
              new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime()
          )
          .map((m) => ({
            from: m.user_id === meId ? "me" : "them",
            text: m.message,
            ts: new Date(m.created_at).getTime(),
          }));

        setChatsIndex((prev) => ({ ...prev, [selectedChatId]: ui }));
        if (ui.length)
          upsertLastPreview(
            selectedChatId,
            ui[ui.length - 1].text,
            ui[ui.length - 1].ts
          );

        setPageById((prev) => ({
          ...prev,
          [selectedChatId]: {
            offset: startOffset,
            limit,
            total,
            hasMore: startOffset > 0,
            loading: false,
          },
        }));
      } catch (e: any) {
        console.warn(e);
        setError(e?.message || "Unable to load messages");
        setPageById((prev) => ({
          ...prev,
          [selectedChatId!]: {
            ...(prev[selectedChatId!] || {
              offset: 0,
              limit: PAGE_SIZE,
              total: 0,
              hasMore: false,
            }),
            loading: false,
          },
        }));
      }
    };
    ensureInitialLive();
  }, [selectedChatId, meId, DEMO_MODE, chatsIndex]);

  // load moree
  const loadMore = async () => {
    if (!selectedChatId || !meId) return;
    const meta = pageById[selectedChatId];
    if (!meta || meta.loading || !meta.hasMore) return;

    const nextOffset = Math.max(0, meta.offset - meta.limit);

    try {
      setPageById((prev) => ({
        ...prev,
        [selectedChatId]: { ...meta, loading: true },
      }));

      // preserve scroll anchor before we prepend
      const box = chatBoxRef.current;
      const prevBottom = box ? box.scrollHeight - box.scrollTop : 0;
      suppressAutoScrollRef.current = true;

      let uiChunk: UiMessage[] = [];

      if (DEMO_MODE) {
        const all = JSON.parse(localStorage.getItem(LS.chats) || "{}");
        const full: UiMessage[] = Array.isArray(all[String(selectedChatId)])
          ? all[String(selectedChatId)]
          : [];
        const slice = full.slice(nextOffset, nextOffset + meta.limit);
        uiChunk = slice;
      } else {
        const { headers } = getHeaders();
        const r = await fetch(
          `/api/chats/${selectedChatId}?limit=${meta.limit}&offset=${nextOffset}`,
          { headers }
        );
        if (!r.ok) throw new Error("Failed to load older messages");
        const data = await r.json();
        const arr: ApiChatMessage[] = Array.isArray(data?.messages)
          ? data.messages
          : [];
        uiChunk = arr
          .slice()
          .sort(
            (a, b) =>
              new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime()
          )
          .map((m) => ({
            from: m.user_id === meId ? "me" : "them",
            text: m.message,
            ts: new Date(m.created_at).getTime(),
          }));
      }

      // prepend the chunk
      setChatsIndex((prev) => {
        const cur = prev[selectedChatId] ?? [];
        return { ...prev, [selectedChatId]: [...uiChunk, ...cur] };
      });

      // after DOM updates, restore scroll anchor
      setTimeout(() => {
        const box2 = chatBoxRef.current;
        if (box2) box2.scrollTop = box2.scrollHeight - prevBottom;
        suppressAutoScrollRef.current = false;
      }, 0);

      const newOffset = nextOffset;
      const hasMore = newOffset > 0;

      setPageById((prev) => ({
        ...prev,
        [selectedChatId]: {
          ...meta,
          offset: newOffset,
          hasMore,
          loading: false,
        },
      }));
    } catch (e: any) {
      console.warn(e);
      setError(e?.message || "Unable to load older messages");
      setPageById((prev) => ({
        ...prev,
        [selectedChatId!]: {
          ...(meta || {
            offset: 0,
            limit: PAGE_SIZE,
            total: 0,
            hasMore: false,
          }),
          loading: false,
        },
      }));
      suppressAutoScrollRef.current = false;
    }
  };

  const sortedConnections = useMemo(() => {
    const withTs = connections.map((id) => ({
      id,
      ts: lastPreview[id]?.ts ?? 0,
    }));
    withTs.sort((a, b) => b.ts - a.ts);
    return withTs.map((x) => x.id);
  }, [connections, lastPreview]);

  const currentChatMessages: UiMessage[] = useMemo(() => {
    if (!selectedChatId) return [];
    return chatsIndex[selectedChatId] || [];
  }, [chatsIndex, selectedChatId]);

  const sendChat = async (text: string) => {
    if (!selectedChatId || !text.trim()) return;
    stopTypingNow(selectedChatId);

    if (DEMO_MODE) {
      const newMsg: UiMessage = { from: "me", text, ts: Date.now() };

      // update visible slice
      const next = [...currentChatMessages, newMsg];
      setChatsIndex((prev) => ({ ...prev, [selectedChatId]: next }));
      upsertLastPreview(selectedChatId, text, newMsg.ts);
      setUnreadById((prev) => ({ ...prev, [selectedChatId]: 0 }));

      // persist FULL thread (not just the visible slice)
      const all = JSON.parse(localStorage.getItem(LS.chats) || "{}");
      const full: UiMessage[] = Array.isArray(all[String(selectedChatId)])
        ? all[String(selectedChatId)]
        : [];
      (all as any)[String(selectedChatId)] = [...full, newMsg];
      localStorage.setItem(LS.chats, JSON.stringify(all));

      // update page meta total
      setPageById((prev) => {
        const meta = prev[selectedChatId] || {
          offset: 0,
          limit: 50,
          total: 0,
          hasMore: false,
          loading: false,
        };
        const total = meta.total + 1;
        return { ...prev, [selectedChatId]: { ...meta, total } };
      });

      await mockApi.clearUnread(selectedChatId); // persist unread->0
      return;
    }

    try {
      const { headers } = getHeaders();
      const optimisticTs = Date.now();
      const optimistic: UiMessage[] = [
        ...currentChatMessages,
        { from: "me" as const, text, ts: optimisticTs },
      ];
      setChatsIndex((prev) => ({ ...prev, [selectedChatId]: optimistic }));
      upsertLastPreview(selectedChatId, text, optimisticTs);
      setUnreadById((prev) => ({ ...prev, [selectedChatId]: 0 }));

      const res = await fetch(`/api/chats/${selectedChatId}`, {
        method: "POST",
        headers,
        body: JSON.stringify({ message: text }),
      });
      if (res.status === 401) {
        setError("Unauthorized. Please log in.");
        window.location.href = "/login";
        return;
      }
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error || "Failed to send message");
      }
      const payload = await res.json().catch(() => null);
      const serverMsg: ApiChatMessage | null = payload?.data ?? null;
      if (serverMsg) {
        const fixedTs = new Date(serverMsg.created_at).getTime();
        setChatsIndex((prev) => {
          const cur = prev[selectedChatId] || optimistic;
          const copy = [...cur];
          copy[copy.length - 1] = { from: "me", text, ts: fixedTs };
          return { ...prev, [selectedChatId]: copy };
        });
        upsertLastPreview(selectedChatId, text, fixedTs);
      }
    } catch (e: any) {
      console.warn(e);
      setError(e?.message || "Could not send message.");
    }
  };

  const findPerson = (id: number) => peopleById[id];
  const partner = selectedChatId ? findPerson(selectedChatId) : undefined;
  const partnerLabel = partner
    ? `${partner.first_name} ${partner.last_name} (@${partner.username})`
    : "Select a connection…";
  const partnerOnline = selectedChatId
    ? onlineUsers.has(selectedChatId)
    : false;
  const partnerIsTyping =
    selectedChatId != null ? !!partnerTypingById[selectedChatId] : false;

  // selecting a chat clears unread for that thread
  const selectChat = async (id: number) => {
    setSelectedChatId(id);
    setUnreadById((prev) => ({ ...prev, [id]: 0 }));
    if (DEMO_MODE) await mockApi.clearUnread(id);
  };

  const writeFullDemo = (id: number, full: UiMessage[]) => {
    const all = JSON.parse(localStorage.getItem(LS.chats) || "{}");
    (all as any)[String(id)] = full;
    localStorage.setItem(LS.chats, JSON.stringify(all));
  };

  const simulateTyping = () => {
    if (!selectedChatId) return;
    setPartnerTypingById((prev) => ({ ...prev, [selectedChatId]: true }));
    const existing = partnerTypingTimersRef.current[selectedChatId];
    if (existing) window.clearTimeout(existing);
    partnerTypingTimersRef.current[selectedChatId] = window.setTimeout(() => {
      setPartnerTypingById((prev) => ({ ...prev, [selectedChatId!]: false }));
      delete partnerTypingTimersRef.current[selectedChatId!];
    }, 3000);
  };

  const simulateStopTyping = () => {
    if (!selectedChatId) return;
    setPartnerTypingById((prev) => ({ ...prev, [selectedChatId]: false }));
    const t = partnerTypingTimersRef.current[selectedChatId];
    if (t) {
      window.clearTimeout(t);
      delete partnerTypingTimersRef.current[selectedChatId];
    }
  };

  const simulateIncomingMessage = async () => {
    if (!selectedChatId) return;
    const text = "Test message from partner ✨";
    const ts = Date.now();

    // update visible slice
    setChatsIndex((prev) => {
      const cur = prev[selectedChatId] ?? [];
      return {
        ...prev,
        [selectedChatId]: [...cur, { from: "them", text, ts }],
      };
    });
    upsertLastPreview(selectedChatId, text, ts);
    setUnreadById((prev) => ({ ...prev, [selectedChatId]: 0 }));

    // persist FULL
    const all = JSON.parse(localStorage.getItem(LS.chats) || "{}");
    const full: UiMessage[] = Array.isArray(all[String(selectedChatId)])
      ? all[String(selectedChatId)]
      : [];
    writeFullDemo(selectedChatId, [...full, { from: "them", text, ts }]);
    await mockApi.clearUnread(selectedChatId);
  };

  const simulateIncomingToOther = async () => {
    const otherId = connections.find((id) => id !== selectedChatId);
    if (!otherId) return;

    const text = "New message (demo) 💬";
    const ts = Date.now();

    setChatsIndex((prev) => {
      const cur = prev[otherId] ?? [];
      return { ...prev, [otherId]: [...cur, { from: "them", text, ts }] };
    });
    upsertLastPreview(otherId, text, ts);

    setUnreadById((prev) => {
      const n = (prev[otherId] ?? 0) + 1;
      return { ...prev, [otherId]: n };
    });

    const all = JSON.parse(localStorage.getItem(LS.chats) || "{}");
    const full: UiMessage[] = Array.isArray(all[String(otherId)])
      ? all[String(otherId)]
      : [];
    writeFullDemo(otherId, [...full, { from: "them", text, ts }]);
  };

  // derived pagination flags
  const hasMoreMessages = selectedChatId
    ? !!pageById[selectedChatId]?.hasMore
    : false;
  const loadingPage = selectedChatId
    ? !!pageById[selectedChatId]?.loading
    : false;

  return {
    // state
    error,
    sortedConnections,
    findPerson,
    selectedChatId,
    selectChat,
    lastPreview,
    onlineUsers,
    unreadById,

    currentChatMessages,
    chatBoxRef,

    // partner info
    partner,
    partnerLabel,
    partnerOnline,
    partnerIsTyping,

    // compose
    draft,
    setDraft,
    sendChat,
    signalTypingKeystroke,
    stopTypingNow,

    // pagination
    hasMoreMessages,
    loadingPage,
    loadMore,

    // simulator
    simulateTyping,
    simulateStopTyping,
    simulateIncomingMessage,
    simulateIncomingToOther,
  };
}

export default useChat;

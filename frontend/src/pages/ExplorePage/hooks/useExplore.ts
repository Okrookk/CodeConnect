import { useCallback, useEffect, useMemo, useState } from "react";
import { DEMO_MODE, LS, SLS_LIVE_DISMISSED } from "../constants";
import { api, headers } from "../utils/api";
import { demoApi, seedDemoIfNeeded } from "../utils/demo";
import { fmtKm } from "../utils/format";
import { Person, Recommendation, IncomingConn, AccessTier } from "../types";

export function useExplore() {
  const [people, setPeople] = useState<Person[]>([]);
  const [recMeta, setRecMeta] = useState<Record<number, Recommendation>>({});
  const [usingRecs, setUsingRecs] = useState(false);

  const [myLocation, setMyLocation] = useState<string>("");
  const [distanceById, setDistanceById] = useState<Record<number, number>>({});
  const [connections, setConnections] = useState<number[]>([]);
  const [connIdByUser, setConnIdByUser] = useState<
    Record<number, number | undefined>
  >({});
  const [pendingIncoming, setPendingIncoming] = useState<IncomingConn[]>([]);
  const [pendingOutgoingIds, setPendingOutgoingIds] = useState<number[]>([]);
  const [dismissedIds, setDismissedIds] = useState<number[]>([]);
  const [discoverIndex, setDiscoverIndex] = useState(0);
  const [errMsg, setErrMsg] = useState("");

  const [profileModalUserId, setProfileModalUserId] = useState<number | null>(
    null
  );

  // Directory cache
  const [directory, setDirectory] = useState<Record<number, Person>>({});

  const upsertPeople = useCallback((arr: Person[]) => {
    if (!arr?.length) return;
    setDirectory((prev) => ({
      ...prev,
      ...Object.fromEntries(arr.map((p) => [p.id, p])),
    }));
  }, []);

  const loadDemo = useCallback(async () => {
    seedDemoIfNeeded();

    const myLoc = demoApi.demoMeLocation();
    setMyLocation(myLoc);

    const recs = await demoApi.getRecommendations(10);
    const pool = await demoApi.getPeoplePool();

    const persons: Person[] = recs
      .map((r) => pool.find((p) => p.id === r.user_id))
      .filter(Boolean) as Person[];

    // Location filtering disabled - show all users regardless of location
    // const byLoc = persons.filter(
    //   (p) =>
    //     p.location &&
    //     myLoc &&
    //     p.location.toLowerCase() === String(myLoc).toLowerCase()
    // );

    const capped = persons.slice(0, 10);
    setPeople(capped);
    upsertPeople(capped);

    setRecMeta(Object.fromEntries(recs.map((r) => [r.user_id, r])));
    setDistanceById(
      Object.fromEntries(
        recs
          .filter((r) => typeof r.distance_km === "number")
          .map((r) => [r.user_id, Number(r.distance_km)])
      )
    );
    setUsingRecs(true);

    const cons = await demoApi.getConnections();
    const connectionUserIds = cons.connections.map((c) => c.id);
    setConnections(connectionUserIds);
    setConnIdByUser({}); // demo lacks connection ids

    const inc = await demoApi.getPendingIncoming();
    const incMapped: IncomingConn[] = (inc.connections || [])
      .map((x) => ({
        connectionId: Number(x?.id),
        userId: Number.isFinite(Number(x?.user_id))
          ? Number(x?.user_id)
          : undefined,
      }))
      .filter((x) => Number.isFinite(x.connectionId));
    setPendingIncoming(incMapped);

    const out = await demoApi.getPendingOutgoing();
    const outIds = out.connections.map((c) => c.id);
    setPendingOutgoingIds(outIds);

    const dismissed: number[] = JSON.parse(
      localStorage.getItem(LS.dismissed) || "[]"
    );
    setDismissedIds(dismissed);

    // Ensure directory has people for connections and pending
    const poolById = Object.fromEntries(pool.map((p) => [p.id, p]));
    const needIds = new Set<number>([
      ...connectionUserIds,
      ...incMapped.map((x) => x.userId!).filter(Boolean),
      ...outIds,
    ]);
    const toAdd: Person[] = Array.from(needIds)
      .map((id) => poolById[id])
      .filter(Boolean);
    upsertPeople(toAdd);

    setErrMsg("Demo mode: local dummy data.");
    setDiscoverIndex(0);
  }, [upsertPeople]);

  const loadLive = useCallback(async () => {
    try {
      const me = await api.me();
      const myId = Number(me?.id ?? -1);

      const myLoc = await api.profileAndBioLocation();
      setMyLocation(myLoc);

      let recs: Recommendation[] = [];
      let recOK = false;
      try {
        recs = await api.recommendations(10);
        recOK = recs.length > 0;
      } catch {
        recOK = false;
      }

      const fetchPersonLive = async (uid: number): Promise<Person | null> =>
        api.profile(uid);

      if (recOK) {
        const ids = recs
          .map((r) => Number(r.user_id))
          .filter((id) => Number.isFinite(id) && id !== myId);

        // Fetch profiles in order to maintain recommendation ranking
        const personsRaw: Person[] = [];
        for (const uid of ids) {
          const person = await fetchPersonLive(uid);
          if (person) {
            personsRaw.push(person);
          }
        }

        // Location filtering disabled - show all users regardless of location
        // const byLoc = myLoc
        //   ? personsRaw.filter(
        //       (p) =>
        //         p.location &&
        //         p.location.toLowerCase() === String(myLoc).toLowerCase()
        //     )
        //   : personsRaw;

        const capped = personsRaw.slice(0, 10);

        setPeople(capped);
        upsertPeople(capped);

        setRecMeta(Object.fromEntries(recs.map((r) => [r.user_id, r])));
        setDistanceById(
          Object.fromEntries(
            recs
              .filter((r) => typeof r.distance_km === "number")
              .map((r) => [r.user_id, Number(r.distance_km)])
          )
        );
        setUsingRecs(true);
      } else {
        // No recommendations found - show empty list instead of fallback
        setPeople([]);
        setRecMeta({});
        setDistanceById({});
        setUsingRecs(false);
        setErrMsg(
          "No compatible users found. Try adjusting your preferences or location."
        );

        // OLD FALLBACK CODE (commented out to prevent showing incompatible users):
        // const candidateUserIds = await api.nearbyUsers();
        // const personsRaw: Person[] = (
        //   await Promise.all(candidateUserIds.map((uid) => fetchPersonLive(uid)))
        // ).filter(Boolean) as Person[];
        // const capped = personsRaw.slice(0, 10);
        // setPeople(capped);
        // upsertPeople(capped);
        // setRecMeta({});
        // setUsingRecs(false);
        // const distances = await Promise.all(
        //   capped.map(async (p) => {
        //     const d = await api.distance(p.id);
        //     return [p.id, d] as const;
        //   })
        // );
        // setDistanceById(
        //   Object.fromEntries(
        //     distances.filter(([, v]) => Number.isFinite(v)) as any
        //   )
        // );
      }

      // connections
      const cons = await api.connections();
      setConnections(cons.userIds);
      setConnIdByUser(cons.connIdByUser);

      // incoming pending
      const incMapped = await api.pendingIncoming();
      setPendingIncoming(incMapped);

      // outgoing pending - fetch from backend
      const outgoingRes = await fetch("/api/connections/outgoing", {
        headers: headers(),
      });
      if (outgoingRes.ok) {
        const outgoingData = await outgoingRes.json();
        const outgoingIds: number[] = Array.isArray(outgoingData?.connections)
          ? outgoingData.connections.map((c: any) =>
              Number(c?.target_id || c?.id)
            )
          : [];
        setPendingOutgoingIds(outgoingIds);
      } else {
        setPendingOutgoingIds([]);
      }

      // Directory enrichment
      const needIds = new Set<number>([
        ...cons.userIds,
        ...incMapped.map((x) => x.userId!).filter(Boolean),
      ]);
      const notLoaded = Array.from(needIds).filter((id) => !directory[id]);
      if (notLoaded.length) {
        const fetched = (
          await Promise.all(notLoaded.map((id) => api.profile(id)))
        ).filter(Boolean) as Person[];
        upsertPeople(fetched);
      }

      // live fallback dismiss bucket from sessionStorage
      const liveDismissed: number[] = JSON.parse(
        sessionStorage.getItem(SLS_LIVE_DISMISSED) || "[]"
      );
      setDismissedIds(Array.isArray(liveDismissed) ? liveDismissed : []);

      setErrMsg("");
      setDiscoverIndex(0);
    } catch (e: any) {
      console.warn("loadLive error:", e);
      console.warn("Error details:", e?.message, e?.status, e?.response);
      setErrMsg(e?.message || "Live data unavailable; demo mode loaded.");
      await loadDemo();
    }
  }, [directory, loadDemo, upsertPeople]);

  useEffect(() => {
    if (DEMO_MODE) {
      const search = new URLSearchParams(window.location.search);
      if (search.get("resetDemo") === "1") {
        Object.values(LS).forEach((k) => localStorage.removeItem(k));
        sessionStorage.removeItem(SLS_LIVE_DISMISSED);
      }
      loadDemo();
    } else {
      loadLive();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const incomingUserIdSet = useMemo(
    () =>
      new Set(
        pendingIncoming
          .map((p) => p.userId)
          .filter((v): v is number => Number.isFinite(v as number))
      ),
    [pendingIncoming]
  );

  const getAccessTier = useCallback(
    (uid: number): AccessTier => {
      if (connections.includes(uid)) return "connected";
      if (pendingOutgoingIds.includes(uid) || incomingUserIdSet.has(uid))
        return "pending";
      if (people.some((p) => p.id === uid)) return "recommended";
      return "none";
    },
    [connections, pendingOutgoingIds, incomingUserIdSet, people]
  );

  const visiblePeople = useMemo(
    () =>
      people.filter(
        (p) =>
          !connections.includes(p.id) &&
          !incomingUserIdSet.has(p.id) &&
          !pendingOutgoingIds.includes(p.id) &&
          !dismissedIds.includes(p.id)
      ),
    [people, connections, incomingUserIdSet, pendingOutgoingIds, dismissedIds]
  );

  const sortedVisible = useMemo(() => {
    const base = [...visiblePeople];
    let sorted: Person[];
    if (usingRecs) {
      sorted = base.sort(
        (a, b) =>
          (recMeta[b.id]?.score ?? -Infinity) -
          (recMeta[a.id]?.score ?? -Infinity)
      );
    } else {
      sorted = base.sort(
        (a, b) =>
          (distanceById[a.id] ?? Number.POSITIVE_INFINITY) -
          (distanceById[b.id] ?? Number.POSITIVE_INFINITY)
      );
    }
    return sorted.slice(0, 10);
  }, [visiblePeople, usingRecs, recMeta, distanceById]);

  const current = sortedVisible[discoverIndex] || null;
  const currentRec = current ? recMeta[current.id] : undefined;
  const currentTier: AccessTier = current ? getAccessTier(current.id) : "none";

  const advanceDeck = () => {
    if (sortedVisible.length === 0) return;
    setDiscoverIndex((i) => (i + 1 >= sortedVisible.length ? 0 : i + 1));
  };

  const onDismiss = async () => {
    if (!current) return;

    if (DEMO_MODE) {
      await demoApi.dismissRecommendation(current.id);
      setDismissedIds((prev) =>
        prev.includes(current.id) ? prev : [...prev, current.id]
      );
      advanceDeck();
      return;
    }

    if (usingRecs) {
      try {
        await api.dismissRecommendation(current.id);
        // Reload recommendations after dismissing to get fresh list
        await loadLive();
        return;
      } catch (e: any) {
        console.warn(e);
        setErrMsg(e?.message || "Could not dismiss recommendation.");
      }
      setDismissedIds((prev) =>
        prev.includes(current.id) ? prev : [...prev, current.id]
      );
    } else {
      const cur = new Set<number>(
        JSON.parse(sessionStorage.getItem(SLS_LIVE_DISMISSED) || "[]")
      );
      cur.add(current.id);
      sessionStorage.setItem(SLS_LIVE_DISMISSED, JSON.stringify([...cur]));
      setDismissedIds((prev) =>
        prev.includes(current.id) ? prev : [...prev, current.id]
      );
    }

    advanceDeck();
  };

  const onConnect = async () => {
    if (!current) return;

    if (DEMO_MODE) {
      await demoApi.postConnection(current.id);
      const out = await demoApi.getPendingOutgoing();
      setPendingOutgoingIds(out.connections.map((c) => c.id));
      advanceDeck();
      return;
    }

    try {
      await api.postConnection(current.id);
      setPendingOutgoingIds((prev) =>
        prev.includes(current.id) ? prev : [...prev, current.id]
      );
      // Reload recommendations after sending request to get fresh list
      await loadLive();
      return;
    } catch (e: any) {
      console.warn(e);
      setErrMsg(e?.message || "Could not send request.");
    }
  };

  const acceptIncomingReq = async (
    connectionId: number,
    fromUserId?: number
  ) => {
    if (DEMO_MODE) {
      await demoApi.acceptIncoming(connectionId, fromUserId ?? -1);
      const cons = await demoApi.getConnections();
      const inc = await demoApi.getPendingIncoming();
      setConnections(cons.connections.map((c) => c.id));
      const incMapped: IncomingConn[] = (inc.connections || []).map((x) => ({
        connectionId: Number(x?.id),
        userId: Number(x?.user_id),
      }));
      setPendingIncoming(incMapped);
      return;
    }
    try {
      const data = await api.accept(connectionId);
      const addedUserId: number | undefined =
        fromUserId ??
        (Number.isFinite(Number(data?.connection?.user_id))
          ? Number(data?.connection?.user_id)
          : undefined);

      setPendingIncoming((prev) =>
        prev.filter((p) => p.connectionId !== connectionId)
      );

      if (typeof addedUserId === "number") {
        setConnections((prev) =>
          prev.includes(addedUserId) ? prev : [...prev, addedUserId]
        );
        // Update connIdByUser mapping
        setConnIdByUser((prev) => ({
          ...prev,
          [addedUserId]: connectionId,
        }));
      }
    } catch (e: any) {
      console.warn(e);
      setErrMsg(e?.message || "Could not accept request.");
    }
  };

  const rejectIncomingReq = async (
    connectionId: number,
    fromUserId?: number
  ) => {
    if (DEMO_MODE) {
      await demoApi.rejectIncoming(connectionId, fromUserId);
      const inc = await demoApi.getPendingIncoming();
      const incMapped: IncomingConn[] = (inc.connections || []).map((x) => ({
        connectionId: Number(x?.id),
        userId: Number(x?.user_id),
      }));
      setPendingIncoming(incMapped);
      return;
    }
    try {
      await api.reject(connectionId);
      setPendingIncoming((prev) =>
        prev.filter((p) => p.connectionId !== connectionId)
      );
    } catch (e: any) {
      console.warn(e);
      setErrMsg(e?.message || "Could not reject request.");
    }
  };

  const disconnectUser = async (userId: number) => {
    if (DEMO_MODE) {
      await demoApi.disconnectUser(userId);
      const cons = await demoApi.getConnections();
      setConnections(cons.connections.map((c) => c.id));
      return;
    }

    try {
      const connectionId = connIdByUser[userId];
      if (!connectionId) {
        setErrMsg("Cannot disconnect: missing connection id from backend.");
        return;
      }
      await api.disconnect(connectionId);
      setConnections((prev) => prev.filter((id) => id !== userId));
      setConnIdByUser((prev) => {
        const copy = { ...prev };
        delete copy[userId];
        return copy;
      });
      setProfileModalUserId((prev) => (prev === userId ? null : prev));
    } catch (e: any) {
      console.warn(e);
      setErrMsg(e?.message || "Could not disconnect.");
    }
  };

  const resetDemo = async () => {
    Object.values(LS).forEach((k) => localStorage.removeItem(k));
    sessionStorage.removeItem(SLS_LIVE_DISMISSED);
    await loadDemo();
    setErrMsg("Demo reset. Fresh seed loaded.");
  };

  const getPerson = (id: number) =>
    directory[id] || people.find((p) => p.id === id);

  const openProfile = (uid: number) => setProfileModalUserId(uid);
  const closeProfile = () => setProfileModalUserId(null);

  const goToChat = (uid: number) => {
    try {
      sessionStorage.setItem("chat.selectedId", String(uid));
    } catch {}
    window.location.href = "/chat";
  };

  const modalPerson =
    profileModalUserId != null ? getPerson(profileModalUserId) : undefined;
  const modalTier: AccessTier =
    modalPerson && profileModalUserId != null
      ? getAccessTier(profileModalUserId)
      : "none";

  const currentDistance = current
    ? usingRecs
      ? currentRec?.distance_km
      : distanceById[current.id]
    : undefined;

  return {
    DEMO_MODE,
    state: {
      myLocation,
      usingRecs,
      sortedVisible,
      current,
      currentRec,
      currentTier,
      currentDistance,
      errMsg,
      pendingIncoming,
      pendingOutgoingIds,
      connections,
      connIdByUser,
      directory,
      fmtKm,
    },
    actions: {
      onDismiss,
      onConnect,
      acceptIncomingReq,
      rejectIncomingReq,
      disconnectUser,
      resetDemo,
      openProfile,
      closeProfile,
      goToChat,
    },
    modal: { modalPerson, modalTier },
    helpers: { getPerson },
  };
}

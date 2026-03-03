import { useEffect, useState } from "react";

type HeaderProvider = () => HeadersInit | undefined;

let headerProvider: HeaderProvider | null = null;
export function configurePresence(opts: { getHeaders?: HeaderProvider } = {}) {
  if (opts.getHeaders) headerProvider = opts.getHeaders;
}

// module state
let online = new Set<number>();
type Listener = (next: Set<number>) => void;
const listeners = new Set<Listener>();
let bootstrapped = false;
let bootstrapping = false;

function notify() {
  const snapshot = new Set(online);
  listeners.forEach((fn) => fn(snapshot));
}

export const presence = {
  set(next: Set<number> | number[]) {
    online = new Set(Array.isArray(next) ? next : Array.from(next));
    notify();
  },
  add(id: number) {
    if (!online.has(id)) {
      online.add(id);
      notify();
    }
  },
  remove(id: number) {
    if (online.delete(id)) {
      notify();
    }
  },
  snapshot(): Set<number> {
    return new Set(online);
  },
  // return type is () => void (not boolean)
  subscribe(fn: Listener): () => void {
    listeners.add(fn);
    fn(new Set(online)); // push current immediately
    return () => {
      // ensure cleanup returns void
      listeners.delete(fn);
    };
  },
};

async function bootstrapOnce(): Promise<void> {
  if (bootstrapped || bootstrapping) return;
  bootstrapping = true;
  try {
    const headers = headerProvider ? headerProvider() : undefined;
    const r = await fetch("/api/online-users", headers ? { headers } : undefined);
    if (r.ok) {
      const data = await r.json();
      const ids: number[] = Array.isArray(data?.online_users) ? data.online_users : [];
      presence.set(ids);
    }
  } catch {
    // ignore - will be updated by Chat when it mounts
  } finally {
    bootstrapped = true;
    bootstrapping = false;
  }
}

// global presence store
export function useOnlinePresence(): Set<number> {
  const [onlineSet, setOnlineSet] = useState<Set<number>>(presence.snapshot());

  useEffect(() => {
    const unsub = presence.subscribe(setOnlineSet);
    if (onlineSet.size === 0) bootstrapOnce();
    return unsub;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return onlineSet;
}

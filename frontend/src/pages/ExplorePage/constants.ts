export const DEMO_MODE = false as const;

// LocalStorage / SessionStorage keys (demo & live)
export const LS = {
  people: "explore.people", // demo pool
  connections: "explore.connections",
  pendingIncoming: "explore.pendingIncoming",
  pendingOutgoing: "explore.pendingOutgoing",
  me: "explore.me",
  seq: "explore.seq",
  dismissed: "explore.dismissed",
};

export const SLS_LIVE_DISMISSED = "explore.liveDismissed";

export const LEVELS = ["Trainee", "Junior", "Mid", "Senior", "Lead"] as const;

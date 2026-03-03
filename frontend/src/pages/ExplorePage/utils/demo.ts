import { LS, SLS_LIVE_DISMISSED } from "../constants";
import { Person, Recommendation } from "../types";

const DEMO_PEOPLE: Person[] = [
  {
    id: 101,
    first_name: "Ben",
    last_name: "Kallio",
    username: "bkallio",
    about_me: "Backend-leaning generalist who likes clean APIs.",
    profile_pic: "",
    tech_stacks: ["Go", "TypeScript", "SQL"],
    experience_level: "Mid",
    interests: ["Web Development", "DevOps"],
    looking_for: ["Project Building", "Code Reviews"],
    location: "Helsinki",
  },
  {
    id: 102,
    first_name: "Maeve",
    last_name: "Virtanen",
    username: "maevev",
    about_me: "Frontend & micro-interactions; performance matters.",
    profile_pic: "",
    tech_stacks: ["JavaScript", "TypeScript", "Rust"],
    experience_level: "Senior",
    interests: ["UI/UX", "Web Development"],
    looking_for: ["Mentorship", "Hackathons"],
    location: "Espoo",
  },
  {
    id: 103,
    first_name: "Edmond",
    last_name: "Saar",
    username: "ed_saar",
    about_me: "Pipelines and CI/CD automation enjoyer.",
    profile_pic: "",
    tech_stacks: ["Python", "Go", "SQL"],
    experience_level: "Senior",
    interests: ["DevOps", "Data Science"],
    looking_for: ["Pair Programming", "Project Building"],
    location: "Tampere",
  },
  {
    id: 104,
    first_name: "Aino",
    last_name: "Lehto",
    username: "aino.art",
    about_me: "Tech-art curious coder; shaders on weekends.",
    profile_pic: "",
    tech_stacks: ["C++", "C#", "Rust"],
    experience_level: "Mid",
    interests: ["Game Development", "UI/UX"],
    looking_for: ["Study Buddy", "Hackathons"],
    location: "Kuopio",
  },
  {
    id: 105,
    first_name: "Sami",
    last_name: "Korhonen",
    username: "samicode",
    about_me: "Distributed systems, security, and bikes.",
    profile_pic: "",
    tech_stacks: ["Go", "Java", "SQL"],
    experience_level: "Senior",
    interests: ["Web Development", "AI"],
    looking_for: ["Project Building", "Pair Programming"],
    location: "Oulu",
  },
];

const DEMO_ME = {
  id: 1,
  first_name: "Maria",
  last_name: "Sazhina",
  username: "msazhina",
  location: "Helsinki",
};

const getSeqNext = (): number => {
  const raw = localStorage.getItem(LS.seq);
  const now = raw ? Number(JSON.parse(raw)) : 10;
  const next = now + 1;
  localStorage.setItem(LS.seq, JSON.stringify(next));
  return next;
};

export function seedDemoIfNeeded() {
  if (!localStorage.getItem(LS.people)) {
    localStorage.setItem(LS.people, JSON.stringify(DEMO_PEOPLE));
  }
  if (!localStorage.getItem(LS.connections)) {
    localStorage.setItem(LS.connections, JSON.stringify([105])); // already connected with Sami
  }
  if (!localStorage.getItem(LS.pendingIncoming)) {
    const pendingIncoming = [{ connectionId: 1, fromUserId: 103 }]; // Edmond -> me
    localStorage.setItem(LS.pendingIncoming, JSON.stringify(pendingIncoming));
  }
  if (!localStorage.getItem(LS.pendingOutgoing)) {
    const pendingOutgoing = [{ connectionId: 2, toUserId: 102 }]; // me -> Maeve
    localStorage.setItem(LS.pendingOutgoing, JSON.stringify(pendingOutgoing));
  }
  if (!localStorage.getItem(LS.me)) {
    localStorage.setItem(LS.me, JSON.stringify(DEMO_ME));
  }
  if (!localStorage.getItem(LS.seq)) {
    localStorage.setItem(LS.seq, JSON.stringify(10));
  }
  if (!localStorage.getItem(LS.dismissed)) {
    localStorage.setItem(LS.dismissed, JSON.stringify([] as number[]));
  }
  if (!sessionStorage.getItem(SLS_LIVE_DISMISSED)) {
    sessionStorage.setItem(SLS_LIVE_DISMISSED, JSON.stringify([] as number[]));
  }
}

export const demoApi = {
  async getPeoplePool(): Promise<Person[]> {
    return JSON.parse(localStorage.getItem(LS.people) || "[]");
  },
  async getConnections(): Promise<{ connections: { id: number }[] }> {
    const ids: number[] = JSON.parse(
      localStorage.getItem(LS.connections) || "[]"
    );
    return { connections: ids.map((id) => ({ id })) };
  },
  async getPendingIncoming(): Promise<{
    connections: { id: number; user_id: number }[];
  }> {
    const arr: { connectionId: number; fromUserId: number }[] = JSON.parse(
      localStorage.getItem(LS.pendingIncoming) || "[]"
    );
    return {
      connections: arr.map((x) => ({
        id: x.connectionId,
        user_id: x.fromUserId,
      })),
    };
  },
  async getPendingOutgoing(): Promise<{ connections: { id: number }[] }> {
    const arr: { connectionId: number; toUserId: number }[] = JSON.parse(
      localStorage.getItem(LS.pendingOutgoing) || "[]"
    );
    return { connections: arr.map((x) => ({ id: x.toUserId })) };
  },
  async postConnection(targetId: number) {
    const out: { connectionId: number; toUserId: number }[] = JSON.parse(
      localStorage.getItem(LS.pendingOutgoing) || "[]"
    );
    if (!out.find((o) => o.toUserId === targetId)) {
      out.push({ connectionId: getSeqNext(), toUserId: targetId });
      localStorage.setItem(LS.pendingOutgoing, JSON.stringify(out));
    }
    return { status: "pending" as const };
  },
  async acceptIncoming(connectionId: number, fromUserId: number) {
    const incoming: { connectionId: number; fromUserId: number }[] = JSON.parse(
      localStorage.getItem(LS.pendingIncoming) || "[]"
    );
    const connections: number[] = JSON.parse(
      localStorage.getItem(LS.connections) || "[]"
    );
    const idx = incoming.findIndex(
      (p) => p.connectionId === connectionId || p.fromUserId === fromUserId
    );
    if (idx !== -1) {
      const accepted = incoming[idx];
      incoming.splice(idx, 1);
      localStorage.setItem(LS.pendingIncoming, JSON.stringify(incoming));
      if (!connections.includes(accepted.fromUserId)) {
        connections.push(accepted.fromUserId);
        localStorage.setItem(LS.connections, JSON.stringify(connections));
      }
    }
  },
  async rejectIncoming(connectionId: number, fromUserId?: number) {
    const incoming: { connectionId: number; fromUserId: number }[] = JSON.parse(
      localStorage.getItem(LS.pendingIncoming) || "[]"
    );
    const idx = incoming.findIndex(
      (p) => p.connectionId === connectionId || p.fromUserId === fromUserId
    );
    if (idx !== -1) {
      incoming.splice(idx, 1);
      localStorage.setItem(LS.pendingIncoming, JSON.stringify(incoming));
    }
  },
  async disconnectUser(userId: number) {
    const connections: number[] = JSON.parse(
      localStorage.getItem(LS.connections) || "[]"
    );
    const next = connections.filter((id) => id !== userId);
    localStorage.setItem(LS.connections, JSON.stringify(next));
  },
  async getRecommendations(limit = 10): Promise<Recommendation[]> {
    const pool = await this.getPeoplePool();
    const cons = await this.getConnections();
    const connected = new Set(cons.connections.map((c) => c.id));
    const out = await this.getPendingOutgoing();
    const pendingOut = new Set(out.connections.map((c) => c.id));
    const dismissed: number[] = JSON.parse(
      localStorage.getItem(LS.dismissed) || "[]"
    );
    const filtered = pool
      .filter((p) => !connected.has(p.id))
      .filter((p) => !pendingOut.has(p.id))
      .filter((p) => !dismissed.includes(p.id));

    const recs: Recommendation[] = filtered.slice(0, limit).map((p, idx) => ({
      user_id: p.id,
      score: 0.9 - idx * 0.05,
      reasons: ["Similar techs", "Common interests"],
      distance_km: 5 + idx * 7,
    }));
    return recs;
  },
  async dismissRecommendation(userId: number) {
    const dismissed: number[] = JSON.parse(
      localStorage.getItem(LS.dismissed) || "[]"
    );
    if (!dismissed.includes(userId)) {
      dismissed.push(userId);
      localStorage.setItem(LS.dismissed, JSON.stringify(dismissed));
    }
    return { message: "Recommendation dismissed successfully" };
  },
  demoMeLocation(): string {
    const me = JSON.parse(localStorage.getItem(LS.me) || "null") || {
      location: "Helsinki",
    };
    return me?.location || "Helsinki";
  },
};

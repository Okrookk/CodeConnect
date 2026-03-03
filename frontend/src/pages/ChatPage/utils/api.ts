import { LS } from "../constants";
import { Person, ApiNullString } from "../types";

const unwrap = (v: ApiNullString): string => {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v.Valid ? v.String : "";
};

export const buildPersonFromProfile = (id: number, profile: any): Person => ({
  id,
  first_name: unwrap(profile?.first_name),
  last_name: unwrap(profile?.last_name),
  username: String(profile?.username || ""),
  about_me: unwrap(profile?.about_me),
  profile_pic: unwrap(profile?.profile_pic)
    ? `/api/uploads/${unwrap(profile?.profile_pic)}`
    : "",
  tech_stacks: [],
  experience_level: "junior",
  interests: [],
  location: "",
});

export const getHeaders = () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Token missing");
  return {
    token,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

export const loadProfile = async (id: number, headers: any) => {
  try {
    const r = await fetch(`/api/users/${id}/profile`, { headers });
    if (!r.ok) return null;
    const prof = await r.json();
    return buildPersonFromProfile(id, prof);
  } catch {
    return null;
  }
};

// ---------- Demo mock API helpers (persisted via localStorage) ----------

export const mockApi = {
  async getPeople(): Promise<Person[]> {
    return JSON.parse(localStorage.getItem(LS.people) || "[]");
  },
  async getConnections(): Promise<{ connections: { id: number }[] }> {
    const ids: number[] = JSON.parse(
      localStorage.getItem(LS.connections) || "[]"
    );
    return { connections: ids.map((id) => ({ id })) };
  },
  async getChats(): Promise<Record<string, any[]>> {
    return JSON.parse(localStorage.getItem(LS.chats) || "{}");
  },
  async putChat(userId: number, messages: any[]) {
    const all = JSON.parse(localStorage.getItem(LS.chats) || "{}");
    all[String(userId)] = messages;
    localStorage.setItem(LS.chats, JSON.stringify(all));
  },

  // unread helpers for demo mode
  async getUnread(): Promise<Record<string, number>> {
    return JSON.parse(localStorage.getItem(LS.unread) || "{}");
  },
  async putUnread(map: Record<string, number>) {
    localStorage.setItem(LS.unread, JSON.stringify(map));
  },
  async clearUnread(userId: number) {
    const raw = await this.getUnread();
    if (raw[String(userId)]) {
      raw[String(userId)] = 0;
      await this.putUnread(raw);
    }
  },
  async incUnread(userId: number, by = 1) {
    const raw = await this.getUnread();
    raw[String(userId)] = (raw[String(userId)] || 0) + by;
    await this.putUnread(raw);
  },
};

import { buildPerson, unwrap } from "./normalize";
import { Person, Recommendation, IncomingConn } from "../types";

const getToken = () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("Token missing");
  return token;
};

export const headers = () => ({
  Authorization: `Bearer ${getToken()}`,
  "Content-Type": "application/json",
});

export const api = {
  async me(): Promise<{ id: number }> {
    const r = await fetch("/api/me", { headers: headers() });
    if (!r.ok) throw new Error("Failed to load /api/me");
    return r.json();
  },
  async myBio(): Promise<{ location?: any }> {
    try {
      const r = await fetch("/api/me/bio", { headers: headers() });
      if (!r.ok) return {};
      return r.json();
    } catch {
      return {};
    }
  },
  async recommendations(limit = 10): Promise<Recommendation[]> {
    const r = await fetch(`/api/recommendations?limit=${limit}`, {
      headers: headers(),
    });
    if (!r.ok) return [];
    const data = await r.json();
    return Array.isArray(data?.recommendations) ? data.recommendations : [];
  },
  async dismissRecommendation(userId: number) {
    const r = await fetch(`/api/recommendations/${userId}/dismiss`, {
      method: "POST",
      headers: headers(),
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err?.error || "Failed to dismiss recommendation");
    }
  },
  async nearbyUsers(): Promise<number[]> {
    const r = await fetch("/api/users/nearby", { headers: headers() });
    if (!r.ok) throw new Error("Failed to load nearby users");
    const data = await r.json();
    const raw = Array.isArray(data?.users) ? data.users : [];
    return raw
      .map((u: any) => Number(u?.user_id ?? u?.id))
      .filter((id: number) => Number.isFinite(id));
  },
  async distance(userId: number): Promise<number | undefined> {
    try {
      const r = await fetch(`/api/users/${userId}/distance`, {
        headers: headers(),
      });
      if (!r.ok) return undefined;
      const data = await r.json();
      const val = Number(data?.distance_km);
      return Number.isFinite(val) ? val : undefined;
    } catch {
      return undefined;
    }
  },
  async profile(uid: number): Promise<Person | null> {
    try {
      const [profileRes, bioRes] = await Promise.all([
        fetch(`/api/users/${uid}/profile`, { headers: headers() }),
        fetch(`/api/users/${uid}/bio`, { headers: headers() }),
      ]);
      const profile = profileRes.ok ? await profileRes.json() : {};
      const bio = bioRes.ok ? await bioRes.json() : {};
      return buildPerson(uid, profile, bio);
    } catch {
      return null;
    }
  },
  async connections(): Promise<{
    userIds: number[];
    connIdByUser: Record<number, number | undefined>;
  }> {
    const r = await fetch("/api/connections", { headers: headers() });
    const data = r.ok ? await r.json() : {};
    const raw: any[] = Array.isArray(data?.connections) ? data.connections : [];
    const userIds: number[] = [];
    const connIdByUser: Record<number, number | undefined> = {};
    for (const c of raw) {
      const userId = Number(c?.id); // Backend returns user_id as 'id'
      const connectionId = Number(c?.connection_id); // Backend returns connection_id as 'connection_id'
      if (Number.isFinite(userId)) {
        userIds.push(userId);
        if (Number.isFinite(connectionId)) {
          connIdByUser[userId] = connectionId;
        }
      }
    }
    return { userIds, connIdByUser };
  },
  async pendingIncoming(): Promise<IncomingConn[]> {
    const r = await fetch("/api/connections/pending", { headers: headers() });
    const data = r.ok ? await r.json() : {};
    const arr: IncomingConn[] = Array.isArray(data?.connections)
      ? data.connections
          .map((x: any) => ({
            connectionId: Number(x?.id),
            userId: Number.isFinite(Number(x?.user_id))
              ? Number(x?.user_id)
              : undefined,
          }))
          .filter((x: IncomingConn) => Number.isFinite(x.connectionId))
      : [];
    return arr;
  },
  async postConnection(targetId: number) {
    const r = await fetch(`/api/connections/${targetId}`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ target_user_id: targetId, message: "" }),
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err?.error || "Failed to send request");
    }
  },
  async accept(connectionId: number) {
    const r = await fetch(`/api/connections/${connectionId}`, {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify({ status: "accepted" }),
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err?.error || "Failed to accept request");
    }
    return r.json().catch(() => ({}));
  },
  async reject(connectionId: number) {
    const r = await fetch(`/api/connections/${connectionId}`, {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify({ status: "rejected" }),
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err?.error || "Failed to reject request");
    }
  },
  async disconnect(connectionId: number) {
    const r = await fetch(`/api/connections/${connectionId}`, {
      method: "DELETE",
      headers: headers(),
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err?.error || "Failed to disconnect");
    }
  },
  async profileAndBioLocation(): Promise<string> {
    const bio = await this.myBio();
    return unwrap(bio?.location);
  },
};

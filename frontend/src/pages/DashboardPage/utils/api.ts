import {
  BioData,
  MeDTO,
  ProfileDTO,
  RecWeightsDTO,
  RecWeightsData,
} from "../types";
import {
  normalizeBio,
  normalizeMe,
  normalizeProfile,
  normalizeWeights,
} from "./normalizers";
import { DEMO_MODE } from "../constants";

const TOKEN_KEY = "token";
const LIVE_EMAIL_KEY = "auth.email";

const tokenHeaders = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) throw new Error("Token missing");
  return { Authorization: `Bearer ${token}` };
};

export type ApiMessage = { message?: string; error?: string };

export type CredsUpdatePayload = {
  password: string;
  new_email?: string;
  new_password?: string;
};

export const api = {
  // auth helpers
  async register(payload: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    username: string;
  }) {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const msg =
        (json && (json.error || json.message)) ||
        `Register failed (${res.status})`;
      throw new Error(msg);
    }
    // Persist token + email for the app shell
    localStorage.setItem(TOKEN_KEY, String(json.token || ""));
    localStorage.setItem(
      LIVE_EMAIL_KEY,
      String(json.user?.email || payload.email)
    );
    return json;
  },

  async login(payload: { email: string; password: string }) {
    if (DEMO_MODE) {
      // Demo: fake a token + email so the dashboard line works
      localStorage.setItem(TOKEN_KEY, "demo-token");
      localStorage.setItem("demo.auth.email", payload.email);
      return {
        token: "demo-token",
        user: {
          id: 1,
          email: payload.email,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      };
    }

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const msg =
        (json && (json.error || json.message)) ||
        `Login failed (${res.status})`;
      throw new Error(msg);
    }
    localStorage.setItem(TOKEN_KEY, String(json.token || ""));
    localStorage.setItem(
      LIVE_EMAIL_KEY,
      String(json.user?.email || payload.email)
    );
    return json;
  },

  async logout() {
    const token = localStorage.getItem(TOKEN_KEY);
    // Clear immediately on client; best-effort POST
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(LIVE_EMAIL_KEY);
    localStorage.removeItem("demo.auth.email");

    if (!token) return { message: "Logged out" };

    const res = await fetch("/api/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    });
    return (await res
      .json()
      .catch(() => ({ message: "Logged out" }))) as ApiMessage;
  },

  async fetchAll() {
    const base = {
      ...tokenHeaders(),
      "Content-Type": "application/json",
      Accept: "application/json",
    } as const;
    const [meRes, profileRes, bioRes, weightsRes] = await Promise.all([
      fetch("/api/me", { headers: base }),
      fetch("/api/me/profile", { headers: base }),
      fetch("/api/me/bio", { headers: base }),
      fetch("/api/me/recommendation-weights", { headers: base }),
    ]);
    if (!meRes.ok || !profileRes.ok || !bioRes.ok || !weightsRes.ok)
      throw new Error("Failed to load dashboard data");
    const me = normalizeMe((await meRes.json()) as MeDTO);
    const profile = normalizeProfile((await profileRes.json()) as ProfileDTO);
    const bio = normalizeBio(await bioRes.json());
    const weightsRaw = (await weightsRes.json()) as RecWeightsDTO;
    const weights = normalizeWeights(weightsRaw);
    return { me, profile, bio, weights };
  },

  async updateProfile(payload: {
    first_name: string;
    last_name: string;
    username: string;
    about_me: string;
  }) {
    const res = await fetch("/api/me/profile", {
      method: "PUT",
      headers: {
        ...tokenHeaders(),
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    const json = await (async () => {
      try {
        return await res.json();
      } catch {
        return null;
      }
    })();
    if (!res.ok) {
      const msg =
        (json && (json.error || json.message)) ||
        (res.status === 409
          ? "Username already taken"
          : `Profile update failed (${res.status})`);
      throw new Error(msg);
    }
    return json;
  },

  async updateBio(bio: BioData) {
    const body = {
      tech_stacks: Array.from(new Set(bio.tech_stacks)),
      prim_prog_lang: bio.prim_prog_lang || "",
      experience_level: bio.experience_level || "",
      interests: Array.from(new Set(bio.interests)),
      looking_for: Array.from(new Set(bio.looking_for)),
      location: bio.location || "",
      latitude: typeof bio.latitude === "number" ? bio.latitude : 0,
      longitude: typeof bio.longitude === "number" ? bio.longitude : 0,
      max_radius:
        typeof bio.max_radius === "number" && bio.max_radius > 0
          ? bio.max_radius
          : 50,
    };

    const res = await fetch("/api/me/bio", {
      method: "PUT",
      headers: {
        ...tokenHeaders(),
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const json = await (async () => {
      try {
        return await res.json();
      } catch {
        return null;
      }
    })();
    if (!res.ok) {
      const msg =
        (json && (json.error || json.message)) ||
        `Bio update failed (${res.status})`;
      throw new Error(msg);
    }
    return json;
  },

  async updateWeights(w: RecWeightsData) {
    const res = await fetch("/api/me/recommendation-weights", {
      method: "PUT",
      headers: {
        ...tokenHeaders(),
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        location_weight: w.location_weight,
        tech_weight: w.tech_weight,
        interest_weight: w.interest_weight,
        looking_for_weight: w.looking_for_weight,
        filter_by_primary_lang: w.filter_by_primary_lang,
      }),
    });

    const payload = await (async () => {
      try {
        return await res.json();
      } catch {
        return null;
      }
    })();
    if (!res.ok) {
      const msg =
        (payload && (payload.error || payload.message)) ||
        (res.status === 400 ? "Invalid weights." : `Failed (${res.status})`);
      throw new Error(msg);
    }
    return payload as RecWeightsDTO;
  },

  async updateSettings(body: {
    password: string;
    new_email?: string;
    new_password?: string;
  }) {
    const res = await fetch("/api/me/profile/settings", {
      method: "PUT",
      headers: {
        ...tokenHeaders(),
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
    const payload = await (async () => {
      try {
        return await res.json();
      } catch {
        return null;
      }
    })();
    if (!res.ok) {
      const msg =
        (payload && (payload.error || payload.message)) ||
        (res.status === 400
          ? "Invalid request or current password incorrect."
          : `Failed (${res.status})`);
      throw new Error(msg);
    }
    return payload;
  },

  async uploadProfilePic(file: File) {
    const res = await fetch("/api/me/profile/pic", {
      method: "POST",
      headers: { ...tokenHeaders(), Accept: "application/json" },
      body: (() => {
        const fd = new FormData();
        fd.append("profile_pic", file);
        return fd;
      })(),
    });

    const result = await (async () => {
      try {
        return await res.json();
      } catch {
        return null;
      }
    })();
    if (!res.ok) {
      const msg =
        (result && (result.error || result.message)) ||
        (res.status === 400
          ? "Invalid image or missing file."
          : res.status === 413
          ? "Image too large."
          : "Failed to upload profile picture");
      throw new Error(msg);
    }
    const returned =
      (result && (result.profile_pic_url || result.profile_pic)) || "";
    return {
      url: String(returned),
      message:
        (result && result.message) || "Profile picture uploaded successfully.",
    };
  },

  async persistLocation(location: string, lat: number, lon: number) {
    const res = await fetch("/api/me/location", {
      method: "PUT",
      headers: {
        ...tokenHeaders(),
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ latitude: lat, longitude: lon, location }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`PUT /api/me/location -> ${res.status} ${text}`);
    }
  },
};

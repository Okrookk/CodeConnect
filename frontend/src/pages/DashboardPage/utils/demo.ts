import { LS_KEYS } from "../constants";
import { BioData, MeData, ProfileData, RecWeightsData } from "../types";
import { normalizeBioLoose, normalizeWeightsLoose } from "./normalizers";

const DEMO_EMAIL_KEY = "demo.auth.email";

export const DEFAULT_DEMO = {
  me: { id: 1, name: "Maria Sazhina", profile_picture: "" } as MeData,
  profile: {
    id: 1,
    first_name: "Maria",
    last_name: "Sazhina",
    username: "msazhina",
    about_me: "Love TypeScript and cats.",
    profile_pic: "",
  } as ProfileData,
  bio: {
    id: 1,
    tech_stacks: ["React", "Go", "PostgreSQL"],
    prim_prog_lang: "TypeScript",
    experience_level: "Junior",
    interests: ["Web Development", "AI", "Game Development"],
    looking_for: ["Pair Programming"],
    location: "Kuopio",
    latitude: null,
    longitude: null,
    max_radius: 50,
  } as BioData,
  weights: {
    location_weight: 0.4,
    tech_weight: 0.3,
    interest_weight: 0.2,
    looking_for_weight: 0.1,
    filter_by_primary_lang: false,
  } as RecWeightsData,
};

export const demoStore = {
  load() {
    const meRaw = localStorage.getItem(LS_KEYS.me);
    const pRaw = localStorage.getItem(LS_KEYS.profile);
    const bRaw = localStorage.getItem(LS_KEYS.bio);
    const wRaw = localStorage.getItem(LS_KEYS.weights);

    // Ensure demo email exists so the dashboard can show "Logged in as ..."
    if (!localStorage.getItem(DEMO_EMAIL_KEY)) {
      localStorage.setItem(DEMO_EMAIL_KEY, "maria@example.com");
    }

    if (meRaw && pRaw && bRaw) {
      const loaded = {
        me: JSON.parse(meRaw) as MeData,
        profile: JSON.parse(pRaw) as ProfileData,
        bio: normalizeBioLoose(JSON.parse(bRaw)),
        weights: wRaw
          ? normalizeWeightsLoose(JSON.parse(wRaw))
          : DEFAULT_DEMO.weights,
      };
      localStorage.setItem(LS_KEYS.bio, JSON.stringify(loaded.bio));
      localStorage.setItem(LS_KEYS.weights, JSON.stringify(loaded.weights));
      return loaded;
    }
    localStorage.setItem(LS_KEYS.me, JSON.stringify(DEFAULT_DEMO.me));
    localStorage.setItem(LS_KEYS.profile, JSON.stringify(DEFAULT_DEMO.profile));
    localStorage.setItem(LS_KEYS.bio, JSON.stringify(DEFAULT_DEMO.bio));
    localStorage.setItem(LS_KEYS.weights, JSON.stringify(DEFAULT_DEMO.weights));
    return DEFAULT_DEMO;
  },

  save(next: {
    me?: MeData;
    profile?: ProfileData;
    bio?: BioData;
    weights?: RecWeightsData;
  }) {
    if (next.me) localStorage.setItem(LS_KEYS.me, JSON.stringify(next.me));
    if (next.profile)
      localStorage.setItem(LS_KEYS.profile, JSON.stringify(next.profile));
    if (next.bio) localStorage.setItem(LS_KEYS.bio, JSON.stringify(next.bio));
    if (next.weights)
      localStorage.setItem(LS_KEYS.weights, JSON.stringify(next.weights));
  },

  reset() {
    localStorage.removeItem(LS_KEYS.me);
    localStorage.removeItem(LS_KEYS.profile);
    localStorage.removeItem(LS_KEYS.bio);
    localStorage.removeItem(LS_KEYS.weights);
    localStorage.removeItem(DEMO_EMAIL_KEY);
    return demoStore.load();
  },
};

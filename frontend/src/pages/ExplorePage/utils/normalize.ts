import { LEVELS } from "../constants";
import { NullishString, Level, Person } from "../types";

export const unwrap = (v: NullishString): string => {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v.Valid ? v.String : "";
};

export const toArray = (v: any): string[] => (Array.isArray(v) ? v : []);

export const normalizeLevel = (raw: string): Level => {
  const found = LEVELS.find((lvl) => lvl.toLowerCase() === raw.toLowerCase());
  return (found ?? "Junior") as Level;
};

/** Build a normalized Person from /api/users/:id/profile + /api/users/:id/bio */
export const buildPerson = (id: number, profile: any, bio: any): Person => {
  const profilePic = unwrap(profile?.profile_pic);
  return {
    id,
    first_name: unwrap(profile?.first_name),
    last_name: unwrap(profile?.last_name),
    username: String(profile?.username || ""),
    about_me: unwrap(profile?.about_me),
    profile_pic: profilePic ? `/api/uploads/${profilePic}` : "/default-avatar.svg",
    tech_stacks: toArray(bio?.tech_stacks),
    experience_level: normalizeLevel(unwrap(bio?.experience_level)),
    interests: toArray(bio?.interests),
    looking_for: toArray(bio?.looking_for),
    location: unwrap(bio?.location),
  };
};

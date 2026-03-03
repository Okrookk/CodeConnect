import { LEVELS } from "./constants";

export type Level = (typeof LEVELS)[number];

export interface Person {
  id: number; // user id
  first_name: string;
  last_name: string;
  username: string;
  about_me: string;
  profile_pic: string;
  tech_stacks: string[];
  experience_level: string;
  interests: string[];
  looking_for?: string[];
  location: string;
}

export type Recommendation = {
  user_id: number;
  score?: number;
  reasons?: string[];
  distance_km?: number;
};

export type IncomingConn = {
  connectionId: number; // backend "id"
  userId?: number; // backend "user_id" (sender). Optional to tolerate older API payloads.
};

export type AccessTier = "recommended" | "pending" | "connected" | "none";

export type NullishString =
  | { String: string; Valid: boolean }
  | null
  | undefined
  | string;

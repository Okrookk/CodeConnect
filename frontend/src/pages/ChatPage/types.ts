export type Level = "trainee" | "junior" | "mid" | "senior" | "lead";

export type ApiNullString =
  | { String: string; Valid: boolean }
  | string
  | null
  | undefined;

export interface Person {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  about_me: string;
  profile_pic: string;
  tech_stacks: string[];
  experience_level: Level | string;
  interests: string[];
  location: string;
}

export interface ApiChatMessage {
  id: number;
  user_id: number;
  target_id: number;
  message: string;
  is_read: boolean;
  created_at: string; // ISO
}

export interface UiMessage {
  from: "me" | "them";
  text: string;
  ts: number;
}

export interface ChatsIndex {
  [targetId: number]: UiMessage[];
}

export interface LastPreview {
  [targetId: number]: { text: string; ts: number };
}

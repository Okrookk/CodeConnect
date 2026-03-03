export type NullStringDTO = { String: string; Valid: boolean };
export type NullFloatDTO = { Float64: number; Valid: boolean };

export interface MeDTO {
  id: number;
  name: string;
  profile_picture: NullStringDTO;
}

export interface ProfileDTO {
  id: number;
  user_id: number;
  first_name: NullStringDTO;
  last_name: NullStringDTO;
  username: string;
  about_me: NullStringDTO;
  profile_pic: NullStringDTO;
  updated_at: string;
}

export interface BioDTO {
  id: number;
  user_id: number;
  tech_stacks: string[] | null;
  prim_prog_lang: NullStringDTO;
  experience_level: NullStringDTO;
  interests: string[] | null;
  looking_for: string[] | null;
  location: NullStringDTO;
  latitude: NullFloatDTO;
  longitude: NullFloatDTO;
  location_geom: NullStringDTO;
  max_radius: number;
  updated_at: string;
}

export interface RecWeightsDTO {
  id: number;
  user_id: number;
  location_weight: number;
  tech_weight: number;
  interest_weight: number;
  looking_for_weight: number;
  filter_by_primary_lang: boolean;
  wanted_primary_lang: NullStringDTO;
  created_at: string;
  updated_at: string;
}

export interface MeData {
  id: number;
  name: string;
  profile_picture: string;
}

export interface ProfileData {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  about_me: string;
  profile_pic: string;
}

export interface BioData {
  id: number;
  tech_stacks: string[];
  prim_prog_lang: string;
  experience_level: string;
  interests: string[];
  looking_for: string[];
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  max_radius: number;
}

export interface RecWeightsData {
  location_weight: number;
  tech_weight: number;
  interest_weight: number;
  looking_for_weight: number;
  filter_by_primary_lang: boolean;
}

export type NoticeKind = "info" | "success" | "error";
export type NoticeState = {
  open: boolean;
  title?: string;
  message: string;
  kind: NoticeKind;
};

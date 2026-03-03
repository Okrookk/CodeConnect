import {
  BioDTO,
  MeDTO,
  ProfileDTO,
  RecWeightsDTO,
  BioData,
  MeData,
  ProfileData,
  RecWeightsData,
  NullStringDTO,
  NullFloatDTO,
} from "../types";

export const unwrapStr = (v?: NullStringDTO): string =>
  v?.Valid ? v.String : "";
export const unwrapFloat = (v?: NullFloatDTO): number | null =>
  v?.Valid ? v.Float64 : null;

const toStringArray = (val: unknown): string[] => {
  const clean = (arr: string[]) =>
    Array.from(new Set((arr || []).map((s) => s.trim()).filter(Boolean)));
  if (Array.isArray(val)) return clean(val.map(String));
  if (typeof val === "string") return clean(val.split(","));
  if (val == null) return [];
  return clean([String(val)]);
};

export const normalizeMe = (d: MeDTO): MeData => ({
  id: d.id,
  name: d.name || "",
  profile_picture: unwrapStr(d.profile_picture),
});

export const normalizeProfile = (d: ProfileDTO): ProfileData => ({
  id: d.id,
  first_name: unwrapStr(d.first_name),
  last_name: unwrapStr(d.last_name),
  username: d.username || "",
  about_me: unwrapStr(d.about_me),
  profile_pic: unwrapStr(d.profile_pic),
});

export const normalizeBio = (d: BioDTO): BioData => ({
  id: d.id,
  tech_stacks: d.tech_stacks || [],
  prim_prog_lang: unwrapStr(d.prim_prog_lang),
  experience_level: unwrapStr(d.experience_level),
  interests: d.interests || [],
  looking_for: d.looking_for || [],
  location: unwrapStr(d.location),
  latitude: unwrapFloat(d.latitude),
  longitude: unwrapFloat(d.longitude),
  max_radius:
    typeof d.max_radius === "number" && d.max_radius > 0 ? d.max_radius : 50,
});

export const normalizeWeights = (d: RecWeightsDTO): RecWeightsData => ({
  location_weight: Number(d.location_weight) || 0,
  tech_weight: Number(d.tech_weight) || 0,
  interest_weight: Number(d.interest_weight) || 0,
  looking_for_weight: Number(d.looking_for_weight) || 0,
  filter_by_primary_lang: Boolean(d.filter_by_primary_lang),
});

export const normalizeBioLoose = (raw: any): BioData => ({
  id: Number(raw?.id ?? 0),
  tech_stacks: toStringArray(raw?.tech_stacks),
  prim_prog_lang:
    typeof raw?.prim_prog_lang === "string"
      ? raw.prim_prog_lang
      : unwrapStr(raw?.prim_prog_lang),
  experience_level:
    typeof raw?.experience_level === "string"
      ? raw.experience_level
      : unwrapStr(raw?.experience_level),
  interests: toStringArray(raw?.interests),
  looking_for: toStringArray(raw?.looking_for),
  location:
    typeof raw?.location === "string" ? raw.location : unwrapStr(raw?.location),
  latitude:
    typeof raw?.latitude === "number"
      ? raw.latitude
      : raw?.latitude?.Float64 ??
        (raw?.latitude?.Valid ? raw?.latitude?.Float64 : null),
  longitude:
    typeof raw?.longitude === "number"
      ? raw.longitude
      : raw?.longitude?.Float64 ??
        (raw?.longitude?.Valid ? raw?.longitude?.Float64 : null),
  max_radius:
    typeof raw?.max_radius === "number" && raw.max_radius > 0
      ? raw.max_radius
      : Number(raw?.search_radius_km ?? 50),
});

export const normalizeWeightsLoose = (raw: any): RecWeightsData => ({
  location_weight: Number(raw?.location_weight ?? 0),
  tech_weight: Number(raw?.tech_weight ?? 0),
  interest_weight: Number(raw?.interest_weight ?? 0),
  looking_for_weight: Number(raw?.looking_for_weight ?? 0),
  filter_by_primary_lang: Boolean(raw?.filter_by_primary_lang ?? false),
});

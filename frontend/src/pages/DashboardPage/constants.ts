export const DEMO_MODE = false as const;

export const NOMINATIM_REVERSE =
  "https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&addressdetails=1";

export const LS_KEYS = {
  me: "demo.me",
  profile: "demo.profile",
  bio: "demo.bio",
  weights: "demo.weights",
} as const;

export const TECHS = [
  "Python",
  "Go",
  "JavaScript",
  "TypeScript",
  "C++",
  "C#",
  "SQL",
  "Ruby",
  "Java",
  "Swift",
  "PHP",
  "Rust",
] as const;

export const LEVELS = ["Trainee", "Junior", "Mid", "Senior", "Lead"] as const;

export const INTERESTS_PRESET = [
  "Web Development",
  "AI",
  "Game Development",
  "Mobile Apps",
  "Data Science",
  "DevOps",
  "UI/UX",
] as const;

export const LOOKING_FOR_PRESET = [
  "Pair Programming",
  "Project Building",
  "Mentorship",
  "Study Buddy",
  "Code Reviews",
  "Hackathons",
] as const;

export const CONTROL_HEIGHT = "40px";

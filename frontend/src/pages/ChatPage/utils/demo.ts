import { LS } from "../constants";
import { Person, UiMessage, ApiNullString } from "../types";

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

const DEMO_PEOPLE: Person[] = [
  {
    id: 101,
    first_name: "Ben",
    last_name: "Kallio",
    username: "bkallio",
    about_me: "Backend-leaning generalist who likes clean APIs.",
    profile_pic: "",
    tech_stacks: ["Go", "TypeScript", "SQL"],
    experience_level: "Mid",
    interests: ["Web Development", "AI"],
    location: "Helsinki",
  },
  {
    id: 102,
    first_name: "Maeve",
    last_name: "Virtanen",
    username: "maevev",
    about_me: "Frontend & micro-interactions; performance matters.",
    profile_pic: "",
    tech_stacks: ["JavaScript", "TypeScript", "Rust"],
    experience_level: "Senior",
    interests: ["UI/UX", "Web Development"],
    location: "Espoo",
  },
  {
    id: 103,
    first_name: "Edmond",
    last_name: "Saar",
    username: "ed_saar",
    about_me: "Pipelines and CI/CD automation enjoyer.",
    profile_pic: "",
    tech_stacks: ["Python", "Go", "SQL"],
    experience_level: "Senior",
    interests: ["DevOps", "Data Science"],
    location: "Tampere",
  },
  {
    id: 105,
    first_name: "Sami",
    last_name: "Korhonen",
    username: "samicode",
    about_me: "Distributed systems, security, and bikes.",
    profile_pic: "",
    tech_stacks: ["Go", "Java", "SQL"],
    experience_level: "Senior",
    interests: ["Web Development", "AI"],
    location: "Oulu",
  },
  {
    id: 110,
    first_name: "Helmi",
    last_name: "Laine",
    username: "helmi",
    about_me: "Type-safe design systems nerd.",
    profile_pic: "",
    tech_stacks: ["TypeScript", "Java", "PHP"],
    experience_level: "Mid",
    interests: ["UI/UX", "Mobile Apps"],
    location: "Helsinki",
  },
  {
    id: 111,
    first_name: "Roope",
    last_name: "Järvi",
    username: "rjarvi",
    about_me: "Gameplay networking tinkerer.",
    profile_pic: "",
    tech_stacks: ["C++", "Swift", "Rust"],
    experience_level: "Senior",
    interests: ["Game Development", "DevOps"],
    location: "Turku",
  },
  {
    id: 112,
    first_name: "Anni",
    last_name: "Miettinen",
    username: "anni",
    about_me: "Data viz and dashboards.",
    profile_pic: "",
    tech_stacks: ["Python", "TypeSscript", "Ruby"],
    experience_level: "Mid",
    interests: ["Mobile Apps", "Data Science"],
    location: "Vantaa",
  },
];

function makeHistory(
  count: number,
  startTs: number,
  stepMs: number,
  label: string
): UiMessage[] {
  const out: UiMessage[] = [];
  for (let i = 0; i < count; i++) {
    const from = i % 2 === 0 ? "them" : "me";
    const ts = startTs - (count - 1 - i) * stepMs;
    const text =
      from === "them"
        ? `(${label}) Ping #${i + 1}`
        : `(${label}) Pong #${i + 1}`;
    out.push({ from, text, ts });
  }
  return out;
}

export function seedDemoIfNeeded() {
  if (!localStorage.getItem(LS.people)) {
    localStorage.setItem(LS.people, JSON.stringify(DEMO_PEOPLE));
  }

  // Show several connections so the list has some variety
  if (!localStorage.getItem(LS.connections)) {
    localStorage.setItem(
      LS.connections,
      JSON.stringify([105, 101, 102, 110, 111, 103])
    );
  }

  if (!localStorage.getItem(LS.chats)) {
    const now = Date.now();
    const chats: Record<string, UiMessage[]> = {
      // Long thread (shows "Load earlier")
      "105": makeHistory(140, now - 5 * 60_000, 30_000, "Sami"),
      // Slightly over page size (also shows button)
      "110": makeHistory(53, now - 10 * 60_000, 45_000, "Helmi"),
      // Short threads
      "101": makeHistory(12, now - 60 * 60_000, 120_000, "Ben"),
      "102": makeHistory(7, now - 90 * 60_000, 150_000, "Maeve"),
      "103": makeHistory(2, now - 120 * 60_000, 300_000, "Edmond"),
      "111": makeHistory(1, now - 15 * 60_000, 60_000, "Roope"),
    };
    localStorage.setItem(LS.chats, JSON.stringify(chats));
  }

  if (!localStorage.getItem(LS.unread)) {
    localStorage.setItem(
      LS.unread,
      JSON.stringify({ "105": 2, "110": 5, "101": 1 })
    );
  }

  if (!localStorage.getItem(LS.me)) {
    localStorage.setItem(
      LS.me,
      JSON.stringify({
        id: 1,
        first_name: "Maria",
        last_name: "Sazhina",
        username: "msazhina",
      })
    );
  }
  if (!localStorage.getItem(LS.seq)) {
    localStorage.setItem(LS.seq, JSON.stringify(10));
  }
}

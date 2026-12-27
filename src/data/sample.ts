import type { Department, Employee } from "../types";

/** Everything here is made up. A fixed seed gives the same people every time. */
const FIRST = ["Amara", "Ben", "Carla", "Dev", "Elena", "Farid", "Grace", "Hiro", "Ines", "Jonas", "Kavya", "Leo", "Mina", "Noah", "Olive", "Pavel"];
const LAST = ["Adler", "Brook", "Castell", "Dorsey", "Ekman", "Fields", "Garner", "Holt", "Iyer", "Jansen", "Kerr", "Lowell", "Moreau"];

const TEAMS = [
  { id: "eng", name: "Engineering", size: 18, base: 98000, titles: ["Frontend Developer", "Backend Developer", "QA Engineer"] },
  { id: "data", name: "Data", size: 10, base: 94000, titles: ["Data Analyst", "Data Scientist"] },
  { id: "design", name: "Design", size: 7, base: 82000, titles: ["Product Designer", "UX Researcher"] },
  { id: "sales", name: "Sales", size: 13, base: 68000, titles: ["Account Manager", "Sales Associate"] },
  { id: "people", name: "HR", size: 6, base: 71000, titles: ["Recruiter", "HR Partner"] },
];

function randomFrom(seed: number) {
  // Linear congruential generator: small, repeatable, not for security.
  let state = seed;
  return () => (state = (state * 48271) % 2147483647) / 2147483647;
}

export function createSample(): { departments: Department[]; employees: Employee[] } {
  const random = randomFrom(2026);
  const pick = <T,>(items: readonly T[]) => items[Math.floor(random() * items.length)];
  const employees: Employee[] = [];

  for (const team of TEAMS) {
    for (let i = 0; i < team.size; i++) {
      const n = employees.length;
      // 16 first names and 13 last names share no factor, so no name repeats.
      const first = FIRST[n % FIRST.length];
      const last = LAST[n % LAST.length];
      const year = 2019 + Math.floor(Math.sqrt(random()) * 7);
      const month = String(1 + Math.floor(random() * 12)).padStart(2, "0");
      const day = String(1 + Math.floor(random() * 28)).padStart(2, "0");
      employees.push({
        id: `sample-${n + 1}`,
        name: `${first} ${last}`,
        email: `${first}.${last}@example.com`.toLowerCase(),
        title: pick(team.titles),
        departmentId: team.id,
        status: random() < 0.1 ? "On leave" : "Active",
        hiredOn: `${year}-${month}-${day}`,
        salary: Math.round((team.base * (0.85 + random() * 0.45)) / 500) * 500,
      });
    }
  }
  return { departments: TEAMS.map(({ id, name }) => ({ id, name })), employees };
}

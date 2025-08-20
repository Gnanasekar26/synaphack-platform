// src/lib/api.ts

export type Team = {
  id: string;
  name: string;
  description?: string;
  members: string[];
};

export type Health = {
  status: string;
  uptime: number;
};

export type Event = {
  id: string;
  title: string;
  description?: string;
  startsAt: string;
  endsAt: string;
};

// Mock Data
let teamsData: Team[] = [
  { id: "t1", name: "Alpha", description: "Team Alpha", members: ["u1"] },
  { id: "t2", name: "Beta", description: "Team Beta", members: ["u2"] },
];

// API functions
export const api = {
  health: async (): Promise<Health> =>
    new Promise(resolve =>
      setTimeout(() => resolve({ status: "ok", uptime: 12345 }), 300)
    ),

  getEvents: async (): Promise<Event[]> =>
    new Promise(resolve =>
      setTimeout(() =>
        resolve([
          {
            id: "1",
            title: "Hackathon Kickoff",
            description: "Opening ceremony",
            startsAt: new Date().toISOString(),
            endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
          },
        ]),
        300
      )
    ),

  listTeams: async (): Promise<Team[]> =>
    new Promise(resolve => setTimeout(() => resolve(teamsData), 200)),

  createTeam: async (team: { name: string; description: string; ownerId: string }) =>
    new Promise(resolve => {
      const newTeam: Team = {
        id: "t" + (teamsData.length + 1),
        name: team.name,
        description: team.description,
        members: [team.ownerId],
      };
      teamsData.push(newTeam);
      setTimeout(() => resolve(newTeam), 200);
    }),

  joinTeam: async (teamId: string, payload: { userId: string; role: string }) =>
    new Promise((resolve, reject) => {
      const team = teamsData.find(t => t.id === teamId);
      if (!team) return reject("Team not found");
      if (!team.members.includes(payload.userId)) team.members.push(payload.userId);
      setTimeout(() => resolve(true), 200);
    }),
};

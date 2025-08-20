"use client";

import { useEffect, useState } from "react";
import { api, Team } from "@/lib/api"; // make sure Team type exists in api.ts

export default function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [form, setForm] = useState({ name: "", description: "", ownerId: "u1" });
  const [join, setJoin] = useState({ teamId: "", userId: "u2", role: "member" });

  const loadTeams = () => api.listTeams().then(setTeams).catch(e => console.error(e));

  useEffect(() => {
    loadTeams();
  }, []);

  const createTeam = async () => {
    if (!form.name) return alert("Team name required");
    await api.createTeam(form);
    setForm({ name: "", description: "", ownerId: "u1" }); // reset form
    loadTeams();
  };

  const joinExistingTeam = async () => {
    if (!join.teamId) return alert("Select a team");
    await api.joinTeam(join.teamId, { userId: join.userId, role: join.role });
    alert("Joined!");
    setJoin({ teamId: "", userId: "u2", role: "member" }); // reset join form
  };

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Teams</h1>

      {/* Create Team */}
      <div className="grid max-w-xl gap-2">
        <input
          className="border p-2 rounded"
          placeholder="Team name"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        />
        <input
          className="border p-2 rounded"
          placeholder="Description"
          value={form.description}
          onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
        />
        <button
          onClick={createTeam}
          className="bg-black text-white px-3 py-2 rounded"
        >
          Create Team
        </button>
      </div>

      {/* Join Team */}
      <div>
        <div className="font-medium mb-2">Join a team</div>
        <div className="flex gap-2 items-center">
          <select
            className="border p-2 rounded"
            value={join.teamId}
            onChange={e => setJoin(j => ({ ...j, teamId: e.target.value }))}
          >
            <option value="">Select team</option>
            {teams.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
          <button
            onClick={joinExistingTeam}
            className="border px-3 py-2 rounded"
          >
            Join
          </button>
        </div>
      </div>

      {/* List of Teams */}
      <div className="space-y-2">
        {teams.map(t => (
          <div key={t.id} className="border p-3 rounded">
            <div className="font-medium">{t.name}</div>
            <div className="text-sm text-gray-600">{t.description}</div>
          </div>
        ))}
      </div>
    </main>
  );
}

"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Submission, SubmissionCreateInput, ScoreUpdateInput } from "@/lib/types";

export default function SubmissionsPage() {
  const [query, setQuery] = useState<{ eventId: string; teamId: string; problemId: string }>({ eventId: "", teamId: "", problemId: "" });
  const [list, setList] = useState<Submission[]>([]);
  const [createForm, setCreateForm] = useState<SubmissionCreateInput>({ eventId: "", teamId: "", problemId: "", artifactUrl: "", notes: "" });
  const [scoreForm, setScoreForm] = useState<{ id: string; score: string; judgedBy: string }>({ id: "", score: "", judgedBy: "judge_1" });

  const load = () =>
    api
      .listSubmissions({
        eventId: query.eventId || undefined,
        teamId: query.teamId || undefined,
        problemId: query.problemId || undefined,
      })
      .then(setList);
  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    if (!createForm.eventId || !createForm.teamId || !createForm.problemId || !createForm.artifactUrl) return alert("fill all required");
    await api.createSubmission(createForm);
    setCreateForm({ ...createForm, artifactUrl: "", notes: "" });
    load();
  };

  const score = async () => {
    if (!scoreForm.id || !scoreForm.score) return alert("select submission & score");
    const payload: ScoreUpdateInput = { score: Number(scoreForm.score), judgedBy: scoreForm.judgedBy };
    await api.scoreSubmission(scoreForm.id, payload);
    setScoreForm({ ...scoreForm, score: "" });
    load();
  };

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Submissions</h1>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-w-3xl">
        <input className="border p-2" placeholder="eventId" value={query.eventId} onChange={(e) => setQuery((q) => ({ ...q, eventId: e.target.value }))} />
        <input className="border p-2" placeholder="teamId" value={query.teamId} onChange={(e) => setQuery((q) => ({ ...q, teamId: e.target.value }))} />
        <input className="border p-2" placeholder="problemId" value={query.problemId} onChange={(e) => setQuery((q) => ({ ...q, problemId: e.target.value }))} />
        <button className="border px-3 py-2 rounded" onClick={load}>
          Refresh
        </button>
      </div>

      {/* Create */}
      <div className="grid gap-2 max-w-3xl">
        <div className="font-medium">Create submission</div>
        <input
          className="border p-2"
          placeholder="eventId"
          value={createForm.eventId}
          onChange={(e) => setCreateForm((f) => ({ ...f, eventId: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="teamId"
          value={createForm.teamId}
          onChange={(e) => setCreateForm((f) => ({ ...f, teamId: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="problemId"
          value={createForm.problemId}
          onChange={(e) => setCreateForm((f) => ({ ...f, problemId: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="artifactUrl"
          value={createForm.artifactUrl}
          onChange={(e) => setCreateForm((f) => ({ ...f, artifactUrl: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="notes (optional)"
          value={createForm.notes || ""}
          onChange={(e) => setCreateForm((f) => ({ ...f, notes: e.target.value }))}
        />
        <button onClick={create} className="bg-black text-white px-3 py-2 rounded">
          Create
        </button>
      </div>

      {/* Score */}
      <div className="grid gap-2 max-w-3xl">
        <div className="font-medium">Score a submission</div>
        <select className="border p-2" value={scoreForm.id} onChange={(e) => setScoreForm((s) => ({ ...s, id: e.target.value }))}>
          <option value="">Select submission</option>
          {list.map((s) => (
            <option key={s.id} value={s.id}>
              {s.id} – {s.teamId}
            </option>
          ))}
        </select>
        <input
          className="border p-2"
          placeholder="score"
          value={scoreForm.score}
          onChange={(e) => setScoreForm((s) => ({ ...s, score: e.target.value }))}
        />
        <input
          className="border p-2"
          placeholder="judgedBy"
          value={scoreForm.judgedBy}
          onChange={(e) => setScoreForm((s) => ({ ...s, judgedBy: e.target.value }))}
        />
        <button onClick={score} className="border px-3 py-2 rounded">
          Save score
        </button>
      </div>

      {/* List */}
      <div className="space-y-2">
        {list.map((s) => (
          <div key={s.id} className="border p-3 rounded">
            <div className="text-xs text-gray-600">teamId: {s.teamId} • problemId: {s.problemId}</div>
            <div className="text-sm">
              <a className="underline" href={s.artifactUrl} target="_blank">
                {s.artifactUrl}
              </a>
            </div>
            <div className="text-xs">score: {s.score ?? "-"}</div>
          </div>
        ))}
      </div>
    </main>
  );
}

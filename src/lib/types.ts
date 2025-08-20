// Centralized TypeScript types reflecting backend models (api/app/models.py)

export type ID = string;

// Events
export interface Event {
  id: ID;
  title: string;
  description?: string | null;
  startsAt: string; // ISO string from API
  endsAt: string;   // ISO string from API
  organizerId: string;
}

export interface EventCreateInput {
  title: string;
  description?: string | null;
  startsAt: string | Date; // allow Date in UI; will be serialized to ISO
  endsAt: string | Date;
  organizerId: string;
}

// Teams
export interface Team {
  id: ID;
  name: string;
  description?: string | null;
  ownerId: string;
  createdAt: string; // ISO
}

export interface TeamCreateInput {
  name: string;
  description?: string | null;
  ownerId: string;
}

export type TeamRole = "owner" | "member";
export interface JoinTeamInput {
  userId: string;
  role: TeamRole;
}

// Problems
export interface Problem {
  id: ID;
  eventId: ID;
  title: string;
  description?: string | null;
  tags: string[];
  maxScore?: number | null;
  createdAt: string; // ISO
}

export interface ProblemCreateInput {
  eventId: ID;
  title: string;
  description?: string | null;
  tags?: string[];
  maxScore?: number;
}

// Registrations
export type RegistrationRole = "participant" | "mentor" | "judge";
export interface Registration {
  id: ID;
  eventId: ID;
  userId: ID;
  teamId?: ID | null;
  role: RegistrationRole;
  createdAt: string; // ISO
}

export interface RegistrationCreateInput {
  userId: ID;
  teamId?: ID;
  role?: RegistrationRole;
}

// Submissions
export interface Submission {
  id: ID;
  eventId: ID;
  teamId: ID;
  problemId: ID;
  artifactUrl: string;
  notes?: string | null;
  createdAt: string; // ISO
  score?: number | null;
  judgedBy?: string | null;
}

export interface SubmissionCreateInput {
  eventId: ID;
  teamId: ID;
  problemId: ID;
  artifactUrl: string;
  notes?: string;
}

export interface ScoreUpdateInput {
  score: number; // >= 0
  judgedBy: string;
}

// Health (unknown shape from API). Use unknown for safety.
export type Health = unknown;
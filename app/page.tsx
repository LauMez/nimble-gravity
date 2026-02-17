"use client";

import { useState } from "react";
import { getCandidateByEmail, type Candidate } from "@/services/api";
import JobPositionList from "@/components/JobPositionList";

export default function Home() {
  const [email, setEmail] = useState("");
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleFetchCandidate(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError("");
    setCandidate(null);

    try {
      const data = await getCandidateByEmail(email.trim());
      setCandidate(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch candidate.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Nimble Gravity</h1>
      <p className="mb-8 text-zinc-500">Job Application</p>

      <form onSubmit={handleFetchCandidate} className="mb-10">
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Enter your email to get started
        </label>
        <div className="flex gap-3">
          <input
            id="email"
            type="email"
            placeholder="person@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {loading ? "Loading..." : "Continue"}
          </button>
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </form>

      {candidate && (
        <div>
          <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
            Welcome, <span className="font-medium">{candidate.firstName} {candidate.lastName}</span>
          </p>

          <h2 className="mb-4 text-xl font-semibold">Open Positions</h2>
          <JobPositionList uuid={candidate.uuid} candidateId={candidate.candidateId} applicationId={candidate.applicationId} />
        </div>
      )}
    </div>
  );
}

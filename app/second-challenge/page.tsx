"use client";

import { useState } from "react";
import { getSecondChallenge, type SecondChallengeResponse } from "@/services/api";
import ChallengeResponse from "@/components/ChallengeResponse";
import ChallengeSubmitForm from "@/components/ChallengeSubmitForm";

export default function SecondChallenge() {
  const [email, setEmail] = useState("");
  const [challengeData, setChallengeData] = useState<SecondChallengeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleStartChallenge(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError("");
    setChallengeData(null);

    try {
      const data = await getSecondChallenge(email.trim());
      setChallengeData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to start challenge.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Nimble Gravity</h1>
      <p className="mb-8 text-zinc-500">Second Challenge — SQL Query</p>

      <form onSubmit={handleStartChallenge} className="mb-10">
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Enter your email to start the challenge
        </label>
        <div className="flex gap-3">
          <input
            id="email"
            type="email"
            placeholder="person@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading || !!challengeData}
            className="flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800"
          />
          <button
            type="submit"
            disabled={loading || !!challengeData}
            className="rounded-md bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {loading ? "Loading..." : "Start Challenge"}
          </button>
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </form>

      {challengeData && (
        <div className="flex flex-col gap-6">
          <ChallengeResponse data={challengeData} />
          <ChallengeSubmitForm applicationId={challengeData.applicationId} />
        </div>
      )}
    </div>
  );
}

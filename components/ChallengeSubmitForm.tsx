"use client";

import { useState } from "react";
import { submitSecondChallenge } from "@/services/api";

interface ChallengeSubmitFormProps {
  applicationId: string;
}

export default function ChallengeSubmitForm({ applicationId }: ChallengeSubmitFormProps) {
  const [pastebinUrl, setPastebinUrl] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!pastebinUrl.trim()) {
      setStatus("error");
      setErrorMsg("Please enter a Pastebin URL.");
      return;
    }

    if (!answer.trim()) {
      setStatus("error");
      setErrorMsg("Please enter the numeric answer.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      await submitSecondChallenge({
        applicationId,
        pastebinUrl: pastebinUrl.trim(),
        answer: Number(answer.trim()),
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-700">
      <h2 className="mb-4 text-xl font-semibold">Submit Answer</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="applicationId" className="mb-1 block text-sm font-medium">
            Application ID
          </label>
          <input
            id="applicationId"
            type="text"
            value={applicationId}
            disabled
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm opacity-60 dark:border-zinc-600 dark:bg-zinc-800"
          />
        </div>

        <div>
          <label htmlFor="pastebinUrl" className="mb-1 block text-sm font-medium">
            Pastebin URL
          </label>
          <input
            id="pastebinUrl"
            type="url"
            placeholder="https://pastebin.com/xxxxxxxx"
            value={pastebinUrl}
            onChange={(e) => setPastebinUrl(e.target.value)}
            disabled={status === "loading" || status === "success"}
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800"
          />
        </div>

        <div>
          <label htmlFor="answer" className="mb-1 block text-sm font-medium">
            Answer (numeric)
          </label>
          <input
            id="answer"
            type="number"
            placeholder="12345"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={status === "loading" || status === "success"}
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="rounded-md bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          {status === "loading" ? "Submitting..." : status === "success" ? "Submitted" : "Submit Answer"}
        </button>

        {status === "error" && (
          <p className="text-sm text-red-600 dark:text-red-400">{errorMsg}</p>
        )}
        {status === "success" && (
          <p className="text-sm text-green-600 dark:text-green-400">
            Challenge submitted successfully!
          </p>
        )}
      </form>
    </div>
  );
}

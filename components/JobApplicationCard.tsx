"use client";

import { useState } from "react";
import { applyToJobPosition } from "@/services/api";

interface JobApplicationCardProps {
  jobId: string;
  title: string;
  uuid: string;
  candidateId: string;
  applicationId: string;
}

export default function JobApplicationCard({
  jobId,
  title,
  uuid,
  candidateId,
  applicationId,
}: JobApplicationCardProps) {
  const [repoUrl, setRepoUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit() {
    if (!repoUrl.trim()) {
      setStatus("error");
      setErrorMsg("Please enter a GitHub repository URL.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      await applyToJobPosition({ uuid, jobId, candidateId, repoUrl: repoUrl.trim(), applicationId });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <li className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-700">
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="url"
          placeholder="https://github.com/user/repo"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          disabled={status === "loading" || status === "success"}
          className="flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800"
        />
        <button
          onClick={handleSubmit}
          disabled={status === "loading" || status === "success"}
          className="rounded-md bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          {status === "loading" ? "Submitting..." : status === "success" ? "Submitted" : "Submit"}
        </button>
      </div>

      {status === "error" && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">{errorMsg}</p>
      )}
      {status === "success" && (
        <p className="mt-2 text-sm text-green-600 dark:text-green-400">
          Application submitted
        </p>
      )}
    </li>
  );
}

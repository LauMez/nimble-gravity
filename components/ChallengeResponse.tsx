"use client";

import type { SecondChallengeResponse } from "@/services/api";

interface ChallengeResponseProps {
  data: SecondChallengeResponse;
}

export default function ChallengeResponse({ data }: ChallengeResponseProps) {
  return (
    <div className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-700">
      <h2 className="mb-4 text-xl font-semibold">Challenge Details</h2>
      <pre className="overflow-x-auto whitespace-pre-wrap rounded-md bg-zinc-100 p-4 text-sm dark:bg-zinc-800">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

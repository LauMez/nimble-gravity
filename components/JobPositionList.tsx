"use client";

import { useEffect, useState } from "react";
import { getJobPositions, type JobPosition } from "@/services/api";
import JobApplicationCard from "./JobApplicationCard";

interface JobPositionListProps {
  uuid: string;
  candidateId: string;
  applicationId: string;
}

export default function JobPositionList({ uuid, candidateId, applicationId }: JobPositionListProps) {
  const [positions, setPositions] = useState<JobPosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getJobPositions()
      .then(setPositions)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-zinc-500">Loading positions...</p>;
  if (error) return <p className="text-red-600 dark:text-red-400">Error: {error}</p>;
  if (positions.length === 0) return <p className="text-zinc-500">No open positions found.</p>;

  return (
    <ul className="flex flex-col gap-4">
      {positions.map((position) => (
        <JobApplicationCard
          key={position.id}
          jobId={position.id}
          title={position.title}
          uuid={uuid}
          candidateId={candidateId}
          applicationId={applicationId}
        />
      ))}
    </ul>
  );
}

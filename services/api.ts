const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

export interface Candidate {
  uuid: string;
  candidateId: string;
  applicationId: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface JobPosition {
  id: string;
  title: string;
}

export interface JobApplicationPayload {
  uuid: string;
  jobId: string;
  candidateId: string;
  repoUrl: string;
  applicationId: string;
}

export async function getCandidateByEmail(
  email: string
): Promise<Candidate> {
  const res = await fetch(
    `${BASE_URL}/api/candidate/get-by-email?email=${encodeURIComponent(email)}`
  );

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Failed to fetch candidate (${res.status})`);
  }

  return res.json();
}

export async function getJobPositions(): Promise<JobPosition[]> {
  const res = await fetch(`${BASE_URL}/api/jobs/get-list`);

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Failed to fetch jobs (${res.status})`);
  }

  return res.json();
}

export async function applyToJobPosition(payload: JobApplicationPayload): Promise<void> {
  const res = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Failed to apply (${res.status})`);
  }
}

export interface SecondChallengeResponse {
  applicationId: string;
  [key: string]: unknown;
}

export interface SecondChallengePayload {
  applicationId: string;
  pastebinUrl: string;
  answer: number;
}

export async function getSecondChallenge(
  email: string
): Promise<SecondChallengeResponse> {
  const res = await fetch(
    `${BASE_URL}/api/candidate/get-second-challenge?email=${encodeURIComponent(email)}`
  );

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Failed to fetch challenge (${res.status})`);
  }

  return res.json();
}

export async function submitSecondChallenge(
  payload: SecondChallengePayload
): Promise<{ ok: boolean }> {
  const res = await fetch(`${BASE_URL}/api/candidate/submit-second-challenge`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Failed to submit challenge (${res.status})`);
  }

  return res.json();
}

const API_BASE_URL = "http://localhost:8080/api";

export async function loginUser(data) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
}

export async function registerUser(data) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Registration failed");
  }

  return response.json();
}

export async function submitApplicantProfile(data) {
  const response = await fetch(`${API_BASE_URL}/applicant/profile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to submit applicant profile");
  }

  return response.json();
}

export async function getBookmarkedJobs() {
  const response = await fetch(`${API_BASE_URL}/jobs/bookmarked`);

  if (!response.ok) {
    throw new Error("Failed to fetch bookmarked jobs");
  }

  return response.json();
}

export async function bookmarkJob(jobId) {
  const response = await fetch(`${API_BASE_URL}/jobs/${jobId}/bookmark`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to bookmark job");
  }

  return response.json();
}
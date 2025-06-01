"use server";

import { auth, signOut } from "@/auth";
import { Octokit } from "octokit";

export async function getRepoList() {
  const session = await auth();

  if (!session) {
    throw new Error("Unauthorized");
  }

  console.log(session?.accessToken);

  const octokit = new Octokit({
    auth: session.accessToken,
  });

  try {
    const response = await octokit.request("GET /user/repos", {
      visibility: "all",
      affiliation: "owner,collaborator,organization_member",
      per_page: 100,
    });

    return response.data.map((repo) => ({
      id: repo.id,
      name: repo.name,
      createdAt: repo.created_at,
      lastUpdatedAt: repo.updated_at,
      url: repo.url,
      description: repo.description,
      private: repo.private,
    }));
  } catch (error) {
    console.error("Error fetching repositories:", error);
    throw new Error("Failed to fetch repositories");
  }
}

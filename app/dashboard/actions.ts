"use server";

import { auth } from "@/auth";
import { Octokit } from "octokit";
import { Repo } from "./columns";
import { revalidatePath } from "next/cache";

export async function getRepoList() {
  const session = await auth();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const octokit = new Octokit({
    auth: session.accessToken,
  });

  try {
    const response = await octokit.request("GET /user/repos", {
      visibility: "all",
      affiliation: "owner",
      per_page: 100,
    });

    return response.data.map(
      (repo) =>
        ({
          id: repo.id,
          name: repo.name,
          createdAt: repo.created_at,
          updatedAt: repo.updated_at,
          url: repo.url,
          description: repo.description || "No description provided",
          isPrivate: repo.private,
          owner: repo.owner.login,
        } as Repo)
    );
  } catch (error) {
    console.error("Error fetching repositories:", error);
    throw new Error("Failed to fetch repositories");
  }
}

export async function deleteRepos(repos: Repo[]) {
  const session = await auth();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const octokit = new Octokit({
    auth: session.accessToken,
  });

  try {
    for (const repo of repos) {
      await octokit.rest.repos.delete({
        owner: repo.owner,
        repo: repo.name,
      });
    }
    revalidatePath("/dashboard");
    return { success: true, message: "Repositories deleted successfully" };
  } catch (error) {
    console.error("Error deleting repositories:", error);
    throw new Error("Failed to delete repositories");
  }
}

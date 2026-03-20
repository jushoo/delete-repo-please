"use server";

import { auth } from "@/auth";
import { Octokit } from "octokit";
import { Repo } from "./columns";
import { revalidatePath, revalidateTag } from "next/cache";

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
    revalidateTag("repos");
    return { success: true, message: "Repositories deleted successfully" };
  } catch (error) {
    console.error("Error deleting repositories:", error);
    throw new Error("Failed to delete repositories");
  }
}

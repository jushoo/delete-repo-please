import { auth } from "@/auth";
import { Octokit } from "octokit";

export async function GET() {
  const session = await auth();

  if (!session) {
    throw new Error("Unauthorized");
  }

  const octokit = new Octokit({
    auth: session.accessToken,
  });

  const response = await octokit.request("GET /user/repos", {
    visibility: "all",
    affiliation: "owner",
    per_page: 100,
  });

  return Response.json(
    response.data.map((repo) => ({
      id: repo.id,
      name: repo.name,
      createdAt: repo.created_at,
      lastUpdatedAt: repo.updated_at,
      url: repo.url,
      description: repo.description,
      private: repo.private,
    }))
  );
}

import { Button } from "@/components/ui/button";
import { auth, signOut } from "@/auth";
import { deleteRepos } from "./actions";
import { redirect } from "next/navigation";
import { columns, type Repo } from "./columns";
import { DataTable } from "./data-table";
import { Octokit } from "octokit";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    return redirect("/"); // Redirect to home if not authenticated
  }

  const octokit = new Octokit({
    auth: session.accessToken,
  });

  let repoData: Repo[] = [];
  try {
    const response = await octokit.request("GET /user/repos", {
      visibility: "all",
      affiliation: "owner",
      per_page: 100,
    });

    repoData = response.data.map(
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

  return (
    <div className="flex flex-col gap-4 h-full w-full items-center justify-center">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <form
        action={async () => {
          "use server";
          await signOut({
            redirect: true,
            redirectTo: "/",
          });
        }}
      >
        <Button type="submit">Logout</Button>
      </form>

      <DataTable columns={columns} data={repoData} deleteAction={deleteRepos} />
    </div>
  );
}

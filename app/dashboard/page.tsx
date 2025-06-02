import { Button } from "@/components/ui/button";
import { auth, signOut } from "@/auth";
import { getRepoList } from "./actions";
import { redirect } from "next/navigation";
import { columns, Repo } from "./columns";
import { DataTable } from "./data-table";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    return redirect("/"); // Redirect to home if not authenticated
  }

  const repoData = await getRepoList();

  const repos = repoData.map(
    (repo) =>
      ({
        id: repo.id,
        name: repo.name,
        isPrivate: repo.private,
        description: repo.description || "No description provided",
        createdAt: new Date(repo.createdAt!).toLocaleDateString(),
        updatedAt: new Date(repo.lastUpdatedAt!).toLocaleDateString(),
      } as Repo)
  );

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
      <DataTable columns={columns} data={repos} />
    </div>
  );
}

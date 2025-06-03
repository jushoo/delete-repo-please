import { Button } from "@/components/ui/button";
import { auth, signOut } from "@/auth";
import { deleteRepos, getRepoList } from "./actions";
import { redirect } from "next/navigation";
import { columns, Repo } from "./columns";
import { DataTable } from "./data-table";

// const res = await fetch("http://localhost:3000/api/repos");
// const data = await res.json();
// console.log("Data fetched:", data);

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    return redirect("/"); // Redirect to home if not authenticated
  }

  const repoData = await getRepoList();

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

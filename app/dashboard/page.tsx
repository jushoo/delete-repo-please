import { Button } from "@/components/ui/button";
import { auth, signOut } from "@/auth";
import { getRepoList } from "./actions";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    return redirect("/"); // Redirect to home if not authenticated
  }

  const repos = await getRepoList();
  console.log("🚀 ~ DashboardPage ~ repos:", repos.length);

  return (
    <div className="flex h-full w-full items-center justify-center">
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
    </div>
  );
}

import { auth, signIn } from "@/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();

  if (session) {
    return redirect("/dashboard");
  }

  return (
    <div className="flex min-h-svh justify-center">
      <Card className="flex h-full w-full max-w-md items-center justify-center p-8 mt-24">
        <CardHeader className="text-center w-full">
          <CardTitle className="text-2xl font-bold mb-4">
            Delete Repo Please.
          </CardTitle>
          <CardDescription className="mb-6">
            Sign in with your GitHub account to access your repositories.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <form
            action={async () => {
              "use server";
              await signIn("github");
            }}
          >
            <Button type="submit">Login with Github</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

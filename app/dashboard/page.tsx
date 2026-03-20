import { Button } from "@/components/ui/button";
import { auth, signOut } from "@/auth";
import { deleteRepos } from "./actions";
import { redirect } from "next/navigation";
import { columns, type Repo } from "./columns";
import { DataTable } from "./data-table";
import { Octokit } from "octokit";
import { Suspense } from "react";
import { SkeletonTable } from "@/components/skeleton-table";

interface PageProps {
  searchParams: Promise<{
    page?: string;
    per_page?: string;
  }>;
}

const DEFAULT_PER_PAGE = 20;
const VALID_PER_PAGE_OPTIONS = [10, 20, 50, 100];

export default async function DashboardPage({ searchParams }: PageProps) {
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

      <Suspense fallback={<SkeletonTable />}>
        <RepoTable searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function RepoTable({ searchParams }: PageProps) {
  const session = await auth();

  if (!session) {
    return redirect("/");
  }

  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10));
  const perPageParam = parseInt(params.per_page || String(DEFAULT_PER_PAGE), 10);
  const perPage = VALID_PER_PAGE_OPTIONS.includes(perPageParam)
    ? perPageParam
    : DEFAULT_PER_PAGE;

  const octokit = new Octokit({
    auth: session.accessToken,
  });

  let repoData: Repo[] = [];
  let totalPages = 0;

  try {
    // Fetch repos for current page
    const response = await octokit.request("GET /user/repos", {
      visibility: "all",
      affiliation: "owner",
      per_page: perPage,
      page: page,
      request: {
        fetch: (url: string, options: RequestInit) =>
          fetch(url, {
            ...options,
            next: { tags: ["repos"], revalidate: 60 },
          }),
      },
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

    const linkHeader = response.headers.link;

    if (linkHeader) {
      const lastMatch = linkHeader.match(/[?&]page=(\d+)[^>]*>;\s*rel="last"/i);

      if (lastMatch) {
        totalPages = parseInt(lastMatch[1], 10);
      } else {
        // No last link means we're on the last page, check for prev
        const prevMatch = linkHeader.match(/[?&]page=(\d+)[^>]*>;\s*rel="prev"/i);
        if (prevMatch) {
          totalPages = parseInt(prevMatch[1], 10) + 1;
        }
      }
    }

    // If no Link header, we only have one page
    if (totalPages === 0) {
      totalPages = 1;
    }
  } catch (error) {
    console.error("Error fetching repositories:", error);
    throw new Error("Failed to fetch repositories");
  }

  return (
    <DataTable
      columns={columns}
      data={repoData}
      deleteAction={deleteRepos}
      currentPage={page}
      totalPages={totalPages}
      perPage={perPage}
      perPageOptions={VALID_PER_PAGE_OPTIONS}
    />
  );
}

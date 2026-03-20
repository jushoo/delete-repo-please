import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonTable() {
  return (
    <div className="flex flex-col gap-2 w-full max-w-4xl">
      <div className="min-w-4xl flex items-end justify-between">
        <div className="flex gap-2">
          <Skeleton className="h-9 w-20" />
        </div>
        <Skeleton className="h-9 w-24" />
      </div>
      <div className="rounded-md border min-w-4xl">
        <div className="w-full space-y-0">
          <div className="flex gap-4 p-4 border-b">
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-4 w-32 flex-1" />
            <Skeleton className="h-4 w-48 flex-1" />
            <Skeleton className="h-4 w-20" />
          </div>
          
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-4 p-4 border-b last:border-0">
              <Skeleton className="h-4 w-8" />
              <Skeleton className="h-4 w-32 flex-1" />
              <Skeleton className="h-4 w-48 flex-1" />
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center space-x-2 py-4">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-9" />
        <Skeleton className="h-9 w-9" />
        <Skeleton className="h-9 w-9" />
        <Skeleton className="h-9 w-24" />
      </div>
    </div>
  );
}

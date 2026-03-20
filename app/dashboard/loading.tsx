import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-4 h-full w-full items-center justify-center">
      <Skeleton className="h-8 w-48" />
      
      <Skeleton className="h-10 w-24" />

      <div className="w-full max-w-4xl space-y-3">
        <div className="flex gap-4 pb-4 border-b">
          <Skeleton className="h-4 w-8" />
          <Skeleton className="h-4 w-32 flex-1" />
          <Skeleton className="h-4 w-48 flex-1" />
          <Skeleton className="h-4 w-20" />
        </div>
        
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4 py-3">
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-4 w-32 flex-1" />
            <Skeleton className="h-4 w-48 flex-1" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";

export default function LoginLoading() {
  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <div className="mb-8 text-center">
        <Skeleton className="mx-auto h-8 w-24" />
        <Skeleton className="mx-auto mt-2 h-4 w-28" />
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-10" />
          <Skeleton className="h-9 w-full" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-9 w-full" />
        </div>
        <Skeleton className="mt-1 h-10 w-full" />
        <Skeleton className="mx-auto h-4 w-40" />
      </div>
    </div>
  );
}

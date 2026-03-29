import { Skeleton } from "@/components/ui/skeleton";

export default function ForgotPasswordLoading() {
  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <div className="mb-8 text-center">
        <Skeleton className="mx-auto h-8 w-44" />
        <Skeleton className="mx-auto mt-2 h-4 w-56" />
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-10" />
          <Skeleton className="h-9 w-full" />
        </div>
        <Skeleton className="mt-1 h-10 w-full" />
        <Skeleton className="mx-auto h-4 w-36" />
      </div>
    </div>
  );
}

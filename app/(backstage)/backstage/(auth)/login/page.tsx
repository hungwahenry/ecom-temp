import { redirect } from "next/navigation";
import { getSession } from "@/features/auth/service";
import { LoginForm } from "@/features/auth/components/login-form";

export default async function BackstageLoginPage() {
  const user = await getSession();
  if (user) redirect("/backstage");

  return (
    <main className="flex min-h-screen items-center justify-center">
      <LoginForm />
    </main>
  );
}

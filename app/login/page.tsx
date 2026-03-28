import { redirect } from "next/navigation";
import { getSession } from "@/features/auth/service";
import { LoginForm } from "@/features/auth/components/login-form";

export default async function LoginPage() {
  const user = await getSession();

  if (user) redirect("/");

  return (
    <main className="flex min-h-screen items-center justify-center">
      <LoginForm />
    </main>
  );
}

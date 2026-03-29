"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordAction } from "../actions";

export function ForgotPasswordForm() {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const result = await forgotPasswordAction(new FormData(e.currentTarget));
    if (!result.success) {
      toast.error(result.error ?? "Something went wrong.");
      setPending(false);
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-2xl dark:bg-zinc-800">
          ✉️
        </div>
        <h2 className="text-lg font-bold">Check your email</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          If an account exists for that address, you&apos;ll receive a password reset link shortly.
        </p>
        <Link href="/account/login" className="text-sm font-semibold text-black underline dark:text-white">
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="you@example.com" required autoComplete="email" />
      </div>
      <Button type="submit" disabled={pending} className="mt-1 w-full py-5 text-sm font-bold uppercase tracking-widest">
        {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Send Reset Link
      </Button>
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Remember it?{" "}
        <Link href="/account/login" className="font-semibold text-black hover:underline dark:text-white">
          Sign in
        </Link>
      </p>
    </form>
  );
}

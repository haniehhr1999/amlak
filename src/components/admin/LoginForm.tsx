"use client";

import { useState } from "react";
import { loginAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function LoginForm({ next }: { next: string }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    fd.set("next", next);
    const res = await loginAction(fd);
    if (res?.ok === false) setError(res.error);
    setPending(false);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        name="email"
        label="ایمیل"
        type="email"
        defaultValue="admin@amlak.ir"
        required
        dir="ltr"
        className="text-left"
      />
      <Input name="password" label="رمز عبور" type="password" required dir="ltr" className="text-left" />
      {error && <p className="text-sm text-danger">{error}</p>}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "..." : "ورود"}
      </Button>
    </form>
  );
}
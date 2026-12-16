"use client";

import { useState } from "react";
import { createInquiry } from "@/app/actions/inquiries";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export function LeadCaptureForm({
  propertyId,
  type = "INFO",
}: {
  propertyId?: string;
  type?: string;
}) {
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await createInquiry(fd);
    setPending(false);
    if (res.ok) {
      setOk(true);
      e.currentTarget.reset();
    } else {
      setError(res.error ?? "خطا در ارسال");
    }
  }

  if (ok) {
    return (
      <p className="rounded-xl bg-success/10 p-4 text-sm text-success">
        پیام شما ثبت شد. به زودی تماس می‌گیریم.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="propertyId" value={propertyId ?? ""} />
      <input type="hidden" name="type" value={type} />
      <Input name="name" label="نام" required />
      <Input name="phone" label="موبایل" required dir="ltr" className="text-left" />
      <Input name="email" label="ایمیل (اختیاری)" type="email" dir="ltr" className="text-left" />
      <Textarea name="message" label="پیام" required placeholder="سوال یا درخواست شما..." />
      {error && <p className="text-sm text-danger">{error}</p>}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "در حال ارسال..." : "ارسال درخواست"}
      </Button>
    </form>
  );
}
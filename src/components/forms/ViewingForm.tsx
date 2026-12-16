"use client";

import { useState } from "react";
import { scheduleViewing } from "@/app/actions/viewings";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export function ViewingForm({ propertyId }: { propertyId: string }) {
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const res = await scheduleViewing(new FormData(e.currentTarget));
    setPending(false);
    if (res.ok) {
      setOk(true);
    } else {
      setError(res.error ?? "خطا");
    }
  }

  if (ok) {
    return (
      <p className="text-sm text-success">زمان بازدید ثبت شد. برای تأیید نهایی تماس می‌گیریم.</p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="propertyId" value={propertyId} />
      <Input name="name" label="نام" required />
      <Input name="phone" label="موبایل" required dir="ltr" className="text-left" />
      <Input name="scheduledAt" label="تاریخ و ساعت پیشنهادی" type="datetime-local" required dir="ltr" className="text-left" />
      <Textarea name="notes" label="توضیح (اختیاری)" />
      {error && <p className="text-sm text-danger">{error}</p>}
      <Button type="submit" variant="accent" disabled={pending} className="w-full">
        رزرو بازدید
      </Button>
    </form>
  );
}
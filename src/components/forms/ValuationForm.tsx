"use client";

import { useState } from "react";
import { submitValuation } from "@/app/actions/valuation";
import { PROPERTY_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

export function ValuationForm() {
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const res = await submitValuation(new FormData(e.currentTarget));
    setPending(false);
    if (res.ok) setOk(true);
    else setError(res.error ?? "خطا");
  }

  if (ok) {
    return (
      <p className="rounded-xl bg-success/10 p-6 text-success">
        درخواست شما ثبت شد. کارشناس آملک ظرف ۲۴ ساعت تماس می‌گیرد.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Input name="name" label="نام" required className="sm:col-span-2" />
      <Input name="phone" label="موبایل" required dir="ltr" className="text-left sm:col-span-2" />
      <Input name="city" label="شهر" defaultValue="تهران" required />
      <Input name="district" label="منطقه / محله" required />
      <Select name="propertyType" label="نوع ملک" required>
        {Object.entries(PROPERTY_TYPES).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </Select>
      <Input name="area" label="متراژ" type="number" required />
      <Input name="rooms" label="تعداد خواب" type="number" />
      <Input name="yearBuilt" label="سال ساخت" type="number" />
      <Textarea name="notes" label="توضیحات" className="sm:col-span-2" />
      {error && <p className="text-sm text-danger sm:col-span-2">{error}</p>}
      <Button type="submit" disabled={pending} className="sm:col-span-2">
        ارسال درخواست کارشناسی
      </Button>
    </form>
  );
}
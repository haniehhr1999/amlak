"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { DEAL_TYPES, PROPERTY_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";

export function HeroSearch() {
  const router = useRouter();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    fd.forEach((v, k) => {
      if (typeof v === "string" && v) params.set(k, v);
    });
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <form
      onSubmit={submit}
      className="mt-8 grid gap-3 rounded-2xl bg-surface/95 p-4 shadow-xl backdrop-blur sm:grid-cols-2 lg:grid-cols-5"
    >
      <Select name="dealType" label="معامله">
        <option value="">همه</option>
        {Object.entries(DEAL_TYPES).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </Select>
      <Select name="propertyType" label="نوع ملک">
        <option value="">همه</option>
        {Object.entries(PROPERTY_TYPES).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </Select>
      <Input name="district" label="منطقه" placeholder="مثلاً سعادت‌آباد" />
      <Input name="minPrice" label="حداقل بودجه" type="number" placeholder="تومان" />
      <div className="flex items-end sm:col-span-2 lg:col-span-1">
        <Button type="submit" size="lg" className="w-full">
          <Search className="h-4 w-4" />
          جستجو
        </Button>
      </div>
    </form>
  );
}
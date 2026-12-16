"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { AMENITY_OPTIONS, DEAL_TYPES, PROPERTY_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

export function PropertyFilters({ cities }: { cities: string[] }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [amenities, setAmenities] = useState<string[]>(() => {
    const a = sp.get("amenities");
    return a ? a.split(",") : [];
  });

  const apply = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const params = new URLSearchParams();
      fd.forEach((v, k) => {
        if (typeof v === "string" && v.trim()) params.set(k, v.trim());
      });
      if (amenities.length) params.set("amenities", amenities.join(","));
      router.push(`/properties?${params.toString()}`);
    },
    [amenities, router]
  );

  const toggleAmenity = (a: string) => {
    setAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );
  };

  return (
    <form onSubmit={apply} className="space-y-4 rounded-2xl border border-border bg-surface p-5">
      <Input name="q" label="جستجو" defaultValue={sp.get("q") ?? ""} placeholder="عنوان، محله، کد..." />
      <div className="grid gap-3 sm:grid-cols-2">
        <Select name="dealType" label="نوع معامله" defaultValue={sp.get("dealType") ?? ""}>
          <option value="">همه</option>
          {Object.entries(DEAL_TYPES).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </Select>
        <Select name="propertyType" label="نوع ملک" defaultValue={sp.get("propertyType") ?? ""}>
          <option value="">همه</option>
          {Object.entries(PROPERTY_TYPES).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </Select>
        <Select name="city" label="شهر" defaultValue={sp.get("city") ?? ""}>
          <option value="">همه</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Input name="district" label="منطقه / محله" defaultValue={sp.get("district") ?? ""} />
        <Select name="ownershipSource" label="منبع" defaultValue={sp.get("ownershipSource") ?? ""}>
          <option value="">همه</option>
          <option value="AGENCY">فایل بازار</option>
          <option value="OWNED">ملک آملک</option>
        </Select>
        <Select name="rooms" label="حداقل اتاق" defaultValue={sp.get("rooms") ?? ""}>
          <option value="">—</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={String(n)}>
              {n}+
            </option>
          ))}
        </Select>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="minPrice" label="حداقل قیمت / اجاره" type="number" defaultValue={sp.get("minPrice") ?? ""} />
        <Input name="maxPrice" label="حداکثر قیمت / اجاره" type="number" defaultValue={sp.get("maxPrice") ?? ""} />
        <Input name="minMortgage" label="حداقل رهن" type="number" defaultValue={sp.get("minMortgage") ?? ""} />
        <Input name="maxMortgage" label="حداکثر رهن" type="number" defaultValue={sp.get("maxMortgage") ?? ""} />
        <Input name="minArea" label="حداقل متراژ" type="number" defaultValue={sp.get("minArea") ?? ""} />
        <Input name="maxArea" label="حداکثر متراژ" type="number" defaultValue={sp.get("maxArea") ?? ""} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="featured"
          value="true"
          defaultChecked={sp.get("featured") === "true"}
          className="rounded border-border"
        />
        فقط آگهی‌های ویژه
      </label>
      <div>
        <p className="mb-2 text-sm font-medium">امکانات</p>
        <div className="flex max-h-36 flex-wrap gap-2 overflow-y-auto">
          {AMENITY_OPTIONS.slice(0, 14).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => toggleAmenity(a)}
              className={`rounded-full px-3 py-1 text-xs transition ${
                amenities.includes(a)
                  ? "bg-primary text-white"
                  : "bg-background text-muted hover:bg-primary/10"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          اعمال فیلتر
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/properties")}
        >
          پاک کردن
        </Button>
      </div>
    </form>
  );
}
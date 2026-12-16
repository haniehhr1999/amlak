"use client";

import { useState } from "react";
import { saveProperty } from "@/app/actions/admin";
import { DEAL_TYPES, PROPERTY_STATUS, PROPERTY_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import type { Property } from "@prisma/client";

export function PropertyForm({ property }: { property?: Property }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setMessage("");
    try {
      await saveProperty(new FormData(e.currentTarget));
      setMessage("ذخیره شد");
    } catch {
      setMessage("خطا در ذخیره");
    }
    setPending(false);
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-3xl gap-4 sm:grid-cols-2">
      {property?.id && <input type="hidden" name="id" value={property.id} />}
      <Input name="title" label="عنوان" defaultValue={property?.title} required className="sm:col-span-2" />
      <Input name="slug" label="اسلاگ (اختیاری)" defaultValue={property?.slug} className="sm:col-span-2" />
      <Textarea name="description" label="توضیحات" defaultValue={property?.description} required className="sm:col-span-2" />
      <Select name="dealType" label="معامله" defaultValue={property?.dealType ?? "SALE"}>
        {Object.entries(DEAL_TYPES).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </Select>
      <Select name="propertyType" label="نوع ملک" defaultValue={property?.propertyType ?? "APARTMENT"}>
        {Object.entries(PROPERTY_TYPES).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </Select>
      <Select name="status" label="وضعیت" defaultValue={property?.status ?? "ACTIVE"}>
        {Object.entries(PROPERTY_STATUS).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </Select>
      <Select name="ownershipSource" label="منبع" defaultValue={property?.ownershipSource ?? "AGENCY"}>
        <option value="AGENCY">فایل بازار</option>
        <option value="OWNED">ملک آملک</option>
      </Select>
      <Input name="price" label="قیمت فروش" type="number" defaultValue={property?.price ?? ""} />
      <Input name="rentPrice" label="اجاره" type="number" defaultValue={property?.rentPrice ?? ""} />
      <Input name="mortgagePrice" label="رهن" type="number" defaultValue={property?.mortgagePrice ?? ""} />
      <Input name="area" label="متراژ" type="number" defaultValue={property?.area} required />
      <Input name="rooms" label="خواب" type="number" defaultValue={property?.rooms ?? 0} />
      <Input name="bathrooms" label="سرویس" type="number" defaultValue={property?.bathrooms ?? 1} />
      <Input name="city" label="شهر" defaultValue={property?.city ?? "تهران"} />
      <Input name="district" label="منطقه" defaultValue={property?.district} required />
      <Input name="coverImage" label="تصویر کاور (URL)" defaultValue={property?.coverImage} required className="sm:col-span-2" />
      <Input name="images" label="گالری JSON" defaultValue={property?.images ?? "[]"} className="sm:col-span-2" />
      <Input name="amenities" label="امکانات JSON" defaultValue={property?.amenities ?? "[]"} className="sm:col-span-2" />
      <Input name="lat" label="عرض جغرافیایی" type="number" step="any" defaultValue={property?.lat ?? ""} />
      <Input name="lng" label="طول جغرافیایی" type="number" step="any" defaultValue={property?.lng ?? ""} />
      <label className="flex items-center gap-2 sm:col-span-2">
        <input type="checkbox" name="featured" defaultChecked={property?.featured} />
        <span className="text-sm">ویژه</span>
      </label>
      {message && <p className="text-sm text-primary sm:col-span-2">{message}</p>}
      <Button type="submit" disabled={pending} className="sm:col-span-2">
        ذخیره
      </Button>
    </form>
  );
}
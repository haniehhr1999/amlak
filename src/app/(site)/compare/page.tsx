import { ComparePageClient } from "@/components/property/ComparePageClient";

export const metadata = { title: "مقایسه ملک" };

export default function ComparePage() {
  return (
    <div className="container-site py-10">
      <ComparePageClient />
    </div>
  );
}
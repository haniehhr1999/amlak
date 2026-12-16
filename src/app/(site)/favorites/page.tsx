import { FavoritesClient } from "@/components/property/FavoritesClient";

export const metadata = { title: "علاقه‌مندی‌ها" };

export default function FavoritesPage() {
  return (
    <div className="container-site py-10">
      <h1 className="text-3xl font-bold text-primary">علاقه‌مندی‌ها</h1>
      <div className="mt-8">
        <FavoritesClient />
      </div>
    </div>
  );
}
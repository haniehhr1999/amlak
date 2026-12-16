import { PropertyForm } from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">ملک جدید</h1>
      <div className="mt-8">
        <PropertyForm />
      </div>
    </div>
  );
}


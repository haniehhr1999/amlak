import { ValuationForm } from "@/components/forms/ValuationForm";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "کارشناسی قیمت" };

export default function ValuationPage() {
  return (
    <div className="container-site max-w-2xl py-10">
      <h1 className="text-3xl font-bold text-primary">کارشناسی قیمت ملک</h1>
      <p className="mt-3 text-muted">
        اطلاعات ملک را وارد کنید تا بازه قیمتی منصفانه بر اساس تجربه بازار و داده‌های داخلی اعلام شود.
      </p>
      <Card className="mt-8 p-6">
        <ValuationForm />
      </Card>
    </div>
  );
}
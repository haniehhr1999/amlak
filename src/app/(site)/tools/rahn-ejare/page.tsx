import { RahnEjareCalculator } from "@/components/tools/RahnEjareCalculator";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "ماشین‌حساب رهن و اجاره" };

export default function RahnEjarePage() {
  return (
    <div className="container-site max-w-3xl py-10">
      <h1 className="text-3xl font-bold text-primary">ماشین‌حساب رهن و اجاره</h1>
      <Card className="mt-8 p-6">
        <RahnEjareCalculator />
      </Card>
    </div>
  );
}
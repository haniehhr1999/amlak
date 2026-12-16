import { CommissionCalculator } from "@/components/tools/CommissionCalculator";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "کمیسیون معامله" };

export default function CommissionPage() {
  return (
    <div className="container-site max-w-3xl py-10">
      <h1 className="text-3xl font-bold text-primary">محاسبه کمیسیون</h1>
      <Card className="mt-8 p-6">
        <CommissionCalculator />
      </Card>
    </div>
  );
}
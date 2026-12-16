"use client";

import { useMemo, useState } from "react";
import { convertDepositRent, DEFAULT_CONVERSION_RATE } from "@/lib/calculators";
import { formatToman, toFaDigits } from "@/lib/utils";
import { Input } from "@/components/ui/Input";

export function RahnEjareCalculator() {
  const [currentDeposit, setCurrentDeposit] = useState(500_000_000);
  const [currentRent, setCurrentRent] = useState(15_000_000);
  const [newDeposit, setNewDeposit] = useState(700_000_000);

  const result = useMemo(
    () =>
      convertDepositRent({
        currentDeposit,
        currentRent,
        newDeposit,
        rate: DEFAULT_CONVERSION_RATE,
      }),
    [currentDeposit, currentRent, newDeposit]
  );

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted">
        با نرخ عرفی {toFaDigits((DEFAULT_CONVERSION_RATE * 100).toFixed(0))}٪ ماهانه (هر ۱۰۰ میلیون رهن ≈ ۳
        میلیون اجاره)
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="رهن فعلی (تومان)"
          type="number"
          value={currentDeposit}
          onChange={(e) => setCurrentDeposit(Number(e.target.value))}
        />
        <Input
          label="اجاره فعلی (تومان)"
          type="number"
          value={currentRent}
          onChange={(e) => setCurrentRent(Number(e.target.value))}
        />
        <Input
          label="رهن جدید (تومان)"
          type="number"
          value={newDeposit}
          onChange={(e) => setNewDeposit(Number(e.target.value))}
        />
      </div>
      <div className="rounded-2xl bg-primary/5 p-6">
        <p className="text-lg font-bold text-primary">
          اجاره پیشنهادی جدید: {formatToman(result.newRent)}
        </p>
        <p className="mt-2 text-sm text-muted">
          معادل کل اجاره ماهانه: {formatToman(result.fullRent)}
        </p>
      </div>
    </div>
  );
}
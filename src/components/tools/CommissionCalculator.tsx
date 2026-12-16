"use client";

import { useMemo, useState } from "react";
import { rentCommission, saleCommission } from "@/lib/calculators";
import { formatToman } from "@/lib/utils";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

export function CommissionCalculator() {
  const [mode, setMode] = useState<"sale" | "rent">("sale");
  const [price, setPrice] = useState(10_000_000_000);
  const [deposit, setDeposit] = useState(500_000_000);
  const [monthlyRent, setMonthlyRent] = useState(20_000_000);

  const sale = useMemo(() => saleCommission(price), [price]);
  const rentResult = useMemo(
    () => rentCommission({ deposit, rent: monthlyRent }),
    [deposit, monthlyRent]
  );
  const totals = mode === "sale" ? sale : rentResult;

  return (
    <div className="space-y-6">
      <Select
        label="نوع معامله"
        value={mode}
        onChange={(e) => setMode(e.target.value as "sale" | "rent")}
      >
        <option value="sale">فروش</option>
        <option value="rent">اجاره / رهن</option>
      </Select>
      {mode === "sale" ? (
        <Input
          label="قیمت ملک (تومان)"
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="مبلغ رهن (تومان)"
            type="number"
            value={deposit}
            onChange={(e) => setDeposit(Number(e.target.value))}
          />
          <Input
            label="اجاره ماهانه (تومان)"
            type="number"
            value={monthlyRent}
            onChange={(e) => setMonthlyRent(Number(e.target.value))}
          />
        </div>
      )}
      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-2">
        <div>
          <p className="text-sm text-muted">سهم هر طرف (با مالیات)</p>
          <p className="text-lg font-bold text-primary">{formatToman(totals.eachSideWithVat)}</p>
        </div>
        <div>
          <p className="text-sm text-muted">جمع دو طرف</p>
          <p className="text-lg font-bold text-accent">{formatToman(totals.totalBothSides)}</p>
        </div>
      </div>
    </div>
  );
}
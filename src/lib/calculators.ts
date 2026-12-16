/** نرخ عرف بازار ایران: ۳٪ ماهانه (هر ۱ میلیون رهن ≈ ۳۰ هزار اجاره) */
export const DEFAULT_CONVERSION_RATE = 0.03;

export function rentFromDeposit(deposit: number, rate = DEFAULT_CONVERSION_RATE) {
  return deposit * rate;
}

export function depositFromRent(rent: number, rate = DEFAULT_CONVERSION_RATE) {
  return rent / rate;
}

export function convertDepositRent(params: {
  currentDeposit: number;
  currentRent: number;
  newDeposit: number;
  rate?: number;
}) {
  const rate = params.rate ?? DEFAULT_CONVERSION_RATE;
  const fullRent = params.currentRent + params.currentDeposit * rate;
  const fullDeposit = params.currentDeposit + params.currentRent / rate;
  const newRent = Math.max(
    0,
    params.currentRent + (params.currentDeposit - params.newDeposit) * rate
  );
  return { fullRent, fullDeposit, newRent, rate };
}

/** کمیسیون عرف فروش: نیم درصد از هر طرف + ۹٪ مالیات */
export function saleCommission(price: number, vat = 0.09) {
  const eachSide = price * 0.005;
  const vatAmount = eachSide * vat;
  return {
    eachSide,
    eachSideWithVat: eachSide + vatAmount,
    totalBothSides: (eachSide + vatAmount) * 2,
    vatAmount,
  };
}

/** کمیسیون عرف اجاره: یک‌چهارم اجاره معادل ماهانه از هر طرف + VAT */
export function rentCommission(params: {
  deposit: number;
  rent: number;
  rate?: number;
  vat?: number;
}) {
  const rate = params.rate ?? DEFAULT_CONVERSION_RATE;
  const vat = params.vat ?? 0.09;
  const equivalentRent = params.rent + params.deposit * rate;
  const eachSide = equivalentRent / 4;
  const vatAmount = eachSide * vat;
  return {
    equivalentRent,
    eachSide,
    eachSideWithVat: eachSide + vatAmount,
    totalBothSides: (eachSide + vatAmount) * 2,
    vatAmount,
  };
}

export function estimatePropertyValue(params: {
  area: number;
  avgPricePerMeter: number;
  yearBuilt?: number;
  elevator?: boolean;
  parking?: number;
  floor?: number;
}) {
  let value = params.area * params.avgPricePerMeter;
  const age = params.yearBuilt ? new Date().getFullYear() - params.yearBuilt : 10;
  if (age <= 5) value *= 1.08;
  else if (age <= 15) value *= 1.0;
  else if (age <= 25) value *= 0.92;
  else value *= 0.85;
  if (params.elevator) value *= 1.03;
  if ((params.parking ?? 0) > 0) value *= 1.02 + Math.min(params.parking! - 1, 2) * 0.01;
  if ((params.floor ?? 0) >= 3 && (params.floor ?? 0) <= 8) value *= 1.02;
  return Math.round(value);
}

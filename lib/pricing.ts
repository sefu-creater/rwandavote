export type EstimateInput = {
  voters: number;
  managed?: boolean;
  telephone?: boolean;
  paper?: boolean;
  nominations?: boolean;
  annual?: boolean;
};

export type EstimateResult = {
  plan: "Free trial" | "Self-administered" | "Managed election";
  voters: number;
  low: number;
  high: number;
  recurringSavings: number;
  lineItems: Array<{
    label: string;
    amount: number;
  }>;
  note: string;
};

const currencyRound = (amount: number) => Math.max(0, Math.round(amount / 5) * 5);

function selfAdminBase(voters: number) {
  if (voters <= 10) {
    return 0;
  }

  if (voters <= 500) {
    return 89 + voters * 0.18;
  }

  if (voters <= 5000) {
    return 179 + voters * 0.12;
  }

  if (voters <= 25000) {
    return 499 + voters * 0.08;
  }

  return 1499 + voters * 0.05;
}

export function calculateEstimate(input: EstimateInput): EstimateResult {
  const voters = Math.min(500000, Math.max(1, Math.round(Number(input.voters) || 1)));
  const lineItems: EstimateResult["lineItems"] = [];

  const base = selfAdminBase(voters);
  lineItems.push({
    label: voters <= 10 ? "Trial election" : "Online voting platform",
    amount: currencyRound(base)
  });

  if (input.telephone) {
    lineItems.push({
      label: "Telephone voting channel",
      amount: currencyRound(180 + voters * 0.06)
    });
  }

  if (input.paper) {
    lineItems.push({
      label: "Paper ballot handling",
      amount: currencyRound(350 + voters * 0.25)
    });
  }

  if (input.nominations) {
    lineItems.push({
      label: "Nominations workflow",
      amount: currencyRound(150 + voters * 0.04)
    });
  }

  if (input.managed) {
    lineItems.push({
      label: "Dedicated election manager",
      amount: currencyRound(1200 + voters * 0.28)
    });
  }

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const recurringSavings = input.annual && subtotal > 0 ? currencyRound(subtotal * 0.15) : 0;
  const adjusted = subtotal - recurringSavings;
  const low = currencyRound(adjusted * 0.92);
  const high = currencyRound(adjusted * 1.12);

  return {
    plan: voters <= 10 ? "Free trial" : input.managed ? "Managed election" : "Self-administered",
    voters,
    low,
    high,
    recurringSavings,
    lineItems,
    note:
      "Demo estimate only. Real pricing should be confirmed by sales because compliance, mailings, translations, and premium workflows can change the scope."
  };
}

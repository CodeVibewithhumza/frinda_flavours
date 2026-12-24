export interface CouponDefinition {
  code: string;
  discountPercent: number;
  description: string;
  excludesCombo: boolean;
}

export const COUPONS: Record<string, CouponDefinition> = {
  KRISHNA10: {
    code: "KRISHNA10",
    discountPercent: 10,
    description: "10% off on individual Coffee & Magic Masala packs",
    excludesCombo: true,
  },
};

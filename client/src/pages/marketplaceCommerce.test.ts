import { describe, expect, it } from "vitest";
import { addCartProduct, calculateCheckoutTotals, getRedeemablePoints, POINTS_REDEMPTION_STEP, SAR_PER_POINTS_STEP, setCartProductQuantity } from "./marketplaceCommerce";
import { marketplaceProducts } from "./marketplaceData";

describe("marketplace checkout calculations", () => {
  const watch = marketplaceProducts.find((product) => product.id === "xtra-watch")!;
  const headphones = marketplaceProducts.find((product) => product.id === "xtra-audio")!;

  it("redeems 55 points per riyal in whole blocks", () => {
    expect(POINTS_REDEMPTION_STEP).toBe(55);
    expect(SAR_PER_POINTS_STEP).toBe(1);
    expect(getRedeemablePoints(100, 1240, 1240)).toBe(1210);
    expect(getRedeemablePoints(100, 54, 55)).toBe(0);
    expect(getRedeemablePoints(100, 55, 55)).toBe(55);
    expect(getRedeemablePoints(100, 550, 549)).toBe(495);
    expect(getRedeemablePoints(100, 550, 0)).toBe(0);
  });

  it("caps redemption at the order value and available points", () => {
    expect(getRedeemablePoints(4, 5000, 5000)).toBe(220);
    expect(getRedeemablePoints(0.99, 110, 110)).toBe(0);
    expect(getRedeemablePoints(1.99, 110, 110)).toBe(55);
    expect(getRedeemablePoints(100, 109, 220)).toBe(55);
  });

  it("discounts a 550-point redemption by 10 SAR and preserves unused points", () => {
    const totals = calculateCheckoutTotals([{ product: watch, quantity: 1 }, { product: headphones, quantity: 2 }], 2240, 550);
    expect(totals.subtotal).toBe(897);
    expect(totals.redeemedPoints).toBe(550);
    expect(totals.pointsDiscountSar).toBe(10);
    expect(totals.totalSar).toBe(887);
    expect(totals.remainingPoints).toBe(1690);
  });

  it("adds, updates, and removes cart quantities without mutating a prior cart state", () => {
    const initial = [];
    const withWatch = addCartProduct(initial, watch);
    const withMoreWatch = addCartProduct(withWatch, watch);
    const withTwoProducts = addCartProduct(withMoreWatch, headphones);
    const updated = setCartProductQuantity(withTwoProducts, watch.id, 3);
    const removed = setCartProductQuantity(updated, headphones.id, 0);

    expect(initial).toEqual([]);
    expect(withMoreWatch.find((item) => item.product.id === watch.id)?.quantity).toBe(2);
    expect(updated.find((item) => item.product.id === watch.id)?.quantity).toBe(3);
    expect(removed).toEqual([{ product: watch, quantity: 3 }]);
  });
});

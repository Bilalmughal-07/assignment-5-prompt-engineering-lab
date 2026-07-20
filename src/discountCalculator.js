/**
 * Calculates the final price after applying a percentage discount and an optional coupon code.
 * 
 * Safe against:
 * 1. Floating-point precision errors (rounds to 2 decimal places).
 * 2. Negative prices (caps final price at 0).
 * 3. Type check crashes (safely validates coupon string types).
 * 4. Invalid inputs (converts string numbers, handles invalid types gracefully).
 * 
 * @param {any} price - The original price of the item.
 * @param {any} discount - The discount percentage (0 to 100).
 * @param {any} coupon - An optional coupon code string ("FLAT10" or "FLAT5").
 * @returns {number} The final price.
 */
function calculateDiscount(price, discount, coupon) {
  // Parse inputs to float numbers
  const parsedPrice = parseFloat(price);
  let parsedDiscount = parseFloat(discount);

  // Price validation: if price is missing, not a number, or negative, return 0.
  if (isNaN(parsedPrice) || parsedPrice < 0) {
    return 0;
  }

  // Discount validation: if discount is missing, NaN, or out of bounds, ignore the discount (set to 0)
  if (isNaN(parsedDiscount) || parsedDiscount < 0 || parsedDiscount > 100) {
    parsedDiscount = 0;
  }

  // Calculate percentage discount
  const discountAmount = parsedPrice * (parsedDiscount / 100);
  let finalPrice = parsedPrice - discountAmount;

  // Coupon validation: only apply if coupon is a valid string
  if (typeof coupon === 'string') {
    const couponUpper = coupon.trim().toUpperCase();
    if (couponUpper === 'FLAT10') {
      finalPrice = finalPrice - 10;
    } else if (couponUpper === 'FLAT5') {
      finalPrice = finalPrice - 5;
    }
  }

  // Ensure price never falls below zero
  if (finalPrice < 0) {
    finalPrice = 0;
  }

  // Round to 2 decimal places and return as a number
  return Number(finalPrice.toFixed(2));
}

module.exports = { calculateDiscount };

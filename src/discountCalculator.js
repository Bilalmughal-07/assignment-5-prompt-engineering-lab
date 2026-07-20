/**
 * Calculates the final price after applying a percentage discount and an optional coupon code.
 * 
 * BUGS:
 * 1. String inputs cause concatenation in additions, or NaN.
 * 2. Floating-point precision errors (e.g. returns 79.90000000000001 instead of 79.90).
 * 3. A flat discount coupon can reduce the price below 0, returning a negative price.
 * 4. Coupon application order is incorrect or throws error if coupon is not a string.
 * 
 * @param {any} price - The original price of the item.
 * @param {any} discount - The discount percentage (0 to 100).
 * @param {any} coupon - An optional coupon code ("FLAT10" or "FLAT5").
 * @returns {number} The final price.
 */
function calculateDiscount(price, discount, coupon) {
  // Bug: No type conversion/checking for price and discount.
  // Bug: If discount is a string like "20", it might fail in some math contexts.
  
  let discountAmount = price * (discount / 100);
  let finalPrice = price - discountAmount;

  // Bug: Coupon check doesn't handle non-string or missing values safely.
  if (coupon) {
    if (coupon.toUpperCase() === 'FLAT10') {
      finalPrice = finalPrice - 10; // Bug: finalPrice can become negative!
    } else if (coupon.toUpperCase() === 'FLAT5') {
      finalPrice = finalPrice - 5;
    }
  }

  // Bug: Returns floating point issues (e.g., 79.90000000000001) instead of 2 decimal places
  return finalPrice;
}

module.exports = { calculateDiscount };

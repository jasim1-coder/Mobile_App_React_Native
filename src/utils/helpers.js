export const formatCurrency = (amount) => {
  const qarAmount = Number(amount) * 3.64; // Approx USD to QAR
  return `${qarAmount.toLocaleString('en-QA', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} QAR`;
};

/**
 * Truncate text to a maximum length, appending ellipsis.
 * @param {string} text
 * @param {number} maxLen
 * @returns {string}
 */
export const truncateText = (text, maxLen = 40) => {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  return text.substring(0, maxLen).trim() + '…';
};

/**
 * Calculate a discounted price.
 * @param {number} price
 * @param {number} percent - discount percentage (0-100)
 * @returns {number}
 */
export const getDiscountPrice = (price, percent) => {
  return price - (price * percent) / 100;
};

/**
 * Generate a deterministic pseudo-random discount for demo purposes.
 * @param {number} productId
 * @returns {number|null} discount percentage or null
 */
export const getRandomDiscount = (productId) => {
  const discounts = [null, 10, null, 15, null, 20, null, null, 25, null];
  return discounts[productId % discounts.length];
};

/**
 * Capitalize the first letter of each word.
 * @param {string} str
 * @returns {string}
 */
export const capitalizeWords = (str) => {
  if (!str) return '';
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

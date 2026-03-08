// src/utils/helpers.jsx

/**
 * Filters products based on search text and category
 * @param {Array} products - Array of product objects
 * @param {string} search - Search text
 * @param {string} category - Category filter
 * @returns {Array} - Filtered products
 */
export const filterProducts = (products, search, category) => {
  return products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category ? product.category === category : true;
    return matchesSearch && matchesCategory;
  });
};

/**
 * Generates a unique ID for new products
 * @returns {string} - Unique ID
 */
export const generateId = () => {
  return Date.now().toString() + Math.floor(Math.random() * 1000);
};

/**
 * Formats a price number into currency string
 * @param {number|string} price
 * @returns {string} - Formatted price e.g., "$123.00"
 */
export const formatPrice = (price) => {
  const number = typeof price === "string" ? parseFloat(price) : price;
  return `$${number.toFixed(2)}`;
};
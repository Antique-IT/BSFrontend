// src/utils/dateUtils.js

/**
 * Formats a date string into a readable format (e.g., "Month Day, Year").
 * @param {string} dateString The date string to format.
 * @returns {string} The formatted date string.
 */
export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};
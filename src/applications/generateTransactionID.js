// src/applications/transactionIdGenerator.js

/**
 * Helper function to generate a unique transaction ID on the frontend.
 * Format: LLL-DDMMYYYY-XXXX (where XXXX are random alphanumeric)
 *
 * @param {string} lastName - The last name of the applicant.
 * @returns {string} The generated transaction ID.
 */
export const generateFrontendTransactionId = (lastName) => {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const year = now.getFullYear();

  const lastNamePart = lastName.substring(0, 3).toUpperCase();
  const datePart = `${day}${month}${year}`;

  // Generate 4 random alphanumeric characters
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();

  return `${lastNamePart}-${datePart}-${randomPart}`;
};

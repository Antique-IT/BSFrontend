/** @format */

// bsapp/src/applications/convertToBase64.js

/**
 * Converts a File or Blob object into a Base64 encoded string.
 * @param {File | Blob} file - The file object to convert.
 * @returns {Promise<string>} A promise that resolves with the Base64 string.
 */
export const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

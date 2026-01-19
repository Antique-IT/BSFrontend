/** @format */

// Import the status-changing functions from the database utility file
import { deleteRequest, restoreRequest } from "../db/certificateRequestsDB"; // Assuming correct relative path to certificateRequestsDB.js

/**
 * Handles updating the status of a certificate request.
 * @param {string} transactionId - The ID of the request to update.
 * @param {string} newStatus - The target status ('approved', 'declined', 'deleted', 'restore').
 * @param {function} onStatusChange - Callback function to notify the parent component to refresh data.
 */
export const handleDeleteChange = (
  transactionId,
  newDeleteValue,
  onDeleteValueChange
) => {
  let success = false;

  switch (newDeleteValue) {
    case "deleted":
      success = deleteRequest(transactionId);
      break;
    case "restore":
      success = restoreRequest(transactionId);
      break;
    default:
      console.error("Invalid status attempted:", newDeleteValue);
      return;
  }

  if (success && onDeleteValueChange) {
    // Call the parent function to re-fetch the data and update the UI
    onDeleteValueChange();
  } else if (!success) {
    console.error(`Failed to update status for ID: ${transactionId}`);
  }
};

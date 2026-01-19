/** @format */

// Import the status-changing functions from the database utility file
import { approveRequest, declineRequest } from "../db/certificateRequestsDB"; // Assuming correct relative path to certificateRequestsDB.js

/**
 * Handles updating the status of a certificate request.
 * @param {string} transactionId - The ID of the request to update.
 * @param {string} newStatus - The target status ('approved', 'declined', 'deleted', 'restore').
 * @returns {boolean} - The success status of the synchronous database operation.
 */
export const handleStatusChange = (
  transactionId,
  newStatus
  // NOTE: onStatusChange is REMOVED from the parameters
) => {
  let success = false;

  switch (newStatus) {
    case "approved":
      // Assume approveRequest returns true on success, false on failure
      success = approveRequest(transactionId);
      break;
    case "declined":
      // Assume declineRequest returns true on success, false on failure
      success = declineRequest(transactionId);
      break;
    default:
      console.error("Invalid status attempted:", newStatus);
      return false; // Return false for invalid status
  }

  if (!success) {
    console.error(`Failed to update status for ID: ${transactionId}`);
  }

  // CRITICAL: Return the success status (true if the data was updated, false otherwise)
  return success;
};

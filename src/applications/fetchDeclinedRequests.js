// bsapp/src/applications/fetchPendingRequests.js

// Import the function from the database file that handles filtering for 'pending' status
import { getDeclinedRequests } from "../db/certificateRequestsDB";

/**
 * Fetches all certificate requests that have a 'pending' status.
 * Note: This function currently fetches ALL pending requests from the DB,
 * regardless of a specific user, as the imported getPendingRequests()
 * does not accept a user parameter.
 * * @returns {Array} An array of certificate request objects with status 'pending'.
 */
export function fetchDeclinedRequests() {
  // Directly call the function already defined in the database file
  const declinedRequests = getDeclinedRequests();

  return declinedRequests;
}

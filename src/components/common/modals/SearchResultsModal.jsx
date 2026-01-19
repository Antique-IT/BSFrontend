/** @format */
import React from "react";
import { Modal, Button, Table } from "react-bootstrap";

// Helper function to format the request date
const formatRequestDate = (dateString) => {
  if (!dateString) return "N/A";
  // Formats the date to a readable string like "October 7, 2025, 10:00 AM PST"
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
};

/**
 * A reusable modal component to display the search results for a transaction ID.
 * @param {object} props - The component props.
 * @param {boolean} props.show - Controls the visibility of the modal.
 * @param {function} props.handleClose - Function to close the modal.
 * @param {object|null} props.searchResult - The request object found, or null if not found.
 * @param {string} props.searchedID - The transaction ID that was searched.
 */
export default function SearchResultsModal({
  show,
  handleClose,
  searchResult,
  searchedID,
}) {
  const found = searchResult !== null;
  const fullName = found
    ? `${searchResult.firstName} ${searchResult.lastName}`
    : "N/A";

  const formattedDate = found
    ? formatRequestDate(searchResult.requestDate)
    : "N/A";

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {found ? "Request Details Found" : "Search Result"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {found ? (
          <Table striped bordered hover size="sm">
            <tbody>
              <tr>
                <td>
                  <strong>Transaction ID</strong>
                </td>
                <td>{searchResult.transactionId}</td>
              </tr>
              <tr>
                <td>
                  <strong>Name</strong>
                </td>
                <td>{fullName}</td>
              </tr>
              <tr>
                <td>
                  <strong>Request Date</strong>
                </td>
                <td>{formattedDate}</td>
              </tr>
              <tr>
                <td>
                  <strong>Status</strong>
                </td>
                <td>
                  <span
                    className={`badge bg-${
                      searchResult.status === "approved"
                        ? "success"
                        : searchResult.status === "declined"
                        ? "danger"
                        : "warning text-dark"
                    }`}
                  >
                    {searchResult.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            </tbody>
          </Table>
        ) : (
          <p className="text-danger">
            No request found for Transaction ID: <strong>{searchedID}</strong>.
            Please check the ID and try again.
          </p>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

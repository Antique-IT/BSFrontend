/** @format */

import { useState, useMemo, useEffect } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { formatDate } from "../../../applications/formatDate";
import ViewValidID, { useValidIDViewer } from "../ViewValidID";
import RequestPagination, { REQUESTS_PER_PAGE } from "../RequestPagination";
import ConfirmationModal from "../modals/ConfirmationModal";
import FeedbackModal from "../modals/FeedbackModal";
import { useRequestStatusUpdate } from "../../../hooks/useRequestStatusUpdate"; // Assuming the hook is in a 'hooks' folder

export default function PendingRequestTab({ pendingRequests, onStatusChange }) {
  const { showModal, selectedImageBase64, handleImageClick, handleCloseModal } =
    useValidIDViewer();

  const {
    showConfirmationModal,
    showFeedbackModal,
    isModalSubmitting,
    selectedRequest,
    newStatus,
    processLoading,
    feedbackTitle,
    feedbackMessage,
    feedbackType,
    modalBodyContent,
    displayedAction,
    handleOpenConfirmation,
    handleCloseConfirmation,
    handleConfirmStatusChange,
    handleCloseFeedbackModal,
  } = useRequestStatusUpdate(onStatusChange); // Pass the refresh function

  // State to track the current active page
  const [currentPage, setCurrentPage] = useState(1);

  // Handler for changing the page (passed to RequestPagination)
  const handlePageChange = (pageNumber) => {
    // Ensure the page number is valid before setting the state
    if (
      pageNumber > 0 &&
      pageNumber <= Math.ceil(pendingRequests.length / REQUESTS_PER_PAGE)
    ) {
      setCurrentPage(pageNumber);
    }
  };

  // Determine the range of requests to display for the current page
  const paginatedRequests = useMemo(() => {
    const startIndex = (currentPage - 1) * REQUESTS_PER_PAGE;
    const endIndex = startIndex + REQUESTS_PER_PAGE;
    return pendingRequests.slice(startIndex, endIndex);
  }, [pendingRequests, currentPage]); // Re-calculate when requests or page changes

  useEffect(() => {
    // 1. Check if the current page has no requests
    if (paginatedRequests.length === 0) {
      // 2. Check if we are not already on the first page
      if (currentPage > 1) {
        console.log(
          `Current page (${currentPage}) is empty. Switching to previous page (${
            currentPage - 1
          }).`
        );
        // 3. Switch to the previous page
        setCurrentPage((prevPage) => prevPage - 1);
      }
    }
  }, [paginatedRequests, currentPage]); // Re-run this effect when the paginated requests or current page changes

  return (
    <Row>
      {paginatedRequests.length > 0 ? (
        <>
          <ul className="list-unstyled d-flex justify-content-center flex-wrap">
            {paginatedRequests.map((request, index) => {
              const isApproveLoading =
                processLoading.id === request.transactionId &&
                processLoading.status === "approved";
              const isDeclineLoading =
                processLoading.id === request.transactionId &&
                processLoading.status === "declined";
              const isAnyProcessing = processLoading.id !== null;

              return (
                <li key={request.transactionId || index} className="m-2">
                  <Card border="info" className="shadow-sm">
                    <Card.Body>
                      <Card.Title>{request.certificateName}</Card.Title>
                      <hr />
                      <Card.Text>
                        <strong>Transaction ID:</strong> {request.transactionId}
                        <br />
                        <strong>Request Date:</strong>{" "}
                        {formatDate(request.requestDate)}
                        <br />
                        <strong>Purpose:</strong> {request.purpose}
                        <br />
                        <strong>First Name:</strong> {request.firstName}
                        <br />
                        <strong>Last Name:</strong> {request.lastName}
                        <br />
                        <strong>Status:</strong>{" "}
                        <span className="text-capitalize">
                          {request.status}
                        </span>
                      </Card.Text>
                      <hr />
                      <Row>
                        <Col>
                          {request.validIdFile && (
                            <Button
                              variant="outline-primary"
                              className="m-2"
                              disabled={isAnyProcessing}
                              onClick={() =>
                                handleImageClick(request.validIdFile)
                              }
                            >
                              View Valid ID
                            </Button>
                          )}
                          <Button
                            className="m-2"
                            disabled={isApproveLoading || isAnyProcessing}
                            onClick={() =>
                              handleOpenConfirmation(request, "approved")
                            }
                          >
                            {isApproveLoading ? "Processing..." : "Approve"}
                          </Button>
                          <Button
                            variant="outline-danger"
                            className="m-2"
                            disabled={isDeclineLoading || isAnyProcessing}
                            onClick={() =>
                              handleOpenConfirmation(request, "declined")
                            }
                          >
                            {isDeclineLoading ? "Processing..." : "Decline"}
                          </Button>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </li>
              );
            })}
          </ul>
          {/* Use the new Pagination Component */}
          <RequestPagination
            totalItems={pendingRequests.length}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <p>No certificate requests found.</p>
      )}
      <ViewValidID
        show={showModal}
        onClose={handleCloseModal}
        base64String={selectedImageBase64}
      />
      {/* Modals now use state and handlers from the hook */}
      <ConfirmationModal
        show={showConfirmationModal}
        handleClose={handleCloseConfirmation}
        handleConfirm={handleConfirmStatusChange}
        request={selectedRequest}
        newStatus={newStatus}
        isSubmitting={isModalSubmitting}
        modalBodyContent={modalBodyContent}
        displayedAction={displayedAction}
      />
      <FeedbackModal
        show={showFeedbackModal}
        handleClose={handleCloseFeedbackModal}
        title={feedbackTitle}
        message={feedbackMessage}
        type={feedbackType}
      />
    </Row>
  );
}

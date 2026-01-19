/** @format */

import { useState, useMemo, useEffect } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { formatDate } from "../../../applications/formatDate";
import ViewValidID, { useValidIDViewer } from "../ViewValidID";
import RequestPagination, { REQUESTS_PER_PAGE } from "../RequestPagination";
import ConfirmationModal from "../modals/ConfirmationModal";
import FeedbackModal from "../modals/FeedbackModal";
import { useRequestStatusUpdate } from "../../../hooks/useRequestStatusUpdate"; // Assuming the path is correct

export default function DeletedRequestTab({ deletedRequests, onStatusChange }) {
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
    handleConfirmStatusChange, // Consolidated handler replaces handleConfirmRestore
    handleCloseFeedbackModal,
  } = useRequestStatusUpdate(onStatusChange);

  // State to track the current active page
  const [currentPage, setCurrentPage] = useState(1);

  // Handler for changing the page
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Determine the range of requests to display for the current page
  const paginatedRequests = useMemo(() => {
    const startIndex = (currentPage - 1) * REQUESTS_PER_PAGE;
    const endIndex = startIndex + REQUESTS_PER_PAGE;
    return deletedRequests.slice(startIndex, endIndex);
  }, [deletedRequests, currentPage]);

  useEffect(() => {
    if (paginatedRequests.length === 0) {
      if (currentPage > 1) {
        console.log(
          `Current page (${currentPage}) is empty. Switching to previous page (${
            currentPage - 1
          }).`
        );
        setCurrentPage((prevPage) => prevPage - 1);
      }
    }
  }, [paginatedRequests, currentPage]);

  const isAnyProcessing = processLoading.id !== null;

  return (
    <Row>
      {paginatedRequests.length > 0 ? (
        <>
          <ul className="list-unstyled d-flex justify-content-center flex-wrap">
            {paginatedRequests.map((request, index) => {
              const isRestoreLoading =
                processLoading.id === request.transactionId &&
                processLoading.status === "restore";

              return (
                <li key={request.transactionId || index} className="m-2">
                  <Card border="secondary" className="shadow-sm">
                    <Card.Body>
                      <Card.Title>{request.certificateName}</Card.Title>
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
                        <br />
                        <strong>Date Deleted:</strong>{" "}
                        {request.statusDate
                          ? formatDate(request.statusDate)
                          : "N/A"}
                      </Card.Text>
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
                            disabled={isRestoreLoading || isAnyProcessing}
                            onClick={() =>
                              handleOpenConfirmation(request, "restored")
                            }
                          >
                            {isRestoreLoading ? "Processing..." : "Restore"}
                          </Button>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </li>
              );
            })}
          </ul>
          <RequestPagination
            totalItems={deletedRequests.length}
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
        handleConfirm={handleConfirmStatusChange} // Uses the hook's unified handler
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

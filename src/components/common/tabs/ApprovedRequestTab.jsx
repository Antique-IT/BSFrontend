/** @format */

import { useState, useMemo, useEffect } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { formatDate } from "../../../applications/formatDate";
import { handleGeneratePDF } from "../../../applications/generateCertificate";
import ViewValidID, { useValidIDViewer } from "../ViewValidID";
import RequestPagination, { REQUESTS_PER_PAGE } from "../RequestPagination";
import ConfirmationModal from "../modals/ConfirmationModal";
import FeedbackModal from "../modals/FeedbackModal";
import { useRequestStatusUpdate } from "../../../hooks/useRequestStatusUpdate"; // Assuming the hook is in a 'hooks' folder

export default function ApprovedRequestTab({
  approvedRequests,
  onStatusChange,
}) {
  const { showModal, selectedImageBase64, handleImageClick, handleCloseModal } =
    useValidIDViewer();

  // CONSOLIDATED: Replace all delete/modal/feedback logic with the custom hook
  const {
    showConfirmationModal,
    showFeedbackModal,
    isModalSubmitting,
    selectedRequest,
    newStatus,
    processLoading: statusProcessLoading, // Renamed to avoid collision with generation loading
    feedbackTitle,
    feedbackMessage,
    feedbackType,
    modalBodyContent,
    displayedAction,
    handleOpenConfirmation,
    handleCloseConfirmation,
    handleConfirmStatusChange,
    handleCloseFeedbackModal,
  } = useRequestStatusUpdate(onStatusChange);

  // Keep separate loading state for the unique PDF generation process
  const [generateLoading, setGenerateLoading] = useState({
    id: null, // The transactionId of the request being processed
    status: null, // 'generating'
  });

  // State to track the current active page
  const [currentPage, setCurrentPage] = useState(1);

  // Handler for changing the page (passed to RequestPagination)
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Determine the range of requests to display for the current page
  const paginatedRequests = useMemo(() => {
    const startIndex = (currentPage - 1) * REQUESTS_PER_PAGE;
    const endIndex = startIndex + REQUESTS_PER_PAGE;
    return approvedRequests.slice(startIndex, endIndex);
  }, [approvedRequests, currentPage]);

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
  }, [paginatedRequests, currentPage]); // Re-run this effect when the paginated requests or current page changes

  const handleStartGeneratePDF = (certificateType, request) => {
    setGenerateLoading({
      id: request.transactionId,
      status: "generating",
    });

    setTimeout(() => {
      handleGeneratePDF(certificateType, request);

      setGenerateLoading({ id: null, status: null });
    }, 1500);
  };

  // NOTE: handleCloseConfirmation, handleCloseFeedbackModal, and handleOpenConfirmation
  // are now provided by the hook.

  // NOTE: handleConfirmDelete is replaced by handleConfirmStatusChange from the hook.

  // Combine loading states for button disabling
  const isAnyProcessing =
    statusProcessLoading.id !== null || generateLoading.id !== null;

  return (
    <Row>
      {paginatedRequests.length > 0 ? (
        <>
          <ul className="list-unstyled d-flex justify-content-center flex-wrap">
            {paginatedRequests.map((request, index) => {
              const isDeleteLoading =
                statusProcessLoading.id === request.transactionId &&
                statusProcessLoading.status === "deleted";

              const isCertificateGenerating =
                generateLoading.id === request.transactionId &&
                generateLoading.status === "generating";

              return (
                <li key={request.transactionId || index} className="m-2">
                  <Card border="primary" className="shadow-sm">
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
                        <strong>Date of Approval:</strong>{" "}
                        {request.statusDate
                          ? formatDate(request.statusDate)
                          : "N/A"}
                      </Card.Text>
                      <Col>
                        <Button
                          variant="primary"
                          className="m-2"
                          onClick={() =>
                            handleStartGeneratePDF(
                              request.certificateName, // Use the requested certificate's name
                              request
                            )
                          }
                          disabled={isCertificateGenerating || isAnyProcessing}
                        >
                          {isCertificateGenerating
                            ? "Generating..."
                            : "Generate Certificate"}
                        </Button>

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
                          variant="danger"
                          className="m-2"
                          disabled={isDeleteLoading || isAnyProcessing}
                          onClick={() =>
                            handleOpenConfirmation(request, "deleted")
                          }
                        >
                          {isDeleteLoading ? "Deleting..." : "Delete"}
                        </Button>
                      </Col>
                    </Card.Body>
                  </Card>
                </li>
              );
            })}
          </ul>
          <RequestPagination
            totalItems={approvedRequests.length}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <p>No approved certificate requests found.</p>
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
        handleConfirm={handleConfirmStatusChange} // Use the hook's consolidated handler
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

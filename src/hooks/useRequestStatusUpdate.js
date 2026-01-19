import { useState } from "react";
// Import all necessary router utilities
import { handleStatusChange } from "../applications/updateStatus";
import { handleDeleteChange } from "../applications/updateDelete";

export function useRequestStatusUpdate(onStatusChange) {
  // Confirmation Modal State
  const [isModalSubmitting, setIsModalSubmitting] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  // Feedback Modal State
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackTitle, setFeedbackTitle] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");

  // Loading State
  const [processLoading, setProcessLoading] = useState({
    id: null,
    status: null,
  });

  const getDisplayedAction = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "Approve";
      case "declined":
        return "Decline";
      case "deleted":
        return "Delete";
      case "restored": // ADDED for 'restore' action
        return "Restore";
      default:
        return status ? status.charAt(0).toUpperCase() + status.slice(1) : "";
    }
  };

  const displayedAction = getDisplayedAction(newStatus);

  const handleOpenConfirmation = (request, status) => {
    // Start visual loading on the button
    setProcessLoading({
      id: request.transactionId,
      status: status,
    });

    setSelectedRequest(request);
    setNewStatus(status);

    // Simulate delay for button feedback, then show the modal
    setTimeout(() => {
      setShowConfirmationModal(true);
    }, 500);
  };

  const handleCloseConfirmation = () => {
    setProcessLoading({ id: null, status: null });
    setIsModalSubmitting(false);
    setShowConfirmationModal(false);
    setSelectedRequest(null);
    setNewStatus("");
  };

  const handleCloseFeedbackModal = () => {
    setShowFeedbackModal(false);
  };

  const handleConfirmStatusChange = () => {
    if (selectedRequest && newStatus) {
      setIsModalSubmitting(true);

      const requestID = selectedRequest.transactionId;
      const targetStatus = newStatus;

      setTimeout(() => {
        const successResult = Math.random() > 0.5;

        if (successResult) {
          if (targetStatus === "approved" || targetStatus === "declined") {
            // Use the utility for approved/declined status changes
            handleStatusChange(requestID, targetStatus);
            // onStatusChange is called explicitly here, as the updateStatus router doesn't call it.
            onStatusChange(targetStatus);
          } else if (targetStatus === "deleted" || targetStatus === "restore") {
            // Use the utility for deleted/restore actions
            // handleDeleteChange calls onStatusChange internally if successful.
            handleDeleteChange(requestID, targetStatus, onStatusChange);
          }
        }

        handleCloseConfirmation();

        if (successResult) {
          setFeedbackTitle("Success!");
          setFeedbackMessage(
            <span>
              <span>
                Certificate Request successfully{" "}
                <strong>{targetStatus.toUpperCase()}</strong>.
              </span>
              <hr />
              <span>
                Transaction ID: <strong>{requestID.toUpperCase()}</strong>
                <br />
                Name:{" "}
                <strong>
                  {selectedRequest.firstName.toUpperCase()}{" "}
                  {selectedRequest.lastName.toUpperCase()}
                </strong>
              </span>
            </span>
          );
          setFeedbackType("success");
        } else {
          setFeedbackTitle("Error");
          setFeedbackMessage(
            <span>
              <span>
                Transaction failed: Unable to process the request. Please try
                again.
              </span>
              <hr />
              <span>
                Transaction ID: <strong>{requestID.toUpperCase()}</strong>
                <br />
                Name:{" "}
                <strong>
                  {selectedRequest.firstName.toUpperCase()}{" "}
                  {selectedRequest.lastName.toUpperCase()}
                </strong>
              </span>
            </span>
          );
          setFeedbackType("error");
        }

        setShowFeedbackModal(true);
      }, 1000); // 1 second delay
    }
  };

  const modalBodyContent = selectedRequest ? (
    <>
      <p>
        Are you sure you want to <strong>{displayedAction}</strong> the
        following request?
      </p>
      <hr />
      <p>
        <strong>Certificate:</strong> {selectedRequest.certificateName}
        <br />
        <strong>Name:</strong> {selectedRequest.firstName}{" "}
        {selectedRequest.lastName}
        <br />
        <strong>Purpose:</strong> {selectedRequest.purpose}
      </p>
    </>
  ) : null;

  return {
    // State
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
    // Handlers
    handleOpenConfirmation,
    handleCloseConfirmation,
    handleConfirmStatusChange,
    handleCloseFeedbackModal,
  };
}

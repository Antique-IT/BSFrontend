// ConfirmationModal.jsx

import { Modal, Button } from "react-bootstrap";

export default function ConfirmationModal({
  show,
  handleClose,
  handleConfirm,
  request,
  newStatus,
  isSubmitting,
  // ADD THIS NEW PROP
  modalBodyContent,
  displayedAction,
}) {
  if (!request) {
    return null; // Don't render if there's no selected request
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        {/* Use displayedAction for the title */}
        <Modal.Title>Confirm {displayedAction}</Modal.Title>
      </Modal.Header>
      {/* USE THE NEW PROP HERE */}
      <Modal.Body>{modalBodyContent}</Modal.Body>
      <Modal.Footer>
        <Button
          variant="secondary"
          onClick={handleClose}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        {/* Use displayedAction for the confirm button text */}
        <Button
          variant={newStatus === "approved" ? "primary" : "danger"}
          onClick={handleConfirm}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : `${displayedAction}`}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

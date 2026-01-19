/** @format */

import { Modal, Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

/**
 * A reusable modal component for displaying transaction feedback (Success or Error).
 *
 * @param {object} props
 * @param {boolean} props.show - Controls the visibility of the modal.
 * @param {function} props.handleClose - Function to call when the modal is closed.
 * @param {string} props.title - The title of the modal (e.g., "Success", "Error").
 * @param {string} props.message - The main feedback message to display.
 * @param {'success' | 'error'} props.type - The type of feedback, which determines the styling and icon.
 */
export default function FeedbackModal({
  show,
  handleClose,
  title,
  message,
  type,
}) {
  // Determine the styling and icon based on the 'type' prop
  const variant = type === "success" ? "success" : "danger";
  const icon = type === "success" ? faCheckCircle : faTriangleExclamation;

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header
        // Use a background color from Bootstrap's theme based on the variant
        className={`bg-${variant} text-white`}
      >
        <Modal.Title>
          <FontAwesomeIcon icon={icon} className="me-2" />
          {title}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p className={`text-${variant}`}>{message}</p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant={variant} onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

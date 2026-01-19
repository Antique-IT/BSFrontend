/** @format */

import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";

/**
 * A component to display a valid ID image in a zoomable modal.
 * @param {object} props - The component props.
 * @param {string} props.base64String - The base64 string of the image to display.
 * @param {function} props.onClose - Function to call when the modal is closed.
 * @param {boolean} props.show - Boolean to control the visibility of the modal.
 */
export default function ViewValidID({ show, onClose, base64String }) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedImageBlob, setSelectedImageBlob] = useState(null);

  // Effect to handle the image conversion whenever the base64String changes
  React.useEffect(() => {
    if (base64String) {
      try {
        // Convert base64 string to Blob
        const byteString = atob(base64String.split(",")[1]);
        const mimeString = base64String
          .split(",")[0]
          .split(":")[1]
          .split(";")[0];
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < byteString.length; i++) {
          ia[i] = byteString.charCodeAt(i);
        }
        const blob = new Blob([ab], { type: mimeString });
        setSelectedImageBlob(blob);
        setZoomLevel(1); // Reset zoom when a new image is opened
      } catch (error) {
        console.error("Error converting base64 to Blob:", error);
        setSelectedImageBlob(null);
      }
    } else {
      setSelectedImageBlob(null);
    }
  }, [base64String]);

  const handleCloseModal = () => {
    setSelectedImageBlob(null);
    onClose(); // Call the parent's close handler
  };

  const handleZoomIn = () => {
    setZoomLevel((prevZoom) => prevZoom + 0.1);
  };

  const handleZoomOut = () => {
    setZoomLevel((prevZoom) => Math.max(1, prevZoom - 0.1));
  };

  return (
    <Modal show={show} onHide={handleCloseModal} centered>
      <Modal.Header closeButton>
        <Modal.Title>Valid ID</Modal.Title>
      </Modal.Header>
      <Modal.Body className="d-flex justify-content-center">
        {selectedImageBlob && (
          <img
            // Use the object URL for the image source
            src={URL.createObjectURL(selectedImageBlob)}
            alt="Valid ID"
            style={{
              maxWidth: "100%",
              maxHeight: "80vh",
              objectFit: "contain",
              transform: `scale(${zoomLevel})`,
              transition: "transform 0.3s ease",
            }}
          />
        )}
      </Modal.Body>
      <Modal.Footer className="d-flex">
        <Button variant="secondary" onClick={handleZoomOut}>
          Zoom Out
        </Button>
        <Button variant="primary" onClick={handleZoomIn}>
          Zoom In
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

// Export the helper function to be used by the parent component
export const useValidIDViewer = () => {
  const [selectedImageBase64, setSelectedImageBase64] = useState(null);
  const showModal = selectedImageBase64 !== null;

  const handleImageClick = (base64String) => {
    setSelectedImageBase64(base64String);
  };

  const handleCloseModal = () => {
    setSelectedImageBase64(null);
  };

  return {
    showModal,
    selectedImageBase64,
    handleImageClick,
    handleCloseModal,
  };
};

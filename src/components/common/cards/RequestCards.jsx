/** @format */

import React, { useState } from "react";
import { Card, Modal, Button, Tab, Tabs } from "react-bootstrap";
import { formatDate } from "../../../applications/formatDate";
/* import {
  generateBCClearancePDF,
  generateBCIndigencyPDF,
  generateBCResidencyPDF,
} from "../../applications/generateCertificate"; // Import all three functions from the single file
*/

export default function RequestCards({ pendingRequests }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleImageClick = (base64String) => {
    // Convert base64 string to Blob
    if (base64String) {
      const byteString = atob(base64String.split(",")[1]);
      const mimeString = base64String.split(",")[0].split(":")[1].split(";")[0];
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      const blob = new Blob([ab], { type: mimeString });
      setSelectedImage(blob);
      setZoomLevel(1);
    } else {
      setSelectedImage(null);
    }
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const handleZoomIn = () => {
    setZoomLevel((prevZoom) => prevZoom + 0.1);
  };

  const handleZoomOut = () => {
    setZoomLevel((prevZoom) => Math.max(1, prevZoom - 0.1));
  };

  /*
  // New function to handle the dropdown selection and PDF generation
  const handleGeneratePDF = (certificateType, pendingRequests) => {
    switch (certificateType) {
      case "Barangay Clearance":
        generateBCClearancePDF(pendingRequests);
        break;
      case "Certificate of Residency":
        generateBCResidencyPDF(pendingRequests);
        break;
      case "Certificate of Indigency":
        generateBCIndigencyPDF(pendingRequests);
        break;
      default:
        console.error("Unknown certificate type:", certificateType);
    }
  };
*/
  return (
    <>
      <h5>Your Certificate Requests:</h5>
      <Tabs
        defaultActiveKey="pending"
        id="uncontrolled-tab-example"
        className="mb-3"
      >
        <Tab eventKey="pending" title="Pending">
          {pendingRequests.length > 0 ? (
            <ul className="list-unstyled">
              {pendingRequests.map((pendingRequests, index) => (
                <li key={index} className="mb-3">
                  <Card className="shadow-sm">
                    <Card.Body>
                      <Card.Title>{pendingRequests.certificateName}</Card.Title>
                      <Card.Text>
                        <strong>Request Date:</strong>{" "}
                        {formatDate(pendingRequests.requestDate)}
                        <br />
                        <strong>First Name:</strong> {pendingRequests.firstName}
                        <br />
                        <strong>Last Name:</strong> {pendingRequests.lastName}
                      </Card.Text>

                      {pendingRequests.validIdFile && (
                        <Button
                          variant="outline-primary"
                          className="ms-2"
                          onClick={() =>
                            handleImageClick(pendingRequests.validIdFile)
                          }
                        >
                          View Valid ID
                        </Button>
                      )}
                    </Card.Body>
                  </Card>
                </li>
              ))}
            </ul>
          ) : (
            <p>No certificate requests found.</p>
          )}
        </Tab>
        <Tab eventKey="approved" title="Approved">
          {/*
          {pendingRequests.length > 0 ? (
            <ul className="list-unstyled">
              {pendingRequests.map((pendingRequests, index) => (
                <li key={index} className="mb-3">
                  <Card className="shadow-sm">
                    <Card.Body>
                      <Card.Title>{pendingRequests.certificateName}</Card.Title>
                      <Card.Text>
                        <strong>Request Date:</strong>{" "}
                        {formatDate(pendingRequests.requestDate)}
                        <br />
                        <strong>First Name:</strong> {pendingRequests.firstName}
                        <br />
                        <strong>Last Name:</strong> {pendingRequests.lastName}
                      </Card.Text>

                      <Dropdown className="d-inline-block">
                        <Dropdown.Toggle
                          id={`dropdown-generate-${pendingRequests.transactionId}`}
                        >
                          Generate Certificate
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item
                            onClick={() =>
                              handleGeneratePDF(
                                "Barangay Clearance",
                                approvedRequests
                              )
                            }
                          >
                            Barangay Clearance
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() =>
                              handleGeneratePDF(
                                "Certificate of Residency",
                                approvedRequests
                              )
                            }
                          >
                            Certificate of Residency
                          </Dropdown.Item>
                          <Dropdown.Item
                            onClick={() =>
                              handleGeneratePDF(
                                "Certificate of Indigency",
                                approvedRequests
                              )
                            }
                          >
                            Certificate of Indigency
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                      {approvedRequests.validIdFile && (
                        <Button
                          variant="outline-primary"
                          className="ms-2"
                          onClick={() =>
                            handleImageClick(approvedRequests.validIdFile)
                          }
                        >
                          View Valid ID
                        </Button>
                      )}
                    </Card.Body>
                  </Card>
                </li>
              ))}
            </ul>
          ) : (
            <p>No certificate requests found.</p>
          )}
            */}
        </Tab>
        <Tab eventKey="declined" title="Declined">
          Tab content for Declined Requests
        </Tab>
        <Tab eventKey="trash" title="Trash">
          Tab content for Deleted Requests
        </Tab>
      </Tabs>

      {/* Image Modal */}
      <Modal
        show={selectedImage !== null}
        onHide={handleCloseModal}
        centered
        size="xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>Valid ID</Modal.Title>
        </Modal.Header>
        <Modal.Body className="d-flex justify-content-center">
          {selectedImage && (
            <img
              src={URL.createObjectURL(selectedImage)}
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
    </>
  );
}

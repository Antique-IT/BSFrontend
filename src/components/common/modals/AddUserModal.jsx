// bsapp/src/components/common/modals/AddUserModal.jsx
import React, { useState } from "react";
import { Modal, Button, Form, Spinner, Row, Col } from "react-bootstrap";

/**
 * A modal form for adding a new standard user.
 * * @param {object} props - Component props.
 * @param {boolean} props.show - Controls the visibility of the modal.
 * @param {function} props.handleClose - Function to close the modal.
 * @param {function} props.handleAddUser - Function to submit the new user data.
 * @param {boolean} props.isSubmitting - Indicates if the form submission is in progress.
 */
export default function AddUserModal({
  show,
  handleClose,
  handleAddUser,
  isSubmitting,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    role: "standard", // Default role
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation check (can be enhanced)
    if (!formData.name || !formData.email || !formData.username) {
      alert("Please fill in all required fields.");
      return;
    }

    // Pass the data up to the hook's handler
    handleAddUser({
      ...formData,
      // Optional: you might want to force isActive to true for a new user
      isActive: true,
      // Optional: generate a temporary ID if your DB function doesn't
      id: Math.floor(Math.random() * 1000000),
    });

    // Reset form for next use
    setFormData({ name: "", email: "", username: "", role: "standard" });
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>Add New Standard User</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridName">
              <Form.Label>
                Full Name <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter full name"
                disabled={isSubmitting}
              />
            </Form.Group>
          </Row>

          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridEmail">
              <Form.Label>
                Email <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter email"
                disabled={isSubmitting}
              />
            </Form.Group>

            <Form.Group as={Col} controlId="formGridUsername">
              <Form.Label>
                Username <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="Enter username"
                disabled={isSubmitting}
              />
            </Form.Group>
          </Row>

          <Form.Group className="mb-3" controlId="formGridRole">
            <Form.Label>Role</Form.Label>
            <Form.Select
              name="role"
              value={formData.role}
              onChange={handleChange}
              disabled={isSubmitting}
            >
              <option value="standard">Standard User</option>
              <option value="manager">Manager</option>
              <option value="admin" disabled>
                Admin (Restricted)
              </option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                  className="me-2"
                />
                Adding User...
              </>
            ) : (
              "Add User"
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

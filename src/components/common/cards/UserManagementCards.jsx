/** @format */

// bsapp/src/components/common/cards/UserManagementCards.jsx
import { Card, Table, Badge, Button, Container } from "react-bootstrap";

// Import the custom hook
import useUserManagement from "../../../hooks/useUserManagement"; // Adjust path as necessary

import LoadingSpinner from "../LoadingSpinner";
import ConfirmationModal from "../modals/ConfirmationModal";
import FeedbackModal from "../modals/FeedbackModal";
import AddUserModal from "../modals/AddUserModal"; // 🚀 NEW Import

// StandardUserRow component remains the same
const StandardUserRow = ({ user, onToggleRequest }) => {
  // This handler passes the action request up to the parent component
  const handleToggleActiveStatus = () => {
    // Determine the status string to send: 'deactivated' or 'activated'
    const newStatus = user.isActive ? "deactivated" : "activated";

    // Pass the user object and the new status to the parent
    onToggleRequest(user, newStatus);
  };

  const isCurrentlyActive = user.isActive;
  const toggleButtonText = isCurrentlyActive ? "Deactivate" : "Activate";
  const toggleButtonVariant = isCurrentlyActive
    ? "outline-danger"
    : "outline-success";

  return (
    <tr className={!isCurrentlyActive ? "table-secondary text-muted" : ""}>
      <td>{user.id}</td>
      <td>
        {user.name}
        {!isCurrentlyActive && (
          <Badge bg="secondary" className="ms-2">
            DEACTIVATED
          </Badge>
        )}
      </td>
      <td>{user.email}</td>
      <td>
        <span className="fw-bold">{user.username}</span>
      </td>
      <td>
        <Badge bg="info">{user.role}</Badge>
      </td>
      <td className="text-end">
        <Button
          variant={toggleButtonVariant}
          size="sm"
          onClick={handleToggleActiveStatus}
        >
          {toggleButtonText}
        </Button>
      </td>
    </tr>
  );
};

// Renamed export function
export default function UserManagementCards() {
  // 🚀 Use the custom hook to get all state and logic
  const {
    standardUsers,
    loading,
    isSubmitting,
    showConfirmModal,
    showAddUserModal, // 🆕 New state for Add User Modal
    selectedUser,
    newStatus,
    showFeedbackModal,
    feedbackTitle,
    feedbackMessage,
    feedbackType,
    targetAction,
    modalBodyMessage,
    handleToggleRequest,
    handleCloseConfirmModal,
    handleConfirmAction,
    closeFeedbackModal,
    handleOpenAddUserModal, // 🆕 New handler to open Add User Modal
    handleCloseAddUserModal, // 🆕 New handler to close Add User Modal
    handleAddUser, // 🆕 New handler to submit Add User form
  } = useUserManagement();

  // The component is now primarily focused on rendering
  return (
    <Container>
      <Card className="shadow-sm">
        <Card.Header
          as="h5"
          className="bg-success text-white d-flex justify-content-between align-items-center"
        >
          <span>User Management ({standardUsers.length})</span>
          {/* Button placed in the header for better layout */}
          <Button variant="light" size="sm" onClick={handleOpenAddUserModal}>
            ➕ Add New User
          </Button>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <Table striped bordered hover responsive size="lg">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Username</th>
                  <th>Role</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {standardUsers.length > 0 ? (
                  standardUsers.map((user) => (
                    <StandardUserRow
                      key={user.id}
                      user={user}
                      onToggleRequest={handleToggleRequest}
                    />
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center text-muted">
                      No Standard users currently registered.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* 1. Confirmation Modal (Toggle Active Status) */}
      <ConfirmationModal
        show={showConfirmModal}
        handleClose={handleCloseConfirmModal}
        handleConfirm={handleConfirmAction}
        request={selectedUser}
        newStatus={newStatus}
        isSubmitting={isSubmitting}
        displayedAction={targetAction}
        modalBodyContent={modalBodyMessage}
      />

      {/* 2. Feedback Modal (Success/Error Message) */}
      <FeedbackModal
        show={showFeedbackModal}
        handleClose={closeFeedbackModal}
        title={feedbackTitle}
        message={feedbackMessage}
        type={feedbackType}
      />

      {/* 3. 🆕 Add User Modal */}
      <AddUserModal
        show={showAddUserModal}
        handleClose={handleCloseAddUserModal}
        handleAddUser={handleAddUser}
        isSubmitting={isSubmitting} // Use the general submitting state
      />
    </Container>
  );
}

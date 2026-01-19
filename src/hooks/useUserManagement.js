// bsapp/src/hooks/useUserManagement.js
import { useState, useEffect, useCallback } from "react";
import {
  getStandardUsers,
  toggleUserActiveStatus,
  addUser,
} from "../db/usersDB";

/**
 * Custom hook to handle the state and logic for user management.
 * It manages user data, loading state, submission state, and modal states.
 *
 * @returns {object} An object containing state variables and handler functions.
 */
export default function useUserManagement() {
  // Add User Modal State ---
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  const [standardUsers, setStandardUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- Confirmation Modal State ---
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newStatus, setNewStatus] = useState(""); // 'activated' or 'deactivated'

  // --- Feedback Modal State ---
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackTitle, setFeedbackTitle] = useState("");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");

  // Function to fetch users from the database
  const fetchUsers = useCallback(() => {
    setLoading(true);
    // Simulate data fetching latency
    const timer = setTimeout(() => {
      // Fetching all standard users, active or not, for management purposes
      const allStandardUsers = getStandardUsers();
      setStandardUsers(allStandardUsers);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleOpenAddUserModal = () => {
    setShowAddUserModal(true);
  };

  const handleCloseAddUserModal = () => {
    setShowAddUserModal(false);
  };

  const handleAddUser = (newUserData) => {
    setIsSubmitting(true);
    handleCloseAddUserModal(); // Close the modal immediately

    // Simulate async submission
    setTimeout(() => {
      try {
        // 1. Call the DB function to add the user
        const addedUser = addUser(newUserData);

        // 2. Refresh the user list
        fetchUsers();

        // 3. Show Success Feedback
        setFeedbackTitle("Success! 🎉");
        setFeedbackMessage(
          `User ${addedUser.name} has been successfully added.`
        );
        setFeedbackType("success");
      } catch (error) {
        // 4. Show Error Feedback
        console.error("Add user failed:", error);
        setFeedbackTitle("Error");
        setFeedbackMessage(
          `Failed to add new user. Please check the details and try again.`
        );
        setFeedbackType("error");
      } finally {
        setIsSubmitting(false);
        setShowFeedbackModal(true); // Open feedback modal
      }
    }, 750); // Simulate network latency
  };

  // Handler passed to StandardUserRow to open the Confirmation Modal
  const handleToggleRequest = (user, status) => {
    setSelectedUser(user);
    setNewStatus(status);
    setShowConfirmModal(true);
  };

  // Handler for closing the Confirmation Modal
  const handleCloseConfirmModal = () => {
    setShowConfirmModal(false);
    setSelectedUser(null);
    setNewStatus("");
  };

  // Handler for CONFIRM action in the Confirmation Modal
  const handleConfirmAction = () => {
    if (!selectedUser) return;

    setIsSubmitting(true);

    // Simulate the async update process
    setTimeout(() => {
      // Determine action for feedback message
      const statusAction = newStatus;

      try {
        // Call the database function to toggle the status
        const updatedUser = toggleUserActiveStatus(selectedUser.id);

        // Refresh the user list
        fetchUsers();

        // Show Success Feedback
        setFeedbackTitle("Success");
        setFeedbackMessage(
          `User ${updatedUser.name} has been successfully ${statusAction}.`
        );
        setFeedbackType("success");
      } catch (error) {
        // Show Error Feedback
        console.error("Soft delete failed:", error);
        setFeedbackTitle("Error");
        setFeedbackMessage(
          `Failed to ${statusAction} user ${selectedUser.name}. Please try again.`
        );
        setFeedbackType("error");
      } finally {
        setIsSubmitting(false);
        handleCloseConfirmModal(); // Close confirmation modal
        setShowFeedbackModal(true); // Open feedback modal
      }
    }, 500); // Simulate network latency for the action
  };

  // Calculate props for ConfirmationModal based on state
  const isDeactivation = newStatus === "deactivated";
  // Capitalize the action for display in the title/button
  const targetAction = selectedUser
    ? isDeactivation
      ? "Deactivate"
      : "Activate"
    : "";

  // Create the specific message for the modal body
  const modalBodyMessage = selectedUser
    ? `Are you sure you want to ${targetAction.toLowerCase()} the user
      (${selectedUser.username})?`
    : "Are you sure you want to perform this action?";

  return {
    // State
    standardUsers,
    loading,
    isSubmitting,
    showConfirmModal,
    selectedUser,
    newStatus,
    showFeedbackModal,
    showAddUserModal,
    feedbackTitle,
    feedbackMessage,
    feedbackType,

    // Calculated Props
    targetAction,
    modalBodyMessage,

    // Handlers
    handleToggleRequest,
    handleCloseConfirmModal,
    handleConfirmAction,
    closeFeedbackModal: () => setShowFeedbackModal(false),
    handleOpenAddUserModal,
    handleCloseAddUserModal,
    handleAddUser,
  };
}

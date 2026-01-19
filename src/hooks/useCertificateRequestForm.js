/** @format */

// bsapp/src/controllers/certificateRequestController.js
import { useState } from "react";
import { generateFrontendTransactionId } from "../applications/generateTransactionID";
import { addRequest } from "../db/certificateRequestsDB";

// NEW UTILITY: Creates an awaitable delay to simulate network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Custom hook (or controller function) to manage state and logic for the Certificate Request Page.
 * It encapsulates form data, submission status, API interaction, and preview modal logic.
 *
 * @returns {object} An object containing state variables and handler functions for the form.
 */
const useCertificateRequestForm = () => {
  // Main form submission states
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Preview modal states
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [previewGenerating, setPreviewGenerating] = useState(false);

  // Store submitted data (for demonstration)
  const [submittedData, setSubmittedData] = useState(null);

  // Hardcoded options for certificate types (matching names from your backend templates/seeds)
  const certificateTypeOptions = [
    { value: "Certificate of Residency", label: "Certificate of Residency" },
    { value: "Certificate of Indigency", label: "Certificate of Indigency" },
    { value: "Barangay Clearance", label: "Barangay Clearance" },
  ];

  // Options for static selects (Gender, Civil Status)
  const genderOptions = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
    { value: "Other", label: "Other" },
  ];

  const civilStatusOptions = [
    { value: "Single", label: "Single" },
    { value: "Married", label: "Married" },
    { value: "Widowed", label: "Widowed" },
    { value: "Divorced", label: "Divorced" },
  ];

  // Combined form data for Applicant and Certificate Request
  const [formData, setFormData] = useState({});

  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Handles changes for all text and select inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handles changes for the file input
  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, validIdFile: e.target.files[0] }));
  };

  // Function to convert a file to base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  // Handles the initial "Submit" button click on the main form
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setPreviewGenerating(true);
    setError(null);
    setSuccess(null);

    // Generate transaction ID here (frontend)
    const newTxId = generateFrontendTransactionId(formData.lastName);

    // Set preview data including the generated ID
    setPreviewData({ ...formData, transactionId: newTxId });
    setShowPreviewModal(true);

    setPreviewGenerating(false);
  };

  // Handles the "Confirm & Submit" button click from the modal
  const handleConfirmSubmission = async () => {
    setSubmitting(true); // START: Spinner visible / Button disabled
    setError(null);
    setSuccess(null);

    let base64File = null;
    if (formData.validIdFile) {
      base64File = await toBase64(formData.validIdFile);
    }

    const requestDate = new Date().toISOString();

    const newRequest = {
      ...formData,
      transactionId: previewData.transactionId,
      status: "pending",
      requestDate: requestDate,
      validIdFile: base64File,
      statusDate: "N/A",
      isDeleted: 0,
    };

    try {
      addRequest(newRequest);
      setSubmittedData(newRequest);
      await delay(3000);
      setSuccess("Certificate request submitted successfully!");

      // Reset form fields and terms checkbox
      setFormData({
        firstName: "",
        middleName: "",
        lastName: "",
        suffix: "",
        dateOfBirth: "",
        placeOfBirth: "",
        gender: "",
        nationality: "",
        civilStatus: "",
        contactNumber: "",
        email: "",
        houseNumber: "",
        streetName: "",
        barangay: "",
        cityMunicipality: "",
        province: "",
        postalCode: "",
        certificateName: "",
        purpose: "",
        validIdFile: null,
      });
      setAgreeToTerms(false);
      setPreviewData(null);
    } catch (err) {
      setError("An error occurred during submission."); //
      setSubmitting(false); // END: Stop spinner / Button enabled
      setShowPreviewModal(false);
    } finally {
      setSubmitting(false); // END: Stop spinner / Button enabled
      setShowPreviewModal(false);
    }
  };

  // Handles closing the preview modal (user decides not to confirm)
  const handleClosePreviewModal = () => {
    setShowPreviewModal(false);
    setPreviewData(null);
  };

  return {
    // States
    submitting,
    previewGenerating,
    error,
    success,
    formData,
    agreeToTerms,
    certificateTypeOptions,
    genderOptions,
    civilStatusOptions,
    showPreviewModal,
    previewData,
    submittedData,
    // Handlers
    setAgreeToTerms,
    handleInputChange,
    handleFileChange,
    handleFormSubmit,
    handleConfirmSubmission,
    handleClosePreviewModal,
  };
};

export default useCertificateRequestForm; //

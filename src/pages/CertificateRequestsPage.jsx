/** @format */

// bsapp/src/pages/CertificateRequestsPage.jsx
import { Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Modal,
  // Spinner is no longer needed here, as it's encapsulated in ButtonSpinner
} from "react-bootstrap";
import LoadingSpinner from "../components/common/LoadingSpinner";
import FormInput from "../components/common/FormInput";
import FormSelect from "../components/common/FormSelect";
import ImageUpload from "../components/common/ImageUpload";
import TermsCheckbox from "../components/common/TermsCheckbox";
import ButtonSpinner from "../components/common/ButtonSpinner"; // New import
import useCertificateRequestForm from "../hooks/useCertificateRequestForm.js";
import useSimulateLoading from "../applications/simulateLoading";

// Using the preferred 'export default function' syntax
export default function CertificateRequestsPage() {
  const {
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
    setAgreeToTerms,
    handleInputChange,
    handleFileChange,
    handleFormSubmit,
    handleConfirmSubmission,
    handleClosePreviewModal,
  } = useCertificateRequestForm();

  //simulate loading on initial page load
  const initialPageLoad = useSimulateLoading(500);

  if (initialPageLoad) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-light" style={{ minHeight: "100vh" }}>
      <div className="page-content pb-5 m-3">
        <Container fluid className="ps-4 pe-4">
          <h2>Request Certificate</h2>

          {error && (
            <Alert variant="danger" className="m-3">
              {error}
            </Alert>
          )}
          {success && (
            <Alert variant="success" className="m-3">
              {success}
              {/* Display submitted data */}
              {submittedData && (
                <div className="m-3">
                  <p className="mb-0 mt-2">
                    Your Transaction ID:{" "}
                    <strong className="text-primary">
                      {submittedData.transactionId}
                    </strong>
                  </p>
                  <p className="fst-italic fw-light">
                    Please save this ID to track your request.
                  </p>
                  <p className="mb-0 mt-2">
                    Applicant Name:{" "}
                    <strong>
                      {submittedData.lastName}, {submittedData.firstName}
                    </strong>
                  </p>
                  <p className="mb-2">
                    Certificate Type:{" "}
                    <strong>{submittedData.certificateName}</strong>
                  </p>
                </div>
              )}
              <Button
                variant="success"
                className="m-3"
                onClick={() => window.location.reload()}
              >
                Start New Request
              </Button>
            </Alert>
          )}

          {/* Render the form only if no success message is displayed */}
          {!success && (
            <Form onSubmit={handleFormSubmit}>
              {/* Section: Applicant's Name */}
              <Row className="p-2 mb-2">
                <h5>Applicant's Name</h5>
                <Row className="pb-3">
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="Last Name"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      autoComplete="family-name"
                      required
                    />
                  </Col>
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="First Name"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      autoComplete="given-name"
                      required
                    />
                  </Col>
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="Middle Name"
                      name="middleName"
                      placeholder="Middle Name"
                      value={formData.middleName}
                      onChange={handleInputChange}
                      autoComplete="additional-name"
                    />
                  </Col>
                  <Col xs={10} sm={6} md={2}>
                    <FormInput
                      label="Suffix"
                      name="suffix"
                      placeholder="Suffix"
                      value={formData.suffix}
                      onChange={handleInputChange}
                      autoComplete="honorific-suffix"
                    />
                  </Col>
                </Row>

                {/* Section: Additional Information */}
                <Row className="pb-3">
                  <h5>Additional Information</h5>
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="Date of Birth"
                      name="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      required
                      autoComplete="bday"
                    />
                  </Col>
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="Place of Birth"
                      name="placeOfBirth"
                      placeholder="Place of Birth"
                      value={formData.placeOfBirth}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                  <Col xs={10} sm={6} md={3}>
                    <FormSelect
                      label="Gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      options={genderOptions}
                      required
                    />
                  </Col>
                  <Col xs={10} sm={6} md={3}>
                    <FormSelect
                      label="Civil Status"
                      name="civilStatus"
                      value={formData.civilStatus}
                      onChange={handleInputChange}
                      options={civilStatusOptions}
                      required
                    />
                  </Col>
                </Row>
                <Row className="pb-3">
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="Nationality"
                      name="nationality"
                      placeholder="Nationality"
                      value={formData.nationality}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="Email"
                      name="email"
                      placeholder="Email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      autoComplete="email"
                      required
                    />
                  </Col>
                  <Col xs={10} sm={6} md={3}>
                    <FormInput
                      label="Contact Number"
                      name="contactNumber"
                      placeholder="Contact Number"
                      type="tel"
                      value={formData.contactNumber}
                      onChange={handleInputChange}
                      autoComplete="tel"
                      required
                    />
                  </Col>
                </Row>
              </Row>
              {/* Section: Applicant's Address */}
              <Row className="p-2 pb-2">
                <h5>Applicant's Address</h5>
                <Col xs={10} sm={6} md={3}>
                  <FormInput
                    label="House No."
                    name="houseNumber"
                    placeholder="House No."
                    value={formData.houseNumber}
                    onChange={handleInputChange}
                    required
                  />
                </Col>
                <Col xs={10} sm={6} md={3}>
                  <FormInput
                    label="Street Name"
                    name="streetName"
                    placeholder="Street Name"
                    value={formData.streetName}
                    onChange={handleInputChange}
                    required
                  />
                </Col>
                <Col xs={10} sm={6} md={3}>
                  <FormInput
                    label="Barangay"
                    name="barangay"
                    placeholder="Barangay"
                    value={formData.barangay}
                    onChange={handleInputChange}
                    required
                  />
                </Col>
                <Col xs={10} sm={6} md={3}>
                  <FormInput
                    label="City/Municipality"
                    name="cityMunicipality"
                    placeholder="City/Municipality"
                    value={formData.cityMunicipality}
                    onChange={handleInputChange}
                    required
                  />
                </Col>
              </Row>
              <Row className="p-2 mb-4">
                <Col xs={10} sm={6} md={3}>
                  <FormInput
                    label="Province"
                    name="province"
                    placeholder="Province"
                    value={formData.province}
                    onChange={handleInputChange}
                    required
                  />
                </Col>
                <Col xs={10} sm={6} md={3}>
                  <FormInput
                    label="Postal Code"
                    name="postalCode"
                    placeholder="Postal Code"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    required
                  />
                </Col>
              </Row>
              {/* Section: Certificate Request Details */}
              <Row className="p-2 mb-2">
                <h5>Certificate Details</h5>
                <Row>
                  <Col xs={12} sm={10} md={5} className="mb-3">
                    <FormSelect
                      label="Certificate Type"
                      name="certificateName"
                      value={formData.certificateName}
                      onChange={handleInputChange}
                      options={certificateTypeOptions}
                      required
                    />
                  </Col>
                </Row>
                <Row>
                  <Col xs={12} sm={10} md={6} className="mb-3">
                    <Form.Group controlId="formPurpose">
                      <Form.Label>Purpose of Request</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="purpose"
                        className="border-primary"
                        value={formData.purpose}
                        onChange={handleInputChange}
                        placeholder="E.g., For job application, for school enrollment..."
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Row>
              <Row className="p-2 mb-4">
                <Col xs={12} sm={10} md={5} className="mb-3">
                  <ImageUpload
                    label="Upload Photo of Valid ID (Image or PDF)"
                    name="validIdFile"
                    onChange={handleFileChange}
                    accept="image/*,application/pdf"
                  />
                  <Form.Text className="text-muted">
                    Accepted formats: JPG, PNG, GIF, PDF. Max file size: [e.g.,
                    5MB].
                  </Form.Text>
                </Col>
              </Row>
              {/* Terms and Submission */}
              <Row className="pb-3 mt-3">
                <Col xs={12} sm={10} md={5}>
                  <TermsCheckbox
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                  />
                </Col>
              </Row>
              <Row className="m-3">
                <Col className="d-flex justify-content-start">
                  {/* REFACTORED: Use ButtonSpinner for the main form submit */}
                  <ButtonSpinner
                    type="submit"
                    isLoading={previewGenerating}
                    loadingText="Generating Preview..."
                    defaultText="Submit"
                    size="lg"
                  />
                </Col>
                <Col className="d-flex justify-content-end">
                  <Button as={Link} to="/" variant="danger" size="lg">
                    Cancel
                  </Button>
                </Col>
              </Row>
            </Form>
          )}
        </Container>
      </div>

      {/* Preview Modal */}
      <Modal
        show={showPreviewModal}
        onHide={handleClosePreviewModal}
        size="lg"
        centered
      >
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>Confirm Your Request</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {previewData && (
            <div>
              <p className="lead text-center fw-bold">
                Your generated Transaction ID:{" "}
                <span className="text-info">{previewData.transactionId}</span>
              </p>
              <hr />
              <h5>Applicant Details:</h5>
              <Row className="mb-2">
                <Col>
                  <strong>Name:</strong> {previewData.firstName}{" "}
                  {previewData.middleName} {previewData.lastName}{" "}
                  {previewData.suffix}
                </Col>
                <Col>
                  <strong>DOB:</strong> {previewData.dateOfBirth}
                </Col>
              </Row>
              <Row className="mb-2">
                <Col>
                  <strong>Place of Birth:</strong> {previewData.placeOfBirth}
                </Col>
              </Row>
              <Row className="mb-2">
                <Col>
                  <strong>Gender:</strong> {previewData.gender}
                </Col>
                <Col>
                  <strong>Civil Status:</strong> {previewData.civilStatus}
                </Col>
              </Row>
              <Row className="mb-2">
                <Col>
                  <strong>Email:</strong> {previewData.email}
                </Col>
                <Col>
                  <strong>Contact:</strong> {previewData.contactNumber}
                </Col>
              </Row>
              <h6>Address:</h6>
              <p>
                {previewData.houseNumber} {previewData.streetName},{" "}
                {previewData.barangay},<br />
                {previewData.cityMunicipality}, {previewData.province},{" "}
                {previewData.postalCode}
              </p>
              <hr />
              <h5>Certificate Request Details:</h5>
              <p>
                <strong>Certificate Type:</strong> {previewData.certificateName}
              </p>
              <p>
                <strong>Purpose:</strong> {previewData.purpose}
              </p>
              {previewData.validIdFile && (
                <p>
                  <strong>Valid ID Uploaded:</strong>{" "}
                  {previewData.validIdFile.name}
                </p>
              )}
              <hr />
              <p className="text-muted small">
                Please review all details carefully. Once confirmed, your
                request will be submitted.
              </p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClosePreviewModal}>
            Edit
          </Button>
          {/* REFACTORED: Use ButtonSpinner for the modal submission button */}
          <ButtonSpinner
            variant="primary"
            onClick={handleConfirmSubmission}
            isLoading={submitting}
            loadingText="Submitting..."
            defaultText="Confirm & Submit"
            size="lg"
          />
        </Modal.Footer>
      </Modal>
    </div>
  );
}

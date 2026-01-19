/** @format */

// bsapp/src/services/certificateRequestService.js
import api from "./api"; // Our configured Axios instance

const certificateRequestService = {
  /**
   * Submits a new certificate request along with applicant data and an optional valid ID file.
   * This function prepares the FormData payload for the backend.
   *
   * @param {object} formData - An object containing all applicant and certificate request fields.
   * Expected keys: firstName, lastName, ..., certificateName, purpose, validIdFile (File object or null),
   * AND transactionId (string).
   * @returns {Promise<object>} The response data from the backend.
   * @throws {Error} If the API call fails.
   */
  submitCertificateRequest: async (formData) => {
    const requestPayload = new FormData();

    // Append all applicant fields
    requestPayload.append("firstName", formData.firstName);
    requestPayload.append("middleName", formData.middleName || "");
    requestPayload.append("lastName", formData.lastName);
    requestPayload.append("suffix", formData.suffix || "");
    requestPayload.append("dateOfBirth", formData.dateOfBirth);
    requestPayload.append("placeOfBirth", formData.placeOfBirth);
    requestPayload.append("gender", formData.gender);
    requestPayload.append("nationality", formData.nationality);
    requestPayload.append("civilStatus", formData.civilStatus);
    requestPayload.append("contactNumber", formData.contactNumber);
    requestPayload.append("email", formData.email);
    requestPayload.append("houseNumber", formData.houseNumber);
    requestPayload.append("streetName", formData.streetName);
    requestPayload.append("barangay", formData.barangay);
    requestPayload.append("cityMunicipality", formData.cityMunicipality);
    requestPayload.append("province", formData.province);
    requestPayload.append("postalCode", formData.postalCode);

    // Append certificate request fields
    requestPayload.append("certificateName", formData.certificateName);
    requestPayload.append("purpose", formData.purpose);
    requestPayload.append("transactionId", formData.transactionId); // NEW: Append the generated ID

    if (formData.validIdFile) {
      requestPayload.append("validIdFilename", formData.validIdFile); // Append the actual file
    }

    try {
      const response = await api.post("/certificate-requests", requestPayload);
      return response.data;
    } catch (error) {
      console.error(
        "Error in certificateRequestService.submitCertificateRequest:",
        error
      );
      throw error; // Re-throw to be handled by the calling component
    }
  },
};

export default certificateRequestService;

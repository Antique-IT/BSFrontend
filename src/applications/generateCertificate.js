/** @format */

import { PDFDocument } from "pdf-lib";
import { saveAs } from "file-saver";
import clearanceFormPdf from "../assets/certificates/Clearance.pdf";
import indigencyFormPdf from "../assets/certificates/Indigency.pdf";
import residencyFormPdf from "../assets/certificates/Residency.pdf";

/**
 * Gets the ordinal suffix for a number (e.g., "st", "nd", "rd", "th").
 * @param {number} n - The number to convert.
 * @returns {string} The number with the correct ordinal suffix.
 */
const getOrdinalSuffix = (n) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

/**
 * Generates a PDF file based on the provided request data and template.
 * @param {object} request - The request object containing user and certificate information.
 * @param {string} templatePath - The path to the PDF template file.
 * @param {string} fileName - The name of the file to save.
 */
const generatePDF = async (request, templatePath, fileName) => {
  try {
    const existingPdfBytes = await fetch(templatePath).then((res) =>
      res.arrayBuffer()
    );
    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    const form = pdfDoc.getForm();

    const fullName = `${request.firstName ?? ""} ${
      request.middleName ? request.middleName.charAt(0) + ". " : ""
    }${request.lastName ?? ""} ${request.suffix ?? ""}`.trim();

    form.getTextField("fullName").setText(fullName);

    const birthDate = new Date(request.dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    const dayDifference = today.getDate() - birthDate.getDate();

    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age--;
    }

    form.getTextField("Age").setText(age.toString());
    form.getTextField("civilStatus").setText(request.civilStatus);

    const dateDay = getOrdinalSuffix(today.getDate());
    const dateMonth = today.toLocaleString("default", { month: "long" });
    const dateYear = today.getFullYear().toString();

    form.getTextField("dateYear").setText(dateYear);
    form.getTextField("dateDay").setText(dateDay);
    form.getTextField("dateMonth").setText(dateMonth);

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    saveAs(blob, fileName);
  } catch (err) {
    console.error("Error generating PDF:", err);
  }
};

/**
 * Generates a Barangay Clearance PDF file.
 * @param {object} request - The request object.
 */
export const generateBCClearancePDF = (request) =>
  generatePDF(request, clearanceFormPdf, "Barangay_Clearance.pdf");

/**
 * Generates a Certificate of Indigency PDF file.
 * @param {object} request - The request object.
 */
export const generateBCIndigencyPDF = (request) =>
  generatePDF(request, indigencyFormPdf, "Certificate_of_Indigency.pdf");

/**
 * Generates a Certificate of Residency PDF file.
 * @param {object} request - The request object.
 */
export const generateBCResidencyPDF = (request) =>
  generatePDF(request, residencyFormPdf, "Certificate_of_Residency.pdf");

// New function to handle the dropdown selection and PDF generation
export const handleGeneratePDF = (certificateType, request) => {
  switch (certificateType) {
    case "Barangay Clearance":
      generateBCClearancePDF(request);
      break;
    case "Certificate of Residency":
      generateBCResidencyPDF(request);
      break;
    case "Certificate of Indigency":
      generateBCIndigencyPDF(request);
      break;
    default:
      console.error("Unknown certificate type:", certificateType);
  }
};

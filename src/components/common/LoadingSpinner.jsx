/** @format */

// bsapp/src/components/common/LoadingSpinner.jsx
import React from "react";
import { Spinner } from "react-bootstrap";
import "../../styles/styles.css";

// Modified to use 'export default function' syntax
export default function LoadingSpinner() {
  return (
    <div className="spinner-overlay">
      <div>
        <Spinner
          animation="border"
          role="status"
          style={{ width: "3rem", height: "3rem", color: "#ced4da" }}
        >
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
      <div>
        <h5 className="tx-light">Loading...</h5>
      </div>
    </div>
  );
}

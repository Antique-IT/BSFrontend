/** @format */

// bsapp/src/components/common/SearchTransactionID.jsx
import { useState } from "react";
import { Form, InputGroup, Button, Container, Row, Col } from "react-bootstrap";
import SearchResultsModal from "../common/modals/SearchResultsModal";
import { getRequestByTransactionId } from "../../db/certificateRequestsDB";

export default function SearchTransactionID() {
  const [transactionID, setTransactionID] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchedID, setSearchedID] = useState("");

  const handleClose = () => setShowModal(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const idToSearch = transactionID.trim();
    if (idToSearch === "") {
      alert("Please enter a Transaction ID.");
      return;
    }

    setSearchedID(idToSearch);

    // Search the database
    const request = getRequestByTransactionId(idToSearch);

    // Update state and show modal
    setSearchResult(request);
    setShowModal(true);
    setTransactionID(""); // Clear the input field
  };

  return (
    <Container>
      <Row>
        <Col md={12} sm={12} xs={12}>
          <Form onSubmit={handleSubmit}>
            <InputGroup size="lg">
              <Form.Control
                className="border border-secondary rounded-left"
                placeholder="Search Transaction ID"
                type="text"
                value={transactionID}
                onChange={(e) => setTransactionID(e.target.value)}
                aria-label="Transaction ID search"
              />
              <Button
                variant="secondary"
                className="border border-secondary rounded-right"
                type="submit"
              >
                <i
                  className="bi bi-search text-light"
                  style={{ fontSize: 20 }}
                />
              </Button>
            </InputGroup>
          </Form>
        </Col>
      </Row>

      {/* Render the external modal component and pass all necessary props */}
      <SearchResultsModal
        show={showModal}
        handleClose={handleClose}
        searchResult={searchResult}
        searchedID={searchedID}
      />
    </Container>
  );
}

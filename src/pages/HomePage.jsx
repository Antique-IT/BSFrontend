/** @format */

// bsapp/src/pages/HomePage.jsx
import { Container, Row, Col, Button } from "react-bootstrap";
import { useAuth } from "../controllers/AuthController";
import SearchTransactionID from "../components/common/SearchTransactionID";
import CertificateCards from "../components/common/cards/CertificateCards";
import useSimulateLoading from "../applications/simulateLoading";
import LoadingSpinner from "../components/common/LoadingSpinner";

export default function HomePage() {
  const { isAuthenticated, user } = useAuth();

  //simulate loading on initial page load
  const initialPageLoad = useSimulateLoading(1000);

  if (initialPageLoad) {
    return <LoadingSpinner />;
  }

  return (
    <Container className="mt-5 pt-5">
      <Row className="mb-4 text-center">
        <Col>
          <h1>Welcome to the Barangay Information System</h1>
          {isAuthenticated ? (
            <p className="lead">
              You are logged in as{" "}
              <strong className="text-capitalize fs-4 text-primary">
                {user.username}
              </strong>
              .
            </p>
          ) : (
            <p className="lead">Please log in to access full features.</p>
          )}
        </Col>
      </Row>

      {/* Search Transaction ID section */}
      <Row className="mb-5 justify-content-center">
        <Col md={8}>
          <SearchTransactionID />
        </Col>
      </Row>

      {/* Certificate Cards section */}
      <Row className="mb-5 justify-content-center">
        <Col xs={12}>
          <h2 className="text-center">Available Certificates</h2>
          <CertificateCards />
        </Col>
      </Row>

      {/* Quick Actions section */}
      <Row>
        <Col>
          <h2>Quick Actions</h2>
          <p>Here you can add links or buttons for common tasks.</p>
          {/* Example: A button for requesting a certificate if logged in */}
          {isAuthenticated && (
            <Button variant="primary">Request Certificate</Button>
          )}
        </Col>
      </Row>

      <Row className="mt-5 mb-5">
        <Col>
          <h3>About Barangay Information System</h3>
          <p>
            BISystem is designed to streamline certificate requests and
            management. Our secure platform ensures efficient processing and
            delivery of your important documents.
          </p>
        </Col>
      </Row>
    </Container>
  );
}

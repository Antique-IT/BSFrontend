/** @format */

// bsapp/src/components/common/CertificateCards.jsx
import { Button, Card, Container, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import indigencyImg from "../../../assets/img/indigency.png";
import residencyImg from "../../../assets/img/residency.png";
import clearanceImg from "../../../assets/img/clearance.png";

// Modified to use 'export default function' syntax
export default function CertificateCards() {
  return (
    <Container>
      <Row className="d-flex justify-content-center pt-2 pb-2">
        <Col md={4} sm={6} xs={12}>
          <Card
            as={Link}
            to="/request-certificate"
            className="border-secondary mb-3 text-decoration-none"
          >
            <Card.Img className="ps-5 pe-5 pt-3" src={indigencyImg} />
            <Row>
              <Card.Body>
                <Card.Title className="text-center">
                  Certificate of Indigency
                </Card.Title>
                <Card.Text className="ms-3 me-3">
                  Document that Proves low-income status to access government
                  aid, fee waivers, or social welfare programs like 4Ps.
                </Card.Text>
                <Button
                  as={Link}
                  to="/request-certificate"
                  className="ms-3"
                  variant="primary"
                >
                  Request
                </Button>
              </Card.Body>
            </Row>
          </Card>
        </Col>
        <Col md={4} sm={6} xs={12}>
          <Card
            as={Link}
            to="/request-certificate"
            className="border-secondary mb-3 text-decoration-none"
          >
            <Card.Img className="ps-5 pe-5 pt-3" src={residencyImg} />
            <Row>
              <Card.Body>
                <Card.Title className="text-center">
                  Certificate of Residency
                </Card.Title>
                <Card.Text className="ms-3 me-3">
                  Document that confirms local residence for school enrollment,
                  ID applications, or claiming community-based benefits.
                </Card.Text>
                <Button
                  as={Link}
                  to="/request-certificate"
                  className="ms-3"
                  variant="primary"
                >
                  Request
                </Button>
              </Card.Body>
            </Row>
          </Card>
        </Col>
        <Col md={4} sm={6} xs={12}>
          <Card
            as={Link}
            to="/request-certificate"
            className="border-secondary mb-3 text-decoration-none"
          >
            <Card.Img className="ps-5 pe-5 pt-3" src={clearanceImg} />
            <Row>
              <Card.Body>
                <Card.Title className="text-center">
                  Barangay Clearance
                </Card.Title>
                <Card.Text className="ms-3 me-3">
                  Document that certifies no unresolved disputes/violations,
                  often required for jobs, permits, or legal transactions.
                </Card.Text>
                <Button
                  as={Link}
                  to="/request-certificate"
                  className="ms-3"
                  variant="primary"
                >
                  Request
                </Button>
              </Card.Body>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

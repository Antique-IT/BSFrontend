/** @format */

// bsapp/src/pages/Dashboard/AdminDashboardPage.jsx
import React from "react";
import { Container, Card, Row } from "react-bootstrap";
import { useAuth } from "../../controllers/AuthController";
import LoadingSpinner from "../../components/common/LoadingSpinner"; // Import LoadingSpinner
import useSimulateLoading from "../../applications/simulateLoading"; // Import the utility hook

import UserCards from "../../components/common/cards/UserCards";
import UserManagementCards from "../../components/common/cards/UserManagementCards";

export default function AdminDashboardPage() {
  const { isAuthenticated, user, loading: authLoading } = useAuth();

  const dashboardLoading = useSimulateLoading(500);

  if (authLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return null;
  }

  if (dashboardLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page-content">
      <Container className="my-5">
        <Card>
          <Card.Header as="h3" className="text-center">
            Admin Dashboard
          </Card.Header>
          <Card.Body>
            {user ? (
              <>
                <Row>
                  <h5 className="ms-2">User Information</h5>
                </Row>
                <Row>
                  <UserCards user={user} />
                </Row>
                <hr />
                <Row>
                  <h5 className="m-2">Admin Services:</h5>
                </Row>
                <Row>
                  <UserManagementCards />
                </Row>
                <hr />
                <Row>
                  <p>Manage Certificates, View System Logs.</p>
                </Row>
              </>
            ) : (
              <p>No user data available.</p>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

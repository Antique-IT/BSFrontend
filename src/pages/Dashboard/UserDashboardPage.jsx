/** @format */

// bsapp/src/pages/Dashboard/UserDashboardPage.jsx
import React, { useState, useEffect, useCallback } from "react";
import { Container, Card, Row, Tab, Tabs } from "react-bootstrap";
import { useAuth } from "../../controllers/AuthController";

import LoadingSpinner from "../../components/common/LoadingSpinner";
import useSimulateLoading from "../../applications/simulateLoading";

import { fetchPendingRequests } from "../../applications/fetchPendingRequests";
import { fetchApprovedRequests } from "../../applications/fetchApprovedRequest";
import { fetchDeclinedRequests } from "../../applications/fetchDeclinedRequests";
import { fetchDeletedRequests } from "../../applications/fetchDeletedRequests";

import PendingRequestTab from "../../components/common/tabs/PendingRequestTab";
import ApprovedRequestTab from "../../components/common/tabs/ApprovedRequestTab";
import DeclinedRequestTab from "../../components/common/tabs/DeclinedRequestTab";
import DeletedRequestTab from "../../components/common/tabs/DeletedRequestTab";

import UserCards from "../../components/common/cards/UserCards";

export default function UserDashboardPage() {
  const { isAuthenticated, user, loading: authLoading } = useAuth();

  // State for all four request types
  const [pendingRequests, setPendingRequests] = useState([]);
  const [approvedRequests, setApprovedRequests] = useState([]);
  const [declinedRequests, setDeclinedRequests] = useState([]); // New State
  const [deletedRequests, setDeletedRequests] = useState([]); // New State

  const [key, setKey] = useState("pending"); // Active tab state

  const dashboardLoading = useSimulateLoading(500);

  // INDEPENDENT FETCH FUNCTIONS (Memoized)
  // These are pure functions wrapped in useCallback, dependent only on 'user'.
  const fetchPending = useCallback(() => {
    if (user) {
      // NOTE: Ensure fetchPendingRequests accepts and uses the 'user' parameter
      const userPendingRequests = fetchPendingRequests(user);
      setPendingRequests(userPendingRequests);
      console.log("Pending Requests refreshed.");
    } else {
      setPendingRequests([]);
    }
  }, [user]);

  const fetchApproved = useCallback(() => {
    if (user) {
      const userApprovedRequests = fetchApprovedRequests(user);
      setApprovedRequests(userApprovedRequests);
      console.log("Approved Requests refreshed.");
    } else {
      setApprovedRequests([]);
    }
  }, [user]);

  const fetchDeclined = useCallback(() => {
    if (user) {
      const userDeclinedRequests = fetchDeclinedRequests(user);
      setDeclinedRequests(userDeclinedRequests);
      console.log("Declined Requests refreshed.");
    } else {
      setDeclinedRequests([]);
    }
  }, [user]);

  const fetchDeleted = useCallback(() => {
    if (user) {
      const userDeletedRequests = fetchDeletedRequests(user);
      setDeletedRequests(userDeletedRequests);
      console.log("Deleted Requests refreshed.");
    } else {
      setDeletedRequests([]);
    }
  }, [user]);

  // CONDITIONAL FETCHING EFFECT (Initial Load and Tab Change)
  useEffect(() => {
    if (!dashboardLoading && user) {
      // Only call the fetch function corresponding to the active tab (key)
      switch (key) {
        case "pending":
          fetchPending();
          break;
        case "approved":
          fetchApproved();
          break;
        case "declined":
          fetchDeclined();
          break;
        case "trash":
          fetchDeleted();
          break;
        default:
          break;
      }
    }
    // The effect runs when the dashboard is done loading, the user changes, or the active tab changes
  }, [
    dashboardLoading,
    user,
    key,
    fetchPending,
    fetchApproved,
    fetchDeclined,
    fetchDeleted,
  ]);

  // STATUS CHANGE HANDLER (Update on Action)
  // This handles the necessary re-fetches after a request is moved.
  const handleStatusChangeAndRefetch = useCallback(
    (newStatus) => {
      // Refresh only the CURRENTLY ACTIVE tab's list (from which the item was moved).
      // The target list (newStatus) will only refresh when the user switches to that tab
      // due to the logic in the main useEffect hook.
      switch (key) {
        case "pending":
          fetchPending();
          console.log(`Status changed. Refreshed Pending list.`);
          break;
        case "approved":
          fetchApproved();
          console.log(`Status changed. Refreshed Approved list.`);
          break;
        case "declined":
          fetchDeclined();
          console.log(`Status changed. Refreshed Declined list.`);
          break;
        case "trash":
          fetchDeleted();
          console.log(`Status changed. Refreshed Trash list.`);
          break;
        default:
          break;
      }
    },
    [key, fetchPending, fetchApproved, fetchDeclined, fetchDeleted]
  );

  // RENDERING & UI LOGIC (No Change)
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
            User Dashboard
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
                  <h5 className="m-2">Certificate Requests</h5>
                </Row>
                <Row>
                  <Tabs
                    id="controlled-tab-example"
                    activeKey={key}
                    onSelect={(k) => setKey(k)} // Changing 'key' triggers the useEffect for fetching
                    className="mb-3"
                  >
                    <Tab eventKey="pending" title="Pending">
                      <PendingRequestTab
                        pendingRequests={pendingRequests}
                        // Pass the combined re-fetch handler for status changes
                        onStatusChange={handleStatusChangeAndRefetch}
                      />
                    </Tab>
                    <Tab eventKey="approved" title="Approved">
                      <ApprovedRequestTab
                        approvedRequests={approvedRequests}
                        onStatusChange={handleStatusChangeAndRefetch}
                      />
                    </Tab>
                    <Tab eventKey="declined" title="Declined">
                      <DeclinedRequestTab
                        declinedRequests={declinedRequests}
                        onStatusChange={handleStatusChangeAndRefetch}
                      />
                    </Tab>
                    <Tab eventKey="trash" title="Trash">
                      <DeletedRequestTab
                        deletedRequests={deletedRequests}
                        onStatusChange={handleStatusChangeAndRefetch}
                      />
                    </Tab>
                  </Tabs>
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

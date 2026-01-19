/** @format */

// bsapp/src/pages/LoginPage.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Container, Card, Modal } from "react-bootstrap";
import { useAuth } from "../controllers/AuthController";
import LoadingSpinner from "../components/common/LoadingSpinner";
import useSimulateLoading from "../applications/simulateLoading";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Consolidated error state for simpler management
  const [error, setError] = useState(null);

  const { login, isAuthenticated, user, loading } = useAuth();
  const navigate = useNavigate();

  // --- Initial authentication check on component mount ---
  useEffect(() => {
    if (isAuthenticated && !loading) {
      if (user?.role === "Admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }
    }
  }, [isAuthenticated, navigate, loading, user]);

  // --- Modal Close Handler ---
  const handleCloseError = () => {
    setError(null);
  };

  // --- Form Submission Handler ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Clear previous errors on new submission
    setLoginLoading(true);

    try {
      await login(username, password);
      // Navigation handled by the useEffect hook on success
    } catch (err) {
      console.error("Login failed:", err);

      let errorMessage = "An unexpected error occurred. Please try again.";
      let errorTitle = "Login Failed";

      // 1. Check for specific API response errors
      if (err.response && err.response.data) {
        if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (err.response.status === 401) {
          errorMessage = "Invalid username or password.";
        }
      }
      // 2. Check for network/client-side errors
      else if (err.message) {
        errorMessage = `Network Error: ${err.message}`;
        errorTitle = "Connection Error";
      }

      // Set the consolidated error state
      setError({
        title: errorTitle,
        body: errorMessage,
        variant: "danger",
      });

      // Clear the password field after failed attempt (Security Best Practice)
      setPassword("");
    } finally {
      setLoginLoading(false);
    }
  };

  //simulate loading on initial page load
  const initialPageLoad = useSimulateLoading(500);

  if (initialPageLoad) {
    return <LoadingSpinner />;
  }

  return (
    <div className="m-2 mt-5 mb-5 d-flex justify-content-center align-items-center">
      <Container className="mt-5 mb-5">
        <Card style={{ maxWidth: "400px", margin: "auto" }}>
          <Card.Header as="h3" className="text-center">
            Personnel Login
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formBasicUsername">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Form.Group>
              <div className="pt-2 d-flex ">
                <Button
                  variant="primary"
                  type="submit"
                  size="lg"
                  className="w-100 m-2"
                  disabled={loginLoading}
                >
                  {loginLoading ? "Logging in..." : "Login"}
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>

      <Modal show={!!error} onHide={handleCloseError} centered size="sm">
        <Modal.Header
          closeButton
          className={`bg-${error?.variant || "danger"} text-white`}
        >
          <Modal.Title>{error?.title || "Error"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>{error?.body}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseError}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

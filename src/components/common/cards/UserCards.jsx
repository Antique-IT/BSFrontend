// bsapp/src/components/common/cards/UserCards.jsx
import { Row, Col } from "react-bootstrap";
import PropTypes from "prop-types"; // Import PropTypes for type-checking

/**
 * A component to display key user information in cards/rows on the dashboard.
 *
 * @param {object} props - The component props.
 * @param {object} props.user - The user object from the Auth context.
 */
export default function UserCards({ user }) {
  if (!user) {
    return <p>User data is not available.</p>;
  }

  return (
    <Row className="d-flex justify-content-center text-center flex-wrap">
      <Col>
        <h6 className="p-2">
          Welcome,{" "}
          <span className="fw-bold text-capitalize text-primary">
            {user.username}!
          </span>
        </h6>
      </Col>
      <Col>
        <h6 className="p-2">
          Access Level:{" "}
          <span className="fw-bold text-primary">{user.role}</span>
        </h6>
      </Col>
      <Col>
        <h6 className="p-2">
          Account Status: <span className="fw-bold text-primary">Active</span>
        </h6>
      </Col>
      <Col>
        <h6 className="p-2">
          Member Since: <span className="fw-bold text-primary">N/A</span>
        </h6>
      </Col>
    </Row>
  );
}

// Add prop types for better type checking
UserCards.propTypes = {
  user: PropTypes.shape({
    username: PropTypes.string.isRequired,
    // Add other expected user properties here
  }).isRequired,
};

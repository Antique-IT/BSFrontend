/** @format */

// src/components/common/ButtonSpinner.jsx
import { Button, Spinner } from "react-bootstrap";

/**
 * Renders a primary button with an optional loading spinner and text.
 * @param {object} props
 * @param {boolean} props.isLoading - Whether to show the spinner and loadingText.
 * @param {string} props.loadingText - The text to display when loading (e.g., "Submitting...").
 * @param {string} props.defaultText - The text to display when not loading (e.g., "Submit").
 * @param {string} props.variant - The button variant (default 'primary').
 * @param {string} props.size - The button size (default 'lg').
 * @param {string} props.type - The button type (default 'button', use 'submit' for forms).
 */
export default function ButtonSpinner({
  isLoading,
  loadingText,
  defaultText,
  variant = "primary",
  size = "lg",
  onClick,
  disabled,
  type = "button",
  ...rest
}) {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled || isLoading} // Disable if explicitly disabled OR if loading
      type={type}
      {...rest}
    >
      {isLoading ? (
        <>
          <Spinner
            as="span"
            animation="border"
            size="sm"
            role="status"
            aria-hidden="true"
            style={{ borderWidth: "0.1em" }}
          />
          <span className="ms-2">{loadingText}</span>
        </>
      ) : (
        defaultText
      )}
    </Button>
  );
}

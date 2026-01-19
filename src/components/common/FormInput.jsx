/** @format */

// bsapp/src/components/common/FormInput.jsx
import { Form, FloatingLabel } from "react-bootstrap";

// Changed to 'export default function' syntax
export default function FormInput({
  label,
  name,
  type = "text", // Default type to text
  value,
  onChange,
  required = false, // Default to not required
  autoComplete,
  placeholder,
  className,
  ...props // Allows passing any other HTML input attributes
}) {
  return (
    <Form.Group>
      <FloatingLabel label={label} className={className}>
        <Form.Control
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="mb-3 border-primary"
          {...props}
        />
      </FloatingLabel>
    </Form.Group>
  );
}
// The previous 'export default FormInput;' is now removed.

/** @format */

// bsapp/src/components/common/FormSelect.jsx
import { Form, FloatingLabel } from "react-bootstrap";

// Modified to use 'export default function' syntax
export default function FormSelect({
  label,
  name,
  value,
  onChange,
  options = [], // Array of { value: '...', label: '...' }
  required = false,
  className,
  ...props
}) {
  return (
    <FloatingLabel label={label} className={className}>
      <Form.Select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="mb-3 border-primary"
        {...props}
      >
        <option value="">Select {label}</option> {/* Default empty option */}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Form.Select>
    </FloatingLabel>
  );
}

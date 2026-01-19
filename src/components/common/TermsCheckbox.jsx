// bsapp/src/components/common/TermsCheckbox.jsx
import { Form } from "react-bootstrap";

export default function TermsCheckbox({
  checked,
  onChange,
  required = true,
  ...props
}) {
  return (
    <Form.Group className="mb-3" controlId="formTermsCheckbox">
      <Form.Check
        type="checkbox"
        className="custom-checkbox"
        label={
          <>
            I agree to the{" "}
            <a href="null" onClick={(e) => e.preventDefault()}>
              Terms and Conditions
            </a>
          </>
        }
        checked={checked}
        onChange={onChange}
        required={required} // Usually terms are required
        {...props}
      />
    </Form.Group>
  );
}

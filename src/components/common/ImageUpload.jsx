/** @format */

// bsapp/src/components/common/ImageUpload.jsx
import { useState, useEffect } from "react";
import { Form, Image } from "react-bootstrap";

// Modified to use 'export default function' syntax
export default function ImageUpload({
  label,
  name,
  onChange,
  initialImage = null,
  ...props
}) {
  const [preview, setPreview] = useState(initialImage);

  // Effect to handle initial image or reset preview if file changes
  useEffect(() => {
    if (initialImage) {
      setPreview(initialImage);
    } else {
      setPreview(null);
    }
  }, [initialImage]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a URL for the image preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
    // Pass the file object up to the parent component
    onChange({ target: { name, files: e.target.files } });
  };

  return (
    <Form.Group className="mb-3" controlId={`formFile${name}`}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        type="file"
        name={name}
        onChange={handleFileChange}
        accept="image/*" // Restrict to image files
        className="border-primary"
        {...props}
      />
      {preview && (
        <div className="mt-2">
          <Image
            src={preview}
            alt="Image Preview"
            fluid
            thumbnail
            style={{ maxHeight: "200px" }}
          />
        </div>
      )}
    </Form.Group>
  );
}

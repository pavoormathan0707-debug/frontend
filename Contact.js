import React from "react";
import { Form, Button } from "react-bootstrap";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Complaint added successfully");
  };

  return (
    <div style={{ backgroundColor: "lightpink", padding: "70px" }}>

      <div className="text-center">
        <h3>Contact Us</h3>
        <p>Email: vs@domain.com</p>
        <p>Phone: +91 79041 79720</p>
      </div>

      <br />

      {/* ✅ FORM */}
      <Form onSubmit={handleSubmit}>
        <div style={{ marginLeft: "310px" }}>
          <Form.Group>
            <Form.Label>Phone Number</Form.Label>
            <Form.Control
              style={{ width: "400px" }}
              type="tel"
              placeholder="Enter 10 digit mobile number"
              pattern="[0-9]{10}"
              required
            />

            <Form.Label>Complaint / Feedback</Form.Label>
            <Form.Control
              style={{ width: "400px", height: "100px" }}
              as="textarea"
              placeholder="Write your complaint or feedback here..."
              required
            />
          </Form.Group>
        </div>

        <br />

        {/* ✅ SUBMIT BUTTON */}
        <Button
          type="submit"
          style={{ backgroundColor: "red", marginLeft: "450px" }}
        >
          Add complaint
        </Button>
      </Form>

    </div>
  );
}

export default Contact;

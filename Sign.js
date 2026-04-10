import React from "react";
import { Button, Form } from "react-bootstrap";

function Sign() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successfully");
  };

  return (
    <div style={{ backgroundColor: "lightsalmon", padding: "70px" }}>
      <h3 className="text-dark text-center">Sign In</h3>

      {/* ✅ FORM */}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">

          <Form.Label style={{ marginLeft: "400px", fontWeight: "bolder" }}>
            Email address
          </Form.Label>
          <Form.Control
            type="email"
            style={{ width: "300px", marginLeft: "400px" }}
            required
          />

          <Form.Label style={{ marginLeft: "400px", fontWeight: "bolder" }}>
            Password
          </Form.Label>
          <Form.Control
            type="password"
            style={{ marginLeft: "400px", width: "300px" }}
            required
          />

          <br />

          {/* ✅ SUBMIT BUTTON */}
          <Button
            type="submit"
            style={{ marginLeft: "400px", width: "300px", backgroundColor: "black" }}
          >
            Sign In
          </Button>

        </Form.Group>
      </Form>

    </div>
  );
}

export default Sign;

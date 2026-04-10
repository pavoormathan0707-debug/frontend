import React from "react";
import {  Button, Form } from "react-bootstrap";

function Account({ show }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Account Created Successfully!");

  };

    return(
       <div style={{backgroundColor: 'lightpink',padding: '70px'}}>
        <h3 className="text-dark text-center">Create Account</h3>
        <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-center" style={{marginLeft: '400px',fontWeight: 'bolder'}}>Full Name</Form.Label>
                    <Form.Control type="text" style={{width: '350px', marginLeft: '400px'}} required/>
                    <Form.Label className="text-center" style={{marginLeft: '400px',fontWeight: 'bolder'}}>Email address</Form.Label>
                    <Form.Control type="email" style={{width: '350px', marginLeft: '400px'}} required/>
                    <Form.Label className="text-center" style={{marginLeft: '400px',fontWeight: 'bolder'}}>Password</Form.Label>
                    <Form.Control type="password" style={{width: '350px', marginLeft: '400px'}} required/>
                    <Form.Label className="text-center" style={{marginLeft: '400px',fontWeight: 'bolder'}}>Conform Password</Form.Label>
                    <Form.Control type="password" style={{width: '350px', marginLeft: '400px'}} required/>
                    <br></br>
                    <Button type="submit"  style={{width: '350px', marginLeft: '400px'}}>Sign Up</Button>

                    </Form.Group>
                    </Form>
   
       
       </div>
    )
}
export default Account;
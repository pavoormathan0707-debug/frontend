import React from "react";
import { Card, Button, Form } from "react-bootstrap";
import veg3 from './pictures/veg3.jpg';
import tom from './pictures/tomato.jpg';
import pot from './pictures/potato.webp';
import car from './pictures/carrot.jpg';
import bri from './pictures/brinjal.webp';
import ben from './pictures/veens.webp';
import pum from './pictures/pumkin.webp';


function Vegetables(){
     const handleSubmit = (e) => {
    e.preventDefault();
    alert("Ordered Successfully");
     }
    return(
        <div style={{backgroundColor: 'lightgoldenrodyellow', padding: '70px'}}>
            <h2 className="text-center"style={{color: 'purple'}}>Fresh Vegetables</h2>
            <h3 className="text-center" style={{color: 'red'}}><i class="bi bi-truck"> Online Delivery Also Available...</i></h3>

            <br>
            </br>
            <div>
                <img src={veg3} style={{width: '800px', height: '400px', marginLeft: '200px'}}/>
            </div>
            <br>
            </br>
            <h2 className="text-center text-dark" style={{fontWeight: 'bolder',fontFamily:'monospace'}}><i class="bi bi-truck"> For Order</i></h2>
            <div className="d-flex">
            <Card style={{width: '25rem', backgroundColor: 'lightskyblue'}}>
                <Card.Img variant="top" src={tom} />
                <Card.Body className="text-center">
                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Tomato</Card.Title>
                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹20)</Card.Text>
                    <Form onSubmit={handleSubmit}>
                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                    <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                    <Form.Control type="number" style={{ width: '140px' }} required/>
                     </Form.Group>
                    <br>
                    </br>
                    <Button type="submit" variant="success" >Order</Button>
                    
                     </Form>
                </Card.Body>
            </Card>

            <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                <Card.Img variant="top" src={pot} />
                <Card.Body className="text-center">
                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Potato</Card.Title>
                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹30)</Card.Text>
                    <Form onSubmit={handleSubmit}>
                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                    <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                    <Form.Control type="number" style={{ width: '140px' }} required />
                    </Form.Group>
                    <br>
                    </br>
                    <Button type="submit" variant="success" >Order</Button>
                    </Form>
                </Card.Body>
            </Card>

            <Card style={{width: '25rem', backgroundColor: 'lightskyblue', marginLeft: '50px'}}>
                <Card.Img variant="top" src={bri} />
                <Card.Body className="text-center">
                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Brinjal</Card.Title>
                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹50)</Card.Text>
                    <Form onSubmit={handleSubmit}>
                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                    <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                    <Form.Control type="number" style={{ width: '140px' }} required />
                    </Form.Group>
                    <br>
                    </br>
                    <Button type="submit" variant="success" >Order</Button>
                </Form>
                </Card.Body>
            </Card>
            </div>
            <br>
            </br>

            <div className="d-flex">
                <Card style={{width: '25rem', backgroundColor: 'lightskyblue'}}>
                <Card.Img variant="top" src={car} />
                <Card.Body className="text-center">
                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Carrot</Card.Title>
                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹30)</Card.Text>
                    <Form onSubmit={handleSubmit}>
                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                    <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                    <Form.Control type="number" style={{ width: '140px' }} required />
                    </Form.Group>
                    <br>
                    </br>
                    <Button type="submit" variant="success">Order</Button>
               </Form>
                </Card.Body>
            </Card>

             <Card style={{width: '25rem', backgroundColor: 'lightskyblue', marginLeft: '50px'}}>
                <Card.Img variant="top" src={pum} />
                <Card.Body className="text-center">
                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Pumkin</Card.Title>
                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹10)</Card.Text>
                    <Form onSubmit={handleSubmit}>
                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                    <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                    <Form.Control type="number" style={{ width: '140px' }} required/>
                    </Form.Group>
                    <br>
                    </br>
                    <Button type="submit" variant="success">Order</Button>
                    </Form>
                </Card.Body>
            </Card>

            <Card style={{width: '25rem', backgroundColor: 'lightskyblue', marginLeft: '50px'}}>
                <Card.Img variant="top" src={ben} />
                <Card.Body className="text-center">
                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Beens</Card.Title>
                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹15)</Card.Text>
                    <Form onSubmit={handleSubmit}>
                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                    <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                    <Form.Control type="number" style={{ width: '140px' }} required/>
                    </Form.Group>
                    <br>
                    </br>
                    <Button type="submit" variant="success">Order</Button>
               </Form>
                </Card.Body>
            </Card>
            </div>
            <br>
            </br>
            
            <footer class="bg-dark text-light pt-4">
  <div class="container">
    <div class="row">

      <div class="col-md-4 mb-3">
        <h5 style={{marginLeft: '120px'}}>VS Groceries</h5>
        <p className="text-white text-center">Our shop has fresh <span style={{color: 'red'}}> Fruits, vegetables</span> and good quality <span style={{color: 'red'}}> Snacks</span> are available here.And all varities <span style={{color:'red'}}>Ice creams</span> also available here...</p>
      </div>

      <div class="col-md-4 mb-3">
        <h5>Quick Links</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="text-light text-decoration-none">Home</a></li>
          <li><a href="#" class="text-light text-decoration-none">Vegetables</a></li>
          <li><a href="#" class="text-light text-decoration-none">Fruits</a></li>
          <li><a href="#" class="text-light text-decoration-none">Snacks</a></li>
        <li><a href="#" class="text-light text-decoration-none">Ice Cream</a></li>
        <li><a href="#" class="text-light text-decoration-none">Contact as</a></li>
        <li><a href="#" class="text-light text-decoration-none">Buy Now</a></li>
        <li><a href="#" class="text-light text-decoration-none">Creat Account</a></li>
        <li><a href="#" class="text-light text-decoration-none">Sign up</a></li>
        
        </ul>
      </div>

      <div class="col-md-4 mb-3">
        <h5>Contact</h5>
        <p class="small mb-1">Email: vs@domain.com</p>
        <p class="small mb-0">Phone: +91 79041 79720</p>
      </div>

    </div>


    <div class="text-center pb-3">
      <small>&copy; 2026 My Website. All rights reserved.</small>
    </div>
  </div>
</footer>

        </div>
        
    )
}
export default Vegetables;
import React from "react";
import { Card,Button,Form } from "react-bootstrap";
import Var from './pictures/var.avif';
import stop from './pictures/ice.webp';
import tiger from './pictures/tiger.webp';
import ice from './pictures/ice.jpg';
import des from './pictures/des.webp';
import ston from './pictures/ston.jpg';
import sta from './pictures/sta.png';
function Ice(){
     const handleSubmit = (e) => {
    e.preventDefault();
    alert("Ordered Successfully");
     }
    return(
        <div style={{backgroundColor: 'lightgoldenrodyellow', padding: '70px'}}>
                    <h2 className="text-center"style={{color: 'purple'}}>Ice Cream varities</h2>
        <h3 className="text-center" style={{color: 'red'}}><i class="bi bi-truck"> Online Delivery Also Available...</i></h3>
        <br>
        </br>
         <div>
                <img src={Var} style={{width: '1000px', height: '700px', marginLeft: '50px'}} />
                </div>
                 <br>
                </br>
                 <h2 className="text-center text-dark" style={{fontWeight: 'bolder',fontFamily:'monospace'}}><i class="bi bi-truck"> For Order</i></h2>
                <br>
                </br>
                <div className="d-flex">
                    <Card style={{width: '25rem', backgroundColor: 'lightskyblue'}}>
                                    <Card.Img variant="top" src={stop} />
                                    <Card.Body className="text-center">
                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Stopery flaver</Card.Title>
                                    <Card.Text style={{fontWeight: 'bolder'}}>Price:  ₹70</Card.Text>
                                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                    <Form.Label style={{ fontWeight: 'bolder' }}> Count:</Form.Label>
                                    <Form.Control type="number" style={{ width: '140px' }} />
                                    </Form.Group>
                                    <br>
                                    </br>
                                    <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                                    </Card.Body>
                                    </Card>

                         <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                                         <Card.Img variant="top" src={tiger} />
                                                                        <Card.Body className="text-center">
                                                                            <Card.Title style={{fontWeight: 'bolder'}}>Name: Tiger Tail</Card.Title>
                                                                            <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹80</Card.Text>
                                                                            <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                                                            <Form.Label style={{ fontWeight: 'bolder' }}> Count:</Form.Label>
                                                                            <Form.Control type="number" style={{ width: '140px' }} />
                                                                            </Form.Group>
                                                                            <br>
                                                                            </br>
                                                                            <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                                                                        </Card.Body>
                                                                    </Card>

                                                                     <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                                                                                     <Card.Img variant="top" src={ice} />
                                                                                                                    <Card.Body className="text-center">
                                                                                                                        <Card.Title style={{fontWeight: 'bolder'}}>Name: Coan ice</Card.Title>
                                                                                                                        <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹20</Card.Text>
                                                                                                                        <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                                                                                                        <Form.Label style={{ fontWeight: 'bolder' }}> Count:</Form.Label>
                                                                                                                        <Form.Control type="number" style={{ width: '140px' }} />
                                                                                                                        </Form.Group>
                                                                                                                        <br>
                                                                                                                        </br>
                                                                                                                        <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                                                                                                                    </Card.Body>
                                                                                                                </Card>
                                                                                                                </div>
                                                                                                                <br>
                                       </br>
                                    <div className="d-flex">
                                     <Card style={{width: '25rem', backgroundColor: 'lightskyblue'}}>
                                    <Card.Img variant="top" src={des} />
                                    <Card.Body className="text-center" style={{paddingTop: '150px'}}>
                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Frozen Desert</Card.Title>
                                    <Card.Text style={{fontWeight: 'bolder'}}>Price:  ₹150</Card.Text>
                                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                    <Form.Label style={{ fontWeight: 'bolder' }}> Count:</Form.Label>
                                    <Form.Control type="number" style={{ width: '140px' }} />
                                    </Form.Group>
                                    <br>
                                    </br>
                                    <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                                    </Card.Body>
                                    </Card>  

                                     <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                                                                                     <Card.Img variant="top" src={ston} />
                                                                                                                    <Card.Body className="text-center">
                                                                                                                        <Card.Title style={{fontWeight: 'bolder'}}>Name: Stone Spot Creamery </Card.Title>
                                                                                                                        <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹70</Card.Text>
                                                                                                                        <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                                                                                                        <Form.Label style={{ fontWeight: 'bolder' }}> Count:</Form.Label>
                                                                                                                        <Form.Control type="number" style={{ width: '140px' }} />
                                                                                                                        </Form.Group>
                                                                                                                        <br>
                                                                                                                        </br>
                                                                                                                        <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                                                                                                                    </Card.Body>
                                                                                                                </Card>
     <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                                                                                     <Card.Img variant="top" src={sta} />
                                                                                                                    <Card.Body className="text-center">
                                                                                                                        <Card.Title style={{fontWeight: 'bolder'}}>Name: Stabery</Card.Title>
                                                                                                                        <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹50</Card.Text>
                                                                                                                        <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                                                                                                        <Form.Label style={{ fontWeight: 'bolder' }}> Count:</Form.Label>
                                                                                                                        <Form.Control type="number" style={{ width: '140px' }} />
                                                                                                                        </Form.Group>
                                                                                                                        <br>
                                                                                                                        </br>
                                                                                                                        <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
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
export default Ice;
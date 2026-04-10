import React from "react";
import { Card,Button,Form } from "react-bootstrap";
import snacks from './pictures/snacks.jpg';
import muruku from './pictures/muruku.jpg';
import chav from './pictures/chav.webp';
import mix from './pictures/mix.jpg';
import milk from './pictures/milk.webp';
import bis from './pictures/bis.png';
import marie from './pictures/marie.jpg';
import dairy from './pictures/dairy.webp';
import star from './pictures/star.jpg';
import munch from './pictures/munch.webp';
import lays from './pictures/lays.jpg';
import kur from './pictures/kur.gif';
import binko from './pictures/binko.webp';
function Snacks(){
     const handleSubmit = (e) => {
    e.preventDefault();
    alert("Ordered Successfully");
     }
    return(
        <div style={{backgroundColor: 'lightgoldenrodyellow', padding: '70px'}}>
                    <h2 className="text-center"style={{color: 'purple'}}>Snacks varities</h2>
        <h3 className="text-center" style={{color: 'red'}}><i class="bi bi-truck"> Online Delivery Also Available...</i></h3>
        <br>
        </br>
        <div>
        <img src={snacks} style={{width: '800px', height: '400px', marginLeft: '200px'}} />
        </div>
         <br>
        </br>
         <h2 className="text-center text-dark" style={{fontWeight: 'bolder',fontFamily:'monospace'}}><i class="bi bi-truck"> For Order</i></h2>
        <br>
        </br>
        <div className="d-flex">
            <Card style={{width: '25rem', backgroundColor: 'lightskyblue'}}>
                <Card.Img variant="top" src={muruku} />
                <Card.Body className="text-center">
                <Card.Title style={{fontWeight: 'bolder'}}>Name: Muruku</Card.Title>
                <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹100)</Card.Text>
                <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                <Form.Control type="number" style={{ width: '140px' }} />
                </Form.Group>
                <br>
                </br>
                <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                </Card.Body>
                </Card>

                 <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                 <Card.Img variant="top" src={chav} />
                                                <Card.Body className="text-center">
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Chav</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹80)</Card.Text>
                                                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                                    <Form.Label style={{ fontWeight: 'bolder' }}> Kg:</Form.Label>
                                                    <Form.Control type="number" style={{ width: '140px' }} />
                                                    </Form.Group>
                                                    <br>
                                                    </br>
                                                    <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                                                </Card.Body>
                                            </Card>
                                             <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                                             <Card.Img variant="top" src={mix} />
                                                <Card.Body className="text-center">
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Spicy Mixture</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: 1kg (₹60)</Card.Text>
                                                    <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                                                    <Form.Label style={{ fontWeight: 'bolder' }}> kg:</Form.Label>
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
                <Card.Img variant="top" src={milk} />
                <Card.Body className="text-center">
                <Card.Title style={{fontWeight: 'bolder'}}>Name: Milk Bikis</Card.Title>
                <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹10</Card.Text>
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
                                             <Card.Img variant="top" src={marie} />
                                                <Card.Body className="text-center" style={{paddingTop: '180px'}}>
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Marie Gold</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹10</Card.Text>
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
                                             <Card.Img variant="top" src={bis} />
                                                <Card.Body className="text-center" style={{paddingTop: '90px'}}>
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Spicy 50-50</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹10</Card.Text>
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
                <Card.Img variant="top" src={dairy} />
                <Card.Body className="text-center">
                <Card.Title style={{fontWeight: 'bolder'}}>Name: Dairy Milk Silk</Card.Title>
                <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹100</Card.Text>
                <Form.Group className="d-flex align-items-center" style={{marginLeft: '60px'}}>
                <Form.Label style={{ fontWeight: 'bolder' }}> count:</Form.Label>
                <Form.Control type="number" style={{ width: '140px' }} />
                </Form.Group>
                <br>
                </br>
                <Button type="button" variant="success" onClick={handleSubmit}>Order</Button>
                </Card.Body>
                </Card>
                  <Card style={{width: '25rem', backgroundColor: 'lightskyblue',marginLeft: '50px'}}>
                                             <Card.Img variant="top" src={star} />
                                                <Card.Body className="text-center" style={{paddingTop: '200px'}}>
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: 5 Star</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹5</Card.Text>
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
                                             <Card.Img variant="top" src={munch} />
                                                <Card.Body className="text-center">
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Munch</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹5</Card.Text>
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
                <Card.Img variant="top" src={lays} />
                <Card.Body className="text-center">
                <Card.Title style={{fontWeight: 'bolder'}}>Name: Lays</Card.Title>
                <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹5</Card.Text>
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
                                             <Card.Img variant="top" src={kur} />
                                                <Card.Body className="text-center">
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Kurkurai</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹5</Card.Text>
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
                                             <Card.Img variant="top" src={binko} />
                                                <Card.Body className="text-center">
                                                    <Card.Title style={{fontWeight: 'bolder'}}>Name: Binko</Card.Title>
                                                    <Card.Text style={{fontWeight: 'bolder'}}>Price: ₹5</Card.Text>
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
export default Snacks;

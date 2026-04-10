import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Button,Card } from "react-bootstrap";
import veg from './pictures/fruits.jpg';
import ice from './pictures/ice.webp';
import Snacks from './pictures/snacks.jpg';

function Buy(){
   return(
    <div style={{padding: '80px', backgroundColor: 'lightgreen'}}>
    <div className="text-center" >
    <h1 className="text-primary" >Welcome to VS Groceries!</h1>
    <p>Freshness delivered to your doorstep. Explore our wide range of <span style={{color: 'blue'}}>Vegetables, fruits, snacks,</span> and <span style={{color: 'blue'}}> ice creams</span></p>
    <p><i class="bi bi-truck"> Fast delivery within 2hours in your city!</i></p>
    <p><i class="bi bi-patch-check-fill"> 100% fresh and organic product, handpicked daily.</i></p>
    <p><i class="bi bi-star-fill"> Trusted by thousands of happy customers.</i></p>
    <Button type="button" className="text-white bg-success" style={{marginLeft: '15px',width: '150px',fontWeight: 'bolder'}}>Vegetables</Button>
    <Button type="button" className="text-dark bg-warning" style={{marginLeft: '15px',width: '150px', fontWeight: 'bolder'}}>Fruits</Button>
    <Button type="button" className="text-dark bg-info" style={{marginLeft: '15px',width: '150px', fontWeight: 'bolder'}}>Snacks</Button>
    <Button type="button" className="text-white bg-primary" style={{marginLeft: '15px',width: '150px',fontWeight: 'bolder'}}>Ice Cream</Button>
    <br>
    </br>
    </div>
    <div className="text-center">
    <Card.Img variant="top" src={veg}  style={{ height: '300px', width: '300px', padding: '20px' }} />
    <Card.Img variant="top" src={ice}  style={{ height: '300px', width: '300px', padding: '20px' }} />
    <Card.Img variant="top" src={Snacks}  style={{ height: '300px', width: '300px', padding: '20px' }} />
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
export default Buy;
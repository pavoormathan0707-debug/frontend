import React from "react";
import { Button, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import veg from './pictures/veg.webp';
import fru from './pictures/fru.jpg';
import cream from './pictures/cream.webp';
import alwa from './pictures/alwa.jpg';

function Home(){
    return(
        <div style={{backgroundColor: 'lightgrey',padding: '70px'}}>
            <h2 className="text-dark text-center">Welcome to VS Groceries!</h2>
            <p className="text-dark text-center">Our shop has fresh <span style={{color: 'blue'}}> Fruits, vegetables</span> and good quality <span style={{color: 'blue'}}> Snacks</span> are available here.And all varities <span style={{color:'blue'}}>Ice creams</span> also available here...</p>
<br>
</br>

            <img src={veg}  style={{width: '300px',height: '300px',marginLeft: '80px'}}/>
            <img src={fru}  style={{width: '300px', height: '300px', marginLeft: '20px'}}/>
            <img src={cream} style={{width: '300px', height: '300px', marginLeft: '20px'}} />
            <br>
            </br>
            <br>
            </br>
            <img src={alwa} style={{width: '300px', height: '300px', marginLeft: '400px'}} />
            <br>
            </br>
            <div style={{padding:'20px'}} className="text-center">
             <h4 style={{color: 'red'}}>Click The Link To Go For The Next Pages...</h4>
            <h6>
  Click: <Nav.Link as={Link} to="/vegetables"className=" d-inline text-primary">Vegetables</Nav.Link>
</h6>
<h6>
  Click: <Nav.Link as={Link} to="/fruits"className=" d-inline text-primary">Fruits</Nav.Link>
</h6>
<h6>
  Click: <Nav.Link as={Link} to="/snacks"className=" d-inline text-primary">Snacks</Nav.Link>
</h6>
<h6>
  Click: <Nav.Link as={Link} to="/ice"className=" d-inline text-primary">Ice Cream</Nav.Link>
</h6>
<h6>
  Click: <Nav.Link as={Link} to="/contact"className=" d-inline text-primary">Contact Us</Nav.Link>
</h6>
</div>
            
           

            
            <footer class="bg-dark text-light pt-4" style={{margin: '20px'}}>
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
export default Home;
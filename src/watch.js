import './cloth.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import React from "react";
import {Link} from "react-router-dom";


import { useState } from "react";
function Watch(){
const [showForm, setShowForm] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
function handleAdd() {

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;

    if (name && phone && address) {

        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push({
            ...selectedProduct,
            customerName: name,
            phone: phone,
            address: address
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Added to cart successfully!");

        setShowForm(false);

    } else {

        alert("Please fill all the fields!");

    }
}
    return(
        <>
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
               <div class="container-fluid">
                 <a class="navbar-brand" href="#">Shopzyy</a>
                 <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                   <span class="navbar-toggler-icon"></span>
                 </button>
                 <div class="collapse navbar-collapse" id="navbarSupportedContent">
                   <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                     <li class="nav-item">
                       <Link className="nav-link" to="/">Home</Link>
                     </li>
                     <li class="nav-item">
                       <Link className="nav-link" to="/category">Categories</Link>
                     </li>
                     <li class="nav-item">
                       <Link className="nav-link" to="/contact">Contact</Link>
                     </li>
                     <li class="nav-item">
                       <Link className="nav-link" to="/cart">Cart</Link>
                     </li>
                     <li class="nav-item dropdown">
                       <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                         Products
                       </a>
                       <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                        <li><Link className="dropdown-item" to="/cloth">Cloths</Link></li>
                        <li><Link className="dropdown-item" to="/jewel">Jewelery</Link></li>
                        <li><Link className="dropdown-item" to="/access">Accessories</Link></li>
                        <li><Link className="dropdown-item" to="/foot">Footwear</Link></li>
                        <li><Link className="dropdown-item" to="/bag">Bags</Link></li>
                        <li><Link className="dropdown-item" to="/watch">Watches</Link></li>
        
                       </ul>
                     </li>
             
                   </ul>
                   <form class="d-flex">
                     <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                     <button class="btn btn-outline-secondary" type="submit">Search</button>
                   </form>
                 </div>
               </div>
             </nav>
       <div className="container py-5">
  <div className="row g-4">

    {/* Card 1 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          
          
          <img src="/watch1.jpg" alt="Jacket" />

          <button
    className="cart-btn"
    onClick={() => {
        setSelectedProduct({
            name: "Sport Chronograph Watch",
            price: 254,
            image: "watch1.jpg"
        });
        setShowForm(true);
    }}
>
    Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Watches</p>
            <span>⭐ 4.9</span>
          </div>

          <h4>Sport Chronograph Watch</h4>

          <div className="price-row">
            <span className="new-price">$254</span>
                      </div>
        </div>
      </div>
    </div>

    {/* Card 2 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          

          <img src="/watch2.jpg" alt="Shirt" />

          <button
    className="cart-btn"
    onClick={() => {
        setSelectedProduct({
            name: "Automatic Dress Watch",
            price: 95,
            image: "watch2.jpg"
        });
        setShowForm(true);
    }}
>
    Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Watches</p>
            <span>⭐ 4.1</span>
          </div>

          <h4>Automatic Dress Watch</h4>

          <div className="price-row">
            <span className="new-price">$95</span>
            
          </div>
        </div>
      </div>
    </div>

    {/* Card 3 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          
          <img src="/watch3.jpg" alt="Hoodie" />

          <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Minimalist Smart Watch",
      price: 149,
      image: "watch3.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Watches</p>
            <span>⭐ 4.7</span>
          </div>

          <h4>Minimalist Smart Watch</h4>

          <div className="price-row">
            <span className="new-price">$149</span>
            
          </div>
        </div>
      </div>
    </div>

    {/* Card 4 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
        
<span className="discount" style={{backgroundColor:'orange'}}>New arrival</span>
          <img src="/watch4.jpg" alt="Jeans" />

          <button
    className="cart-btn"
    onClick={() => {
        setSelectedProduct({
            name: "Casio Vintage Watch",
            price: 115,
            image: "watch4.jpg"
        });
        setShowForm(true);
    }}
>
    Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Watches</p>
            <span>⭐ 4.3</span>
          </div>

          <h4>Casio Vintage Watch</h4>

          <div className="price-row">
            <span className="new-price">$115</span>
            
          </div>
        </div>
      </div>
    </div>

    {/* Card 5 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">New</span>

          <img src="./watch5.jpg" alt="T-Shirt" />

          <button
    className="cart-btn"
    onClick={() => {
        setSelectedProduct({
            name: "Cartier Tank Watch",
            price: 203,
            image: "watch5.jpg"
        });
        setShowForm(true);
    }}
>
    Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Watches</p>
            <span>⭐ 4.4</span>
          </div>

          <h4>Cartier Tank Watch</h4>

          <div className="price-row">
            <span className="new-price">$203</span>
            
          </div>
        </div>
      </div>
    </div>

    {/* Card 6 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
         

          <img src="./watch6.jpg" alt="Sweater" />

          <button
    className="cart-btn"
    onClick={() => {
        setSelectedProduct({
            name: "Tissot PRX Watch",
            price: 155,
            image: "watch6.jpg"
        });
        setShowForm(true);
    }}
>
    Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Watches</p>
            <span>⭐ 4.6</span>
          </div>

          <h4>Tissot PRX Watch</h4>

          <div className="price-row">
            <span className="new-price">$155</span>
            
          </div>
        </div>
      </div>
    </div>

    {/* Card 7 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
         

          <img src="./watch7.jpg" alt="Sweater" />

         <button
    className="cart-btn"
    onClick={() => {
        setSelectedProduct({
            name: "Timex Marlin Watch",
            price: 108,
            image: "watch7.jpg"
        });
        setShowForm(true);
    }}
>
    Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Watches</p>
            <span>⭐ 4.1</span>
          </div>

          <h4>Timex Marlin Watch</h4>

          <div className="price-row">
            <span className="new-price">$108</span>
            
          </div>
        </div>
      </div>
    </div>

    
    </div>

  </div>
  {
  showForm && (
    <div className="popup">

      <div className="popup-box">

        <h2>Add to Cart</h2>

        <input type="text" placeholder="Enter your name"  id='name'/>

        <input type="text" placeholder="Phone number" id='phone' />

        <textarea placeholder="Delivery address" id='address'></textarea>

        <div className="popup-buttons">

  <button className="add-btn" onClick={handleAdd}>
    Add
  </button>

  <button
    className="cancel-btn"
    onClick={() => setShowForm(false)}
  >
    Cancel
  </button>

</div>

      </div>

    </div>
  )
}
  <hr className='line'/>

  <div className="footer-section">

    <div className="newsletter container-fluid">
        <div className="row align-items-center">

            <div className="col-lg-7 col-md-12 mb-3">
                <h2>Join Our Newsletter</h2>
                <p>
                    Get 15% off your first order and stay updated on new arrivals.
                </p>
            </div>

            <div className="col-lg-5 col-md-12">
                <div className="newsletter-box">

                    <input
                        type="email"
                        placeholder="Enter your email"
                    />

                    <button>Subscribe</button>

                </div>
            </div>

        </div>
    </div>

    <hr />

    <div className="container footer-content">

        <div className="row">

            <div className="col-lg-3 col-md-6 mb-4">

                <h1 className="logo">Shopzyy</h1>

                <p>
                    Discover curated collections of premium fashion,
                    accessories, and lifestyle products.
                </p>

                <div className="social-icons">

                    <i className="bi bi-instagram"></i>

                    <i className="bi bi-facebook"></i>

                    <i className="bi bi-pinterest"></i>

                    <i className="bi bi-tiktok"></i>

                </div>

            </div>

            <div className="col-lg-3 col-md-6 mb-4">

                <h4>Shop</h4>

                <p>Clothing</p>
                <p>Accessories</p>
                <p>Footwear</p>
                <p>Bags</p>
                <p>Jewelry</p>

                <p className="sale-text">Sale</p>

            </div>

            <div className="col-lg-3 col-md-6 mb-4">

                <h4>Help</h4>

                <p>FAQ</p>
                <p>Shipping & Returns</p>
                <p>Size Guide</p>
                <p>Contact Us</p>
                <p>Track Order</p>

            </div>

            <div className="col-lg-3 col-md-6 mb-4">

                <h4>About</h4>

                <p>Our Story</p>
                <p>Sustainability</p>
                <p>Careers</p>
                <p>Press</p>

            </div>

        </div>

    </div>

</div>


        </>
    )
}
export default Watch;
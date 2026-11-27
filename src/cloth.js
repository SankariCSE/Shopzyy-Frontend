import './cloth.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import React from "react";
import {Link} from "react-router-dom";


import { useState } from "react";
function Cloth(){
const [showForm, setShowForm] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
function handleAdd() {

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    console.log("Selected Product:", selectedProduct);

    if (name && phone && address && selectedProduct) {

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
    <Link className="nav-link" to="/cart">Cart </Link>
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
          <span className="discount">-25%</span>
          <span className="tag">Bestseller</span>

          <img src="/cloth1.jpg" alt="Jacket" />

          <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Italian Wool Overcoat",
      price: 299,
      image: "cloth1.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.8</span>
          </div>

          <h4>Italian Wool Overcoat</h4>

          <div className="price-row">
            <span className="new-price">$299</span>
            <span className="old-price">$399</span>
          </div>
        </div>
      </div>
    </div>

    {/* Card 2 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">-15%</span>
          <span className="tag">Trending</span>

          <img src="/cloth2.jpg" alt="Shirt" />

          <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Cashmere Crewneck Sweater",
      price: 149,
      image: "cloth2.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.7</span>
          </div>

          <h4>Cashmere Crewneck Sweater</h4>

          <div className="price-row">
            <span className="new-price">$149</span>
            <span className="old-price">$199</span>
          </div>
        </div>
      </div>
    </div>

    {/* Card 3 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">-30%</span>
          <span className="tag">Hot</span>

          <img src="/cloth3.jpg" alt="Hoodie" />

          <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Relaxed Linen Blazer",
      price: 179,
      image: "cloth3.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.9</span>
          </div>

          <h4>Relaxed Linen Blazer</h4>

          <div className="price-row">
            <span className="new-price">$179</span>
            <span className="old-price">$249</span>
          </div>
        </div>
      </div>
    </div>

    {/* Card 4 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">-20%</span>
          <span className="tag">New</span>

          <img src="/cloth4.jpg" alt="Jeans" />

         <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Minimal Leather Jacket",
      price: 129,
      image: "cloth4.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.6</span>
          </div>

          <h4>Minimal Leather Jacket</h4>

          <div className="price-row">
            <span className="new-price">$129</span>
            <span className="old-price">$189</span>
          </div>
        </div>
      </div>
    </div>

    {/* Card 5 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">-10%</span>
          <span className="tag">Popular</span>

          <img src="./cloth5.jpg" alt="T-Shirt" />

         <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Merino Wool Cardigan",
      price: 89,
      image: "cloth5.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.5</span>
          </div>

          <h4>Merino Wool Cardigan</h4>

          <div className="price-row">
            <span className="new-price">$89</span>
            <span className="old-price">$119</span>
          </div>
        </div>
      </div>
    </div>

    {/* Card 6 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">-18%</span>
          <span className="tag">Sale</span>

          <img src="./cloth6.jpg" alt="Sweater" />

          <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Winter Sweater",
      price: 199,
      image: "cloth6.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.8</span>
          </div>

          <h4>Winter Sweater</h4>

          <div className="price-row">
            <span className="new-price">$199</span>
            <span className="old-price">$279</span>
          </div>
        </div>
      </div>
    </div>

    {/* Card 7 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">-22%</span>
          <span className="tag">Premium</span>

          <img src="./cloth7.jpg" alt="Coat" />

          <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Formal Coat",
      price: 349,
      image: "cloth7.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.9</span>
          </div>

          <h4>Formal Coat</h4>

          <div className="price-row">
            <span className="new-price">$349</span>
            <span className="old-price">$449</span>
          </div>
        </div>
      </div>
    </div>

    {/* Card 8 */}
    <div className="col-lg-3 col-md-6 col-sm-12 mb-4">
      <div className="product-card">
        <div className="product-image">
          <span className="discount">-12%</span>
          <span className="tag">Classic</span>

          <img src="./cloth8.jpg" alt="Kurta" />

          <button
  className="cart-btn"
  onClick={() => {
    setSelectedProduct({
      name: "Traditional Kurta",
      price: 159,
      image: "cloth8.jpg"
    });
    setShowForm(true);
  }}
>
  Add to Cart
</button>
        </div>

        <div className="product-details">
          <div className="top-row">
            <p>Clothing</p>
            <span>⭐ 4.7</span>
          </div>

          <h4>Traditional Kurta</h4>

          <div className="price-row">
            <span className="new-price">$159</span>
            <span className="old-price">$229</span>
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

        <input type="text" placeholder="Enter your name" id='name' />

        <input type="text" placeholder="Phone number" id='phone'/>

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
export default Cloth;
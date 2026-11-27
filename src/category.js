import "./category.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import React from "react";
import {Link} from "react-router-dom";
function Category() {
  return (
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
    <div className="mainn">
      <div className="container pt-4">
        <h1 className="text-center mb-3" style={{color:'white'}}>Shop By Category</h1>
        <p>Explore our carefully curated collections and find exactly what you're looking for</p><br/>

        <div className="row g-4">

          <div className="col-12 col-sm-6 col-lg-4">
            <div className="category-card">
              <img src="/cloth.jpg" alt="Women" />
              <div className="overlay">
                <h3>Cloth</h3>
                
                <p>124 products</p>
                <Link to="/cloth" className="shop-btn">Shop Now</Link>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-4">
            <div className="category-card">
              <img src="/access.jpg" alt="Men" />
              <div className="overlay">
                <h3>Accessories</h3>
                <p>86 products</p>
                <Link to="/access" className="shop-btn">Shop Now</Link>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-4">
            <div className="category-card">
              <img src="/footwear.jpg" alt="Accessories" />
              <div className="overlay">
                <h3>Footwear</h3>
                <p>52 products</p>
               <Link to="/foot" className="shop-btn">Shop Now</Link>
              </div>
            </div>
          </div><br/><br/>

           <div className="col-12 col-sm-6 col-lg-4">
            <div className="category-card">
              <img src="/jewelery.jpg" alt="Accessories" />
              <div className="overlay">
                <h3>Jewelery</h3>
                <p>64 products</p>
                <Link to="/jewel" className="shop-btn">Shop Now</Link>
              </div>
            </div>
          </div>

           <div className="col-12 col-sm-6 col-lg-4">
            <div className="category-card">
              <img src="/bag.jpg" alt="Accessories" />
              <div className="overlay">
                <h3>Bags</h3>
                <p>38 products</p>
                <Link to="/bag" className="shop-btn">Shop Now</Link>
              </div>
            </div>
          </div>
           <div className="col-12 col-sm-6 col-lg-4">
            <div className="category-card">
              <img src="/watch.jpg" alt="Accessories" />
              <div className="overlay">
                <h3>Watches</h3>
                <p>28 products</p>
                <Link to="/watch" className="shop-btn">Shop Now</Link>
              </div>
            </div>
          </div>

        </div>
      </div>
<br/>
      </div>
      <br/>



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
  );
}

export default Category;
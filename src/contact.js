import "./contact.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
import api from "./api";

function Contact() {
  async function handleSubmit() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const mobileNumber = document.getElementById("num").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("msg").value;

    if (name && email && mobileNumber && subject && message) {

        try {

            const response = await api.post("/contact", {
                name: name,
                email: email,
                mobileNumber: mobileNumber,
                subject: subject,
                message: message
            });

            alert("Message sent successfully!");

            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("num").value = "";
            document.getElementById("subject").value = "";
            document.getElementById("msg").value = "";

        } catch (error) {

    console.log("Contact Error:", error);

    if (error.response) {
        console.log("Backend Error:", error.response.data);
        alert("Backend Error: " + error.response.status);
    } 
    else {
        alert("Cannot connect to Spring Boot server!");
    }

}

    } else {

        alert("Please fill all the fields!");

    }
}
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
      <div className="contact-page">

        <div className="container py-5">

          <h1 className="text-center contact-heading">
            Get in Touch
          </h1>

          <p className="text-center contact-subheading">
            Have questions about our products or orders?
            We're here to help!
          </p>

          <div className="row mt-5">


            <div className="col-lg-7 mb-4">

              <div className="contact-box">

                <h3>Send us a message</h3>

                <form >

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Full Name" id="name"
                  />

                  <input type="email" className="form-control mb-3" placeholder="Email Address" id="email"/>

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Mobile Number" id="num"
                  />

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Subject" id="subject"
                  />

                  <textarea
                    className="form-control mb-3"
                    rows="5"
                    placeholder="Your Message" id="msg"
                  ></textarea>

                 <button className="btn send-btn" type="button" onClick={handleSubmit}>
    Send Message
</button>
                </form>

              </div>

            </div>

          </div>

        </div>

      </div>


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

export default Contact;
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import api from "./api";

function Checkout() {

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce(
        (sum, item) => sum + item.price * (item.quantity || 1),
        0
    );

    async function handleOrder(e) {
        e.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const orderData = {
            customerName: name,
            phone: phone,
            address: address,
            items: cart.map((item) => ({
                productName: item.name,
                price: item.price,
                quantity: item.quantity || 1,
                image: item.image
            }))
        };

        try {
            const response = await api.post("/orders", orderData);

            alert("Order placed successfully!");

            console.log("Saved Order:", response.data);

            localStorage.removeItem("cart");
            window.location.reload();

        } catch (error) {
            console.log("Order Error:", error);
            alert("Order failed! Please try again.");
        }
    }

    const cardStyle = {
        background: "#111a2b",
        border: "1px solid #303b55",
        borderRadius: "15px",
        padding: "30px",
        color: "white",
        height: "100%"
    };

    const inputStyle = {
        background: "#080f1e",
        border: "1px solid #394660",
        color: "white",
        borderRadius: "9px",
        padding: "13px"
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container-fluid">

                    <Link className="navbar-brand" to="/">Shopzyy</Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#cartNavbar"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="cartNavbar">

                        <ul className="navbar-nav me-auto">

                            <li className="nav-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/category">Categories</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/cart">Cart</Link>
                            </li>

                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                    Products
                                </a>

                                <ul className="dropdown-menu">
                                    <li><Link className="dropdown-item" to="/cloth">Cloths</Link></li>
                                    <li><Link className="dropdown-item" to="/jewel">Jewellery</Link></li>
                                    <li><Link className="dropdown-item" to="/access">Accessories</Link></li>
                                    <li><Link className="dropdown-item" to="/foot">Footwear</Link></li>
                                    <li><Link className="dropdown-item" to="/bag">Bags</Link></li>
                                    <li><Link className="dropdown-item" to="/watch">Watches</Link></li>
                                </ul>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>

            <div style={{
                minHeight: "100vh",
                background: "#080d19",
                color: "white",
                padding: "45px 20px"
            }}>

                <div className="container">

                    <h2 style={{
                        fontWeight: "bold",
                        fontSize: "32px",
                        marginBottom: "10px"
                    }}>
                        Checkout
                    </h2>

                    <p style={{
                        color: "#9ca3b5",
                        marginBottom: "35px"
                    }}>
                        Complete your order and get your products delivered.
                    </p>

                    <div className="row g-4">

                        {/* Delivery Details */}

                        <div className="col-md-7">

                            <div style={cardStyle}>

                                <h4 style={{
                                    color: "#a78bfa",
                                    fontWeight: "bold",
                                    marginBottom: "25px"
                                }}>
                                    Delivery Details
                                </h4>

                                <form onSubmit={handleOrder}>

                                    <label className="mb-2">Full Name</label>

                                    <input
                                        type="text"
                                        className="form-control mb-4"
                                        placeholder="Enter your name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        style={inputStyle}
                                        required
                                    />

                                    <label className="mb-2">Phone Number</label>

                                    <input
                                        type="tel"
                                        className="form-control mb-4"
                                        placeholder="Enter your phone number"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        style={inputStyle}
                                        required
                                    />

                                    <label className="mb-2">Delivery Address</label>

                                    <textarea
                                        className="form-control mb-4"
                                        placeholder="Enter your complete delivery address"
                                        rows="4"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        style={inputStyle}
                                        required
                                    />

                                    <button
                                        type="submit"
                                        className="btn w-100"
                                        style={{
                                            background: "linear-gradient(135deg, #7654db, #a178ff)",
                                            color: "white",
                                            padding: "13px",
                                            borderRadius: "10px",
                                            fontWeight: "bold",
                                            border: "none",
                                            fontSize: "16px"
                                        }}
                                    >
                                        Place Order →
                                    </button>

                                </form>

                            </div>

                        </div>

                        {/* Order Summary */}

                        <div className="col-md-5">

                            <div style={cardStyle}>

                                <h4 style={{
                                    color: "#a78bfa",
                                    fontWeight: "bold",
                                    marginBottom: "25px"
                                }}>
                                    Order Summary
                                </h4>

                                {cart.length === 0 ? (

                                    <p style={{ color: "#aab3c5" }}>
                                        Your cart is empty.
                                    </p>

                                ) : (

                                    cart.map((item, index) => (

                                        <div key={index} style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "15px",
                                            padding: "15px 0",
                                            borderBottom: "1px solid #303b55"
                                        }}>

                                            <img
                                                src={"/" + item.image}
                                                alt={item.name}
                                                style={{
                                                    width: "75px",
                                                    height: "75px",
                                                    objectFit: "cover",
                                                    borderRadius: "10px",
                                                    background: "white"
                                                }}
                                            />

                                            <div style={{ flex: 1 }}>

                                                <h6 style={{
                                                    fontWeight: "600",
                                                    marginBottom: "8px"
                                                }}>
                                                    {item.name}
                                                </h6>

                                                <p style={{
                                                    color: "#9ca3b5",
                                                    marginBottom: "5px",
                                                    fontSize: "14px"
                                                }}>
                                                    Quantity: {item.quantity || 1}
                                                </p>

                                                <p style={{
                                                    color: "#a78bfa",
                                                    fontWeight: "bold",
                                                    marginBottom: "0"
                                                }}>
                                                    ${item.price * (item.quantity || 1)}
                                                </p>

                                            </div>

                                        </div>

                                    ))

                                )}

                                <div style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginTop: "25px",
                                    paddingTop: "15px",
                                    borderTop: "1px solid #394660"
                                }}>

                                    <h5 style={{ fontWeight: "bold" }}>
                                        Total Amount
                                    </h5>

                                    <h5 style={{
                                        color: "#a78bfa",
                                        fontWeight: "bold"
                                    }}>
                                        ${total}
                                    </h5>

                                </div>

                                <p style={{
                                    color: "#9ca3b5",
                                    fontSize: "13px",
                                    marginTop: "20px"
                                }}>
                                    Thank you for shopping with Shopzyy!
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default Checkout;

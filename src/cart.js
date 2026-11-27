import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Cart() {

    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(savedCart);
    }, []);

    function removeItem(index) {
        const updatedCart = cart.filter((item, i) => i !== index);
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    }

    function changeQuantity(index, amount) {
        const updatedCart = [...cart];
        const currentQuantity = updatedCart[index].quantity || 1;
        const newQuantity = currentQuantity + amount;

        if (newQuantity < 1) {
            return;
        }

        updatedCart[index].quantity = newQuantity;
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    }

    const containerStyle = {
        minHeight: "100vh",
        background: "#080d19",
        padding: "45px 25px",
        color: "white"
    };

    const cardStyle = {
        background: "#111a2b",
        border: "1px solid #303b55",
        borderRadius: "15px",
        padding: "22px",
        marginBottom: "20px",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "20px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
    };

    const buttonStyle = {
        background: "#7654db",
        color: "white",
        border: "none",
        borderRadius: "8px",
        padding: "7px 15px",
        fontWeight: "bold"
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
                                <Link className="nav-link active" to="/cart">Cart</Link>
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

            <div style={containerStyle}>

                <div className="container">

                    <h2 style={{
                        fontWeight: "bold",
                        fontSize: "32px",
                        marginBottom: "10px"
                    }}>
                        My Shopping Cart
                    </h2>

                    <p style={{
                        color: "#9ca3b5",
                        marginBottom: "35px"
                    }}>
                        Review your selected products
                    </p>

                    {cart.length === 0 ? (

                        <div style={{
                            textAlign: "center",
                            padding: "70px 20px",
                            background: "#111a2b",
                            borderRadius: "15px",
                            border: "1px solid #303b55"
                        }}>
                            <h3 style={{ color: "#a78bfa" }}>
                                Your Cart is Empty!
                            </h3>

                            <p style={{ color: "#aab3c5", marginTop: "15px" }}>
                                Looks like you haven't added anything yet.
                            </p>

                            <Link to="/category" className="btn mt-3"
                                style={buttonStyle}>
                                Continue Shopping
                            </Link>
                        </div>

                    ) : (

                        cart.map((item, index) => (

                            <div style={cardStyle} key={index}>

                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "20px"
                                }}>

                                    <img
                                        src={"/" + item.image}
                                        alt={item.name}
                                        style={{
                                            width: "110px",
                                            height: "110px",
                                            objectFit: "cover",
                                            borderRadius: "12px",
                                            background: "white"
                                        }}
                                    />

                                    <div>
                                        <h4 style={{
                                            fontSize: "19px",
                                            fontWeight: "600"
                                        }}>
                                            {item.name}
                                        </h4>

                                        <p style={{
                                            color: "#a78bfa",
                                            fontWeight: "bold",
                                            fontSize: "17px",
                                            marginBottom: "0"
                                        }}>
                                            ${item.price * (item.quantity || 1)}
                                        </p>
                                    </div>

                                </div>

                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "15px"
                                }}>

                                    <button
                                        style={buttonStyle}
                                        onClick={() => changeQuantity(index, -1)}
                                    >
                                        -
                                    </button>

                                    <span style={{
                                        fontSize: "17px",
                                        fontWeight: "bold"
                                    }}>
                                        {item.quantity || 1}
                                    </span>

                                    <button
                                        style={buttonStyle}
                                        onClick={() => changeQuantity(index, 1)}
                                    >
                                        +
                                    </button>

                                </div>

                                <button
                                    className="btn"
                                    onClick={() => removeItem(index)}
                                    style={{
                                        background: "transparent",
                                        border: "1px solid #ef5265",
                                        color: "#ff7185",
                                        borderRadius: "8px",
                                        padding: "8px 18px"
                                    }}
                                >
                                    Remove
                                </button>

                            </div>

                        ))

                    )}

                    {cart.length > 0 && (

                        <div className="text-end mt-4">

                            <Link
                                to="/checkout"
                                className="btn"
                                style={{
                                    background: "linear-gradient(135deg, #7654db, #a178ff)",
                                    color: "white",
                                    padding: "13px 30px",
                                    borderRadius: "10px",
                                    fontWeight: "bold",
                                    border: "none"
                                }}
                            >
                                Proceed to Checkout →
                            </Link>

                        </div>

                    )}

                </div>
            </div>
        </>
    );

}

export default Cart;
import React, { useState, useEffect } from "react";
import api from "./api";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

function AdminOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        api.get("/orders")
            .then((response) => {
                setOrders(response.data);
            })
            .catch((error) => {
                console.log("Error fetching orders:", error);
            });
    }, []);
    async function updateStatus(id, status) {

    try {
        await api.put(`/orders/${id}/status`, {
            status: status
        });

        setOrders(orders.map((order) =>
            order.id === id
                ? { ...order, status: status }
                : order
        ));

        alert("Order status updated!");

    } catch (error) {
        console.log(error);
        alert("Status update failed!");
    }
}

    return (
        
    <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #080d1b, #17132e, #081222)",
        padding: "50px 30px",
        color: "white",
        fontFamily: "Arial, sans-serif"
    }}>

        <div className="container">

            <h2 style={{
                fontSize: "32px",
                fontWeight: "bold",
                color: "white",
                letterSpacing: "1px"
            }}>
                Admin Dashboard
            </h2>

            <p style={{
                color: "#b8b2d9",
                marginBottom: "35px",
                fontSize: "15px"
            }}>
                Manage and monitor customer orders
            </p>

            <div className="mb-4">
    <Link
        to="/admincontact"
        className="btn"
        style={{
            background: "#30245c",
            color: "white",
            border: "1px solid #8b70d6",
            borderRadius: "20px",
            padding: "10px 22px"
        }}
    >
        Contact Messages
    </Link>
</div>

            <div style={{
                background: "rgba(130, 100, 220, 0.12)",
                border: "1px solid rgba(180, 150, 255, 0.2)",
                borderRadius: "15px",
                padding: "20px",
                marginBottom: "30px"
            }}>
                <h5 style={{ color: "white", margin: 0 }}>
                    Total Orders: {orders.length}
                </h5>
            </div>

            {orders.length === 0 ? (

                <div style={{
                    background: "#151d30",
                    padding: "40px",
                    borderRadius: "15px",
                    textAlign: "center",
                    color: "white"
                }}>
                    No orders found
                </div>

            ) : (

                orders.map((order) => (

                    <div key={order.id} style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(180,160,255,0.2)",
                        borderRadius: "18px",
                        padding: "28px",
                        marginBottom: "22px",
                        boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
                        color: "white"
                    }}>

                        <div style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "22px"
                        }}>

                            <h5 style={{
                                color: "#b9a5ff",
                                fontWeight: "bold",
                                margin: 0
                            }}>
                                Order #{order.id}
                            </h5>

                           <select
    value={order.status}
    onChange={(e) => updateStatus(order.id, e.target.value)}
    style={{
        background: "#30245c",
        color: "white",
        border: "1px solid #8b70d6",
        borderRadius: "20px",
        padding: "8px 14px",
        outline: "none",
        cursor: "pointer",
        fontSize: "14px"
    }}
>
    <option value="Pending">Pending</option>
    <option value="Processing">Processing</option>
    <option value="Shipped">Shipped</option>
    <option value="Delivered">Delivered</option>
    <option value="Cancelled">Cancelled</option>
</select>

                        </div>

                        <div className="row">

                            <div className="col-md-6">

                                <p style={{ color: "white" }}>
                                    <strong>Customer:</strong> {order.customerName}
                                </p>

                                <p style={{ color: "white" }}>
                                    <strong>Phone:</strong> {order.phone}
                                </p>

                                <p style={{ color: "white" }}>
                                    <strong>Address:</strong> {order.address}
                                </p>

                            </div>

                            <div className="col-md-6">

                                <p style={{
                                    color: "#c4adff",
                                    fontSize: "21px",
                                    fontWeight: "bold"
                                }}>
                                    Total: ${order.totalAmount}
                                </p>

                                <p style={{ color: "white" }}>
                                    <strong>Order Date:</strong> {order.orderDate}
                                </p>

                            </div>

                        </div>

                    </div>

                ))

            )}

        </div>

    </div>
);
    
}

export default AdminOrders;
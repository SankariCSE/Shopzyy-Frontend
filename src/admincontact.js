import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./api";

function AdminContact() {

    const [messages, setMessages] = useState([]);

    useEffect(() => {
        getMessages();
    }, []);

    async function getMessages() {
        try {
            const response = await api.get("/contact");
            setMessages(response.data);
        } catch (error) {
            console.log(error);
            alert("Unable to load contact messages!");
        }
    }

    return (
        <div style={{
            minHeight: "100vh",
            backgroundColor: "#081222",
            color: "white",
            padding: "30px"
        }}>

            <div className="container">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>
                        <h2 style={{ color: "#a78bfa" }}>
                            Contact Messages
                        </h2>

                        <p className="text-secondary">
                            Messages received from Shopzyy customers
                        </p>
                    </div>

                    <Link to="/adminorders" className="btn btn-outline-light">
                        Admin Orders
                    </Link>

                </div>

                <div className="row">

                    {messages.length === 0 ? (

                        <div className="col-12 text-center mt-5">
                            <h4>No messages found</h4>
                        </div>

                    ) : (

                        messages.map((item) => (

                            <div className="col-md-6 col-lg-4 mb-4" key={item.id}>

                                <div style={{
                                    backgroundColor: "#111e33",
                                    border: "1px solid #293b59",
                                    borderRadius: "12px",
                                    padding: "22px",
                                    height: "100%"
                                }}>

                                    <h5 style={{ color: "#a78bfa" }}>
                                        {item.name}
                                    </h5>

                                    <hr style={{ borderColor: "#52617a" }} />

                                    <p>
                                        <strong>Email:</strong> {item.email}
                                    </p>

                                    <p>
                                        <strong>Mobile:</strong> {item.mobileNumber}
                                    </p>

                                    <p>
                                        <strong>Subject:</strong> {item.subject}
                                    </p>

                                    <div style={{
                                        backgroundColor: "#081222",
                                        padding: "12px",
                                        borderRadius: "8px"
                                    }}>
                                        <strong>Message:</strong>

                                        <p className="mt-2 mb-0">
                                            {item.message}
                                        </p>
                                    </div>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>
    );
}

export default AdminContact;
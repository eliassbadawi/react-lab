import React from "react"; 
import { useState } from "react";

function ContactForm({addContact}) {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const newContact = {
            username: username,
            email: email
        };
        console.log(newContact);

        addContact(newContact);

        setUsername("");
        setEmail("");
    }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
            <hr style={{ margin: "30px 0" }} />
            <h1>🚀 React Form </h1>

            <h2>Add a Contact</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" value={username}
                    onChange={(e) => setUsername(e.target.value)} />

                <input type="text" placeholder="email" value={email} style={{ marginLeft: "10px" }}
                    onChange={(e) => setEmail(e.target.value)} />

                <button type="submit" style={{ marginLeft: "10px" }}>
                    Add Contact
                </button>

                </form>



        </div>

  )

}

export default ContactForm
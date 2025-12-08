import React from "react";

const ContactItem = ({ contact, index, deleteContact }) => {
    return (
        <li>
            {index + 1}. {contact.username} - {contact.email}
            <button onClick={() => deleteContact(index)} style={{ marginLeft: "10px" }}>
                Delete
            </button>
        </li>
    )
}

export default ContactItem;
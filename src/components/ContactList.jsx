import React from "react"; 
import ContactItem from "./ContactItem";

const ContactList = ({contacts, deleteContact}) => {
    return (
        <div>
            <ul>
                {contacts.map((contact, idx) => (
                    <ContactItem key={idx} index={idx} contact={contact} deleteContact={deleteContact} />
                ))}
            </ul>
        </div>
    )
}
export default ContactList;
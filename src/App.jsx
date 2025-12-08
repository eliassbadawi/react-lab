import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import './App.css'
import { useState } from 'react';

function App() {
 
  const [contact, setContact] = useState([]);

  const addContact = (newContact) => {
    setContact([...contact, newContact]);
  }

  const deleteContact = (idx) => {
    setContact(prev => prev.filter((_, index) => index !== idx));
  }

  return (
    <>
    <ContactForm addContact={addContact}/>
    <ContactList contacts={contact} deleteContact={deleteContact}/>
    </>
  )
}

export default App

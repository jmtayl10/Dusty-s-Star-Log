import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import ContactField from '../components/ContactField';
import StatusMessage from '../components/StatusMessage';
import SubmitButton from '../components/SubmitButton';
import { friendlyError } from '../utils/firebaseErrors';

//Sets form to empty values.//
const EMPTY_FORM = { email: '', name: '', message: '' };

export default function ContactPage() {
  const { user } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  //Wjhen submit is clicked, it sets the messages to empty fields and collects the information.//
  //This information is submitted to the Firestore db under contacts.//
  function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSuccess('');
    addDoc(collection(db, 'contacts'), { ...form, uid: user.uid, createdAt: serverTimestamp() })
      .then(() => {
        //Sets the input fields to empty and returns a success message.//
        setForm(EMPTY_FORM);
        setSuccess('Thanks! Your message was saved.');
      })
      .catch((err) => setError(friendlyError(err)))
      .finally(() => setBusy(false));
  }

  return (
    <div className="container">
      <div className="dusty">
        <img
          src="CSS/img/loginheader.png"
          alt="My drawing of a green alien cat, wearing a red bandana and brown goggles."
          className="dusty-img"
        />
      </div>
      <header id="header" className="login-header">
        <h1>CONTACT DUSTY</h1>
        <p>Enter your information to contact the mothership.</p>
      </header>
      <form className="card" id="contact-form" onSubmit={handleSubmit}>
        <ContactField id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
        <ContactField id="name" label="Name" type="text" autoComplete="name" value={form.name} onChange={handleChange} />
        <ContactField id="message" label="Message" type="text" wrapperId="message-field" value={form.message} onChange={handleChange} />
        <SubmitButton busy={busy} label="SEND OFF" busyLabel="SENDING…" className="launch-btn" />
      </form>
      <StatusMessage type="error" text={error} />
      <StatusMessage type="success" text={success} />
    </div>
  );
}

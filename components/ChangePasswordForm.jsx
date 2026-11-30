import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import FormField from './FormField';
import StatusMessage from './StatusMessage';
import SubmitButton from './SubmitButton';
import { friendlyError } from '../utils/firebaseErrors';

// Sets the input fields to empty at the start.//
const EMPTY_FORM = { currentPassword: '', newPassword: '', confirmPassword: '' };

export default function ChangePasswordForm() {
  // Setting all default values at the start. //
  const { user } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  // When submit is pressed, messages are set empty and the password is checked. //
  // If passwords don't pass, error message is set and sent.//
  function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (form.newPassword !== form.confirmPassword) {
      setError("The new passwords don't match.");
      return;
    }

    //Almost a copy from the previous project, but just a few changes in value names. //
    //If passwords match, then the user's credentials are set to take that new changed password.//
    setBusy(true);
    const credential = EmailAuthProvider.credential(user.email, form.currentPassword);
    reauthenticateWithCredential(user, credential)
      .then(() => updatePassword(user, form.newPassword))
      .then(() => {
        //Sets the input fields back to empty and declares the succeess message.//
        setForm(EMPTY_FORM);
        setSuccess('Password changed!');
      })
      .catch((err) => setError(friendlyError(err)))
      .finally(() => setBusy(false));
  }

  return (
    <div className="auth-panel">
      <h2>Change password</h2>
      <p className="auth-sub">Enter your current password, then your new one (at least 6 characters).</p>
      <form className="auth-form" id="password-form" onSubmit={handleSubmit}>
        <FormField id="current-password" name="currentPassword" label="Current password" type="password" autoComplete="current-password" required value={form.currentPassword} onChange={handleChange} />
        <FormField id="new-password" name="newPassword" label="New password" type="password" minLength={6} autoComplete="new-password" required value={form.newPassword} onChange={handleChange} />
        <FormField id="confirm-password" name="confirmPassword" label="Confirm new password" type="password" minLength={6} autoComplete="new-password" required value={form.confirmPassword} onChange={handleChange} />
        <SubmitButton busy={busy} label="Change password" className="auth-btn auth-btn--primary" />
      </form>
      <StatusMessage type="error" text={error} />
      <StatusMessage type="success" text={success} />
      <p>
        <Link to="/" className="back">
          Back to Home
        </Link>
      </p>
    </div>
  );
}

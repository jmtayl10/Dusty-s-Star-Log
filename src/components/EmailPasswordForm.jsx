import { useState } from 'react';
import FormField from './FormField';
import StatusMessage from './StatusMessage';
import SubmitButton from './SubmitButton';
import { friendlyError } from '../utils/firebaseErrors';

/*
Form for log in and sign up. Used specfically as the emial and password fields. 
Sets all the values to their default then handles the submit event, catching 
any errors. 
*/
export default function EmailPasswordForm({ idPrefix, title, subtitle, submitLabel, buttonVariant, isSignUp = false, onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    onSubmit(email, password)
      .catch((err) => setError(friendlyError(err)))
      .finally(() => setBusy(false));
  }

  return (
    <div className="auth-panel">
      <h2>{title}</h2>
      <p className="auth-sub">{subtitle}</p>
      <form className="auth-form" id={`${idPrefix}-form`} onSubmit={handleSubmit}>
        <FormField
          id={`${idPrefix}-email`}
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <FormField
          id={`${idPrefix}-password`}
          label="Password"
          type="password"
          hint={isSignUp ? 'At least 6 characters' : undefined}
          minLength={isSignUp ? 6 : undefined}
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <SubmitButton busy={busy} label={submitLabel} className={`auth-btn auth-btn--${buttonVariant}`} />
        <StatusMessage type="error" text={error} />
      </form>
    </div>
  );
}

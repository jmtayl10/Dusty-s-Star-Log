import { Link } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import EmailPasswordForm from '../components/EmailPasswordForm';

export default function LoginPage() {
  // Page for both login AND sign up. This card holds both contents.//
  //Both card has functions for firebase, using the functions from firebase to log in and sign up. //
  return (
    <>
      <section className="auth-card">
        <EmailPasswordForm
          idPrefix="login"
          title="Log in"
          subtitle="Log in to see the Star Log."
          submitLabel="Log in"
          buttonVariant="primary"
          onSubmit={(email, password) => signInWithEmailAndPassword(auth, email, password)}
        />
        <div className="auth-divider">
          <span aria-hidden="true">&#10022;</span>
        </div>
        <EmailPasswordForm
          idPrefix="signup"
          title="New here? Sign up"
          subtitle="Create an account to start logging stars."
          submitLabel="Sign up"
          buttonVariant="secondary"
          isSignUp
          onSubmit={(email, password) => createUserWithEmailAndPassword(auth, email, password)}
        />
        <Link to="/" className="back">
          &larr; Back to Home
        </Link>
      </section>
    </>
  );
}

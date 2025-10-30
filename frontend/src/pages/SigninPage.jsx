import React, { useState } from 'react';
import AuthLayout from '../components/SignupPage/AuthLayout';
import FormSection from '../components/SigninPage/FormSection';
import PromoSection from '../components/SigninPage/PromoSection';
import { apiFetch } from '../api';
import { useAuth } from '../auth/useAuth';

/**
 * SignInPage
 *
 * Renders the sign-in form and handles user authentication via `apiFetch`.
 * On success it calls `login` from AuthContext to persist token and user.
 */
export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username: email, password }),
      });
      // data should contain { token, user }
      login(data);
    } catch (err) {
      console.error('Login failed', err);
      alert(err.message || 'Login failed');
    }
  };

  return (
    <AuthLayout sideContent={<PromoSection />}>
      <FormSection
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        handleSubmit={handleSubmit}
      />
    </AuthLayout>
  );
}
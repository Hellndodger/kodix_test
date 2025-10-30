import React, { useState } from 'react';
import AuthLayout from '../components/SignupPage/AuthLayout';
import FormSection from '../components/SignupPage/FormSection';
import FeaturesSection from '../components/SignupPage/FeaturesSection';
import { apiFetch } from '../api';
import { useAuth } from '../auth/useAuth';

/**
 * SignUpPage
 *
 * Renders the registration form and creates a new user via `/api/auth/register`.
 * On success it logs in the user by calling `login` from AuthContext.
 */
export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    try {
      // backend only expects username & password; we'll pass email as username
      const data = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username: email, password }),
      });
      login(data);
    } catch (err) {
      console.error('Register failed', err);
      alert(err.message || 'Register failed');
    }
  };

  return (
    <AuthLayout sideContent={<FeaturesSection />}>
      <FormSection
        email={email}
        setEmail={setEmail}
        firstName={firstName}
        setFirstName={setFirstName}
        lastName={lastName}
        setLastName={setLastName}
        password={password}
        setPassword={setPassword}
        handleSubmit={handleSubmit}
      />
    </AuthLayout>
  );
}
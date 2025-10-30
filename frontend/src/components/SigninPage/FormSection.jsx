import React from 'react';
import { ArrowRight } from 'lucide-react';
import InputField from '../SignupPage/InputField';
import PasswordField from '../SignupPage/PasswordField';
import Button from '../SignupPage/Button';
import { Link } from 'react-router-dom';


/**
 * Sign-in FormSection
 *
 * Renders the sign-in form inputs and actions. Receives controlled values and
 * change handlers as props and calls `handleSubmit` when the user signs in.
 */
const FormSection = ({
  email,
  setEmail,
  password,
  setPassword,
  handleSubmit
}) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-black mb-8">Sign in</h1>
      
      <div className="space-y-6">
        <InputField
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
        />

        <PasswordField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Forgot Password */}
        <div className="text-left">
          <button className="text-green-500 hover:text-green-600 text-sm font-medium">
            Forgot password?
          </button>
        </div>

        <Button onClick={handleSubmit} icon={ArrowRight}>
          Sign In
        </Button>

        {/* Sign Up Link */}
        <div className="text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to='/Signup' className="text-green-500 hover:text-green-600 font-semibold">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FormSection;
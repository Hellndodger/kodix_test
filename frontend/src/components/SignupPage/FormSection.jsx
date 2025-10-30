import React from 'react';
import { ArrowRight } from 'lucide-react';
import InputField from './InputField';
import PasswordField from './PasswordField';
import Button from './Button';
import { Link } from 'react-router-dom';
/**
 * Sign-up FormSection
 *
 * Renders the registration form inputs and actions. Controlled component:
 * parent supplies values and handlers for each field and receives submit events.
 */
const FormSection = ({
  email,
  setEmail,
  firstName,
  setFirstName,
  lastName,
  setLastName,
  password,
  setPassword,
  handleSubmit
}) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-black mb-8">Sign up</h1>
      
      <div className="space-y-5">
        <InputField
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
        />

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Your first name"
          />
          <InputField
            label="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Your last name"
          />
        </div>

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

        {/* Sign In Link */}
        <div className="text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/Signin" className="text-green-500 hover:text-green-600 font-semibold">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FormSection;
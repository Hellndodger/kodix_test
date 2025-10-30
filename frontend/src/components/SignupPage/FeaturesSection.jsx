import React from 'react';
import { DollarSign, Zap, Database, Star } from 'lucide-react';

/**
 * FeaturesSection
 *
 * Right-side panel used on the auth pages. Composed of small FeatureItem
 * subcomponents that accept an icon, title, and description.
 */
const FeatureItem = ({ icon, title, description }) => {
  // Use React.createElement to render the passed icon component. This avoids
  // JSX parsing issues when the component is supplied dynamically as a prop.
  return (
    <div className="flex items-start">
      <div className="bg-green-500 rounded-lg p-2 mr-4 shrink-0">
        {icon ? React.createElement(icon, { size: 20 }) : null}
      </div>
      <div>
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-gray-400 text-sm">
          {description}
        </p>
      </div>
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Get Your FREE</h2>
      <h2 className="text-2xl font-bold mb-8">30-Days Trial Now!</h2>
      
      <div className="space-y-6">
        <FeatureItem
          icon={DollarSign}
          title="Absolutely FREE"
          description="No hidden charges, No credit card required"
        />
        <FeatureItem
          icon={Zap}
          title="Fast & Easy"
          description="Get access instantly, no downloads required"
        />
        <FeatureItem
          icon={Database}
          title="Your Own Data"
          description="Enjoy the Free Trial with your company data"
        />
        <FeatureItem
          icon={Star}
          title="Unlimited Features"
          description="Access all features of the world's #1 business software!"
        />
      </div>

      {/* Call Us */}
      <div className="mt-8 text-sm">
        <span className="text-gray-400">Call us at </span>
        <span className="text-green-500 font-semibold">800 1301 448</span>
      </div>
    </div>
  );
};

export default FeaturesSection;
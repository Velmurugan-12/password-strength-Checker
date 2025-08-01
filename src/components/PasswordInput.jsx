import React, { useState } from 'react';
import StrengthBar from './StrengthBar';
import RequirementsList from './RequirementList';
import { Eye, EyeOff, Info } from 'lucide-react';

const checkStrength = (password) => {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  return strength;
};

const getStrengthLabel = (score) => {
  if (score <= 2) return "Weak";
  if (score === 3) return "Medium";
  if (score >= 4) return "Strong";
};

function PasswordInput() {
  const [password, setPassword] = useState("");
  const [showRequirements, setShowRequirements] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const strength = checkStrength(password);
  const strengthLabel = getStrengthLabel(strength);

  return (
    <div className="relative w-full max-w-md mx-auto mt-10 bg-white p-6 rounded-2xl shadow-lg border">
      <label className="block text-lg mb-3 font-semibold text-gray-800">
        Enter your password:
      </label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          className="w-full p-3 pr-20 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Type your password"
          onFocus={() => setShowRequirements(true)}
          onBlur={() => setTimeout(() => setShowRequirements(false), 200)}
          aria-describedby="password-requirements"
        />

        
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-12 top-2.5 text-gray-500 hover:text-blue-600"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>

        
        <button
          type="button"
          onClick={() => setShowRequirements(!showRequirements)}
          className="absolute right-3 top-2.5 text-gray-500 hover:text-blue-600"
          aria-label="Toggle password requirements"
        >
          <Info size={20} />
        </button>
      </div>

      <div className="mt-4">
        <StrengthBar strength={strength} />
      </div>

      <p className="mt-2 font-medium text-sm">
        Strength:{" "}
        <span
          className={
            strength <= 2
              ? "text-red-600"
              : strength === 3
              ? "text-yellow-600"
              : "text-green-600"
          }
        >
          {strengthLabel}
        </span>
      </p>

      
      {showRequirements && (
        <div
          id="password-requirements"
          className="absolute top-0 left-full ml-4 w-64 p-4 bg-white border border-gray-200 shadow-xl rounded-lg z-10"
          onMouseDown={(e) => e.preventDefault()}
        >
          <RequirementsList password={password} />
        </div>
      )}

      
      {strength <= 2 && (
        <div className="bg-yellow-50 p-3 mt-4 rounded-lg text-yellow-700 text-sm border border-yellow-200">
          💡 Tip: Use a longer password with a mix of uppercase, lowercase letters, numbers, and symbols for better security.
        </div>
      )}
    </div>
  );
}

export default PasswordInput;

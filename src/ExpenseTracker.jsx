import { useState } from "react";
import "./ExpenseTracker.css";

export default function ExpenseTracker() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // Boolean state toggle

  // DERIVED CHECKS (Calculated on every render—no useEffect needed!)
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  // Calculate score (0 to 3)
  const score = [hasMinLength, hasNumber, hasSymbol].filter(Boolean).length;

  // Determine strength label
  let strength = "Weak";
  if (score === 3) {
    strength = "Strong";
  } else if (score === 2) {
    strength = "Medium";
  }

  return (
    <div className="password-container">
      <h2>🔐 Create Password</h2>

      {/* PASSWORD INPUT + EYE TOGGLE BUTTON */}
      <div className="input-wrapper">
        <input
          type={showPassword ? "text" : "password"} // Conditional attribute
          className="password-input"
          placeholder="Enter your password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="button"
          className="toggle-btn"
          onClick={() => setShowPassword(!showPassword)} // Boolean toggle
          title={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      </div>

      {/* CONDITIONAL RENDERING: Only show badge & rules once user starts typing */}
      {password.length > 0 && (
        <>
          <div className="strength-section">
            <span>Strength:</span>
            <span className={`badge ${strength.toLowerCase()}`}>
              {strength}
            </span>
          </div>

          <ul className="rules-list">
            <li className={hasMinLength ? "passed" : ""}>
              {hasMinLength ? "✅" : "○"} At least 8 characters
            </li>
            <li className={hasNumber ? "passed" : ""}>
              {hasNumber ? "✅" : "○"} Contains a number (0–9)
            </li>
            <li className={hasSymbol ? "passed" : ""}>
              {hasSymbol ? "✅" : "○"} Contains a special symbol (!@#$...)
            </li>
          </ul>
        </>
      )}
    </div>
  );
}

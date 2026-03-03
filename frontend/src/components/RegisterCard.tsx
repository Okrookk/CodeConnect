import React, { useState, useMemo } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

type RegisterResponse = {
  token: string;
  user: {
    id: number;
    email: string;
    created_at: string;
    updated_at: string;
  };
};

// Simple email validator for UI checks
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

const RegisterCard: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const emailT = email.trim().toLowerCase();
  const firstT = firstName.trim();
  const lastT = lastName.trim();
  const userT = username.trim();

  const clientInvalidReason = useMemo(() => {
    if (!emailT) return "Email is required";
    if (!isValidEmail(emailT)) return "Email format looks invalid";
    if (!userT) return "Username is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    if (password !== repeatPassword) return "Passwords do not match";
    return "";
  }, [emailT, userT, password, repeatPassword]);

  const parseServerError = (res: Response, payload: unknown): string => {
    const body =
      (payload && typeof payload === "object" ? (payload as any) : null) ||
      null;

    // Prefer explicit backend messages
    const textFromBody =
      (body?.error as string) ||
      (body?.message as string) ||
      (body?.detail as string) ||
      "";

    const textLower = (
      textFromBody || JSON.stringify(body || "")
    ).toLowerCase();

    // email duplication conflict (409 error)
    if (res.status === 409) {
      if (textLower.includes("username")) return "Username already exists";
      if (textLower.includes("email")) return "Email already exists";
      return "Account already exists";
    }

    // Username conflict (500 error)
    if (
      res.status === 500 &&
      (textLower.includes("profile") ||
        textLower.includes("username") ||
        textLower.includes("duplicate") ||
        textLower.includes("unique") ||
        textLower.includes("constraint"))
    ) {
      return "Username already exists";
    }

    if (res.status === 400 || res.status === 422) {
      return textFromBody
        ? textFromBody
        : "Validation failed. Please check your inputs.";
    }

    return textFromBody || `Registration failed (${res.status})`;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (clientInvalidReason) {
      setError(clientInvalidReason);
      return;
    }

    // Build body with optional fields only when present
    const body: Record<string, string> = {
      email: emailT,
      password,
      username: userT,
    };
    if (firstT) body.first_name = firstT;
    if (lastT) body.last_name = lastT;

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      });

      let maybeJson: unknown = null;
      try {
        maybeJson = await res.json();
      } catch {
        // non-JSON response
      }

      if (!res.ok) {
        throw new Error(parseServerError(res, maybeJson));
      }

      const data = maybeJson as RegisterResponse | null;
      if (!data || typeof data.token !== "string" || !data.user) {
        throw new Error("Malformed server response");
      }

      // Persist auth (per backend docs)
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Keeping auth in sync
      login(data.token, {
        id: data.user.id,
        name: data.user.email,
        email: data.user.email,
      });

      navigate("/dashboard", { replace: true });
    } catch (err: unknown) {
      const msg =
        (err as { message?: string })?.message || "Registration failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledWrapper>
      <div className="card">
        <div className="card-pattern-grid" />
        <div className="card-overlay-dots" />
        <div className="bold-pattern">
          <svg viewBox="0 0 100 100">
            <path
              strokeDasharray="15 10"
              strokeWidth={10}
              stroke="#000"
              fill="none"
              d="M0,0 L100,0 L100,100 L0,100 Z"
            />
          </svg>
        </div>
        <div className="card-title-area">
          <span>Register</span>
        </div>
        <div className="card-body">
          <form onSubmit={handleRegister} className="register-form" noValidate>
            <input
              name="email"
              type="email"
              placeholder="Email"
              className="input"
              value={email}
              onChange={(e) => {
                const v = e.target.value;
                setEmail(v);
                if (!username) setUsername((v.split("@")[0] || "").trim());
              }}
              autoComplete="email"
              required
              aria-invalid={!!clientInvalidReason && !isValidEmail(emailT)}
              disabled={loading}
            />

            <input
              name="first_name"
              type="text"
              placeholder="First Name (optional)"
              className="input"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              autoComplete="given-name"
              disabled={loading}
            />

            <input
              name="last_name"
              type="text"
              placeholder="Last Name (optional)"
              className="input"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              autoComplete="family-name"
              disabled={loading}
            />

            <input
              name="username"
              type="text"
              placeholder="Username"
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              aria-invalid={!!clientInvalidReason && !userT}
              disabled={loading}
            />

            <input
              name="password"
              type="password"
              placeholder="Password (min 6 characters)"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
              minLength={6}
              aria-invalid={!!clientInvalidReason && password.length < 6}
              disabled={loading}
            />

            <input
              name="repeat_password"
              type="password"
              placeholder="Repeat Password"
              className="input"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              autoComplete="new-password"
              required
              minLength={6}
              aria-invalid={
                !!clientInvalidReason && password !== repeatPassword
              }
              disabled={loading}
            />

            {(error || clientInvalidReason) && (
              <p className="error-message" role="alert" aria-live="assertive">
                {error || clientInvalidReason}
              </p>
            )}

            <div className="card-actions">
              <button
                type="submit"
                className="card-button"
                disabled={loading || !!clientInvalidReason}
                aria-busy={loading}
              >
                {loading ? "Registering…" : "Register"}
              </button>
            </div>
          </form>
        </div>

        <div className="dots-pattern">
          <svg viewBox="0 0 80 40">
            <circle fill="#000" r={3} cy={10} cx={10} />
            <circle fill="#000" r={3} cy={10} cx={30} />
            <circle fill="#000" r={3} cy={10} cx={50} />
            <circle fill="#000" r={3} cy={10} cx={70} />
            <circle fill="#000" r={3} cy={20} cx={20} />
            <circle fill="#000" r={3} cy={20} cx={40} />
            <circle fill="#000" r={3} cy={20} cx={60} />
            <circle fill="#000" r={3} cy={30} cx={10} />
            <circle fill="#000" r={3} cy={30} cx={30} />
            <circle fill="#000" r={3} cy={30} cx={50} />
            <circle fill="#000" r={3} cy={30} cx={70} />
          </svg>
        </div>
        <div className="accent-shape" />
        <div className="corner-slice" />
        <div className="stamp">
          <span className="stamp-text">Approved</span>
        </div>
      </div>
    </StyledWrapper>
  );
};

export default RegisterCard;

// styles
const StyledWrapper = styled.div`
  .card {
    --primary: #ff3e00;
    --primary-hover: #ff6d43;
    --secondary: #4d61ff;
    --secondary-hover: #5e70ff;
    --accent: #00e0b0;
    --text: #050505;
    --bg: #ffffff;
    --shadow-color: #000000;
    --pattern-color: #cfcfcf;

    position: relative;
    width: 20em;
    background: var(--bg);
    border: 0.35em solid var(--text);
    border-radius: 0.6em;
    box-shadow: 0.7em 0.7em 0 var(--shadow-color),
      inset 0 0 0 0.15em rgba(0, 0, 0, 0.05);
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    overflow: hidden;
    font-family: ui-sans-serif, system-ui, sans-serif;
    transform-origin: center;
  }

  .card-pattern-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.05) 1px,
        transparent 1px
      ),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
    background-size: 0.5em 0.5em;
    pointer-events: none;
    opacity: 0.5;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .card-overlay-dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
      var(--pattern-color) 1px,
      transparent 1px
    );
    background-size: 1em 1em;
    background-position: -0.5em -0.5em;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: 1;
  }

  .bold-pattern {
    position: absolute;
    top: 0;
    right: 0;
    width: 6em;
    height: 6em;
    opacity: 0.15;
    pointer-events: none;
    z-index: 1;
  }

  .card-title-area {
    position: relative;
    padding: 1.4em;
    background: var(--primary);
    color: var(--bg);
    font-weight: 800;
    font-size: 1.2em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 0.35em solid var(--text);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    z-index: 2;
    overflow: hidden;
  }

  .card-title-area::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.1),
      rgba(0, 0, 0, 0.1) 0.5em,
      transparent 0.5em,
      transparent 1em
    );
    pointer-events: none;
    opacity: 0.3;
  }

  .card-body {
    position: relative;
    padding: 1.5em;
    display: flex;
    justify-content: center;
    z-index: 2;
  }

  .register-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .card-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 1.5em;
    padding-top: 1.2em;
    border-top: 0.15em dashed rgba(0, 0, 0, 0.15);
    position: relative;
  }

  .card-actions::before {
    content: "✂";
    position: absolute;
    top: -0.8em;
    left: 50%;
    transform: translateX(-50%) rotate(90deg);
    background: var(--bg);
    padding: 0 0.5em;
    font-size: 1em;
    color: rgba(0, 0, 0, 0.4);
  }

  .card-button {
    position: relative;
    background: var(--secondary);
    color: var(--bg);
    font-size: 0.9em;
    font-weight: 700;
    padding: 0.7em 1.2em;
    border: 0.2em solid var(--text);
    border-radius: 0.4em;
    box-shadow: 0.3em 0.3em 0 var(--shadow-color);
    cursor: pointer;
    transition: all 0.2s ease;
    overflow: hidden;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .card-button::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.2) 50%,
      transparent 100%
    );
    transition: left 0.6s ease;
  }

  .card-button:hover:not(:disabled) {
    background: var(--secondary-hover);
    transform: translate(-0.1em, -0.1em);
    box-shadow: 0.4em 0.4em 0 var(--shadow-color);
  }

  .card-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .card-button:hover::before {
    left: 100%;
  }

  .card-button:active:not(:disabled) {
    transform: translate(0.1em, 0.1em);
    box-shadow: 0.15em 0.15em 0 var(--shadow-color);
  }

  .dots-pattern {
    position: absolute;
    bottom: 2em;
    left: -2em;
    width: 8em;
    height: 4em;
    opacity: 0.3;
    transform: rotate(-10deg);
    pointer-events: none;
    z-index: 1;
  }

  .accent-shape {
    position: absolute;
    width: 2.5em;
    height: 2.5em;
    background: var(--secondary);
    border: 0.15em solid var(--text);
    border-radius: 0.3em;
    transform: rotate(45deg);
    bottom: -1.2em;
    right: 2em;
    z-index: 0;
    transition: transform 0.3s ease;
  }

  .card:hover .accent-shape {
    transform: rotate(55deg) scale(1.1);
  }

  .stamp {
    position: absolute;
    bottom: 1.5em;
    left: 1.5em;
    width: 4em;
    height: 4em;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 0.15em solid rgba(0, 0, 0, 0.3);
    border-radius: 50%;
    transform: rotate(-15deg);
    opacity: 0.2;
    z-index: 1;
  }

  .stamp-text {
    font-size: 0.6em;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .corner-slice {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 1.5em;
    height: 1.5em;
    background: var(--bg);
    border-right: 0.25em solid var(--text);
    border-top: 0.25em solid var(--text);
    border-radius: 0 0.5em 0 0;
    z-index: 1;
  }

  .input {
    --input-focus: #2d8cf0;
    --font-color: #323232;
    --font-color-sub: #666;
    --bg-color: #fff;
    --main-color: #323232;
    width: 200px;
    height: 40px;
    border-radius: 5px;
    border: 2px solid var(--main-color);
    background-color: var(--bg-color);
    box-shadow: 4px 4px var(--main-color);
    font-size: 15px;
    font-weight: 600;
    color: var(--font-color);
    padding: 5px 10px;
    outline: none;
  }

  .input::placeholder {
    color: var(--font-color-sub);
    opacity: 0.8;
  }

  .input:focus {
    border: 2px solid var(--input-focus);
  }

  .input {
    width: 100%;
    max-width: 250px;
  }

  .error-message {
    color: #d22;
    font-weight: 600;
    margin-top: 0.25rem;
  }
`;

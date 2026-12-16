import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  CalendarDays,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { loginUser } from '../services/api'

type LoginRole = 'STUDENT' | 'STAFF'

function Login() {
  const navigate = useNavigate()

  const [role, setRole] = useState<LoginRole>('STUDENT')
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!email.trim() || !password) {
      alert('Please enter your email and password.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await loginUser({
        email: email.trim(),
        password,
      })

      if (response.role !== role) {
        alert(`This account belongs to the ${response.role} portal.`)
        return
      }

      if (!response.token) {
        throw new Error('Login token was not received.')
      }

      localStorage.setItem('campusconnect_token', response.token)

      localStorage.setItem(
        'campusconnect_user',
        JSON.stringify({
          userId: response.userId,
          fullName: response.fullName,
          email: response.email,
          role: response.role,
        }),
      )

      alert(response.message || 'Login successful!')

      navigate(
        response.role === 'STUDENT'
          ? '/student-dashboard'
          : '/staff-dashboard',
      )
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="cc-login-page">
      <style>{`
        .cc-login-page {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #08090b;
          color: #fff;
        }

        .cc-login-page * {
          box-sizing: border-box;
        }

        .cc-login-left {
          min-height: 100vh;
          padding: 48px 9%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          border-right: 1px solid #292b30;
          background: radial-gradient(circle at 80% 20%, #24252b, #0b0c0f 65%);
        }

        .cc-login-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #fff;
          text-decoration: none;
          font-size: 23px;
          font-weight: 750;
        }

        .cc-login-brand-icon {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          border: 1px solid #44454d;
          border-radius: 12px;
          background: #1c1d22;
        }

        .cc-login-intro {
          max-width: 520px;
          position: relative;
          z-index: 1;
          animation: ccLoginAppear .7s ease both;
        }

        .cc-login-graduation {
          width: 68px;
          height: 68px;
          display: grid;
          place-items: center;
          border: 1px solid #414249;
          border-radius: 18px;
          background: #ffffff0a;
          margin-bottom: 30px;
        }

        .cc-login-intro h1 {
          font-size: clamp(36px, 4vw, 55px);
          line-height: 1.15;
          letter-spacing: -2px;
          font-weight: 750;
          margin: 0;
          color: #fff;
        }

        .cc-login-intro p {
          color: #a1a1aa;
          font-size: 15px;
          line-height: 1.9;
          margin-top: 24px;
          max-width: 430px;
        }

        .cc-login-copyright {
          color: #71717a;
          font-size: 12px;
        }

        .cc-login-right {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 8%;
        }

        .cc-login-form-container {
          width: 100%;
          max-width: 430px;
          animation: ccLoginAppear .7s ease both;
        }

        .cc-login-mobile-brand {
          display: none;
          align-items: center;
          gap: 10px;
          color: #fff;
          text-decoration: none;
          font-size: 21px;
          font-weight: 750;
          margin-bottom: 35px;
        }

        .cc-login-welcome {
          color: #a1a1aa;
          font-size: 12px;
          font-weight: 650;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .cc-login-title {
          color: #fff;
          font-size: 42px;
          font-weight: 750;
          letter-spacing: -1.5px;
          margin: 12px 0 8px;
        }

        .cc-login-description {
          color: #92939d;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .cc-login-role-label {
          color: #d4d4d8;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 11px;
          display: block;
        }

        .cc-login-roles {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 27px;
        }

        .cc-login-role {
          min-height: 83px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid #303137;
          border-radius: 10px;
          background: #111216;
          color: #92939d;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: .25s ease;
        }

        .cc-login-role:hover {
          border-color: #777982;
          color: #fff;
          transform: translateY(-2px);
        }

        .cc-login-role.active {
          border-color: #e4e4e7;
          background: #222328;
          color: #fff;
          box-shadow: 0 0 0 2px #ffffff0a;
        }

        .cc-login-role svg {
          transition: transform .25s ease;
        }

        .cc-login-role.active svg {
          transform: scale(1.1);
        }

        .cc-login-field {
          margin-bottom: 20px;
        }

        .cc-login-label {
          display: block;
          color: #d4d4d8;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .cc-login-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .cc-login-input-icon {
          position: absolute;
          left: 16px;
          color: #85868f;
          pointer-events: none;
        }

        .cc-login-input {
          width: 100%;
          height: 53px;
          padding: 0 48px;
          border: 1px solid #303137;
          border-radius: 9px;
          background: #111216;
          color: #fff;
          font-size: 13px;
          outline: none;
          transition: .25s ease;
        }

        .cc-login-input::placeholder {
          color: #686a73;
        }

        .cc-login-input:focus {
          border-color: #a1a1aa;
          background: #15161a;
          box-shadow: 0 0 0 3px #ffffff0d;
        }

        .cc-login-toggle {
          position: absolute;
          right: 14px;
          border: none;
          background: transparent;
          color: #85868f;
          cursor: pointer;
          padding: 5px;
          display: flex;
        }

        .cc-login-toggle:hover {
          color: #fff;
        }

        .cc-login-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin: 5px 0 25px;
        }

        .cc-login-remember {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #a1a1aa;
          font-size: 12px;
          cursor: pointer;
        }

        .cc-login-remember input {
          width: 15px;
          height: 15px;
          accent-color: #e4e4e7;
        }

        .cc-login-forgot {
          border: none;
          background: transparent;
          color: #e4e4e7;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .cc-login-forgot:hover {
          text-decoration: underline;
        }

        .cc-login-submit {
          width: 100%;
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1px solid #e4e4e7;
          border-radius: 9px;
          background: #e4e4e7;
          color: #111216;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: .25s ease;
        }

        .cc-login-submit:hover {
          background: #fff;
          transform: translateY(-2px);
        }

        .cc-login-submit:disabled {
          opacity: .6;
          cursor: not-allowed;
          transform: none;
        }

        .cc-login-submit svg {
          transition: transform .25s ease;
        }

        .cc-login-submit:hover svg {
          transform: translateX(4px);
        }

        .cc-login-register {
          margin-top: 25px;
          text-align: center;
          color: #85868f;
          font-size: 13px;
        }

        .cc-login-register a {
          color: #fff;
          font-weight: 650;
          text-decoration: none;
          margin-left: 4px;
        }

        .cc-login-register a:hover {
          text-decoration: underline;
        }

        .cc-login-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          color: #686a73;
          font-size: 11px;
          margin-top: 25px;
        }

        @keyframes ccLoginAppear {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .cc-login-page {
            grid-template-columns: 1fr;
          }

          .cc-login-left {
            display: none;
          }

          .cc-login-right {
            padding: 40px 7%;
          }

          .cc-login-mobile-brand {
            display: flex;
          }
        }

        @media (max-width: 480px) {
          .cc-login-right {
            padding: 30px 22px;
          }

          .cc-login-title {
            font-size: 36px;
          }

          .cc-login-options {
            align-items: flex-start;
          }

          .cc-login-role {
            min-height: 75px;
            font-size: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-login-page *,
          .cc-login-page *::before,
          .cc-login-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* LEFT SECTION */}
      <section className="cc-login-left">
        <Link to="/" className="cc-login-brand">
          <span className="cc-login-brand-icon">
            <CalendarDays size={25} />
          </span>
          CampusConnect
        </Link>

        <div className="cc-login-intro">
          <div className="cc-login-graduation">
            <GraduationCap size={40} />
          </div>

          <h1>
            Your Campus.
            <br />
            Your Community.
            <br />
            Your Opportunities.
          </h1>

          <p>
            Stay connected with everything happening around
            your campus. Discover events, participate in
            activities and make every moment count.
          </p>
        </div>

        <p className="cc-login-copyright">
          © 2026 CampusConnect. All rights reserved.
        </p>
      </section>

      {/* RIGHT SECTION */}
      <section className="cc-login-right">
        <div className="cc-login-form-container">
          <Link to="/" className="cc-login-mobile-brand">
            <CalendarDays size={27} />
            CampusConnect
          </Link>

          <span className="cc-login-welcome">
            Welcome Back
          </span>

          <h2 className="cc-login-title">
            Sign In
          </h2>

          <p className="cc-login-description">
            Select your portal and enter your login credentials.
          </p>

          {/* ROLE SELECTION */}
          <span className="cc-login-role-label">
            Select Login Portal
          </span>

          <div className="cc-login-roles">
            <button
              type="button"
              className={`cc-login-role ${role === 'STUDENT' ? 'active' : ''}`}
              onClick={() => setRole('STUDENT')}
              aria-pressed={role === 'STUDENT'}
            >
              <GraduationCap size={22} />
              Student
            </button>

            <button
              type="button"
              className={`cc-login-role ${role === 'STAFF' ? 'active' : ''}`}
              onClick={() => setRole('STAFF')}
              aria-pressed={role === 'STAFF'}
            >
              <Users size={22} />
              Staff
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* EMAIL */}
            <div className="cc-login-field">
              <label
                htmlFor="login-email"
                className="cc-login-label"
              >
                {role === 'STUDENT' ? 'College Email' : 'Staff Email'}
              </label>

              <div className="cc-login-input-wrapper">
                <Mail
                  size={18}
                  className="cc-login-input-icon"
                />

                <input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="cc-login-input"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="cc-login-field">
              <label
                htmlFor="login-password"
                className="cc-login-label"
              >
                Password
              </label>

              <div className="cc-login-input-wrapper">
                <Lock
                  size={18}
                  className="cc-login-input-icon"
                />

                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="cc-login-input"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="cc-login-toggle"
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="cc-login-options">
              <label className="cc-login-remember">
                <input
                  id="remember-me"
                  name="rememberMe"
                  type="checkbox"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={() =>
                  alert('Password recovery will be implemented later.')
                }
                className="cc-login-forgot"
              >
                Forgot Password?
              </button>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="cc-login-submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Signing In...'
                : `Sign In as ${role.charAt(0) + role.slice(1).toLowerCase()}`}
              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          </form>

          {/* REGISTRATION */}
          <p className="cc-login-register">
            Don't have an account?
            <Link to="/register">
              Create Account
            </Link>
          </p>

          <div className="cc-login-security">
            <ShieldCheck size={14} />
            Secure {role.charAt(0) + role.slice(1).toLowerCase()} Portal
          </div>
        </div>
      </section>
    </main>
  )
}

export default Login
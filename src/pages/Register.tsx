import { useState } from 'react'
import { Link } from 'react-router-dom'
import { registerUser } from '../services/api'
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CalendarDays,
  GraduationCap,
  Hash,
  ArrowRight,
  ShieldCheck,
  BriefcaseBusiness,
} from 'lucide-react'

type AccountRole = 'STUDENT' | 'STAFF'

function Register() {
  const [role, setRole] = useState<AccountRole>('STUDENT')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    registrationNumber: '',
    staffId: '',
    email: '',
    department: '',
    designation: '',
    year: '',
    password: '',
    confirmPassword: '',
    terms: false,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target

    setFormData({
      ...formData,
      [name]:
        type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : value,
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    if (formData.password.length < 8) {
      alert('Password must contain at least 8 characters.')
      return
    }

    if (!formData.terms) {
      alert('Please accept the Terms & Conditions.')
      return
    }

    if (role === 'STAFF' && !formData.designation.trim()) {
      alert('Please enter your designation.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await registerUser({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role,
        department: formData.department,
        ...(role === 'STAFF' && {
          designation: formData.designation.trim(),
          employeeId: formData.staffId.trim(),
        }),
      })

      alert(response.message)

      window.location.href = '/login'
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Registration failed. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="cc-register-page">

      <style>{`
        .cc-register-page {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          background: #08090b;
          color: #f4f4f5;
        }

        .cc-register-page * {
          box-sizing: border-box;
        }

        .cc-register-left {
          min-height: 100vh;
          padding: 48px 9%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
          border-right: 1px solid #292b30;
          background:
            radial-gradient(circle at 80% 20%, #24252b, transparent 50%),
            #0b0c0f;
        }

        .cc-register-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #fff;
          text-decoration: none;
          font-size: 23px;
          font-weight: 750;
        }

        .cc-register-brand-icon {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          border: 1px solid #44454d;
          border-radius: 12px;
          background: #1c1d22;
        }

        .cc-register-intro {
          max-width: 480px;
          position: relative;
          z-index: 1;
          animation: ccRegisterAppear .7s ease both;
        }

        .cc-register-graduation {
          width: 68px;
          height: 68px;
          display: grid;
          place-items: center;
          border: 1px solid #414249;
          border-radius: 18px;
          background: #ffffff0a;
          margin-bottom: 30px;
        }

        .cc-register-intro h1 {
          font-size: clamp(36px, 4vw, 53px);
          line-height: 1.16;
          letter-spacing: -2px;
          font-weight: 750;
          margin: 0;
          color: #fff;
        }

        .cc-register-intro p {
          color: #a1a1aa;
          font-size: 15px;
          line-height: 1.9;
          margin-top: 24px;
          max-width: 420px;
        }

        .cc-register-copyright {
          color: #71717a;
          font-size: 12px;
        }

        .cc-register-right {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 55px 9%;
        }

        .cc-register-form-container {
          width: 100%;
          max-width: 510px;
          animation: ccRegisterAppear .7s ease both;
        }

        .cc-register-mobile-brand {
          display: none;
          align-items: center;
          gap: 10px;
          color: #fff;
          text-decoration: none;
          font-size: 21px;
          font-weight: 750;
          margin-bottom: 40px;
        }

        .cc-register-welcome {
          color: #a1a1aa;
          font-size: 12px;
          font-weight: 650;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .cc-register-title {
          color: #fff;
          font-size: 40px;
          font-weight: 750;
          letter-spacing: -1.5px;
          margin: 14px 0 9px;
        }

        .cc-register-description {
          color: #92939d;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .cc-register-role-section {
          margin-bottom: 25px;
        }

        .cc-register-role-label {
          display: block;
          color: #d4d4d8;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 11px;
        }

        .cc-register-role-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .cc-register-role-button {
          min-height: 67px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 15px;
          border: 1px solid #303137;
          border-radius: 10px;
          background: #111216;
          color: #a1a1aa;
          text-align: left;
          cursor: pointer;
          transition: .25s ease;
        }

        .cc-register-role-button:hover {
          border-color: #777780;
          background: #18191e;
        }

        .cc-register-role-button.active {
          border-color: #e4e4e7;
          background: #202126;
          color: #fff;
          box-shadow: 0 0 0 2px #ffffff0a;
        }

        .cc-register-role-icon {
          width: 37px;
          height: 37px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 9px;
          background: #ffffff0b;
        }

        .cc-register-role-text {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .cc-register-role-text strong {
          color: #f4f4f5;
          font-size: 13px;
          font-weight: 650;
        }

        .cc-register-role-text span {
          color: #85868f;
          font-size: 11px;
        }

        .cc-register-field {
          margin-bottom: 19px;
        }

        .cc-register-label {
          display: block;
          color: #d4d4d8;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 9px;
        }

        .cc-register-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .cc-register-input-icon {
          position: absolute;
          left: 15px;
          color: #85868f;
          pointer-events: none;
        }

        .cc-register-input,
        .cc-register-select {
          width: 100%;
          height: 49px;
          padding: 0 45px;
          border: 1px solid #303137;
          border-radius: 9px;
          background: #111216;
          color: #fff;
          font-size: 13px;
          outline: none;
          transition: .25s ease;
        }

        .cc-register-input::placeholder {
          color: #686a73;
        }

        .cc-register-input:focus,
        .cc-register-select:focus {
          border-color: #a1a1aa;
          background: #15161a;
          box-shadow: 0 0 0 3px #ffffff0d;
        }

        .cc-register-select {
          padding: 0 14px;
          cursor: pointer;
          color-scheme: dark;
        }

        .cc-register-select option {
          background: #111216;
          color: #fff;
        }

        .cc-register-toggle {
          position: absolute;
          right: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 5px;
          border: none;
          background: transparent;
          color: #85868f;
          cursor: pointer;
        }

        .cc-register-toggle:hover {
          color: #fff;
        }

        .cc-register-two-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .cc-register-verification {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 13px;
          margin-bottom: 20px;
          border: 1px solid #414249;
          border-radius: 9px;
          background: #ffffff06;
          color: #a1a1aa;
          font-size: 12px;
          line-height: 1.7;
        }

        .cc-register-verification svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: #d4d4d8;
        }

        .cc-register-terms {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin: 8px 0 23px;
          color: #a1a1aa;
          font-size: 12px;
          line-height: 1.7;
          cursor: pointer;
        }

        .cc-register-terms input {
          width: 15px;
          height: 15px;
          flex-shrink: 0;
          margin-top: 3px;
          accent-color: #e4e4e7;
          cursor: pointer;
        }

        .cc-register-submit {
          width: 100%;
          min-height: 51px;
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

        .cc-register-submit:hover:not(:disabled) {
          background: #fff;
          transform: translateY(-2px);
        }

        .cc-register-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .cc-register-submit svg {
          transition: transform .25s ease;
        }

        .cc-register-submit:hover:not(:disabled) svg {
          transform: translateX(4px);
        }

        .cc-register-login {
          margin-top: 25px;
          text-align: center;
          color: #85868f;
          font-size: 13px;
        }

        .cc-register-login a {
          color: #fff;
          font-weight: 650;
          text-decoration: none;
          margin-left: 4px;
        }

        .cc-register-login a:hover {
          text-decoration: underline;
        }

        .cc-register-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          color: #686a73;
          font-size: 11px;
          margin-top: 25px;
        }

        @keyframes ccRegisterAppear {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 950px) {
          .cc-register-page {
            grid-template-columns: 1fr;
          }

          .cc-register-left {
            display: none;
          }

          .cc-register-right {
            padding: 45px 7%;
          }

          .cc-register-mobile-brand {
            display: flex;
          }

          .cc-register-form-container {
            max-width: 520px;
          }
        }

        @media (max-width: 520px) {
          .cc-register-right {
            padding: 30px 22px;
          }

          .cc-register-title {
            font-size: 35px;
          }

          .cc-register-two-columns {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .cc-register-role-options {
            gap: 8px;
          }

          .cc-register-role-button {
            padding: 10px;
            gap: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-register-page *,
          .cc-register-page *::before,
          .cc-register-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* LEFT SECTION */}

      <section className="cc-register-left">

        <Link to="/" className="cc-register-brand">
          <span className="cc-register-brand-icon">
            <CalendarDays size={25} />
          </span>
          CampusConnect
        </Link>

        <div className="cc-register-intro">
          <div className="cc-register-graduation">
            <GraduationCap size={40} />
          </div>

          <h1>
            Become Part of
            <br />
            Something Bigger.
          </h1>

          <p>
            Join your campus community, discover exciting events,
            organize activities and create unforgettable memories.
          </p>
        </div>

        <p className="cc-register-copyright">
          © 2026 CampusConnect. All rights reserved.
        </p>

      </section>

      {/* RIGHT SECTION */}

      <section className="cc-register-right">

        <div className="cc-register-form-container">

          <Link to="/" className="cc-register-mobile-brand">
            <CalendarDays size={27} />
            CampusConnect
          </Link>

          <div>
            <span className="cc-register-welcome">
              Join CampusConnect
            </span>

            <h2 className="cc-register-title">
              Create Account
            </h2>

            <p className="cc-register-description">
              Select your account type and enter your details to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* ROLE SELECTION */}

            <div className="cc-register-role-section">
              <label className="cc-register-role-label">
                Select Account Type
              </label>

              <div className="cc-register-role-options">

                <button
                  type="button"
                  className={`cc-register-role-button ${
                    role === 'STUDENT' ? 'active' : ''
                  }`}
                  onClick={() => setRole('STUDENT')}
                  aria-pressed={role === 'STUDENT'}
                >
                  <span className="cc-register-role-icon">
                    <GraduationCap size={21} />
                  </span>

                  <span className="cc-register-role-text">
                    <strong>Student</strong>
                    <span>Student account</span>
                  </span>
                </button>

                <button
                  type="button"
                  className={`cc-register-role-button ${
                    role === 'STAFF' ? 'active' : ''
                  }`}
                  onClick={() => setRole('STAFF')}
                  aria-pressed={role === 'STAFF'}
                >
                  <span className="cc-register-role-icon">
                    <BriefcaseBusiness size={19} />
                  </span>

                  <span className="cc-register-role-text">
                    <strong>Staff</strong>
                    <span>Staff account</span>
                  </span>
                </button>

              </div>
            </div>

            {/* FULL NAME */}

            <div className="cc-register-field">
              <label
                htmlFor="register-fullname"
                className="cc-register-label"
              >
                Full Name
              </label>

              <div className="cc-register-input-wrapper">
                <User
                  size={18}
                  className="cc-register-input-icon"
                />

                <input
                  id="register-fullname"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="cc-register-input"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            {/* STUDENT REGISTRATION NUMBER */}

            {role === 'STUDENT' && (
              <div className="cc-register-field">
                <label
                  htmlFor="register-number"
                  className="cc-register-label"
                >
                  Registration Number
                </label>

                <div className="cc-register-input-wrapper">
                  <Hash
                    size={18}
                    className="cc-register-input-icon"
                  />

                  <input
                    id="register-number"
                    name="registrationNumber"
                    type="text"
                    placeholder="Enter your registration number"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                    className="cc-register-input"
                    required
                  />
                </div>
              </div>
            )}

            {/* STAFF ID */}

            {role === 'STAFF' && (
              <div className="cc-register-field">
                <label
                  htmlFor="register-staff-id"
                  className="cc-register-label"
                >
                  Staff ID
                </label>

                <div className="cc-register-input-wrapper">
                  <Hash
                    size={18}
                    className="cc-register-input-icon"
                  />

                  <input
                    id="register-staff-id"
                    name="staffId"
                    type="text"
                    placeholder="Enter your staff ID"
                    value={formData.staffId}
                    onChange={handleChange}
                    className="cc-register-input"
                    required
                  />
                </div>
              </div>
            )}

            {/* EMAIL */}

            <div className="cc-register-field">
              <label
                htmlFor="register-email"
                className="cc-register-label"
              >
                College Email
              </label>

              <div className="cc-register-input-wrapper">
                <Mail
                  size={18}
                  className="cc-register-input-icon"
                />

                <input
                  id="register-email"
                  name="email"
                  type="email"
                  placeholder="Enter your college email"
                  value={formData.email}
                  onChange={handleChange}
                  className="cc-register-input"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* DEPARTMENT */}

            <div className="cc-register-field">
              <label
                htmlFor="register-department"
                className="cc-register-label"
              >
                Department
              </label>

              <select
                id="register-department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="cc-register-select"
                required
              >
                <option value="">Select Department</option>
                <option value="CSE">Computer Science</option>
                <option value="IT">Information Technology</option>
                <option value="ECE">Electronics & Communication</option>
                <option value="EEE">Electrical & Electronics</option>
                <option value="MECH">Mechanical</option>
                <option value="CIVIL">Civil</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            {/* STAFF DESIGNATION */}

            {role === 'STAFF' && (
              <div className="cc-register-field">
                <label
                  htmlFor="register-designation"
                  className="cc-register-label"
                >
                  Designation
                </label>

                <input
                  id="register-designation"
                  name="designation"
                  type="text"
                  placeholder="Enter your designation"
                  value={formData.designation}
                  onChange={handleChange}
                  className="cc-register-input"
                  style={{ paddingLeft: '15px' }}
                  required
                />
              </div>
            )}

            {/* STUDENT YEAR */}

            {role === 'STUDENT' && (
              <div className="cc-register-field">
                <label
                  htmlFor="register-year"
                  className="cc-register-label"
                >
                  Year of Study
                </label>

                <select
                  id="register-year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className="cc-register-select"
                  required
                >
                  <option value="">Select Year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
            )}

            {/* STAFF VERIFICATION NOTICE */}

            {role === 'STAFF' && (
              <div className="cc-register-verification">
                <ShieldCheck size={17} />

                <span>
                  Staff accounts require verification before access
                  to staff portal features is granted.
                </span>
              </div>
            )}

            {/* PASSWORD */}

            <div className="cc-register-field">
              <label
                htmlFor="register-password"
                className="cc-register-label"
              >
                Password
              </label>

              <div className="cc-register-input-wrapper">
                <Lock
                  size={18}
                  className="cc-register-input-icon"
                />

                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className="cc-register-input"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="cc-register-toggle"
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

            {/* CONFIRM PASSWORD */}

            <div className="cc-register-field">
              <label
                htmlFor="register-confirm-password"
                className="cc-register-label"
              >
                Confirm Password
              </label>

              <div className="cc-register-input-wrapper">
                <Lock
                  size={18}
                  className="cc-register-input-icon"
                />

                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="cc-register-input"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="cc-register-toggle"
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* TERMS */}

            <label
              htmlFor="register-terms"
              className="cc-register-terms"
            >
              <input
                id="register-terms"
                name="terms"
                type="checkbox"
                checked={formData.terms}
                onChange={handleChange}
              />

              <span>
                I agree to the Terms & Conditions and Privacy Policy.
              </span>
            </label>

            {/* SUBMIT */}

            <button
              type="submit"
              className="cc-register-submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Creating Account...'
                : role === 'STUDENT'
                  ? 'Create Student Account'
                  : 'Submit Staff Registration'}

              {!isSubmitting && <ArrowRight size={18} />}
            </button>

          </form>

          {/* LOGIN LINK */}

          <p className="cc-register-login">
            Already have an account?

            <Link to="/login">
              Sign In
            </Link>
          </p>

          {/* SECURITY */}

          <div className="cc-register-security">
            <ShieldCheck size={14} />

            {role === 'STUDENT'
              ? 'CampusConnect Student Registration'
              : 'CampusConnect Staff Registration'}
          </div>

        </div>

      </section>

    </main>
  )
}

export default Register
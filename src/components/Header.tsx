import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  CalendarDays,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  const mainLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Create Event', path: '/create-event' },
    { name: 'My Events', path: '/my-events' },
  ]

  const moreLinks = [
  { name: 'My Registrations', path: '/my-registrations' },
  { name: 'Campus Map', path: '/campus-map' },
  { name: 'Lost & Found', path: '/lost-found' },
  { name: 'Student Dashboard', path: '/student-dashboard' },
  { name: 'Staff Dashboard', path: '/staff-dashboard' },
]

  const closeMenu = () => {
    setMenuOpen(false)
    setMoreOpen(false)
  }

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `cc-nav-link ${isActive ? 'cc-nav-active' : ''}`

  return (
    <header className="cc-header">
      <style>{`
        .cc-header,
        .cc-header * {
          box-sizing: border-box;
        }

        .cc-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          background: #08090b !important;
          border-bottom: 1px solid rgba(255,255,255,.09);
          backdrop-filter: blur(18px);
        }

        .cc-header-inner {
          width: 100%;
          max-width: 1440px;
          min-height: 78px;
          margin: 0 auto;
          padding: 0 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
        }

        .cc-brand {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          color: #fff !important;
          text-decoration: none;
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -.8px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .cc-brand-icon {
          width: 39px;
          height: 39px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f0f0f0;
          color: #08090b;
          border-radius: 11px;
          transition: transform .3s ease;
        }

        .cc-brand:hover .cc-brand-icon {
          transform: rotate(-8deg);
        }

        .cc-brand span {
          color: #929292;
        }

        .cc-header-content {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 28px;
          flex: 1;
          min-width: 0;
        }

        .cc-navigation {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }

        .cc-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 12px;
          color: #999 !important;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          border-radius: 8px;
          white-space: nowrap;
          transition: color .25s ease, background .25s ease;
        }

        .cc-nav-link:hover {
          color: #fff !important;
          background: rgba(255,255,255,.06);
        }

        .cc-nav-active {
          color: #fff !important;
        }

        .cc-nav-active::after {
          content: "";
          position: absolute;
          bottom: 2px;
          left: 12px;
          right: 12px;
          height: 2px;
          background: #fff;
          border-radius: 5px;
        }

        .cc-more-button {
          background: transparent !important;
          border: 0;
          cursor: pointer;
          font-family: inherit;
        }

        .cc-dropdown-wrapper {
          position: relative;
        }

        .cc-dropdown {
          position: absolute;
          top: calc(100% + 14px);
          right: 0;
          min-width: 225px;
          padding: 8px;
          background: #17181b;
          border: 1px solid #333;
          border-radius: 12px;
          box-shadow: 0 15px 40px rgba(0,0,0,.4);
          animation: cc-dropdown-in .2s ease;
        }

        .cc-dropdown-link {
          display: block;
          padding: 11px 12px;
          border-radius: 7px;
          color: #aaa !important;
          font-size: 13px;
          text-decoration: none;
          transition: all .2s ease;
        }

        .cc-dropdown-link:hover,
        .cc-dropdown-link.active {
          background: #292a2d;
          color: #fff !important;
        }

        .cc-auth-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .cc-login {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 42px;
          padding: 0 19px;
          color: #ddd !important;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          border: 1px solid #393a3d;
          border-radius: 8px;
          transition: all .25s ease;
        }

        .cc-login:hover {
          color: #fff !important;
          border-color: #888;
          background: #1b1c1f;
        }

        .cc-register {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 42px;
          padding: 0 17px;
          background: #f2f2f2;
          color: #090909 !important;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          border-radius: 8px;
          white-space: nowrap;
          transition: all .25s ease;
        }

        .cc-register:hover {
          background: #ccc;
          color: #090909 !important;
          transform: translateY(-2px);
        }

        .cc-mobile-toggle {
          display: none;
          color: #fff;
          background: transparent;
          border: 0;
          cursor: pointer;
        }

        @keyframes cc-dropdown-in {
          from {
            opacity: 0;
            transform: translateY(-7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1150px) {
          .cc-header-inner {
            padding: 0 22px;
            gap: 15px;
          }

          .cc-header-content {
            gap: 12px;
          }

          .cc-nav-link {
            padding: 10px 8px;
            font-size: 12px;
          }

          .cc-brand {
            font-size: 20px;
          }
        }

        @media (max-width: 900px) {
          .cc-header-inner {
            min-height: 72px;
            padding: 0 20px;
          }

          .cc-mobile-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .cc-header-content {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            width: 100%;
            padding: 20px;
            background: #101113 !important;
            border-bottom: 1px solid #303030;
            flex-direction: column;
            align-items: stretch;
            gap: 18px;
            animation: cc-dropdown-in .2s ease;
          }

          .cc-header-content.cc-mobile-open {
            display: flex;
          }

          .cc-navigation {
            align-items: stretch;
            flex-direction: column;
            width: 100%;
          }

          .cc-nav-link {
            justify-content: flex-start;
            padding: 13px;
            font-size: 14px;
          }

          .cc-nav-active::after {
            display: none;
          }

          .cc-dropdown-wrapper {
            width: 100%;
          }

          .cc-dropdown {
            position: static;
            margin-top: 7px;
            box-shadow: none;
          }

          .cc-auth-actions {
            width: 100%;
            padding-top: 17px;
            border-top: 1px solid #303030;
          }

          .cc-auth-actions > a {
            flex: 1;
          }
        }

        @media (max-width: 420px) {
          .cc-brand {
            font-size: 19px;
          }

          .cc-header-inner {
            padding: 0 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-header *,
          .cc-header *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="cc-header-inner">

        <Link to="/" className="cc-brand" onClick={closeMenu}>
          <div className="cc-brand-icon">
            <CalendarDays size={23} />
          </div>

          <div>
            Campus<span>Connect</span>
          </div>
        </Link>

        <button
          className="cc-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div className={`cc-header-content ${menuOpen ? 'cc-mobile-open' : ''}`}>

          <div className="cc-navigation">

            {mainLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMenu}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="cc-dropdown-wrapper">

              <button
                type="button"
                className="cc-nav-link cc-more-button"
                onClick={() => setMoreOpen(!moreOpen)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
              >
                More
                <ChevronDown
                  size={15}
                  style={{
                    marginLeft: '5px',
                    transform: moreOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform .2s ease',
                  }}
                />
              </button>

              {moreOpen && (
                <div className="cc-dropdown">
                  {moreLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `cc-dropdown-link ${isActive ? 'active' : ''}`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              )}

            </div>

          </div>

          <div className="cc-auth-actions">

            <Link
              to="/login"
              onClick={closeMenu}
              className="cc-login"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className="cc-register"
            >
              Get Started
              <ArrowUpRight size={16} />
            </Link>

          </div>

        </div>

      </div>
    </header>
  )
}

export default Header
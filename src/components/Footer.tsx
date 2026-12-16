import { Link } from 'react-router-dom'
import {
  CalendarDays,
  MapPin,
  LayoutDashboard,
  CalendarCheck,
  ArrowUpRight,
} from 'lucide-react'

function Footer() {
  return (
    <>
      <footer className="cc-footer">

        <div className="cc-footer-container">

          {/* MAIN FOOTER CONTENT */}
          <div className="cc-footer-main">

            {/* BRAND SECTION */}
            <div className="cc-footer-brand">

              <Link to="/" className="cc-footer-logo">
                <span className="cc-footer-logo-icon">
                  <CalendarDays size={23} strokeWidth={1.8} />
                </span>

                <span>CampusConnect</span>
              </Link>

              <p className="cc-footer-description">
                Connecting students, events and opportunities
                across the campus.
              </p>

            </div>

            {/* QUICK LINKS */}
            <div className="cc-footer-links">

              <h3 className="cc-footer-heading">
                Quick Links
              </h3>

              <div className="cc-footer-link-list">

                <Link to="/events" className="cc-footer-link">
                  <CalendarCheck size={17} />
                  <span>Explore Events</span>
                  <ArrowUpRight size={14} className="cc-footer-arrow" />
                </Link>

                <Link to="/campus-map" className="cc-footer-link">
                  <MapPin size={17} />
                  <span>Campus Map</span>
                  <ArrowUpRight size={14} className="cc-footer-arrow" />
                </Link>

                <Link
                  to="/student-dashboard"
                  className="cc-footer-link"
                >
                  <LayoutDashboard size={17} />
                  <span>Student Dashboard</span>
                  <ArrowUpRight size={14} className="cc-footer-arrow" />
                </Link>

              </div>

            </div>

          </div>

          {/* BOTTOM SECTION */}
          <div className="cc-footer-bottom">

            <p>
              © 2026 CampusConnect. All rights reserved.
            </p>

            <Link to="/" className="cc-footer-back">
              Back to top
              <ArrowUpRight size={15} />
            </Link>

          </div>

        </div>

      </footer>

      <style>{`

        .cc-footer,
        .cc-footer * {
          box-sizing: border-box;
        }

        .cc-footer {
          width: 100%;
          background: #08090b !important;
          color: #a1a1aa;
          border-top: 1px solid #202124;
          font-family: inherit;
        }

        .cc-footer-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 64px 32px 24px;
        }

        /* MAIN CONTENT */

        .cc-footer-main {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 80px;
          padding-bottom: 55px;
        }

        /* BRAND */

        .cc-footer-brand {
          max-width: 420px;
        }

        .cc-footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #f5f5f5 !important;
          text-decoration: none !important;
          font-size: 21px;
          font-weight: 650;
          letter-spacing: -0.7px;
          transition: opacity 0.25s ease;
        }

        .cc-footer-logo:hover {
          opacity: 0.8;
        }

        .cc-footer-logo-icon {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #34363b;
          border-radius: 11px;
          background: #151619;
          color: #ffffff;
        }

        .cc-footer-description {
          max-width: 340px;
          margin: 19px 0 0;
          color: #85858e;
          font-size: 14px;
          line-height: 1.9;
        }

        /* QUICK LINKS */

        .cc-footer-links {
          justify-self: end;
          width: 100%;
          max-width: 270px;
        }

        .cc-footer-heading {
          margin: 5px 0 22px;
          color: #f5f5f5;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.2px;
        }

        .cc-footer-link-list {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .cc-footer-link {
          display: flex;
          align-items: center;
          gap: 11px;
          width: fit-content;
          color: #92929b !important;
          text-decoration: none !important;
          font-size: 13px;
          transition:
            color 0.25s ease,
            transform 0.25s ease;
        }

        .cc-footer-link svg {
          flex-shrink: 0;
        }

        .cc-footer-link:hover {
          color: #ffffff !important;
          transform: translateX(4px);
        }

        .cc-footer-arrow {
          opacity: 0;
          transform: translate(-3px, 3px);
          transition: all 0.25s ease;
        }

        .cc-footer-link:hover .cc-footer-arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        /* COPYRIGHT */

        .cc-footer-bottom {
          min-height: 65px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-top: 1px solid #242529;
          padding-top: 20px;
        }

        .cc-footer-bottom p {
          margin: 0;
          color: #696971;
          font-size: 12px;
        }

        .cc-footer-back {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #92929b !important;
          text-decoration: none !important;
          font-size: 12px;
          transition: color 0.25s ease;
        }

        .cc-footer-back:hover {
          color: #ffffff !important;
        }

        /* TABLET */

        @media (max-width: 768px) {

          .cc-footer-container {
            padding: 48px 26px 22px;
          }

          .cc-footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 35px;
            padding-bottom: 40px;
          }

          .cc-footer-links {
            justify-self: end;
          }

        }

        /* MOBILE */

        @media (max-width: 520px) {

          .cc-footer-container {
            padding: 42px 22px 20px;
          }

          .cc-footer-main {
            grid-template-columns: 1fr;
            gap: 35px;
            padding-bottom: 35px;
          }

          .cc-footer-brand {
            max-width: 100%;
          }

          .cc-footer-links {
            justify-self: start;
            max-width: 100%;
          }

          .cc-footer-heading {
            margin-bottom: 18px;
          }

          .cc-footer-link-list {
            gap: 16px;
          }

          .cc-footer-bottom {
            align-items: flex-start;
            flex-direction: column;
            gap: 14px;
            padding-top: 20px;
          }

        }

        @media (prefers-reduced-motion: reduce) {
          .cc-footer *,
          .cc-footer *::before,
          .cc-footer *::after {
            transition: none !important;
          }
        }

      `}</style>
    </>
  )
}

export default Footer
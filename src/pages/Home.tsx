import { Link } from 'react-router-dom'
import {
  CalendarDays,
  MapPin,
  Users,
  ArrowRight,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'

function Home() {
  return (
    <div className="cc-home">

      <style>{`
        .cc-home {
          background: #08090b;
          color: #f5f5f5;
          overflow: hidden;
        }

        .cc-home * {
          box-sizing: border-box;
        }

        .cc-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding-left: 32px;
          padding-right: 32px;
        }

        /* HERO */

        .cc-hero {
          min-height: 680px;
          display: flex;
          align-items: center;
          position: relative;
          isolation: isolate;
        }

        .cc-hero::before {
          content: "";
          position: absolute;
          width: 480px;
          height: 480px;
          right: 8%;
          top: 15%;
          background: radial-gradient(
            circle,
            rgba(255,255,255,.09),
            transparent 70%
          );
          filter: blur(35px);
          z-index: -1;
          animation: cc-glow 6s ease-in-out infinite alternate;
        }

        .cc-hero-grid {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 65px;
          align-items: center;
          padding-top: 95px;
          padding-bottom: 95px;
        }

        .cc-hero-content {
          max-width: 650px;
        }

        .cc-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 17px;
          border: 1px solid rgba(255,255,255,.15);
          background: rgba(255,255,255,.04);
          border-radius: 50px;
          color: #ccc;
          font-size: 13px;
          margin-bottom: 30px;
        }

        .cc-hero-title {
          font-size: clamp(45px, 5.2vw, 72px);
          font-weight: 650;
          line-height: 1.08;
          letter-spacing: -3px;
        }

        .cc-outline-text {
          color: transparent;
          -webkit-text-stroke: 1px #aaa;
        }

        .cc-hero-description {
          max-width: 550px;
          margin-top: 27px;
          color: #999;
          font-size: 16px;
          line-height: 1.9;
        }

        /* BUTTONS */

        .cc-home-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
          margin-top: 34px;
        }

        .cc-home-button {
          min-height: 52px;
          padding: 0 23px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none !important;
          white-space: nowrap;
          transition: all .3s ease;
        }

        .cc-home-primary {
          background: #f4f4f4;
          color: #090909 !important;
          border: 1px solid #f4f4f4;
        }

        .cc-home-primary:hover {
          background: #d8d8d8;
          border-color: #d8d8d8;
          color: #090909 !important;
          transform: translateY(-3px);
          box-shadow: 0 9px 25px rgba(255,255,255,.08);
        }

        .cc-home-secondary {
          background: rgba(255,255,255,.03);
          border: 1px solid #414141;
          color: #eee !important;
        }

        .cc-home-secondary:hover {
          background: #1b1c1f;
          border-color: #888;
          color: white !important;
          transform: translateY(-3px);
        }

        .cc-home-button svg {
          transition: transform .3s ease;
        }

        .cc-home-button:hover svg {
          transform: translateX(4px);
        }

        /* HERO STATS */

        .cc-hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 38px;
          margin-top: 55px;
        }

        .cc-stat-title {
          color: white;
          font-size: 17px;
          font-weight: 600;
        }

        .cc-stat-description {
          color: #777;
          font-size: 12px;
          margin-top: 5px;
        }

        /* ANIMATED ILLUSTRATION */

        .cc-visual-area {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
        }

        .cc-orbit {
          width: 350px;
          height: 350px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: cc-float 6s ease-in-out infinite;
        }

        .cc-ring {
          position: absolute;
          border: 1.5px solid rgba(255,255,255,.7);
          border-radius: 35%;
          width: 250px;
          height: 250px;
          box-shadow: 0 0 20px rgba(255,255,255,.08);
        }

        .cc-ring:nth-child(1) {
          animation: cc-rotate 18s linear infinite;
        }

        .cc-ring:nth-child(2) {
          width: 290px;
          height: 290px;
          opacity: .55;
          animation: cc-rotate-reverse 22s linear infinite;
        }

        .cc-ring:nth-child(3) {
          width: 220px;
          height: 220px;
          opacity: .35;
          animation: cc-rotate 14s linear infinite;
        }

        .cc-orbit-core {
          width: 115px;
          height: 115px;
          border-radius: 30px;
          background: linear-gradient(145deg, #292929, #111);
          border: 1px solid #555;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 50px rgba(255,255,255,.13);
          z-index: 2;
        }

        .cc-floating-card {
          position: absolute;
          padding: 15px 17px;
          background: #191a1d;
          border: 1px solid rgba(255,255,255,.15);
          border-radius: 12px;
          box-shadow: 0 15px 35px rgba(0,0,0,.35);
        }

        .cc-floating-card-one {
          bottom: 0;
          right: -45px;
          animation: cc-float 5s ease-in-out infinite;
        }

        .cc-floating-card-two {
          top: 5px;
          left: -45px;
          animation: cc-float 5s ease-in-out infinite reverse;
        }

        .cc-floating-card p {
          margin: 0;
        }

        .cc-floating-title {
          font-size: 13px;
          font-weight: 600;
          margin-top: 7px !important;
        }

        .cc-floating-subtitle {
          font-size: 11px;
          color: #999;
          margin-top: 4px !important;
        }

        /* FEATURES */

        .cc-features-section {
          background: #0d0e10;
          padding: 105px 0;
          border-top: 1px solid rgba(255,255,255,.06);
        }

        .cc-section-heading {
          max-width: 700px;
          margin: 0 auto 65px;
          text-align: center;
        }

        .cc-section-label {
          color: #999;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 3px;
        }

        .cc-section-title {
          margin-top: 20px;
          font-size: clamp(32px, 4vw, 49px);
          font-weight: 650;
          line-height: 1.2;
          letter-spacing: -1.5px;
        }

        .cc-section-muted {
          display: block;
          color: #777;
          margin-top: 7px;
        }

        .cc-section-description {
          max-width: 570px;
          margin: 22px auto 0;
          color: #929292;
          line-height: 1.8;
          font-size: 14px;
        }

        .cc-feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .cc-feature-card {
          min-height: 285px;
          padding: 32px;
          background: #111214;
          border: 1px solid #292a2d;
          border-radius: 16px;
          transition: transform .35s ease,
                      border-color .35s ease,
                      background .35s ease;
        }

        .cc-feature-card:hover {
          transform: translateY(-8px);
          border-color: #777;
          background: #17181b;
        }

        .cc-feature-icon {
          width: 55px;
          height: 55px;
          border: 1px solid #3b3c40;
          border-radius: 14px;
          background: #202124;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .cc-feature-card h3 {
          font-size: 19px;
          font-weight: 600;
          margin-top: 26px;
          color: white;
        }

        .cc-feature-card p {
          margin-top: 13px;
          color: #929292;
          font-size: 13px;
          line-height: 1.8;
        }

        .cc-feature-footer {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 24px;
          color: #aaa;
          font-size: 12px;
          transition: color .25s ease;
        }

        .cc-feature-card:hover .cc-feature-footer {
          color: white;
        }

        /* FINAL CTA */

        .cc-cta-section {
          padding: 110px 0;
          background: #08090b;
          border-top: 1px solid rgba(255,255,255,.06);
          text-align: center;
        }

        .cc-cta-content {
          max-width: 750px;
          margin: 0 auto;
        }

        .cc-cta-title {
          font-size: clamp(34px, 4.5vw, 54px);
          font-weight: 650;
          line-height: 1.2;
          letter-spacing: -1.5px;
          margin-top: 23px;
        }

        .cc-cta-description {
          margin-top: 20px;
          color: #999;
          font-size: 15px;
        }

        .cc-cta-button {
          margin-top: 32px;
        }

        /* ANIMATIONS */

        .cc-reveal {
          animation: cc-reveal 1s ease both;
        }

        .cc-delay-1 { animation-delay: .15s; }
        .cc-delay-2 { animation-delay: .3s; }
        .cc-delay-3 { animation-delay: .45s; }

        @keyframes cc-reveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes cc-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes cc-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes cc-rotate-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes cc-glow {
          from { opacity: .45; transform: scale(.9); }
          to { opacity: 1; transform: scale(1.15); }
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .cc-hero-grid {
            gap: 25px;
          }

          .cc-floating-card-one {
            right: -15px;
          }

          .cc-floating-card-two {
            left: -15px;
          }

          .cc-orbit {
            transform: scale(.85);
          }
        }

        @media (max-width: 768px) {
          .cc-container {
            padding-left: 22px;
            padding-right: 22px;
          }

          .cc-hero {
            min-height: auto;
          }

          .cc-hero-grid {
            grid-template-columns: 1fr;
            padding-top: 85px;
            padding-bottom: 85px;
          }

          .cc-hero-content {
            max-width: 100%;
          }

          .cc-hero-title {
            font-size: clamp(43px, 10vw, 62px);
            letter-spacing: -2px;
          }

          .cc-hero-description {
            font-size: 14px;
          }

          .cc-visual-area {
            display: none;
          }

          .cc-hero-stats {
            gap: 25px;
            margin-top: 42px;
          }

          .cc-features-section,
          .cc-cta-section {
            padding: 75px 0;
          }

          .cc-feature-grid {
            grid-template-columns: 1fr;
          }

          .cc-feature-card {
            min-height: auto;
          }
        }

        @media (max-width: 480px) {
          .cc-home-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .cc-home-button {
            width: 100%;
          }

          .cc-hero-stats {
            gap: 22px;
          }

          .cc-stat-title {
            font-size: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-home *,
          .cc-home *::before {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* HERO SECTION */}

      <section className="cc-hero">

        <div className="cc-container">

          <div className="cc-hero-grid">

            <div className="cc-hero-content">

              <div className="cc-badge cc-reveal">
                <Sparkles size={15} />
                Your Campus, Connected
              </div>

              <h1 className="cc-hero-title cc-reveal cc-delay-1">
                Experience
                <br />
                Campus Life
                <br />
                <span className="cc-outline-text">
                  Like Never Before.
                </span>
              </h1>

              <p className="cc-hero-description cc-reveal cc-delay-2">
                Discover campus events, participate in activities,
                connect with students and stay updated with everything
                happening around your university.
              </p>

              <div className="cc-home-actions cc-reveal cc-delay-3">

                <Link
                  to="/events"
                  className="cc-home-button cc-home-primary"
                >
                  Explore Events
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/register"
                  className="cc-home-button cc-home-secondary"
                >
                  Join CampusConnect
                  <ArrowUpRight size={17} />
                </Link>

              </div>

              <div className="cc-hero-stats cc-reveal cc-delay-3">

                <div>
                  <p className="cc-stat-title">Events</p>
                  <p className="cc-stat-description">Discover more</p>
                </div>

                <div>
                  <p className="cc-stat-title">Community</p>
                  <p className="cc-stat-description">Connect together</p>
                </div>

                <div>
                  <p className="cc-stat-title">Campus</p>
                  <p className="cc-stat-description">Explore everything</p>
                </div>

              </div>

            </div>

            {/* ANIMATED HERO ILLUSTRATION */}

            <div className="cc-visual-area">

              <div className="cc-orbit">

                <div className="cc-ring" />
                <div className="cc-ring" />
                <div className="cc-ring" />

                <div className="cc-orbit-core">
                  <CalendarDays size={65} strokeWidth={1} />
                </div>

                <div className="cc-floating-card cc-floating-card-one">
                  <Users size={23} />
                  <p className="cc-floating-title">One Campus</p>
                  <p className="cc-floating-subtitle">
                    Endless Opportunities
                  </p>
                </div>

                <div className="cc-floating-card cc-floating-card-two">
                  <MapPin size={22} />
                  <p className="cc-floating-title">Explore Campus</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES SECTION */}

      <section className="cc-features-section">

        <div className="cc-container">

          <div className="cc-section-heading">

            <p className="cc-section-label">
              Everything in One Place
            </p>

            <h2 className="cc-section-title">
              Make Every Campus
              <span className="cc-section-muted">
                Moment Count.
              </span>
            </h2>

            <p className="cc-section-description">
              A smarter way to discover events, manage participation
              and stay connected with your campus community.
            </p>

          </div>

          <div className="cc-feature-grid">

            <FeatureCard
              icon={<CalendarDays size={27} />}
              title="Discover Events"
              description="Explore upcoming workshops, symposiums, cultural events and campus activities."
            />

            <FeatureCard
              icon={<Users size={27} />}
              title="Manage Participation"
              description="Register for events, manage your registrations and organize your own events."
            />

            <FeatureCard
              icon={<MapPin size={27} />}
              title="Explore Campus"
              description="Find event venues and navigate campus locations with an interactive map."
            />

          </div>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="cc-cta-section">

        <div className="cc-container">

          <div className="cc-cta-content">

            <Sparkles size={29} className="mx-auto" />

            <h2 className="cc-cta-title">
              Your Campus Journey
              <span className="cc-section-muted">
                Starts Here.
              </span>
            </h2>

            <p className="cc-cta-description">
              Stay connected. Get involved. Make memories.
            </p>

            <div className="cc-cta-button">
              <Link
                to="/register"
                className="cc-home-button cc-home-primary"
              >
                Get Started
                <ArrowRight size={17} />
              </Link>
            </div>

          </div>

        </div>

      </section>

    </div>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="cc-feature-card">

      <div className="cc-feature-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="cc-feature-footer">
        Explore more
        <ArrowRight size={15} />
      </div>

    </div>
  )
}

export default Home
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Users,
  MapPin,
  PackageSearch,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  CalendarCheck,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'

function StaffDashboard() {
  const stats = [
    {
      title: 'Assigned Events',
      value: '--',
      description: 'Events assigned to you',
      icon: CalendarDays,
    },
    {
      title: 'Upcoming Events',
      value: '--',
      description: 'Events scheduled ahead',
      icon: Clock3,
    },
    {
      title: 'Student Registrations',
      value: '--',
      description: 'Across your assigned events',
      icon: Users,
    },
    {
      title: 'Completed Events',
      value: '--',
      description: 'Successfully completed',
      icon: CheckCircle2,
    },
  ]

  const quickActions = [
    {
      title: 'Explore Events',
      description: 'Browse campus events and coordinate with organizers.',
      icon: CalendarDays,
      link: '/events',
    },
    {
      title: 'My Events',
      description: 'View and manage events created by you.',
      icon: ClipboardList,
      link: '/my-events',
    },
    {
      title: 'Campus Map',
      description: 'Explore campus locations and event venues.',
      icon: MapPin,
      link: '/campus-map',
    },
  ]

  return (
    <div className="cc-staff-dashboard">

      <style>{`
        .cc-staff-dashboard {
          min-height: 100vh;
          background: #08090b;
          color: #f4f4f5;
          padding: 45px 6%;
          font-family: inherit;
        }

        .cc-staff-container {
          max-width: 1450px;
          margin: auto;
        }

        .cc-staff-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 38px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .cc-staff-breadcrumb {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #85858e;
          font-size: 13px;
        }

        .cc-staff-breadcrumb span:last-child {
          color: #f4f4f5;
        }

        .cc-staff-status {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border: 1px solid #29292f;
          border-radius: 30px;
          color: #a1a1aa;
          font-size: 12px;
          background: #111114;
        }

        .cc-staff-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #a3a3a3;
        }

        .cc-staff-hero {
          position: relative;
          overflow: hidden;
          padding: 42px;
          border: 1px solid #29292f;
          border-radius: 18px;
          background: linear-gradient(120deg, #151518, #0d0d10);
          margin-bottom: 38px;
        }

        .cc-staff-hero::after {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          border: 1px solid #303036;
          border-radius: 50%;
          right: -90px;
          top: -160px;
          box-shadow: 0 0 0 35px rgba(255,255,255,0.015),
                      0 0 0 70px rgba(255,255,255,0.01);
        }

        .cc-staff-hero-content {
          position: relative;
          z-index: 1;
          max-width: 650px;
        }

        .cc-staff-eyebrow {
          color: #a1a1aa;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .cc-staff-hero h1 {
          font-size: clamp(30px, 4vw, 46px);
          font-weight: 600;
          letter-spacing: -1.5px;
          margin: 0 0 14px;
        }

        .cc-staff-hero h1 span {
          color: #92929b;
        }

        .cc-staff-hero p {
          color: #a1a1aa;
          line-height: 1.8;
          font-size: 14px;
          max-width: 570px;
          margin: 0 0 25px;
        }

        .cc-staff-primary-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 12px 19px;
          border-radius: 8px;
          background: #f4f4f5;
          color: #09090b;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          transition: 0.25s;
        }

        .cc-staff-primary-btn:hover {
          background: #d4d4d8;
          transform: translateY(-2px);
        }

        .cc-staff-section {
          margin-bottom: 42px;
        }

        .cc-staff-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 19px;
        }

        .cc-staff-section-heading h2 {
          font-size: 19px;
          font-weight: 600;
          margin: 0;
        }

        .cc-staff-section-heading p {
          color: #71717a;
          font-size: 12px;
          margin: 6px 0 0;
        }

        .cc-staff-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 17px;
        }

        .cc-staff-stat-card {
          background: #111114;
          border: 1px solid #29292f;
          border-radius: 13px;
          padding: 22px;
          transition: 0.25s;
        }

        .cc-staff-stat-card:hover {
          border-color: #55555e;
          transform: translateY(-3px);
        }

        .cc-staff-stat-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: #202024;
          color: #d4d4d8;
          margin-bottom: 20px;
        }

        .cc-staff-stat-card h3 {
          font-size: 28px;
          font-weight: 600;
          margin: 0 0 5px;
        }

        .cc-staff-stat-card p {
          color: #a1a1aa;
          font-size: 13px;
          margin: 0 0 7px;
        }

        .cc-staff-stat-card small {
          color: #71717a;
          font-size: 11px;
        }

        .cc-staff-main-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 20px;
        }

        .cc-staff-panel {
          background: #111114;
          border: 1px solid #29292f;
          border-radius: 14px;
          padding: 25px;
        }

        .cc-staff-empty {
          min-height: 205px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 20px;
        }

        .cc-staff-empty-icon {
          width: 48px;
          height: 48px;
          border-radius: 13px;
          background: #202024;
          display: grid;
          place-items: center;
          color: #a1a1aa;
          margin-bottom: 15px;
        }

        .cc-staff-empty h3 {
          font-size: 14px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .cc-staff-empty p {
          color: #71717a;
          font-size: 12px;
          line-height: 1.7;
          max-width: 330px;
          margin: 0;
        }

        .cc-staff-actions {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .cc-staff-action-card {
          display: block;
          text-decoration: none;
          color: #f4f4f5;
          padding: 23px;
          border-radius: 13px;
          border: 1px solid #29292f;
          background: #111114;
          transition: 0.25s;
        }

        .cc-staff-action-card:hover {
          border-color: #64646e;
          background: #17171b;
          transform: translateY(-4px);
        }

        .cc-staff-action-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 23px;
        }

        .cc-staff-action-icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          background: #222227;
          color: #e4e4e7;
        }

        .cc-staff-action-card h3 {
          font-size: 15px;
          margin: 0 0 9px;
          font-weight: 600;
        }

        .cc-staff-action-card p {
          font-size: 12px;
          color: #85858e;
          line-height: 1.7;
          margin: 0;
        }

        .cc-staff-note {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 19px;
          border: 1px solid #29292f;
          background: #111114;
          border-radius: 12px;
          margin-top: 25px;
        }

        .cc-staff-note-icon {
          color: #a1a1aa;
          flex-shrink: 0;
        }

        .cc-staff-note h3 {
          font-size: 13px;
          margin: 0 0 6px;
        }

        .cc-staff-note p {
          font-size: 12px;
          line-height: 1.7;
          color: #85858e;
          margin: 0;
        }

        @media (max-width: 1000px) {
          .cc-staff-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .cc-staff-actions {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .cc-staff-dashboard {
            padding: 28px 5%;
          }

          .cc-staff-hero {
            padding: 28px 23px;
          }

          .cc-staff-main-grid {
            grid-template-columns: 1fr;
          }

          .cc-staff-actions {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 450px) {
          .cc-staff-stats {
            grid-template-columns: 1fr;
          }

          .cc-staff-section-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <div className="cc-staff-container">

        {/* TOP BAR */}
        <div className="cc-staff-topbar">
          <div className="cc-staff-breadcrumb">
            <LayoutDashboard size={15} />
            <span>CampusConnect</span>
            <ChevronRight size={13} />
            <span>Staff Dashboard</span>
          </div>

          <div className="cc-staff-status">
            <span className="cc-staff-status-dot" />
            Staff Portal
          </div>
        </div>

        {/* HERO */}
        <section className="cc-staff-hero">
          <div className="cc-staff-hero-content">
            <div className="cc-staff-eyebrow">
              Staff Workspace
            </div>

            <h1>
              Welcome to your <span>Dashboard.</span>
            </h1>

            <p>
              Coordinate campus events, collaborate with student organizers,
              monitor registrations and help create a better campus experience.
            </p>

            <Link to="/events" className="cc-staff-primary-btn">
              Explore Events
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="cc-staff-section">
          <div className="cc-staff-section-heading">
            <div>
              <h2>Overview</h2>
              <p>Your event coordination summary</p>
            </div>
          </div>

          <div className="cc-staff-stats">
            {stats.map((stat) => {
              const Icon = stat.icon

              return (
                <div className="cc-staff-stat-card" key={stat.title}>
                  <div className="cc-staff-stat-icon">
                    <Icon size={19} />
                  </div>

                  <h3>{stat.value}</h3>
                  <p>{stat.title}</p>
                  <small>{stat.description}</small>
                </div>
              )
            })}
          </div>
        </section>

        {/* EVENT COORDINATION */}
        <section className="cc-staff-section">
          <div className="cc-staff-section-heading">
            <div>
              <h2>Event Coordination</h2>
              <p>Keep track of events assigned to you</p>
            </div>
          </div>

          <div className="cc-staff-main-grid">

            <div className="cc-staff-panel">
              <div className="cc-staff-section-heading">
                <div>
                  <h2>Assigned Events</h2>
                  <p>Events requiring your coordination</p>
                </div>
              </div>

              <div className="cc-staff-empty">
                <div className="cc-staff-empty-icon">
                  <CalendarCheck size={22} />
                </div>

                <h3>No assigned events yet</h3>

                <p>
                  Events assigned to your staff account will appear here.
                  You can coordinate with student organizers once assigned.
                </p>
              </div>
            </div>

            <div className="cc-staff-panel">
              <div className="cc-staff-section-heading">
                <div>
                  <h2>Coordination Tasks</h2>
                  <p>Your event-related responsibilities</p>
                </div>
              </div>

              <div className="cc-staff-empty">
                <div className="cc-staff-empty-icon">
                  <ClipboardList size={22} />
                </div>

                <h3>No pending tasks</h3>

                <p>
                  Venue coordination, event updates and other assigned
                  responsibilities will appear here.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="cc-staff-section">
          <div className="cc-staff-section-heading">
            <div>
              <h2>Quick Access</h2>
              <p>Navigate to your workspace</p>
            </div>
          </div>

          <div className="cc-staff-actions">
            {quickActions.map((action) => {
              const Icon = action.icon

              return (
                <Link
                  to={action.link}
                  className="cc-staff-action-card"
                  key={action.title}
                >
                  <div className="cc-staff-action-top">
                    <div className="cc-staff-action-icon">
                      <Icon size={20} />
                    </div>

                    <ArrowUpRight size={17} color="#85858e" />
                  </div>

                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </Link>
              )
            })}
          </div>
        </section>

        {/* LOST AND FOUND */}
        <section className="cc-staff-section">
          <div className="cc-staff-section-heading">
            <div>
              <h2>Lost & Found Assistance</h2>
              <p>Help students recover their lost belongings</p>
            </div>
          </div>

          <div className="cc-staff-panel">
            <div className="cc-staff-empty">
              <div className="cc-staff-empty-icon">
                <PackageSearch size={22} />
              </div>

              <h3>Lost & Found workspace</h3>

              <p>
                Report moderation, item recovery assistance and status
                updates will be available when the Lost & Found module
                is implemented.
              </p>
            </div>
          </div>
        </section>

        {/* STAFF INFORMATION */}
        <div className="cc-staff-note">
          <div className="cc-staff-note-icon">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h3>Staff Account Verification</h3>
            <p>
              Staff accounts must be verified before access to staff
              responsibilities and protected staff features is granted.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default StaffDashboard
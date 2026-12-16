import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ClipboardList,
  PlusCircle,
  MapPin,
  ArrowRight,
  Clock,
  Users,
  CalendarCheck,
  Sparkles,
  LayoutDashboard,
  Ticket,
  Compass,
  PackageSearch,
} from 'lucide-react'

import { useEvents } from '../context/useEvents'
import { useRegistration } from '../context/useRegistration'

function StudentDashboard() {
  const { events } = useEvents()
  const { registrations, getRegistrationCount } = useRegistration()

  // Get today's date without the time
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Approved upcoming events
  const approvedEvents = events.filter((event) => {
    const eventDate = new Date(`${event.date}T00:00:00`)

    return (
      event.approvalStatus === 'Approved' &&
      !Number.isNaN(eventDate.getTime()) &&
      eventDate >= today
    )
  })

  // Calculate event availability
  const getEventAvailability = (event: (typeof events)[number]) => {
    const currentRegistrations =
      event.registrations + getRegistrationCount(event.id)

    if (currentRegistrations >= event.capacity) {
      return 'Full'
    }

    if (event.status !== 'Open') {
      return 'Closed'
    }

    return 'Open'
  }

  // Events available for registration
  const availableEvents = approvedEvents.filter(
    (event) => getEventAvailability(event) === 'Open',
  )

  // Created events
  // This will become student-specific after authentication is connected.
  const myCreatedEvents = events.filter(
    (event) => event.isUserCreated,
  )

  // Upcoming events
  const upcomingEvents = [...approvedEvents]
    .sort(
      (a, b) =>
        new Date(`${a.date}T00:00:00`).getTime() -
        new Date(`${b.date}T00:00:00`).getTime(),
    )
    .slice(0, 3)

  // Format date
  const formatDate = (date: string) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      },
    )
  }

  return (
    <div className="cc-student-dashboard">

      {/* WELCOME HERO */}
      <section className="cc-dashboard-hero">
        <div className="cc-dashboard-container">

          <span className="cc-dashboard-eyebrow">
            <LayoutDashboard size={14} />
            STUDENT DASHBOARD
          </span>

          <div className="cc-dashboard-hero-content">

            <div className="cc-dashboard-welcome">

              <span className="cc-dashboard-greeting">
                <Sparkles size={14} />
                YOUR CAMPUS, YOUR EXPERIENCE
              </span>

              <h1>
                Welcome Back,<br />
                <span>Student.</span>
              </h1>

              <p>
                Stay connected with campus activities, discover exciting
                events and manage your participation — all in one place.
              </p>

              <Link
                to="/events"
                className="cc-dashboard-primary-btn"
              >
                Explore Events
                <ArrowRight size={16} />
              </Link>

            </div>

            <div className="cc-dashboard-hero-visual">

              <div className="cc-dashboard-orbit cc-orbit-one" />
              <div className="cc-dashboard-orbit cc-orbit-two" />

              <div className="cc-dashboard-hero-center">
                <CalendarDays size={48} strokeWidth={1.2} />
              </div>

              <div className="cc-dashboard-floating-icon cc-floating-one">
                <Ticket size={20} />
              </div>

              <div className="cc-dashboard-floating-icon cc-floating-two">
                <Users size={20} />
              </div>

              <div className="cc-dashboard-floating-icon cc-floating-three">
                <MapPin size={20} />
              </div>

            </div>

          </div>

          <div className="cc-dashboard-hero-bottom">
            <span>
              <CalendarCheck size={15} />
              Campus Event Management
            </span>

            <span>
              <Compass size={15} />
              Discover. Participate. Connect.
            </span>
          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="cc-dashboard-main">
        <div className="cc-dashboard-container">

          {/* STATISTICS */}
          <section className="cc-dashboard-stats">

            <div className="cc-dashboard-stat-card">

              <div className="cc-dashboard-stat-top">
                <span>Available Events</span>

                <div className="cc-dashboard-stat-icon">
                  <CalendarDays size={20} />
                </div>
              </div>

              <h2>{availableEvents.length}</h2>

              <p>Events open for registration</p>

              <Link to="/events" className="cc-dashboard-stat-link">
                Explore events <ArrowRight size={13} />
              </Link>

            </div>

            <div className="cc-dashboard-stat-card">

              <div className="cc-dashboard-stat-top">
                <span>My Registrations</span>

                <div className="cc-dashboard-stat-icon">
                  <ClipboardList size={20} />
                </div>
              </div>

              <h2>{registrations.length}</h2>

              <p>Events you have joined</p>

              <Link
                to="/my-registrations"
                className="cc-dashboard-stat-link"
              >
                View registrations <ArrowRight size={13} />
              </Link>

            </div>

            <div className="cc-dashboard-stat-card">

              <div className="cc-dashboard-stat-top">
                <span>My Created Events</span>

                <div className="cc-dashboard-stat-icon">
                  <Users size={20} />
                </div>
              </div>

              <h2>{myCreatedEvents.length}</h2>

              <p>Events you have organized</p>

              <Link to="/my-events" className="cc-dashboard-stat-link">
                Manage events <ArrowRight size={13} />
              </Link>

            </div>

          </section>

          {/* QUICK ACTIONS */}
          <section className="cc-dashboard-section">

            <div className="cc-dashboard-section-heading">
              <div>
                <span className="cc-dashboard-section-label">
                  GET STARTED
                </span>

                <h2>Quick Actions</h2>

                <p>
                  Everything you need to manage your campus activities.
                </p>
              </div>
            </div>

            <div className="cc-dashboard-actions-grid">

              <Link
                to="/create-event"
                className="cc-dashboard-action-card"
              >
                <div className="cc-dashboard-action-icon">
                  <PlusCircle size={23} />
                </div>

                <div className="cc-dashboard-action-content">
                  <h3>Create Event</h3>
                  <p>Organize a new campus event.</p>
                </div>

                <ArrowRight className="cc-dashboard-action-arrow" size={18} />
              </Link>

              <Link
                to="/my-events"
                className="cc-dashboard-action-card"
              >
                <div className="cc-dashboard-action-icon">
                  <CalendarDays size={23} />
                </div>

                <div className="cc-dashboard-action-content">
                  <h3>My Events</h3>
                  <p>Manage your created events.</p>
                </div>

                <ArrowRight className="cc-dashboard-action-arrow" size={18} />
              </Link>

              <Link
                to="/my-registrations"
                className="cc-dashboard-action-card"
              >
                <div className="cc-dashboard-action-icon">
                  <ClipboardList size={23} />
                </div>

                <div className="cc-dashboard-action-content">
                  <h3>My Registrations</h3>
                  <p>View your registered events.</p>
                </div>

                <ArrowRight className="cc-dashboard-action-arrow" size={18} />
              </Link>

              <Link
                to="/campus-map"
                className="cc-dashboard-action-card"
              >
                <div className="cc-dashboard-action-icon">
                  <MapPin size={23} />
                </div>

                <div className="cc-dashboard-action-content">
                  <h3>Campus Map</h3>
                  <p>Explore campus venues.</p>
                </div>

                <ArrowRight className="cc-dashboard-action-arrow" size={18} />
              </Link>

              <Link
                to="/lost-found"
                className="cc-dashboard-action-card"
              >
                <div className="cc-dashboard-action-icon">
                  <PackageSearch size={23} />
                </div>

                <div className="cc-dashboard-action-content">
                  <h3>Lost & Found</h3>
                  <p>Report and find lost campus belongings.</p>
                </div>

                <ArrowRight className="cc-dashboard-action-arrow" size={18} />
              </Link>

            </div>

          </section>

          {/* UPCOMING EVENTS */}
          <section className="cc-dashboard-section cc-dashboard-upcoming">

            <div className="cc-dashboard-section-heading cc-upcoming-heading">

              <div>
                <span className="cc-dashboard-section-label">
                  WHAT'S HAPPENING
                </span>

                <h2>Upcoming Events</h2>

                <p>
                  Don't miss what's coming up on campus.
                </p>
              </div>

              <Link
                to="/events"
                className="cc-dashboard-view-all"
              >
                View All
                <ArrowRight size={15} />
              </Link>

            </div>

            {upcomingEvents.length === 0 ? (

              <div className="cc-dashboard-empty">

                <div className="cc-dashboard-empty-icon">
                  <CalendarDays size={32} />
                </div>

                <h3>No upcoming events</h3>

                <p>
                  Check back later for new campus events.
                </p>

                <Link to="/events">
                  Explore Events <ArrowRight size={15} />
                </Link>

              </div>

            ) : (

              <div className="cc-dashboard-events-grid">

                {upcomingEvents.map((event) => {

                  const availability = getEventAvailability(event)

                  return (
                    <article
                      className="cc-dashboard-event-card"
                      key={event.id}
                    >

                      <div className="cc-dashboard-event-top">
                        <span className="cc-dashboard-event-category">
                          {event.category}
                        </span>

                        <span
                          className={`cc-dashboard-event-status cc-status-${availability.toLowerCase()}`}
                        >
                          <span />
                          {availability}
                        </span>
                      </div>

                      <h3>{event.title}</h3>

                      <div className="cc-dashboard-event-details">

                        <div>
                          <CalendarDays size={16} />
                          <span>{formatDate(event.date)}</span>
                        </div>

                        <div>
                          <Clock size={16} />
                          <span>{event.time}</span>
                        </div>

                        <div>
                          <MapPin size={16} />
                          <span>{event.venue}</span>
                        </div>

                      </div>

                      <div className="cc-dashboard-event-footer">

                        <Link
                          to={`/events/${event.id}`}
                          className="cc-dashboard-event-button"
                        >
                          View Details
                          <ArrowRight size={14} />
                        </Link>

                      </div>

                    </article>
                  )
                })}

              </div>

            )}

          </section>

        </div>
      </main>

      {/* STYLES */}
      <style>{`

        .cc-student-dashboard {
          min-height: 100vh;
          background: #08090b;
          color: #f4f4f5;
          font-family: inherit;
        }

        .cc-student-dashboard *,
        .cc-student-dashboard *::before,
        .cc-student-dashboard *::after {
          box-sizing: border-box;
        }

        .cc-dashboard-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .cc-dashboard-hero {
          overflow: hidden;
          position: relative;
          padding: 47px 0 25px;
          border-bottom: 1px solid #25262a;
          background:
            radial-gradient(ellipse at 82% 35%, rgba(255,255,255,0.07), transparent 38%),
            linear-gradient(115deg, #0c0d0f, #101113 55%, #090a0c);
        }

        .cc-dashboard-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid #36373c;
          border-radius: 6px;
          background: rgba(255,255,255,0.035);
          color: #c4c4ca;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.3px;
        }

        .cc-dashboard-hero-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          min-height: 290px;
        }

        .cc-dashboard-welcome {
          max-width: 650px;
          padding: 30px 0;
          animation: ccDashboardFade 0.6s ease both;
        }

        .cc-dashboard-greeting {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          color: #a1a1aa;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .cc-dashboard-welcome h1 {
          margin: 0;
          color: #fafafa;
          font-size: clamp(37px, 5vw, 55px);
          font-weight: 750;
          line-height: 1.12;
          letter-spacing: -2.5px;
        }

        .cc-dashboard-welcome h1 span {
          color: #85858e;
        }

        .cc-dashboard-welcome > p {
          max-width: 560px;
          margin: 16px 0 23px;
          color: #a1a1aa;
          font-size: 13px;
          line-height: 1.9;
        }

        .cc-dashboard-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 43px;
          padding: 0 17px;
          border: 1px solid #f4f4f5;
          border-radius: 7px;
          background: #f4f4f5;
          color: #101113;
          font-size: 11px;
          font-weight: 650;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .cc-dashboard-primary-btn:hover {
          background: #d4d4d8;
          border-color: #d4d4d8;
          color: #101113;
          transform: translateY(-2px);
        }

        .cc-dashboard-hero-visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 300px;
          height: 260px;
          flex-shrink: 0;
          margin-right: 50px;
        }

        .cc-dashboard-orbit {
          position: absolute;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 50%;
          animation: ccOrbit 18s linear infinite;
        }

        .cc-orbit-one {
          width: 190px;
          height: 190px;
        }

        .cc-orbit-two {
          width: 260px;
          height: 260px;
          border-style: dashed;
          animation-direction: reverse;
          animation-duration: 30s;
        }

        .cc-dashboard-hero-center {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 105px;
          height: 105px;
          border: 1px solid #55565c;
          border-radius: 25px;
          background: linear-gradient(145deg, #292a30, #151619);
          color: #e4e4e7;
          box-shadow: 0 15px 50px rgba(0,0,0,0.35);
          animation: ccDashboardFloat 4s ease-in-out infinite;
        }

        .cc-dashboard-floating-icon {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 43px;
          height: 43px;
          border: 1px solid #44454b;
          border-radius: 12px;
          background: #1b1c20;
          color: #d4d4d8;
          box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        }

        .cc-floating-one {
          top: 14px;
          right: 65px;
          animation: ccDashboardFloat 4s ease-in-out infinite;
        }

        .cc-floating-two {
          bottom: 22px;
          left: 35px;
          animation: ccDashboardFloat 5s ease-in-out infinite 0.5s;
        }

        .cc-floating-three {
          right: 18px;
          bottom: 53px;
          animation: ccDashboardFloat 4.5s ease-in-out infinite 1s;
        }

        .cc-dashboard-hero-bottom {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          padding-top: 19px;
          border-top: 1px solid #292a2e;
        }

        .cc-dashboard-hero-bottom span {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #92929b;
          font-size: 10px;
        }

        .cc-dashboard-hero-bottom svg {
          color: #c4c4ca;
        }

        .cc-dashboard-main {
          padding: 38px 0 85px;
        }

        .cc-dashboard-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
          margin-bottom: 48px;
        }

        .cc-dashboard-stat-card {
          padding: 21px;
          border: 1px solid #292a2e;
          border-radius: 10px;
          background: #101113;
          transition: border-color 0.25s ease, transform 0.25s ease;
          animation: ccDashboardFade 0.6s ease both;
        }

        .cc-dashboard-stat-card:hover {
          border-color: #55565c;
          transform: translateY(-3px);
        }

        .cc-dashboard-stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .cc-dashboard-stat-top > span {
          color: #a1a1aa;
          font-size: 11px;
          font-weight: 550;
        }

        .cc-dashboard-stat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 39px;
          height: 39px;
          border: 1px solid #393a40;
          border-radius: 9px;
          background: #202125;
          color: #dedee2;
        }

        .cc-dashboard-stat-card h2 {
          margin: 17px 0 4px;
          color: #f4f4f5;
          font-size: 32px;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .cc-dashboard-stat-card > p {
          margin: 0;
          color: #85858e;
          font-size: 10px;
        }

        .cc-dashboard-stat-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 19px;
          color: #c4c4ca;
          font-size: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .cc-dashboard-stat-link:hover {
          color: #fff;
        }

        .cc-dashboard-section {
          margin-bottom: 49px;
        }

        .cc-dashboard-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 22px;
        }

        .cc-dashboard-section-label {
          color: #85858e;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .cc-dashboard-section-heading h2 {
          margin: 8px 0 5px;
          color: #f4f4f5;
          font-size: 23px;
          font-weight: 700;
          letter-spacing: -0.6px;
        }

        .cc-dashboard-section-heading p {
          margin: 0;
          color: #92929b;
          font-size: 11px;
        }

        .cc-dashboard-actions-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 13px;
        }

        .cc-dashboard-action-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-height: 165px;
          padding: 19px;
          border: 1px solid #292a2e;
          border-radius: 9px;
          background: #101113;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .cc-dashboard-action-card:hover {
          border-color: #5b5c62;
          background: #17181c;
          transform: translateY(-4px);
        }

        .cc-dashboard-action-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          margin-bottom: 17px;
          border: 1px solid #3b3c42;
          border-radius: 9px;
          background: #202125;
          color: #dedee2;
          transition: background 0.2s ease;
        }

        .cc-dashboard-action-card:hover .cc-dashboard-action-icon {
          background: #303136;
        }

        .cc-dashboard-action-content {
          flex: 1;
        }

        .cc-dashboard-action-content h3 {
          margin: 0 0 6px;
          color: #e4e4e7;
          font-size: 12px;
          font-weight: 650;
        }

        .cc-dashboard-action-content p {
          margin: 0;
          color: #85858e;
          font-size: 10px;
          line-height: 1.6;
        }

        .cc-dashboard-action-arrow {
          align-self: flex-end;
          margin-top: 12px;
          color: #777780;
          transition: transform 0.2s ease, color 0.2s ease;
        }

        .cc-dashboard-action-card:hover .cc-dashboard-action-arrow {
          color: #fff;
          transform: translateX(4px);
        }

        .cc-dashboard-view-all {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #d4d4d8;
          font-size: 11px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .cc-dashboard-view-all:hover {
          color: #fff;
        }

        .cc-dashboard-events-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 15px;
        }

        .cc-dashboard-event-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 20px;
          border: 1px solid #292a2e;
          border-radius: 9px;
          background: #101113;
          transition: all 0.25s ease;
          animation: ccDashboardFade 0.6s ease both;
        }

        .cc-dashboard-event-card:hover {
          border-color: #55565c;
          transform: translateY(-3px);
        }

        .cc-dashboard-event-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 18px;
        }

        .cc-dashboard-event-category {
          display: inline-flex;
          padding: 6px 9px;
          border: 1px solid #3a3b40;
          border-radius: 5px;
          background: #202125;
          color: #d4d4d8;
          font-size: 9px;
          font-weight: 600;
        }

        .cc-dashboard-event-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #9bc9a8;
          font-size: 9px;
          font-weight: 600;
        }

        .cc-dashboard-event-status span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #83c99b;
        }

        .cc-dashboard-event-status.cc-status-full {
          color: #e7bd83;
        }

        .cc-dashboard-event-status.cc-status-full span {
          background: #e7bd83;
        }

        .cc-dashboard-event-status.cc-status-closed {
          color: #e28d8d;
        }

        .cc-dashboard-event-status.cc-status-closed span {
          background: #e28d8d;
        }

        .cc-dashboard-event-card h3 {
          min-height: 44px;
          margin: 0 0 17px;
          color: #f4f4f5;
          font-size: 16px;
          font-weight: 650;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .cc-dashboard-event-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 16px 0;
          border-top: 1px solid #292a2e;
          border-bottom: 1px solid #292a2e;
        }

        .cc-dashboard-event-details > div {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #a1a1aa;
          font-size: 10px;
        }

        .cc-dashboard-event-details svg {
          flex-shrink: 0;
          color: #c4c4ca;
        }

        .cc-dashboard-event-footer {
          margin-top: 16px;
        }

        .cc-dashboard-event-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 35px;
          padding: 0 12px;
          border: 1px solid #44454b;
          border-radius: 6px;
          background: transparent;
          color: #d4d4d8;
          font-size: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .cc-dashboard-event-button:hover {
          border-color: #a1a1aa;
          background: #25262b;
          color: #fff;
        }

        .cc-dashboard-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 260px;
          padding: 35px 20px;
          border: 1px dashed #393a40;
          border-radius: 10px;
          background: #101113;
          text-align: center;
        }

        .cc-dashboard-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 62px;
          height: 62px;
          margin-bottom: 17px;
          border: 1px solid #393a40;
          border-radius: 15px;
          background: #202125;
          color: #d4d4d8;
        }

        .cc-dashboard-empty h3 {
          margin: 0;
          color: #f4f4f5;
          font-size: 17px;
          font-weight: 650;
        }

        .cc-dashboard-empty p {
          margin: 8px 0 17px;
          color: #92929b;
          font-size: 11px;
        }

        .cc-dashboard-empty > a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #d4d4d8;
          font-size: 11px;
          font-weight: 600;
          text-decoration: none;
        }

        .cc-dashboard-empty > a:hover {
          color: #fff;
        }

        @keyframes ccDashboardFade {
          from {
            opacity: 0;
            transform: translateY(13px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ccDashboardFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes ccOrbit {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 1200px) {
          .cc-dashboard-actions-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 1050px) {
          .cc-dashboard-hero-visual {
            margin-right: 10px;
          }
        }

        @media (max-width: 850px) {
          .cc-dashboard-container {
            padding-left: 25px;
            padding-right: 25px;
          }

          .cc-dashboard-hero-visual {
            width: 220px;
            margin-right: 0;
            transform: scale(0.85);
          }

          .cc-dashboard-events-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cc-dashboard-actions-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .cc-dashboard-hero-content {
            min-height: auto;
          }

          .cc-dashboard-hero-visual {
            display: none;
          }

          .cc-dashboard-stats {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .cc-dashboard-stat-card {
            padding: 18px;
          }

          .cc-dashboard-stat-card h2 {
            font-size: 27px;
          }

          .cc-dashboard-events-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 550px) {
          .cc-dashboard-container {
            padding-left: 17px;
            padding-right: 17px;
          }

          .cc-dashboard-hero {
            padding: 35px 0 22px;
          }

          .cc-dashboard-welcome {
            padding: 25px 0;
          }

          .cc-dashboard-welcome h1 {
            font-size: 39px;
            letter-spacing: -1.8px;
          }

          .cc-dashboard-welcome > p {
            font-size: 12px;
          }

          .cc-dashboard-hero-bottom {
            gap: 13px;
          }

          .cc-dashboard-hero-bottom span {
            font-size: 9px;
          }

          .cc-dashboard-main {
            padding-top: 27px;
          }

          .cc-dashboard-section {
            margin-bottom: 38px;
          }

          .cc-dashboard-section-heading h2 {
            font-size: 20px;
          }

          .cc-dashboard-actions-grid {
            grid-template-columns: 1fr;
            gap: 11px;
          }

          .cc-dashboard-action-card {
            min-height: 125px;
            padding: 16px;
          }

          .cc-dashboard-action-icon {
            margin-bottom: 12px;
          }

          .cc-upcoming-heading {
            align-items: flex-start;
          }

          .cc-dashboard-view-all {
            margin-top: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-student-dashboard *,
          .cc-student-dashboard *::before,
          .cc-student-dashboard *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }

      `}</style>

    </div>
  )
}

export default StudentDashboard
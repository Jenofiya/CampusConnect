import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Clock,
  MapPin,
  XCircle,
  Eye,
  Ticket,
  CheckCircle2,
  LayoutDashboard,
  ArrowRight,
  CalendarCheck,
  Ban,
  History,
  ListFilter,
} from 'lucide-react'

import { useRegistration } from '../context/useRegistration'

type RegistrationFilter = 'All' | 'Upcoming' | 'Past'

function MyRegistrations() {
  const { registrations, cancelRegistration } = useRegistration()

  const [activeFilter, setActiveFilter] =
    useState<RegistrationFilter>('All')

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const activeRegistrations = registrations.filter(
    (registration) => registration.status !== 'Cancelled',
  )

  const upcomingRegistrations = activeRegistrations.filter(
    (registration) => {
      const eventDate = new Date(registration.date)

      return (
        !Number.isNaN(eventDate.getTime()) &&
        eventDate >= today
      )
    },
  )

  const pastRegistrations = activeRegistrations.filter(
    (registration) => {
      const eventDate = new Date(registration.date)

      return (
        !Number.isNaN(eventDate.getTime()) &&
        eventDate < today
      )
    },
  )

  const cancelledCount = registrations.filter(
    (registration) => registration.status === 'Cancelled',
  ).length

  const filteredRegistrations = useMemo(() => {
    if (activeFilter === 'Upcoming') {
      return upcomingRegistrations
    }

    if (activeFilter === 'Past') {
      return pastRegistrations
    }

    return [...registrations].sort((a, b) => {
      return (
        new Date(a.date).getTime() -
        new Date(b.date).getTime()
      )
    })
  }, [
    activeFilter,
    registrations,
    upcomingRegistrations,
    pastRegistrations,
  ])

  const handleCancel = (id: number) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this registration?',
    )

    if (confirmCancel) {
      cancelRegistration(id)
    }
  }

  const getEventStatus = (date: string, status: string) => {
    if (status === 'Cancelled') {
      return 'Cancelled'
    }

    const eventDate = new Date(date)

    if (Number.isNaN(eventDate.getTime())) {
      return 'Confirmed'
    }

    eventDate.setHours(0, 0, 0, 0)

    return eventDate < today ? 'Completed' : 'Confirmed'
  }

  const formatDate = (date: string) => {
    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return date
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const filters: RegistrationFilter[] = [
    'All',
    'Upcoming',
    'Past',
  ]

  return (
    <div className="cc-registrations">

      {/* PAGE HERO */}
      <section className="cc-reg-hero">
        <div className="cc-reg-container">

          <span className="cc-reg-eyebrow">
            <LayoutDashboard size={14} />
            STUDENT PORTAL
          </span>

          <div className="cc-reg-hero-content">

            <div>
              <h1>
                My Registrations<span>.</span>
              </h1>

              <p>
                Keep track of the campus events you've joined.
                View your registration details and manage your bookings.
              </p>
            </div>

            <Link to="/events" className="cc-reg-explore">
              <Ticket size={17} />
              Explore Events
              <ArrowRight size={15} />
            </Link>

          </div>

          <div className="cc-reg-hero-meta">
            <span>
              <CalendarCheck size={15} />
              Your Event Bookings
            </span>

            <span>
              <CheckCircle2 size={15} />
              Registration Overview
            </span>
          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="cc-reg-main">
        <div className="cc-reg-container">

          {/* STATISTICS */}
          <section className="cc-reg-stats">

            <div className="cc-reg-stat-card">
              <div className="cc-reg-stat-top">
                <span>Total Registrations</span>

                <div className="cc-reg-stat-icon">
                  <Ticket size={19} />
                </div>
              </div>

              <h2>{registrations.length}</h2>
              <p>All your event registrations</p>
            </div>

            <div className="cc-reg-stat-card">
              <div className="cc-reg-stat-top">
                <span>Active Registrations</span>

                <div className="cc-reg-stat-icon">
                  <CheckCircle2 size={19} />
                </div>
              </div>

              <h2>{activeRegistrations.length}</h2>
              <p>Currently registered events</p>
            </div>

            <div className="cc-reg-stat-card">
              <div className="cc-reg-stat-top">
                <span>Upcoming Events</span>

                <div className="cc-reg-stat-icon">
                  <CalendarDays size={19} />
                </div>
              </div>

              <h2>{upcomingRegistrations.length}</h2>
              <p>Events waiting to happen</p>
            </div>

          </section>

          {/* REGISTRATION LIST HEADER */}
          <section className="cc-reg-list-heading">

            <div>
              <span className="cc-reg-section-label">
                YOUR ACTIVITY
              </span>

              <h2>Your Registered Events</h2>

              <p>
                View and manage the events you have registered for.
              </p>
            </div>

            <span className="cc-reg-count">
              {filteredRegistrations.length} REGISTRATIONS
            </span>

          </section>

          {/* FILTERS */}
          <section className="cc-reg-filters">

            <div className="cc-reg-filter-label">
              <ListFilter size={15} />
              Filter events
            </div>

            <div className="cc-reg-filter-buttons">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`cc-reg-filter-button ${
                    activeFilter === filter
                      ? 'cc-reg-filter-active'
                      : ''
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}

                  <span>
                    {filter === 'All'
                      ? registrations.length
                      : filter === 'Upcoming'
                        ? upcomingRegistrations.length
                        : pastRegistrations.length}
                  </span>
                </button>
              ))}
            </div>

          </section>

          {/* EMPTY STATE */}
          {registrations.length === 0 ? (

            <div className="cc-reg-empty">

              <div className="cc-reg-empty-icon">
                <CalendarDays size={34} />
              </div>

              <h3>No registrations yet</h3>

              <p>
                You haven't registered for any campus events yet.
                Explore upcoming events and find something exciting!
              </p>

              <Link to="/events" className="cc-reg-empty-button">
                Explore Events
                <ArrowRight size={16} />
              </Link>

            </div>

          ) : filteredRegistrations.length === 0 ? (

            <div className="cc-reg-empty cc-reg-filter-empty">

              <div className="cc-reg-empty-icon">
                <History size={34} />
              </div>

              <h3>
                No {activeFilter.toLowerCase()} events
              </h3>

              <p>
                There are no registrations in this category.
                Try another filter to view your events.
              </p>

              <button
                type="button"
                className="cc-reg-empty-button"
                onClick={() => setActiveFilter('All')}
              >
                View All Registrations
                <ArrowRight size={16} />
              </button>

            </div>

          ) : (

            /* REGISTRATION CARDS */
            <div className="cc-reg-grid">

              {filteredRegistrations.map((registration) => {

                const eventStatus = getEventStatus(
                  registration.date,
                  registration.status,
                )

                return (
                  <article
                    className="cc-reg-card"
                    key={registration.id}
                  >

                    {/* CARD TOP */}
                    <div className="cc-reg-card-top">

                      <span
                        className={`cc-reg-status ${
                          eventStatus === 'Confirmed'
                            ? 'cc-reg-confirmed'
                            : eventStatus === 'Completed'
                              ? 'cc-reg-completed'
                              : 'cc-reg-cancelled'
                        }`}
                      >
                        <span className="cc-reg-status-dot" />
                        {eventStatus}
                      </span>

                      <span className="cc-reg-id">
                        #{registration.id}
                      </span>

                    </div>

                    {/* EVENT TITLE */}
                    <div className="cc-reg-card-title">
                      <h3>{registration.eventTitle}</h3>

                      <p>
                        Organizer: {registration.organizer}
                      </p>
                    </div>

                    {/* EVENT INFORMATION */}
                    <div className="cc-reg-details">

                      <div>
                        <CalendarDays size={17} />
                        <span>
                          {formatDate(registration.date)}
                        </span>
                      </div>

                      <div>
                        <Clock size={17} />
                        <span>{registration.time}</span>
                      </div>

                      <div>
                        <MapPin size={17} />
                        <span>{registration.venue}</span>
                      </div>

                    </div>

                    {/* ACTIONS */}
                    <div className="cc-reg-card-actions">

                      <Link
                        to={`/events/${registration.eventId}`}
                        className="cc-reg-view"
                      >
                        <Eye size={15} />
                        View Details
                      </Link>

                      {registration.status !== 'Cancelled' &&
                        eventStatus !== 'Completed' && (
                          <button
                            type="button"
                            className="cc-reg-cancel"
                            onClick={() =>
                              handleCancel(registration.id)
                            }
                          >
                            <XCircle size={15} />
                            Cancel Registration
                          </button>
                        )}

                    </div>

                  </article>
                )
              })}

            </div>

          )}

          {/* CANCELLED REGISTRATION INFORMATION */}
          {cancelledCount > 0 && (
            <div className="cc-reg-cancelled-note">
              <Ban size={16} />

              <span>
                You have {cancelledCount} cancelled registration
                {cancelledCount > 1 ? 's' : ''}.
              </span>
            </div>
          )}

        </div>
      </main>

      {/* STYLES */}
      <style>{`

        .cc-registrations {
          min-height: 100vh;
          background: #08090b;
          color: #f4f4f5;
          font-family: inherit;
        }

        .cc-registrations *,
        .cc-registrations *::before,
        .cc-registrations *::after {
          box-sizing: border-box;
        }

        .cc-reg-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 40px;
        }

        /* HERO */

        .cc-reg-hero {
          padding: 48px 0 43px;
          border-bottom: 1px solid #242529;
          background:
            radial-gradient(
              ellipse at 85% 10%,
              rgba(255,255,255,0.055),
              transparent 42%
            ),
            linear-gradient(
              115deg,
              #0c0d0f,
              #101113 55%,
              #090a0c
            );
        }

        .cc-reg-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid #35363b;
          border-radius: 6px;
          background: rgba(255,255,255,0.035);
          color: #c4c4ca;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.3px;
        }

        .cc-reg-hero-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          margin-top: 24px;
        }

        .cc-reg-hero h1 {
          margin: 0;
          color: #fafafa;
          font-size: clamp(32px, 4vw, 45px);
          font-weight: 750;
          letter-spacing: -2px;
        }

        .cc-reg-hero h1 span {
          color: #85858e;
        }

        .cc-reg-hero p {
          max-width: 650px;
          margin: 10px 0 0;
          color: #a1a1aa;
          font-size: 14px;
          line-height: 1.8;
        }

        .cc-reg-explore {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 44px;
          padding: 0 17px;
          border: 1px solid #f4f4f5;
          border-radius: 7px;
          background: #f4f4f5;
          color: #101113;
          font-size: 11px;
          font-weight: 650;
          text-decoration: none;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .cc-reg-explore:hover {
          background: #d4d4d8;
          border-color: #d4d4d8;
          color: #101113;
          transform: translateY(-2px);
        }

        .cc-reg-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 25px;
        }

        .cc-reg-hero-meta span {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #a1a1aa;
          font-size: 11px;
        }

        .cc-reg-hero-meta svg {
          color: #d4d4d8;
        }

        /* MAIN */

        .cc-reg-main {
          padding: 42px 0 85px;
        }

        /* STATISTICS */

        .cc-reg-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 17px;
          margin-bottom: 52px;
        }

        .cc-reg-stat-card {
          padding: 22px;
          border: 1px solid #292a2e;
          border-radius: 10px;
          background: #101113;
          transition: border-color 0.25s ease,
            transform 0.25s ease;
          animation: ccRegFade 0.5s ease both;
        }

        .cc-reg-stat-card:hover {
          border-color: #55565c;
          transform: translateY(-3px);
        }

        .cc-reg-stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .cc-reg-stat-top > span {
          color: #a1a1aa;
          font-size: 11px;
          font-weight: 550;
        }

        .cc-reg-stat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 37px;
          height: 37px;
          border: 1px solid #36373d;
          border-radius: 8px;
          background: #202125;
          color: #dedee2;
        }

        .cc-reg-stat-card h2 {
          margin: 17px 0 5px;
          color: #f4f4f5;
          font-size: 30px;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .cc-reg-stat-card p {
          margin: 0;
          color: #777780;
          font-size: 10px;
        }

        /* LIST HEADING */

        .cc-reg-list-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 23px;
        }

        .cc-reg-section-label {
          color: #85858e;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .cc-reg-list-heading h2 {
          margin: 9px 0 5px;
          color: #f4f4f5;
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.6px;
        }

        .cc-reg-list-heading p {
          margin: 0;
          color: #92929b;
          font-size: 12px;
        }

        .cc-reg-count {
          padding: 7px 11px;
          border: 1px solid #34353a;
          border-radius: 6px;
          color: #a1a1aa;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        /* FILTERS */

        .cc-reg-filters {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 22px;
          padding: 14px 17px;
          border: 1px solid #292a2e;
          border-radius: 9px;
          background: #101113;
        }

        .cc-reg-filter-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #a1a1aa;
          font-size: 11px;
          font-weight: 600;
        }

        .cc-reg-filter-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .cc-reg-filter-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 32px;
          padding: 0 11px;
          border: 1px solid #35363b;
          border-radius: 6px;
          background: transparent;
          color: #a1a1aa;
          font-family: inherit;
          font-size: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cc-reg-filter-button:hover {
          border-color: #777780;
          color: #f4f4f5;
        }

        .cc-reg-filter-active {
          border-color: #e4e4e7;
          background: #e4e4e7;
          color: #101113;
        }

        .cc-reg-filter-active:hover {
          border-color: #d4d4d8;
          background: #d4d4d8;
          color: #101113;
        }

        .cc-reg-filter-button span {
          font-size: 9px;
          opacity: 0.75;
        }

        /* REGISTRATION GRID */

        .cc-reg-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .cc-reg-card {
          min-width: 0;
          padding: 22px;
          border: 1px solid #292a2e;
          border-radius: 10px;
          background: #101113;
          transition: border-color 0.25s ease,
            transform 0.25s ease;
          animation: ccRegFade 0.55s ease both;
        }

        .cc-reg-card:hover {
          border-color: #55565c;
          transform: translateY(-3px);
        }

        .cc-reg-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }

        .cc-reg-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 10px;
          border: 1px solid;
          border-radius: 5px;
          font-size: 10px;
          font-weight: 600;
        }

        .cc-reg-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
        }

        .cc-reg-confirmed {
          border-color: #345c45;
          background: rgba(52,125,79,0.10);
          color: #83c99b;
        }

        .cc-reg-completed {
          border-color: #45464c;
          background: rgba(120,120,130,0.10);
          color: #c4c4ca;
        }

        .cc-reg-cancelled {
          border-color: #683d3d;
          background: rgba(155,65,65,0.10);
          color: #df9292;
        }

        .cc-reg-id {
          color: #777780;
          font-size: 10px;
          font-weight: 600;
        }

        .cc-reg-card-title h3 {
          margin: 0;
          color: #f4f4f5;
          font-size: 19px;
          font-weight: 650;
          letter-spacing: -0.4px;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .cc-reg-card-title p {
          margin: 7px 0 0;
          color: #85858e;
          font-size: 11px;
        }

        .cc-reg-details {
          display: flex;
          flex-direction: column;
          gap: 13px;
          margin-top: 23px;
          padding: 19px 0;
          border-top: 1px solid #292a2e;
          border-bottom: 1px solid #292a2e;
        }

        .cc-reg-details > div {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #a1a1aa;
          font-size: 11px;
        }

        .cc-reg-details svg {
          flex-shrink: 0;
          color: #c4c4ca;
        }

        /* ACTIONS */

        .cc-reg-card-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 18px;
        }

        .cc-reg-view,
        .cc-reg-cancel {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 35px;
          padding: 0 12px;
          border: 1px solid;
          border-radius: 6px;
          font-family: inherit;
          font-size: 10px;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cc-reg-view {
          border-color: #44454b;
          background: transparent;
          color: #d4d4d8;
        }

        .cc-reg-view:hover {
          border-color: #a1a1aa;
          background: #25262b;
          color: #fff;
        }

        .cc-reg-cancel {
          border-color: #603a3a;
          background: transparent;
          color: #d88c8c;
        }

        .cc-reg-cancel:hover {
          border-color: #a85b5b;
          background: rgba(155,65,65,0.12);
          color: #f0aaaa;
        }

        /* CANCELLED NOTE */

        .cc-reg-cancelled-note {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 22px;
          padding: 13px 15px;
          border: 1px solid #493535;
          border-radius: 7px;
          background: rgba(155,65,65,0.07);
          color: #c58d8d;
          font-size: 11px;
        }

        /* EMPTY STATE */

        .cc-reg-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 310px;
          padding: 40px 20px;
          border: 1px dashed #393a40;
          border-radius: 11px;
          background: #101113;
          text-align: center;
          animation: ccRegFade 0.5s ease both;
        }

        .cc-reg-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 66px;
          height: 66px;
          margin-bottom: 19px;
          border: 1px solid #3b3c42;
          border-radius: 16px;
          background: #202125;
          color: #d4d4d8;
        }

        .cc-reg-empty h3 {
          margin: 0;
          color: #f4f4f5;
          font-size: 18px;
          font-weight: 650;
        }

        .cc-reg-empty p {
          max-width: 420px;
          margin: 9px 0 20px;
          color: #92929b;
          font-size: 12px;
          line-height: 1.8;
        }

        .cc-reg-empty-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 41px;
          padding: 0 16px;
          border: 1px solid #f4f4f5;
          border-radius: 6px;
          background: #f4f4f5;
          color: #101113;
          font-family: inherit;
          font-size: 11px;
          font-weight: 650;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cc-reg-empty-button:hover {
          border-color: #d4d4d8;
          background: #d4d4d8;
          color: #101113;
          transform: translateY(-2px);
        }

        /* ANIMATIONS */

        @keyframes ccRegFade {
          from {
            opacity: 0;
            transform: translateY(13px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .cc-reg-container {
            padding-left: 25px;
            padding-right: 25px;
          }
        }

        @media (max-width: 700px) {
          .cc-reg-grid {
            grid-template-columns: 1fr;
          }

          .cc-reg-hero-content {
            align-items: flex-start;
            flex-direction: column;
          }

          .cc-reg-explore {
            width: 100%;
          }

          .cc-reg-filters {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 550px) {
          .cc-reg-container {
            padding-left: 17px;
            padding-right: 17px;
          }

          .cc-reg-hero {
            padding: 35px 0;
          }

          .cc-reg-hero h1 {
            font-size: 34px;
            letter-spacing: -1.5px;
          }

          .cc-reg-hero p {
            font-size: 12px;
          }

          .cc-reg-main {
            padding-top: 28px;
          }

          .cc-reg-stats {
            grid-template-columns: 1fr;
            gap: 11px;
            margin-bottom: 38px;
          }

          .cc-reg-stat-card {
            padding: 17px;
          }

          .cc-reg-stat-card h2 {
            font-size: 25px;
            margin-top: 11px;
          }

          .cc-reg-list-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .cc-reg-list-heading h2 {
            font-size: 19px;
          }

          .cc-reg-card {
            padding: 18px;
          }

          .cc-reg-card-actions {
            flex-direction: column;
          }

          .cc-reg-view,
          .cc-reg-cancel {
            width: 100%;
          }

          .cc-reg-filter-buttons {
            width: 100%;
          }

          .cc-reg-filter-button {
            flex: 1;
            justify-content: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-registrations *,
          .cc-registrations *::before,
          .cc-registrations *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }

      `}</style>

    </div>
  )
}

export default MyRegistrations
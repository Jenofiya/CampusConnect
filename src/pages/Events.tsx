import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  CalendarDays,
  Clock,
  MapPin,
  Users,
  ArrowUpRight,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'

import { useEvents } from '../context/useEvents'
import { useRegistration } from '../context/useRegistration'

function Events() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const { events } = useEvents()
  const { getRegistrationCount } = useRegistration()

  const categories = [
    'All',
    'Technical',
    'Workshop',
    'Cultural',
    'Sports',
    'Other',
  ]

  const approvedEvents = events.filter(
    (event) => event.approvalStatus === 'Approved',
  )

  const filteredEvents = approvedEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.organizer.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || event.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <div className="cc-events">

      {/* PAGE HERO */}
      <section className="cc-events-hero">

        <div className="cc-events-container">

          <div className="cc-events-eyebrow">
            <Sparkles size={15} />
            CAMPUSCONNECT / EVENTS
          </div>

          <h1>
            Discover what's
            <br />
            happening <span>on campus.</span>
          </h1>

          <p>
            Explore events, workshops, competitions and activities.
            Find your next opportunity and be part of campus life.
          </p>

          <div className="cc-events-hero-bottom">
            <div className="cc-events-hero-stat">
              <span className="cc-events-stat-number">
                {approvedEvents.length.toString().padStart(2, '0')}
              </span>
              <span>Published events</span>
            </div>

            <div className="cc-events-hero-divider" />

            <div className="cc-events-hero-stat">
              <span className="cc-events-stat-number">01</span>
              <span>Campus community</span>
            </div>
          </div>

        </div>

      </section>

      {/* MAIN CONTENT */}
      <section className="cc-events-main">

        <div className="cc-events-container">

          {/* SEARCH AND FILTER */}
          <div className="cc-events-toolbar">

            <div className="cc-events-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search events or organizers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="cc-events-filter-heading">
              <SlidersHorizontal size={16} />
              <span>Filter by category</span>
            </div>

            <div className="cc-events-categories">

              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={
                    category === item
                      ? 'cc-category active'
                      : 'cc-category'
                  }
                >
                  {item}
                </button>
              ))}

            </div>

          </div>

          {/* RESULTS HEADING */}
          <div className="cc-events-section-heading">

            <div>
              <span className="cc-section-label">
                EXPLORE
              </span>

              <h2>Upcoming Events</h2>

              <p>
                Find something interesting happening around your campus.
              </p>
            </div>

            <div className="cc-events-count">
              <span>{filteredEvents.length}</span>
              {filteredEvents.length === 1 ? ' event found' : ' events found'}
            </div>

          </div>

          {/* EVENT CARDS */}
          <div className="cc-events-grid">

            {filteredEvents.map((event) => {

              const currentRegistrations =
                event.registrations + getRegistrationCount(event.id)

              const availableSeats =
                Math.max(0, event.capacity - currentRegistrations)

              const isFull = availableSeats === 0

              return (
                <article
                  key={event.id}
                  className="cc-event-card"
                >

                  {/* CARD TOP */}
                  <div className="cc-event-card-top">

                    <span className="cc-event-category">
                      {event.category}
                    </span>

                    <span
                      className={`cc-event-status ${
                        isFull || event.status !== 'Open'
                          ? 'status-full'
                          : 'status-open'
                      }`}
                    >
                      <span className="cc-status-dot" />
                      {isFull ? 'Full' : event.status}
                    </span>

                  </div>

                  {/* CARD CONTENT */}
                  <div className="cc-event-card-content">

                    <h3>{event.title}</h3>

                    <p className="cc-event-description">
                      {event.description}
                    </p>

                    {/* DETAILS */}
                    <div className="cc-event-details">

                      <EventInfo
                        icon={<CalendarDays size={17} />}
                        text={event.date}
                      />

                      <EventInfo
                        icon={<Clock size={17} />}
                        text={event.time}
                      />

                      <EventInfo
                        icon={<MapPin size={17} />}
                        text={event.venue}
                      />

                      <EventInfo
                        icon={<Users size={17} />}
                        text={`${currentRegistrations}/${event.capacity} registrations`}
                      />

                    </div>

                    {/* AVAILABILITY */}
                    <div className="cc-event-availability">

                      <div className="cc-event-availability-text">
                        <span>Registration availability</span>

                        <strong className={isFull ? 'full-text' : ''}>
                          {availableSeats} seats left
                        </strong>
                      </div>

                      <div className="cc-event-progress">
                        <div
                          className={`cc-event-progress-fill ${
                            isFull ? 'progress-full' : ''
                          }`}
                          style={{
                            width: `${
                              event.capacity > 0
                                ? Math.min(
                                    100,
                                    (currentRegistrations / event.capacity) * 100,
                                  )
                                : 0
                            }%`,
                          }}
                        />
                      </div>

                    </div>

                    {/* BUTTON */}
                    <Link
                      to={`/events/${event.id}`}
                      className="cc-event-button"
                    >
                      <span>View Details</span>
                      <ArrowUpRight size={18} />
                    </Link>

                  </div>

                </article>
              )
            })}

          </div>

          {/* EMPTY STATE */}
          {filteredEvents.length === 0 && (

            <div className="cc-events-empty">

              <div className="cc-empty-icon">
                <Search size={27} />
              </div>

              <h3>No events found</h3>

              <p>
                Try another search term or choose a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setCategory('All')
                }}
                className="cc-clear-filters"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

      {/* STYLES */}
      <style>{`

        .cc-events,
        .cc-events * {
          box-sizing: border-box;
        }

        .cc-events {
          min-height: 100vh;
          background: #08090b;
          color: #f5f5f5;
        }

        .cc-events-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding-left: 32px;
          padding-right: 32px;
        }

        /* HERO */

        .cc-events-hero {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 85% 25%,
              rgba(255,255,255,0.055),
              transparent 32%
            ),
            #08090b;
          border-bottom: 1px solid #202124;
        }

        .cc-events-hero::after {
          content: '';
          position: absolute;
          width: 380px;
          height: 380px;
          right: 5%;
          top: -180px;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 50%;
          pointer-events: none;
        }

        .cc-events-hero .cc-events-container {
          position: relative;
          z-index: 1;
          padding-top: 85px;
          padding-bottom: 65px;
        }

        .cc-events-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #a1a1aa;
          font-size: 11px;
          font-weight: 650;
          letter-spacing: 2px;
        }

        .cc-events-eyebrow svg {
          color: #ffffff;
        }

        .cc-events-hero h1 {
          margin: 27px 0 0;
          color: #f5f5f5;
          font-size: clamp(42px, 6vw, 72px);
          font-weight: 650;
          letter-spacing: -3.5px;
          line-height: 1.08;
        }

        .cc-events-hero h1 span {
          color: #777780;
        }

        .cc-events-hero > .cc-events-container > p {
          max-width: 590px;
          margin: 22px 0 0;
          color: #92929b;
          font-size: 15px;
          line-height: 1.9;
        }

        .cc-events-hero-bottom {
          display: flex;
          align-items: center;
          gap: 30px;
          margin-top: 45px;
        }

        .cc-events-hero-stat {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .cc-events-stat-number {
          color: #f5f5f5;
          font-size: 23px;
          font-weight: 650;
        }

        .cc-events-hero-stat > span:last-child {
          color: #777780;
          font-size: 12px;
        }

        .cc-events-hero-divider {
          height: 38px;
          width: 1px;
          background: #343439;
        }

        /* MAIN */

        .cc-events-main {
          padding: 55px 0 90px;
          background: #08090b;
        }

        /* TOOLBAR */

        .cc-events-toolbar {
          padding: 25px;
          border: 1px solid #292a2e;
          border-radius: 13px;
          background: #101114;
        }

        .cc-events-search {
          height: 52px;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 0 16px;
          border: 1px solid #303137;
          border-radius: 9px;
          background: #08090b;
          color: #85858e;
          transition: border-color 0.25s ease;
        }

        .cc-events-search:focus-within {
          border-color: #777780;
        }

        .cc-events-search input {
          flex: 1;
          min-width: 0;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #f5f5f5;
          font-size: 13px;
        }

        .cc-events-search input::placeholder {
          color: #66666f;
        }

        .cc-events-search button {
          border: none;
          background: transparent;
          color: #a1a1aa;
          font-size: 23px;
          cursor: pointer;
        }

        .cc-events-filter-heading {
          display: flex;
          align-items: center;
          gap: 9px;
          margin: 23px 0 13px;
          color: #a1a1aa;
          font-size: 12px;
          font-weight: 550;
        }

        .cc-events-categories {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 9px;
        }

        .cc-category {
          min-height: 36px;
          padding: 0 16px;
          border: 1px solid #303137;
          border-radius: 7px;
          background: #17181c;
          color: #a1a1aa;
          font-family: inherit;
          font-size: 12px;
          font-weight: 550;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .cc-category:hover {
          border-color: #777780;
          color: #ffffff;
          background: #202126;
        }

        .cc-category.active {
          border-color: #f5f5f5;
          background: #f5f5f5;
          color: #08090b;
        }

        /* SECTION HEADING */

        .cc-events-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin: 65px 0 27px;
        }

        .cc-section-label {
          color: #777780;
          font-size: 10px;
          font-weight: 650;
          letter-spacing: 2px;
        }

        .cc-events-section-heading h2 {
          margin: 10px 0 0;
          color: #f5f5f5;
          font-size: 29px;
          font-weight: 650;
          letter-spacing: -1px;
        }

        .cc-events-section-heading p {
          margin: 9px 0 0;
          color: #85858e;
          font-size: 13px;
          line-height: 1.7;
        }

        .cc-events-count {
          flex-shrink: 0;
          padding: 10px 15px;
          border: 1px solid #303137;
          border-radius: 8px;
          background: #111216;
          color: #a1a1aa;
          font-size: 12px;
        }

        .cc-events-count span {
          color: #ffffff;
          font-weight: 700;
        }

        /* EVENT GRID */

        .cc-events-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .cc-event-card {
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          border: 1px solid #292a2e;
          border-radius: 12px;
          background: #101114;
          transition:
            transform 0.28s ease,
            border-color 0.28s ease,
            box-shadow 0.28s ease;
          animation: cc-event-enter 0.5s ease both;
        }

        .cc-event-card:nth-child(2) {
          animation-delay: 0.06s;
        }

        .cc-event-card:nth-child(3) {
          animation-delay: 0.12s;
        }

        .cc-event-card:hover {
          transform: translateY(-5px);
          border-color: #55565d;
          box-shadow: 0 15px 35px rgba(0,0,0,0.2);
        }

        @keyframes cc-event-enter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cc-event-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 21px 21px 0;
        }

        .cc-event-category {
          padding: 7px 10px;
          border: 1px solid #34353b;
          border-radius: 6px;
          background: #1b1c20;
          color: #d4d4d8;
          font-size: 10px;
          font-weight: 600;
        }

        .cc-event-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 10px;
          font-weight: 600;
        }

        .status-open {
          color: #a3c9ad;
        }

        .status-full {
          color: #d69b9b;
        }

        .cc-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
        }

        .cc-event-card-content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 22px 21px 21px;
        }

        .cc-event-card-content h3 {
          min-height: 54px;
          margin: 0;
          color: #f4f4f5;
          font-size: 19px;
          font-weight: 620;
          letter-spacing: -0.4px;
          line-height: 1.4;
        }

        .cc-event-description {
          min-height: 66px;
          margin: 12px 0 0;
          color: #85858e;
          font-size: 12px;
          line-height: 1.8;
        }

        /* EVENT DETAILS */

        .cc-event-details {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-top: 22px;
          padding: 20px 0;
          border-top: 1px solid #292a2e;
          border-bottom: 1px solid #292a2e;
        }

        .cc-event-info {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          color: #92929b;
          font-size: 12px;
          line-height: 1.6;
        }

        .cc-event-info-icon {
          display: flex;
          flex-shrink: 0;
          color: #c4c4ca;
        }

        .cc-event-info-text {
          overflow-wrap: anywhere;
        }

        /* AVAILABILITY */

        .cc-event-availability {
          margin-top: 19px;
        }

        .cc-event-availability-text {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 11px;
        }

        .cc-event-availability-text span {
          color: #777780;
          font-size: 11px;
        }

        .cc-event-availability-text strong {
          color: #b4cdb9;
          font-size: 11px;
          font-weight: 600;
        }

        .cc-event-availability-text strong.full-text {
          color: #d69b9b;
        }

        .cc-event-progress {
          width: 100%;
          height: 4px;
          overflow: hidden;
          border-radius: 10px;
          background: #303137;
        }

        .cc-event-progress-fill {
          height: 100%;
          border-radius: inherit;
          background: #c5c5cc;
          transition: width 0.35s ease;
        }

        .cc-event-progress-fill.progress-full {
          background: #b87e7e;
        }

        /* BUTTON */

        .cc-event-button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          min-height: 46px;
          margin-top: auto;
          margin-top: 22px;
          padding: 0 15px;
          border: 1px solid #e5e5e5;
          border-radius: 8px;
          background: #f5f5f5;
          color: #08090b !important;
          text-decoration: none !important;
          font-size: 12px;
          font-weight: 650;
          transition: all 0.25s ease;
        }

        .cc-event-button svg {
          transition: transform 0.25s ease;
        }

        .cc-event-button:hover {
          background: #dcdce0;
          border-color: #dcdce0;
        }

        .cc-event-button:hover svg {
          transform: translate(3px, -3px);
        }

        /* EMPTY STATE */

        .cc-events-empty {
          padding: 75px 20px;
          border: 1px dashed #393a40;
          border-radius: 12px;
          background: #101114;
          text-align: center;
        }

        .cc-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 58px;
          height: 58px;
          margin: 0 auto;
          border: 1px solid #35363c;
          border-radius: 14px;
          background: #1a1b20;
          color: #a1a1aa;
        }

        .cc-events-empty h3 {
          margin: 20px 0 0;
          color: #f5f5f5;
          font-size: 19px;
          font-weight: 600;
        }

        .cc-events-empty p {
          margin: 10px 0 0;
          color: #85858e;
          font-size: 13px;
        }

        .cc-clear-filters {
          min-height: 42px;
          margin-top: 23px;
          padding: 0 20px;
          border: 1px solid #44454b;
          border-radius: 8px;
          background: #f5f5f5;
          color: #08090b;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .cc-clear-filters:hover {
          background: #dcdce0;
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .cc-events-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

        }

        /* MOBILE */

        @media (max-width: 650px) {

          .cc-events-container {
            padding-left: 22px;
            padding-right: 22px;
          }

          .cc-events-hero .cc-events-container {
            padding-top: 65px;
            padding-bottom: 50px;
          }

          .cc-events-hero h1 {
            font-size: clamp(39px, 10vw, 55px);
            letter-spacing: -2px;
          }

          .cc-events-hero > .cc-events-container > p {
            font-size: 13px;
          }

          .cc-events-main {
            padding-top: 35px;
            padding-bottom: 60px;
          }

          .cc-events-toolbar {
            padding: 18px;
          }

          .cc-events-categories {
            gap: 8px;
          }

          .cc-category {
            padding: 0 12px;
          }

          .cc-events-section-heading {
            align-items: flex-start;
            flex-direction: column;
            margin-top: 45px;
          }

          .cc-events-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .cc-event-card-content h3,
          .cc-event-description {
            min-height: auto;
          }

          .cc-event-card-content h3 {
            font-size: 18px;
          }

        }

        @media (max-width: 380px) {

          .cc-events-container {
            padding-left: 17px;
            padding-right: 17px;
          }

          .cc-events-hero h1 {
            font-size: 37px;
          }

          .cc-events-hero-bottom {
            gap: 18px;
          }

          .cc-events-stat-number {
            font-size: 20px;
          }

          .cc-event-card-top,
          .cc-event-card-content {
            padding-left: 16px;
            padding-right: 16px;
          }

        }

        @media (prefers-reduced-motion: reduce) {
          .cc-events *,
          .cc-events *::before,
          .cc-events *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

    </div>
  )
}

/* EVENT INFORMATION ROW */

interface EventInfoProps {
  icon: React.ReactNode
  text: string
}

function EventInfo({ icon, text }: EventInfoProps) {
  return (
    <div className="cc-event-info">

      <span className="cc-event-info-icon">
        {icon}
      </span>

      <span className="cc-event-info-text">
        {text}
      </span>

    </div>
  )
}

export default Events
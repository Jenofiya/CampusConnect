import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  ArrowLeft,
  Building2,
  FileText,
  CheckCircle,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'

import { useEvents } from '../context/useEvents'
import { useRegistration } from '../context/useRegistration'

function EventDetails() {
  const { id } = useParams<{ id: string }>()
  const { events } = useEvents()

  const {
    registerForEvent,
    hasRegistered,
    getRegistrationCount,
  } = useRegistration()

  const [message, setMessage] = useState('')

  const event = events.find(
    (item) =>
      item.id === Number(id) &&
      item.approvalStatus === 'Approved',
  )

  if (!event) {
    return (
      <div className="cc-details cc-not-found">
        <div className="cc-not-found-icon">
          <CalendarDays size={30} />
        </div>

        <span className="cc-details-label">
          CAMPUSCONNECT / EVENTS
        </span>

        <h2>Event Not Found</h2>

        <p>
          This event may not exist or has not been approved yet.
        </p>

        <Link to="/events" className="cc-back-button">
          <ArrowLeft size={17} />
          Back to Events
        </Link>

        <style>{`

          .cc-details,
          .cc-details * {
            box-sizing: border-box;
          }

          .cc-not-found {
            min-height: 75vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
            background: #08090b;
            color: #f5f5f5;
            text-align: center;
          }

          .cc-not-found-icon {
            width: 70px;
            height: 70px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid #35363b;
            border-radius: 17px;
            background: #151619;
            margin-bottom: 25px;
          }

          .cc-details-label {
            color: #85858e;
            font-size: 10px;
            letter-spacing: 2px;
          }

          .cc-not-found h2 {
            margin: 17px 0 0;
            font-size: 32px;
          }

          .cc-not-found p {
            margin: 12px 0 0;
            color: #92929b;
            font-size: 14px;
          }

          .cc-back-button {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            margin-top: 27px;
            padding: 13px 19px;
            border-radius: 8px;
            background: #f5f5f5;
            color: #08090b;
            text-decoration: none;
            font-size: 13px;
            font-weight: 600;
          }

        `}</style>
      </div>
    )
  }

  const registered = hasRegistered(event.id)

  const currentRegistrations =
    event.registrations + getRegistrationCount(event.id)

  const availableSeats = Math.max(
    0,
    event.capacity - currentRegistrations,
  )

  const isFull = availableSeats <= 0

  const registrationPercentage =
    event.capacity > 0
      ? Math.min(
          (currentRegistrations / event.capacity) * 100,
          100,
        )
      : 0

  const handleRegistration = () => {
    const result = registerForEvent(event.id)
    setMessage(result)
  }

  const registrationClosed =
    event.status !== 'Open' || isFull

  return (
    <div className="cc-details">

      {/* HERO */}
      <section className="cc-details-hero">

        <div className="cc-details-container">

          <Link to="/events" className="cc-details-back">
            <ArrowLeft size={17} />
            Back to Events
          </Link>

          <div className="cc-details-hero-content">

            <div className="cc-details-eyebrow">
              <Sparkles size={14} />
              CAMPUSCONNECT / EVENT DETAILS
            </div>

            <div className="cc-details-category">
              {event.category}
            </div>

            <h1>{event.title}</h1>

            <p>{event.description}</p>

            <div className="cc-details-hero-meta">

              <div>
                <CalendarDays size={16} />
                {event.date}
              </div>

              <div>
                <MapPin size={16} />
                {event.venue}
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* MAIN CONTENT */}
      <main className="cc-details-main">

        <div className="cc-details-container">

          <div className="cc-details-layout">

            {/* LEFT COLUMN */}
            <div className="cc-details-left">

              {/* EVENT INFORMATION */}
              <section className="cc-details-card">

                <div className="cc-details-card-heading">

                  <div>
                    <span className="cc-details-label">
                      OVERVIEW
                    </span>

                    <h2>Event Information</h2>

                    <p>
                      Everything you need to know about this event.
                    </p>
                  </div>

                  <div className="cc-heading-icon">
                    <CalendarDays size={22} />
                  </div>

                </div>

                <div className="cc-detail-grid">

                  <DetailItem
                    icon={<CalendarDays size={20} />}
                    label="Event Date"
                    value={event.date}
                  />

                  <DetailItem
                    icon={<Clock size={20} />}
                    label="Event Time"
                    value={event.time}
                  />

                  <DetailItem
                    icon={<MapPin size={20} />}
                    label="Venue"
                    value={event.venue}
                  />

                  <DetailItem
                    icon={<Building2 size={20} />}
                    label="Organizer"
                    value={event.organizer}
                  />

                </div>

              </section>

              {/* BROCHURE */}
              <section className="cc-details-card">

                <div className="cc-details-card-heading">

                  <div>
                    <span className="cc-details-label">
                      DOCUMENTS
                    </span>

                    <h2>Event Brochure</h2>

                    <p>
                      Official information shared by the organizer.
                    </p>
                  </div>

                  <div className="cc-heading-icon">
                    <FileText size={22} />
                  </div>

                </div>

                <div className="cc-brochure-box">

                  <div className="cc-brochure-icon">
                    <FileText size={25} />
                  </div>

                  <div className="cc-brochure-content">

                    <h3>
                      {event.brochureName || 'Brochure not uploaded yet'}
                    </h3>

                    <p>
                      {event.brochureName
                        ? 'Event brochure'
                        : 'The organizer has not uploaded a brochure.'}
                    </p>

                  </div>

                  <div className="cc-brochure-status">
                    <FileText size={17} />
                  </div>

                </div>

              </section>

            </div>

            {/* RIGHT COLUMN */}
            <aside className="cc-details-right">

              <div className="cc-registration-card">

                <div className="cc-registration-heading">

                  <span className="cc-details-label">
                    RESERVE YOUR PLACE
                  </span>

                  <h2>Registration</h2>

                  <p>
                    Check availability and reserve your place.
                  </p>

                </div>

                {/* STATUS */}
                <div className="cc-registration-status">

                  <span>Registration Status</span>

                  <span
                    className={`cc-registration-badge ${
                      registrationClosed
                        ? 'badge-closed'
                        : 'badge-open'
                    }`}
                  >
                    <span />
                    {isFull ? 'Full' : event.status}
                  </span>

                </div>

                {/* REGISTRATION COUNT */}
                <div className="cc-registration-progress">

                  <div className="cc-registration-progress-heading">

                    <span>Registered Students</span>

                    <strong>
                      {currentRegistrations}/{event.capacity}
                    </strong>

                  </div>

                  <div className="cc-registration-track">

                    <div
                      className="cc-registration-fill"
                      style={{
                        width: `${registrationPercentage}%`,
                      }}
                    />

                  </div>

                  <p>
                    {Math.round(registrationPercentage)}% capacity filled
                  </p>

                </div>

                {/* AVAILABLE SEATS */}
                <div className="cc-available-box">

                  <div className="cc-available-icon">
                    <Users size={22} />
                  </div>

                  <div>
                    <strong>{availableSeats}</strong>
                    <span>Available Seats</span>
                  </div>

                </div>

                {/* REGISTER BUTTON */}
                <button
                  disabled={
                    event.status !== 'Open' || isFull || registered
                  }
                  onClick={handleRegistration}
                  className={`cc-register-button ${
                    registered
                      ? 'register-success'
                      : registrationClosed
                        ? 'register-disabled'
                        : ''
                  }`}
                >
                  <span>
                    {registered
                      ? 'Already Registered'
                      : registrationClosed
                        ? 'Registration Closed'
                        : 'Register Now'}
                  </span>

                  {registered
                    ? <CheckCircle size={18} />
                    : <ArrowUpRight size={18} />}
                </button>

                {/* MESSAGE */}
                {message && (

                  <div
                    className={`cc-registration-message ${
                      message === 'Registration successful!'
                        ? 'message-success'
                        : 'message-error'
                    }`}
                  >
                    <CheckCircle size={18} />
                    <span>{message}</span>
                  </div>

                )}

                <div className="cc-registration-note">
                  <ShieldCheck size={15} />

                  <span>
                    Registration is currently demonstrated using frontend state.
                  </span>
                </div>

              </div>

            </aside>

          </div>

        </div>

      </main>

      {/* STYLES */}
      <style>{`

        .cc-details,
        .cc-details * {
          box-sizing: border-box;
        }

        .cc-details {
          min-height: 100vh;
          background: #08090b;
          color: #f5f5f5;
        }

        .cc-details-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding-left: 32px;
          padding-right: 32px;
        }

        /* HERO */

        .cc-details-hero {
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid #25262a;
          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(255,255,255,0.055),
              transparent 34%
            ),
            #08090b;
        }

        .cc-details-hero::after {
          content: '';
          position: absolute;
          width: 360px;
          height: 360px;
          right: 7%;
          top: -180px;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 50%;
          pointer-events: none;
        }

        .cc-details-back {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 38px;
          color: #a1a1aa !important;
          text-decoration: none !important;
          font-size: 13px;
          transition: color 0.2s ease;
        }

        .cc-details-back:hover {
          color: #ffffff !important;
        }

        .cc-details-hero-content {
          position: relative;
          z-index: 1;
          max-width: 850px;
          padding: 55px 0 65px;
        }

        .cc-details-eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #92929b;
          font-size: 10px;
          font-weight: 650;
          letter-spacing: 2px;
        }

        .cc-details-category {
          display: inline-flex;
          margin-top: 27px;
          padding: 8px 12px;
          border: 1px solid #3a3b40;
          border-radius: 7px;
          background: #17181c;
          color: #dedee2;
          font-size: 11px;
          font-weight: 600;
        }

        .cc-details-hero h1 {
          margin: 21px 0 0;
          color: #f5f5f5;
          font-size: clamp(36px, 5.5vw, 61px);
          font-weight: 650;
          letter-spacing: -2.5px;
          line-height: 1.13;
        }

        .cc-details-hero-content > p {
          max-width: 690px;
          margin: 20px 0 0;
          color: #92929b;
          font-size: 14px;
          line-height: 1.9;
        }

        .cc-details-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 30px;
        }

        .cc-details-hero-meta div {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #c4c4ca;
          font-size: 12px;
        }

        .cc-details-hero-meta svg {
          color: #92929b;
        }

        /* MAIN LAYOUT */

        .cc-details-main {
          padding: 55px 0 85px;
          background: #08090b;
        }

        .cc-details-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.65fr) minmax(290px, 0.85fr);
          align-items: start;
          gap: 25px;
        }

        .cc-details-left {
          display: flex;
          flex-direction: column;
          gap: 23px;
          min-width: 0;
        }

        .cc-details-card {
          min-width: 0;
          padding: 29px;
          border: 1px solid #292a2e;
          border-radius: 12px;
          background: #101114;
          animation: cc-details-enter 0.5s ease both;
        }

        @keyframes cc-details-enter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cc-details-card-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 32px;
        }

        .cc-details-label {
          color: #777780;
          font-size: 10px;
          font-weight: 650;
          letter-spacing: 1.8px;
        }

        .cc-details-card-heading h2 {
          margin: 9px 0 0;
          color: #f5f5f5;
          font-size: 22px;
          font-weight: 620;
          letter-spacing: -0.6px;
        }

        .cc-details-card-heading p {
          margin: 9px 0 0;
          color: #85858e;
          font-size: 12px;
          line-height: 1.7;
        }

        .cc-heading-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          border: 1px solid #35363c;
          border-radius: 10px;
          background: #1a1b20;
          color: #dedee2;
        }

        /* DETAIL GRID */

        .cc-detail-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px 20px;
        }

        .cc-detail-item {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          min-width: 0;
        }

        .cc-detail-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 43px;
          height: 43px;
          border: 1px solid #34353b;
          border-radius: 10px;
          background: #1a1b20;
          color: #d4d4d8;
        }

        .cc-detail-text {
          min-width: 0;
          padding-top: 2px;
        }

        .cc-detail-text span {
          display: block;
          color: #85858e;
          font-size: 11px;
        }

        .cc-detail-text strong {
          display: block;
          margin-top: 7px;
          color: #ededee;
          font-size: 13px;
          font-weight: 550;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }

        /* BROCHURE */

        .cc-brochure-box {
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 0;
          padding: 17px;
          border: 1px solid #303137;
          border-radius: 10px;
          background: #17181c;
        }

        .cc-brochure-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 46px;
          height: 46px;
          border: 1px solid #393a40;
          border-radius: 9px;
          background: #202126;
          color: #dedee2;
        }

        .cc-brochure-content {
          flex: 1;
          min-width: 0;
        }

        .cc-brochure-content h3 {
          margin: 0;
          color: #e5e5e7;
          font-size: 13px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .cc-brochure-content p {
          margin: 6px 0 0;
          color: #85858e;
          font-size: 11px;
          line-height: 1.6;
        }

        .cc-brochure-status {
          display: flex;
          flex-shrink: 0;
          color: #777780;
        }

        /* REGISTRATION CARD */

        .cc-details-right {
          min-width: 0;
        }

        .cc-registration-card {
          position: sticky;
          top: 95px;
          padding: 27px;
          border: 1px solid #34353b;
          border-radius: 13px;
          background: #111216;
        }

        .cc-registration-heading h2 {
          margin: 11px 0 0;
          color: #f5f5f5;
          font-size: 25px;
          font-weight: 650;
          letter-spacing: -0.8px;
        }

        .cc-registration-heading p {
          margin: 10px 0 0;
          color: #85858e;
          font-size: 12px;
          line-height: 1.8;
        }

        .cc-registration-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 30px;
          padding: 17px 0;
          border-top: 1px solid #2b2c31;
          border-bottom: 1px solid #2b2c31;
        }

        .cc-registration-status > span:first-child {
          color: #92929b;
          font-size: 12px;
        }

        .cc-registration-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 600;
        }

        .cc-registration-badge > span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
        }

        .badge-open {
          color: #a3c9ad;
        }

        .badge-closed {
          color: #d69b9b;
        }

        /* PROGRESS */

        .cc-registration-progress {
          margin-top: 25px;
        }

        .cc-registration-progress-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 13px;
        }

        .cc-registration-progress-heading span {
          color: #92929b;
          font-size: 11px;
        }

        .cc-registration-progress-heading strong {
          color: #f5f5f5;
          font-size: 12px;
        }

        .cc-registration-track {
          width: 100%;
          height: 5px;
          overflow: hidden;
          border-radius: 10px;
          background: #303137;
        }

        .cc-registration-fill {
          height: 100%;
          border-radius: inherit;
          background: #d4d4d8;
          transition: width 0.35s ease;
        }

        .cc-registration-progress > p {
          margin: 9px 0 0;
          color: #777780;
          font-size: 10px;
        }

        /* AVAILABLE SEATS */

        .cc-available-box {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-top: 25px;
          padding: 17px;
          border: 1px solid #35363c;
          border-radius: 10px;
          background: #1a1b20;
        }

        .cc-available-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 43px;
          height: 43px;
          border: 1px solid #3b3c42;
          border-radius: 9px;
          color: #e5e5e7;
        }

        .cc-available-box strong {
          display: block;
          color: #ffffff;
          font-size: 23px;
          font-weight: 650;
        }

        .cc-available-box span {
          display: block;
          margin-top: 3px;
          color: #92929b;
          font-size: 11px;
        }

        /* REGISTER BUTTON */

        .cc-register-button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          min-height: 49px;
          margin-top: 25px;
          padding: 0 17px;
          border: 1px solid #f5f5f5;
          border-radius: 8px;
          background: #f5f5f5;
          color: #08090b;
          font-family: inherit;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .cc-register-button:hover:not(:disabled) {
          background: #dcdce0;
          border-color: #dcdce0;
        }

        .cc-register-button:disabled {
          cursor: not-allowed;
        }

        .cc-register-button.register-success {
          border-color: #355441;
          background: #203629;
          color: #b4d5bd;
        }

        .cc-register-button.register-disabled {
          border-color: #393a40;
          background: #292a2e;
          color: #777780;
        }

        /* MESSAGE */

        .cc-registration-message {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-top: 17px;
          padding: 13px;
          border: 1px solid #35363c;
          border-radius: 9px;
          font-size: 11px;
          line-height: 1.7;
        }

        .cc-registration-message svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        .message-success {
          border-color: #355441;
          background: #17271d;
          color: #b4d5bd;
        }

        .message-error {
          border-color: #633c3c;
          background: #291a1a;
          color: #e2aaaa;
        }

        /* NOTE */

        .cc-registration-note {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-top: 20px;
          color: #777780;
          font-size: 10px;
          line-height: 1.7;
        }

        .cc-registration-note svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* TABLET */

        @media (max-width: 950px) {

          .cc-details-layout {
            grid-template-columns: minmax(0, 1fr);
          }

          .cc-registration-card {
            position: static;
          }

        }

        /* MOBILE */

        @media (max-width: 600px) {

          .cc-details-container {
            padding-left: 21px;
            padding-right: 21px;
          }

          .cc-details-hero-content {
            padding-top: 45px;
            padding-bottom: 48px;
          }

          .cc-details-hero h1 {
            font-size: 39px;
            letter-spacing: -1.7px;
          }

          .cc-details-hero-content > p {
            font-size: 13px;
          }

          .cc-details-hero-meta {
            flex-direction: column;
            gap: 14px;
          }

          .cc-details-main {
            padding-top: 30px;
            padding-bottom: 55px;
          }

          .cc-details-card {
            padding: 21px;
          }

          .cc-details-card-heading {
            margin-bottom: 26px;
          }

          .cc-details-card-heading h2 {
            font-size: 20px;
          }

          .cc-detail-grid {
            grid-template-columns: 1fr;
            gap: 23px;
          }

          .cc-registration-card {
            padding: 22px;
          }

        }

        @media (max-width: 370px) {

          .cc-details-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .cc-details-hero h1 {
            font-size: 34px;
          }

          .cc-details-card {
            padding: 17px;
          }

          .cc-registration-card {
            padding: 18px;
          }

          .cc-brochure-box {
            gap: 10px;
            padding: 12px;
          }

        }

        @media (prefers-reduced-motion: reduce) {

          .cc-details *,
          .cc-details *::before,
          .cc-details *::after {
            animation: none !important;
            transition: none !important;
          }

        }

      `}</style>

    </div>
  )
}

/* DETAIL ITEM COMPONENT */

interface DetailItemProps {
  icon: React.ReactNode
  label: string
  value: string
}

function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <div className="cc-detail-item">

      <div className="cc-detail-icon">
        {icon}
      </div>

      <div className="cc-detail-text">

        <span>{label}</span>

        <strong>{value}</strong>

      </div>

    </div>
  )
}

export default EventDetails
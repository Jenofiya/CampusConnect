import {
  CalendarDays,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  MapPin,
  ClipboardList,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

import { useEvents } from '../context/useEvents'

function AdminDashboard() {
  const { events, reviewEvent } = useEvents()

  // Only student-created events
  const submittedEvents = events.filter(
    (event) => event.isUserCreated,
  )

  const pendingCount = submittedEvents.filter(
    (event) => event.approvalStatus === 'Pending',
  ).length

  const approvedCount = submittedEvents.filter(
    (event) => event.approvalStatus === 'Approved',
  ).length

  const rejectedCount = submittedEvents.filter(
    (event) => event.approvalStatus === 'Rejected',
  ).length

  const updateStatus = (
    id: number,
    status: 'Approved' | 'Rejected',
  ) => {
    reviewEvent(id, status)
    alert(`Event ${status.toLowerCase()} successfully!`)
  }

  return (
    <div className="cc-admin">

      <style>{`
        .cc-admin {
          min-height: 100vh;
          background: #08090b;
          color: #f4f4f5;
          padding: 64px 6%;
          overflow: hidden;
        }

        .cc-admin * {
          box-sizing: border-box;
        }

        .cc-admin-container {
          max-width: 1440px;
          margin: 0 auto;
        }

        .cc-admin-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 13px;
          border: 1px solid #292b30;
          border-radius: 30px;
          color: #b4b4bb;
          background: #111216;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .cc-admin-heading {
          font-size: clamp(32px, 5vw, 48px);
          font-weight: 750;
          letter-spacing: -1.8px;
          margin: 22px 0 10px;
          color: #fff;
        }

        .cc-admin-subtitle {
          color: #92939d;
          font-size: 15px;
          line-height: 1.7;
          margin: 0;
        }

        .cc-admin-hero {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          padding: 38px 42px;
          margin: 38px 0 48px;
          border: 1px solid #292b30;
          border-radius: 20px;
          background:
            radial-gradient(circle at 85% 20%, rgba(255,255,255,0.07), transparent 35%),
            linear-gradient(120deg, #141519, #0d0e11);
          overflow: hidden;
          animation: ccAdminFade 0.6s ease both;
        }

        .cc-admin-hero-content {
          position: relative;
          z-index: 1;
        }

        .cc-admin-hero h2 {
          font-size: clamp(23px, 3vw, 32px);
          font-weight: 700;
          letter-spacing: -0.8px;
          margin: 0 0 12px;
          color: #fff;
        }

        .cc-admin-hero p {
          color: #a1a1aa;
          margin: 0;
          font-size: 14px;
          line-height: 1.7;
        }

        .cc-admin-hero-icon {
          width: 100px;
          height: 100px;
          min-width: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 26px;
          border: 1px solid #373940;
          background: rgba(255,255,255,0.04);
          color: #e4e4e7;
          animation: ccAdminFloat 4s ease-in-out infinite;
        }

        .cc-admin-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 58px;
        }

        .cc-admin-stat {
          padding: 25px;
          border: 1px solid #292b30;
          border-radius: 16px;
          background: #101114;
          transition: transform 0.3s ease, border-color 0.3s ease,
            background 0.3s ease;
          animation: ccAdminFade 0.7s ease both;
        }

        .cc-admin-stat:hover {
          transform: translateY(-6px);
          border-color: #55575f;
          background: #15161a;
        }

        .cc-admin-stat-icon {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #1c1d22;
          color: #e4e4e7;
          margin-bottom: 22px;
        }

        .cc-admin-stat p {
          color: #92939d;
          font-size: 13px;
          margin: 0 0 8px;
        }

        .cc-admin-stat h3 {
          font-size: 30px;
          font-weight: 750;
          letter-spacing: -1px;
          margin: 0;
          color: #fff;
        }

        .cc-admin-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 25px;
        }

        .cc-admin-section-heading h3 {
          font-size: 23px;
          font-weight: 700;
          letter-spacing: -0.5px;
          margin: 0 0 8px;
          color: #fff;
        }

        .cc-admin-section-heading p {
          color: #92939d;
          font-size: 14px;
          margin: 0;
        }

        .cc-admin-count {
          padding: 7px 12px;
          border: 1px solid #303137;
          border-radius: 30px;
          background: #141519;
          color: #b9bac2;
          font-size: 12px;
          white-space: nowrap;
        }

        .cc-admin-events {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .cc-admin-event {
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 26px;
          border: 1px solid #292b30;
          border-radius: 17px;
          background: #101114;
          transition: transform 0.3s ease, border-color 0.3s ease;
          animation: ccAdminFade 0.7s ease both;
        }

        .cc-admin-event:hover {
          transform: translateY(-4px);
          border-color: #50525a;
        }

        .cc-admin-event-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }

        .cc-admin-category {
          display: inline-flex;
          padding: 7px 11px;
          border: 1px solid #34363d;
          border-radius: 7px;
          background: #1a1b20;
          color: #d4d4d8;
          font-size: 11px;
          font-weight: 600;
        }

        .cc-admin-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border-radius: 7px;
          font-size: 11px;
          font-weight: 600;
          border: 1px solid transparent;
        }

        .cc-admin-status.pending {
          color: #fbbf24;
          background: rgba(245,158,11,0.08);
          border-color: rgba(245,158,11,0.2);
        }

        .cc-admin-status.approved {
          color: #86efac;
          background: rgba(34,197,94,0.08);
          border-color: rgba(34,197,94,0.2);
        }

        .cc-admin-status.rejected {
          color: #fca5a5;
          background: rgba(239,68,68,0.08);
          border-color: rgba(239,68,68,0.2);
        }

        .cc-admin-event h4 {
          color: #fff;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.4px;
          margin: 0 0 10px;
          overflow-wrap: anywhere;
        }

        .cc-admin-organizer {
          color: #a1a1aa;
          font-size: 13px;
          margin-bottom: 20px;
        }

        .cc-admin-meta {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 17px 0;
          border-top: 1px solid #27282d;
          border-bottom: 1px solid #27282d;
          margin-bottom: 18px;
        }

        .cc-admin-meta-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #b4b4bd;
          font-size: 13px;
        }

        .cc-admin-meta-item svg {
          color: #85868f;
          flex-shrink: 0;
        }

        .cc-admin-description {
          color: #92939d;
          font-size: 13px;
          line-height: 1.7;
          margin: 0 0 14px;
          overflow-wrap: anywhere;
        }

        .cc-admin-brochure {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #b4b4bd;
          font-size: 12px;
          margin-bottom: 18px;
          overflow-wrap: anywhere;
        }

        .cc-admin-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: auto;
          padding-top: 17px;
          border-top: 1px solid #27282d;
        }

        .cc-admin-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 40px;
          padding: 9px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .cc-admin-approve {
          border: 1px solid #d4d4d8;
          background: #e4e4e7;
          color: #111216;
        }

        .cc-admin-approve:hover {
          background: #fff;
          transform: translateY(-2px);
        }

        .cc-admin-reject {
          border: 1px solid #484950;
          background: transparent;
          color: #e4e4e7;
        }

        .cc-admin-reject:hover {
          border-color: #f87171;
          color: #fca5a5;
          background: rgba(239,68,68,0.07);
          transform: translateY(-2px);
        }

        .cc-admin-reviewed {
          color: #92939d;
          font-size: 12px;
          margin: 0;
        }

        .cc-admin-empty {
          text-align: center;
          padding: 65px 25px;
          border: 1px dashed #373940;
          border-radius: 17px;
          background: #101114;
        }

        .cc-admin-empty-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          border: 1px solid #34363d;
          border-radius: 18px;
          background: #1a1b20;
          color: #a1a1aa;
        }

        .cc-admin-empty h4 {
          font-size: 18px;
          font-weight: 650;
          color: #fff;
          margin-bottom: 9px;
        }

        .cc-admin-empty p {
          color: #92939d;
          font-size: 13px;
          margin: 0;
        }

        .cc-admin-summary {
          margin-top: 48px;
          padding: 27px;
          border: 1px solid #292b30;
          border-radius: 17px;
          background: #101114;
        }

        .cc-admin-summary h4 {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 17px;
          font-weight: 700;
          color: #fff;
          margin: 0 0 22px;
        }

        .cc-admin-summary-items {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .cc-admin-summary-item {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 15px;
          border: 1px solid #303137;
          border-radius: 9px;
          background: #17181c;
          color: #c4c4cc;
          font-size: 13px;
        }

        .cc-admin-summary-item strong {
          color: #fff;
        }

        @keyframes ccAdminFade {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ccAdminFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @media (max-width: 1000px) {
          .cc-admin-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .cc-admin {
            padding: 45px 5%;
          }

          .cc-admin-hero {
            padding: 28px;
          }

          .cc-admin-events {
            grid-template-columns: 1fr;
          }

          .cc-admin-section-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .cc-admin-stats {
            grid-template-columns: 1fr 1fr;
            gap: 11px;
          }

          .cc-admin-stat {
            padding: 17px;
          }

          .cc-admin-stat h3 {
            font-size: 25px;
          }

          .cc-admin-stat p {
            font-size: 11px;
          }

          .cc-admin-hero {
            padding: 23px;
          }

          .cc-admin-hero-icon {
            width: 58px;
            height: 58px;
            min-width: 58px;
            border-radius: 15px;
          }

          .cc-admin-hero-icon svg {
            width: 27px;
          }

          .cc-admin-event {
            padding: 20px;
          }

          .cc-admin-event-top {
            align-items: flex-start;
          }

          .cc-admin-summary {
            padding: 21px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-admin *,
          .cc-admin *::before,
          .cc-admin *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="cc-admin-container">

        {/* PAGE HEADER */}
        <div>
          <span className="cc-admin-label">
            <ShieldCheck size={14} />
            Administration
          </span>

          <h1 className="cc-admin-heading">
            Admin Dashboard
          </h1>

          <p className="cc-admin-subtitle">
            Manage campus events and review student submissions.
          </p>
        </div>

        {/* WELCOME SECTION */}
        <section className="cc-admin-hero">
          <div className="cc-admin-hero-content">
            <span className="cc-admin-label mb-3">
              <Sparkles size={13} />
              Control Center
            </span>

            <h2>
              Welcome, Administrator!
            </h2>

            <p>
              Monitor campus activities and manage event approvals
              <br className="d-none d-md-block" />
              from one place.
            </p>
          </div>

          <div className="cc-admin-hero-icon">
            <ShieldCheck size={48} strokeWidth={1.3} />
          </div>
        </section>

        {/* STATISTICS */}
        <section className="cc-admin-stats">

          <div className="cc-admin-stat">
            <div className="cc-admin-stat-icon">
              <Users size={21} />
            </div>

            <p>Registered Students</p>
            <h3>1,250</h3>
          </div>

          <div className="cc-admin-stat">
            <div className="cc-admin-stat-icon">
              <CalendarDays size={21} />
            </div>

            <p>Total Events</p>
            <h3>{events.length}</h3>
          </div>

          <div className="cc-admin-stat">
            <div className="cc-admin-stat-icon">
              <Clock size={21} />
            </div>

            <p>Pending Approvals</p>
            <h3>{pendingCount}</h3>
          </div>

          <div className="cc-admin-stat">
            <div className="cc-admin-stat-icon">
              <CheckCircle size={21} />
            </div>

            <p>Approved Events</p>
            <h3>{approvedCount}</h3>
          </div>

        </section>

        {/* APPROVAL SECTION */}
        <section>

          <div className="cc-admin-section-heading">
            <div>
              <h3>Event Approval Requests</h3>

              <p>
                Review and manage events submitted by students.
              </p>
            </div>

            <span className="cc-admin-count">
              {submittedEvents.length} Submissions
            </span>
          </div>

          {/* SUBMITTED EVENTS */}
          {submittedEvents.length === 0 ? (

            <div className="cc-admin-empty">
              <div className="cc-admin-empty-icon">
                <ClipboardList size={30} />
              </div>

              <h4>No student events submitted yet</h4>

              <p>
                Submitted events will appear here for approval.
              </p>
            </div>

          ) : (

            <div className="cc-admin-events">

              {submittedEvents.map((event) => (

                <article className="cc-admin-event" key={event.id}>

                  {/* CATEGORY AND STATUS */}
                  <div className="cc-admin-event-top">

                    <span className="cc-admin-category">
                      {event.category}
                    </span>

                    <span
                      className={`cc-admin-status ${
                        event.approvalStatus === 'Pending'
                          ? 'pending'
                          : event.approvalStatus === 'Approved'
                            ? 'approved'
                            : 'rejected'
                      }`}
                    >
                      {event.approvalStatus === 'Pending' && (
                        <Clock size={13} />
                      )}

                      {event.approvalStatus === 'Approved' && (
                        <CheckCircle size={13} />
                      )}

                      {event.approvalStatus === 'Rejected' && (
                        <XCircle size={13} />
                      )}

                      {event.approvalStatus}
                    </span>

                  </div>

                  {/* EVENT DETAILS */}
                  <h4>{event.title}</h4>

                  <p className="cc-admin-organizer">
                    Organized by {event.organizer}
                  </p>

                  <div className="cc-admin-meta">

                    <div className="cc-admin-meta-item">
                      <CalendarDays size={16} />
                      {event.date}
                    </div>

                    <div className="cc-admin-meta-item">
                      <MapPin size={16} />
                      {event.venue}
                    </div>

                  </div>

                  <p className="cc-admin-description">
                    {event.description}
                  </p>

                  {event.brochureName && (
                    <div className="cc-admin-brochure">
                      <ClipboardList size={15} />
                      Brochure: {event.brochureName}
                    </div>
                  )}

                  {/* APPROVAL ACTIONS */}
                  <div className="cc-admin-actions">

                    {event.approvalStatus === 'Pending' ? (

                      <>
                        <button
                          className="cc-admin-button cc-admin-approve"
                          onClick={() =>
                            updateStatus(event.id, 'Approved')
                          }
                        >
                          <CheckCircle size={15} />
                          Approve Event
                        </button>

                        <button
                          className="cc-admin-button cc-admin-reject"
                          onClick={() =>
                            updateStatus(event.id, 'Rejected')
                          }
                        >
                          <XCircle size={15} />
                          Reject Event
                        </button>
                      </>

                    ) : (

                      <p className="cc-admin-reviewed">
                        This event has been{' '}
                        {event.approvalStatus.toLowerCase()}.
                      </p>

                    )}

                  </div>

                </article>

              ))}

            </div>

          )}

        </section>

        {/* APPROVAL SUMMARY */}
        <section className="cc-admin-summary">

          <h4>
            <ClipboardList size={19} />
            Approval Summary
          </h4>

          <div className="cc-admin-summary-items">

            <div className="cc-admin-summary-item">
              <Clock size={16} />
              Pending: <strong>{pendingCount}</strong>
            </div>

            <div className="cc-admin-summary-item">
              <CheckCircle size={16} />
              Approved: <strong>{approvedCount}</strong>
            </div>

            <div className="cc-admin-summary-item">
              <XCircle size={16} />
              Rejected: <strong>{rejectedCount}</strong>
            </div>

          </div>

        </section>

      </div>
    </div>
  )
}

export default AdminDashboard
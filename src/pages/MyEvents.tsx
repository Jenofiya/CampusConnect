import { useState } from 'react'
import {
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  X,
  Plus,
  CalendarCheck,
  Clock3,
  Hourglass,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  Save,
  Users,
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'
import { useEvents } from '../context/useEvents'
import type { CampusEvent } from '../context/EventTypes'

function MyEvents() {
  const navigate = useNavigate()
  const { events, updateEvent, deleteEvent } = useEvents()

  const myEvents = events.filter((event) => event.isUserCreated)

  const [selectedEvent, setSelectedEvent] =
    useState<CampusEvent | null>(null)

  const [editData, setEditData] = useState({
    title: '',
    description: '',
    category: '',
    date: '',
    time: '',
    venue: '',
    capacity: '',
  })

  const openEditModal = (event: CampusEvent) => {
    setSelectedEvent(event)

    setEditData({
      title: event.title,
      description: event.description,
      category: event.category,
      date: event.date,
      time: event.time,
      venue: event.venue,
      capacity: String(event.capacity),
    })
  }

  const handleEditChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target

    setEditData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const saveChanges = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!selectedEvent) return

    const capacity = Number(editData.capacity)

    if (!Number.isInteger(capacity) || capacity < 1) {
      alert('Please enter a valid event capacity.')
      return
    }

    if (capacity < selectedEvent.registrations) {
      alert(
        `Capacity cannot be less than the current ${selectedEvent.registrations} registrations.`,
      )
      return
    }

    updateEvent(selectedEvent.id, {
      title: editData.title.trim(),
      description: editData.description.trim(),
      category: editData.category,
      date: editData.date,
      time: editData.time,
      venue: editData.venue,
      capacity,
    })

    setSelectedEvent(null)
    alert('Event updated successfully!')
  }

  const handleDelete = (id: number) => {
    if (
      window.confirm(
        'Are you sure you want to delete this event? This action cannot be undone.',
      )
    ) {
      deleteEvent(id)
    }
  }

  const getStatusClass = (status: CampusEvent['approvalStatus']) => {
    switch (status) {
      case 'Pending':
        return 'cc-myevent-pending'
      case 'Approved':
        return 'cc-myevent-approved'
      case 'Rejected':
        return 'cc-myevent-rejected'
      default:
        return ''
    }
  }

  const approvedCount = myEvents.filter(
    (event) => event.approvalStatus === 'Approved',
  ).length

  const pendingCount = myEvents.filter(
    (event) => event.approvalStatus === 'Pending',
  ).length

  const rejectedCount = myEvents.filter(
    (event) => event.approvalStatus === 'Rejected',
  ).length

  return (
    <div className="cc-myevents">

      {/* PAGE HEADER */}
      <section className="cc-myevents-hero">
        <div className="cc-myevents-container">

          <span className="cc-myevents-eyebrow">
            <LayoutDashboard size={14} />
            STUDENT PORTAL
          </span>

          <div className="cc-myevents-hero-content">
            <div>
              <h1>My Events<span>.</span></h1>

              <p>
                Manage your campus events, track approval progress
                and keep everything organized in one place.
              </p>
            </div>

            <button
              className="cc-myevents-create"
              onClick={() => navigate('/create-event')}
            >
              <Plus size={17} />
              Create Event
            </button>
          </div>

          <div className="cc-myevents-hero-meta">
            <span>
              <CalendarDays size={15} />
              Event Management
            </span>

            <span>
              <CheckCircle2 size={15} />
              Track Your Submissions
            </span>
          </div>

        </div>
      </section>

      <main className="cc-myevents-main">
        <div className="cc-myevents-container">

          {/* STATISTICS */}
          <section className="cc-myevents-stats">

            <div className="cc-myevents-stat-card">
              <div className="cc-myevents-stat-top">
                <span>Total Events</span>
                <CalendarDays size={19} />
              </div>
              <h2>{myEvents.length}</h2>
              <p>Events you've created</p>
            </div>

            <div className="cc-myevents-stat-card">
              <div className="cc-myevents-stat-top">
                <span>Approved</span>
                <CalendarCheck size={19} />
              </div>
              <h2>{approvedCount}</h2>
              <p>Successfully approved</p>
            </div>

            <div className="cc-myevents-stat-card">
              <div className="cc-myevents-stat-top">
                <span>Pending Approval</span>
                <Hourglass size={19} />
              </div>
              <h2>{pendingCount}</h2>
              <p>Waiting for Admin approval</p>
            </div>

            <div className="cc-myevents-stat-card">
              <div className="cc-myevents-stat-top">
                <span>Rejected</span>
                <AlertCircle size={19} />
              </div>
              <h2>{rejectedCount}</h2>
              <p>Events not approved</p>
            </div>

          </section>

          {/* EVENT LIST HEADING */}
          <section className="cc-myevents-list-heading">
            <div>
              <span className="cc-myevents-section-label">
                YOUR ACTIVITY
              </span>

              <h2>Your Created Events</h2>

              <p>
                View, edit and manage your event submissions.
              </p>
            </div>

            <div className="cc-myevents-total">
              {myEvents.length} {myEvents.length === 1 ? 'EVENT' : 'EVENTS'}
            </div>
          </section>

          {/* EVENT CARDS */}
          {myEvents.length === 0 ? (

            <div className="cc-myevents-empty">
              <div className="cc-myevents-empty-icon">
                <CalendarDays size={32} />
              </div>

              <h3>No events created yet</h3>

              <p>
                Your event journey starts here. Create your first
                campus event and bring your ideas to life.
              </p>

              <button
                onClick={() => navigate('/create-event')}
                className="cc-myevents-empty-button"
              >
                <Plus size={17} />
                Create Your First Event
                <ArrowRight size={16} />
              </button>
            </div>

          ) : (

            <div className="cc-myevents-grid">
              {myEvents.map((event) => (

                <article
                  className="cc-myevents-card"
                  key={event.id}
                >

                  <div className="cc-myevents-card-top">
                    <span className="cc-myevents-category">
                      {event.category}
                    </span>

                    <span
                      className={`cc-myevents-status ${getStatusClass(event.approvalStatus)}`}
                    >
                      <span className="cc-myevents-status-dot" />
                      {event.approvalStatus}
                    </span>
                  </div>

                  <h3>{event.title}</h3>

                  <p className="cc-myevents-description">
                    {event.description}
                  </p>

                  <div className="cc-myevents-details">

                    <div>
                      <CalendarDays size={16} />
                      <span>{event.date}</span>
                    </div>

                    <div>
                      <MapPin size={16} />
                      <span>{event.venue}</span>
                    </div>

                    <div>
                      <Clock3 size={16} />
                      <span>{event.time}</span>
                    </div>

                  </div>

                  <div className="cc-myevents-capacity">

                    <div>
                      <Users size={16} />
                      <span>Registrations</span>
                    </div>

                    <strong>
                      {event.registrations} / {event.capacity}
                    </strong>

                  </div>

                  <div className="cc-myevents-progress">
                    <div
                      style={{
                        width: `${
                          event.capacity > 0
                            ? Math.min(
                                (event.registrations / event.capacity) * 100,
                                100,
                              )
                            : 0
                        }%`,
                      }}
                    />
                  </div>

                  <div className="cc-myevents-card-footer">

                    <span className="cc-myevents-card-id">
                      EVENT #{event.id}
                    </span>

                    <div className="cc-myevents-actions">

                      <button
                        className="cc-myevents-edit"
                        disabled={event.approvalStatus !== 'Pending'}
                        onClick={() => openEditModal(event)}
                        title={
                          event.approvalStatus !== 'Pending'
                            ? 'Only pending events can be edited'
                            : 'Edit event'
                        }
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        className="cc-myevents-delete"
                        onClick={() => handleDelete(event.id)}
                        title="Delete event"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>

                    </div>

                  </div>

                  {event.approvalStatus === 'Pending' && (
                    <div className="cc-myevents-notice pending">
                      <Hourglass size={14} />
                      Waiting for Admin approval.
                    </div>
                  )}

                  {event.approvalStatus === 'Approved' && (
                    <div className="cc-myevents-notice approved">
                      <CheckCircle2 size={14} />
                      Your event has been approved.
                    </div>
                  )}

                  {event.approvalStatus === 'Rejected' && (
                    <div className="cc-myevents-notice rejected">
                      <AlertCircle size={14} />
                      Your event was not approved.
                    </div>
                  )}

                </article>

              ))}
            </div>

          )}

        </div>
      </main>

      {/* EDIT MODAL */}
      {selectedEvent && (

        <div
          className="cc-myevents-modal-overlay"
          onClick={() => setSelectedEvent(null)}
        >

          <div
            className="cc-myevents-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="cc-myevents-modal-header">

              <div className="cc-myevents-modal-title">
                <div className="cc-myevents-modal-icon">
                  <Pencil size={20} />
                </div>

                <div>
                  <h2>Edit Event</h2>
                  <p>Update your pending event information.</p>
                </div>
              </div>

              <button
                type="button"
                className="cc-myevents-modal-close"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close edit form"
              >
                <X size={19} />
              </button>

            </div>

            <form
              onSubmit={saveChanges}
              className="cc-myevents-modal-form"
            >

              <div className="cc-myevents-modal-field">
                <label htmlFor="edit-title">Event Title</label>

                <input
                  id="edit-title"
                  type="text"
                  name="title"
                  value={editData.title}
                  onChange={handleEditChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="cc-myevents-modal-field">
                <label htmlFor="edit-description">
                  Event Description
                </label>

                <textarea
                  id="edit-description"
                  name="description"
                  value={editData.description}
                  onChange={handleEditChange}
                  rows={4}
                  maxLength={1000}
                  required
                />
              </div>

              <div className="cc-myevents-modal-field">
                <label htmlFor="edit-category">Category</label>

                <select
                  id="edit-category"
                  name="category"
                  value={editData.category}
                  onChange={handleEditChange}
                  required
                >
                  <option value="Technical">Technical</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Sports">Sports</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="cc-myevents-modal-row">

                <div className="cc-myevents-modal-field">
                  <label htmlFor="edit-date">Event Date</label>

                  <input
                    id="edit-date"
                    type="date"
                    name="date"
                    value={editData.date}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="cc-myevents-modal-field">
                  <label htmlFor="edit-time">Event Time</label>

                  <input
                    id="edit-time"
                    type="time"
                    name="time"
                    value={editData.time}
                    onChange={handleEditChange}
                    required
                  />
                </div>

              </div>

              <div className="cc-myevents-modal-field">
                <label htmlFor="edit-venue">Venue</label>

                <select
                  id="edit-venue"
                  name="venue"
                  value={editData.venue}
                  onChange={handleEditChange}
                  required
                >
                  <option value="Main Auditorium">Main Auditorium</option>
                  <option value="University Ground">University Ground</option>
                  <option value="Innovation Lab">Innovation Lab</option>
                  <option value="Computer Lab 3">Computer Lab 3</option>
                  <option value="Seminar Hall">Seminar Hall</option>
                  <option value="Sports Complex">Sports Complex</option>
                </select>
              </div>

              <div className="cc-myevents-modal-field">
                <label htmlFor="edit-capacity">
                  Maximum Participants
                </label>

                <input
                  id="edit-capacity"
                  type="number"
                  name="capacity"
                  min={selectedEvent.registrations}
                  value={editData.capacity}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="cc-myevents-modal-actions">

                <button
                  type="button"
                  className="cc-myevents-modal-cancel"
                  onClick={() => setSelectedEvent(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="cc-myevents-modal-save"
                >
                  <Save size={16} />
                  Save Changes
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* PAGE STYLES */}
      <style>{`

        .cc-myevents {
          min-height: 100vh;
          background: #08090b;
          color: #f4f4f5;
          font-family: inherit;
        }

        .cc-myevents *,
        .cc-myevents *::before,
        .cc-myevents *::after {
          box-sizing: border-box;
        }

        .cc-myevents-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .cc-myevents-hero {
          padding: 48px 0 43px;
          border-bottom: 1px solid #242529;
          background:
            radial-gradient(ellipse at 85% 10%, rgba(255,255,255,0.055), transparent 42%),
            linear-gradient(115deg, #0c0d0f, #101113 55%, #090a0c);
        }

        .cc-myevents-eyebrow {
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

        .cc-myevents-hero-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          margin-top: 24px;
        }

        .cc-myevents-hero h1 {
          margin: 0;
          color: #fafafa;
          font-size: clamp(34px, 4vw, 46px);
          font-weight: 750;
          letter-spacing: -2px;
        }

        .cc-myevents-hero h1 span {
          color: #85858e;
        }

        .cc-myevents-hero p {
          max-width: 620px;
          margin: 10px 0 0;
          color: #a1a1aa;
          font-size: 14px;
          line-height: 1.8;
        }

        .cc-myevents-create,
        .cc-myevents-empty-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 44px;
          padding: 0 18px;
          border: 1px solid #f4f4f5;
          border-radius: 7px;
          background: #f4f4f5;
          color: #101113;
          font-size: 12px;
          font-weight: 650;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cc-myevents-create:hover,
        .cc-myevents-empty-button:hover {
          background: #d4d4d8;
          border-color: #d4d4d8;
          transform: translateY(-2px);
        }

        .cc-myevents-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 25px;
        }

        .cc-myevents-hero-meta span {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #a1a1aa;
          font-size: 11px;
        }

        .cc-myevents-hero-meta svg {
          color: #d4d4d8;
        }

        .cc-myevents-main {
          padding: 42px 0 85px;
        }

        .cc-myevents-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 52px;
        }

        .cc-myevents-stat-card {
          padding: 21px;
          border: 1px solid #292a2e;
          border-radius: 10px;
          background: #101113;
          transition: all 0.25s ease;
          animation: ccMyEventsFade 0.5s ease both;
        }

        .cc-myevents-stat-card:hover {
          border-color: #55565c;
          transform: translateY(-3px);
        }

        .cc-myevents-stat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: #a1a1aa;
          font-size: 11px;
        }

        .cc-myevents-stat-top svg {
          color: #dedee2;
        }

        .cc-myevents-stat-card h2 {
          margin: 16px 0 4px;
          color: #f4f4f5;
          font-size: 30px;
          font-weight: 700;
        }

        .cc-myevents-stat-card p {
          margin: 0;
          color: #777780;
          font-size: 10px;
        }

        .cc-myevents-list-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 23px;
        }

        .cc-myevents-section-label {
          color: #85858e;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .cc-myevents-list-heading h2 {
          margin: 9px 0 5px;
          color: #f4f4f5;
          font-size: 22px;
          font-weight: 700;
        }

        .cc-myevents-list-heading p {
          margin: 0;
          color: #92929b;
          font-size: 12px;
        }

        .cc-myevents-total {
          padding: 7px 11px;
          border: 1px solid #34353a;
          border-radius: 6px;
          color: #a1a1aa;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
          white-space: nowrap;
        }

        .cc-myevents-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .cc-myevents-card {
          min-width: 0;
          padding: 22px;
          border: 1px solid #292a2e;
          border-radius: 10px;
          background: #101113;
          transition: all 0.25s ease;
          animation: ccMyEventsFade 0.55s ease both;
        }

        .cc-myevents-card:hover {
          border-color: #55565c;
          background: #121316;
          transform: translateY(-3px);
        }

        .cc-myevents-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 19px;
        }

        .cc-myevents-category {
          padding: 6px 10px;
          border: 1px solid #393a40;
          border-radius: 5px;
          background: #202125;
          color: #d4d4d8;
          font-size: 10px;
          font-weight: 600;
        }

        .cc-myevents-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 10px;
          border: 1px solid;
          border-radius: 5px;
          font-size: 10px;
          font-weight: 600;
        }

        .cc-myevents-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
        }

        .cc-myevent-pending {
          border-color: #66552e;
          background: rgba(161,126,48,0.10);
          color: #d7b86f;
        }

        .cc-myevent-approved {
          border-color: #345c45;
          background: rgba(52,125,79,0.10);
          color: #83c99b;
        }

        .cc-myevent-rejected {
          border-color: #683d3d;
          background: rgba(155,65,65,0.10);
          color: #df9292;
        }

        .cc-myevents-card h3 {
          margin: 0 0 10px;
          color: #f4f4f5;
          font-size: 19px;
          font-weight: 650;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .cc-myevents-description {
          margin: 0 0 20px;
          color: #92929b;
          font-size: 11px;
          line-height: 1.8;
          overflow-wrap: anywhere;
        }

        .cc-myevents-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-bottom: 20px;
        }

        .cc-myevents-details > div,
        .cc-myevents-capacity > div {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #92929b;
          font-size: 11px;
        }

        .cc-myevents-details svg,
        .cc-myevents-capacity svg {
          flex-shrink: 0;
          color: #b0b0b8;
        }

        .cc-myevents-capacity {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 0;
          border-top: 1px solid #292a2e;
          color: #d4d4d8;
        }

        .cc-myevents-capacity strong {
          font-size: 11px;
          font-weight: 650;
        }

        .cc-myevents-progress {
          height: 5px;
          overflow: hidden;
          border-radius: 10px;
          background: #292a2e;
        }

        .cc-myevents-progress > div {
          height: 100%;
          border-radius: inherit;
          background: #b8b8c0;
          transition: width 0.3s ease;
        }

        .cc-myevents-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 13px;
          padding-top: 17px;
          margin-top: 17px;
          border-top: 1px solid #292a2e;
        }

        .cc-myevents-card-id {
          color: #66666f;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .cc-myevents-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .cc-myevents-edit,
        .cc-myevents-delete {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 33px;
          padding: 0 11px;
          border: 1px solid;
          border-radius: 6px;
          background: transparent;
          font-family: inherit;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cc-myevents-edit {
          border-color: #44454b;
          color: #d4d4d8;
        }

        .cc-myevents-edit:hover:not(:disabled) {
          border-color: #a1a1aa;
          background: #25262b;
          color: #fff;
        }

        .cc-myevents-edit:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }

        .cc-myevents-delete {
          border-color: #603a3a;
          color: #d88c8c;
        }

        .cc-myevents-delete:hover {
          border-color: #a85b5b;
          background: rgba(155,65,65,0.12);
          color: #f0aaaa;
        }

        .cc-myevents-notice {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 15px;
          padding: 10px;
          border: 1px solid;
          border-radius: 6px;
          font-size: 10px;
        }

        .cc-myevents-notice.pending {
          border-color: #66552e;
          color: #d7b86f;
          background: rgba(161,126,48,0.08);
        }

        .cc-myevents-notice.approved {
          border-color: #345c45;
          color: #83c99b;
          background: rgba(52,125,79,0.08);
        }

        .cc-myevents-notice.rejected {
          border-color: #683d3d;
          color: #df9292;
          background: rgba(155,65,65,0.08);
        }

        .cc-myevents-empty {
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
        }

        .cc-myevents-empty-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 65px;
          height: 65px;
          margin-bottom: 19px;
          border: 1px solid #3b3c42;
          border-radius: 16px;
          background: #202125;
          color: #d4d4d8;
        }

        .cc-myevents-empty h3 {
          margin: 0;
          color: #f4f4f5;
          font-size: 18px;
          font-weight: 650;
        }

        .cc-myevents-empty p {
          max-width: 390px;
          margin: 9px 0 20px;
          color: #92929b;
          font-size: 12px;
          line-height: 1.8;
        }

        /* MODAL */

        .cc-myevents-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(0,0,0,0.78);
          backdrop-filter: blur(7px);
        }

        .cc-myevents-modal {
          width: 100%;
          max-width: 540px;
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid #3a3b41;
          border-radius: 12px;
          background: #111214;
          box-shadow: 0 25px 90px rgba(0,0,0,0.55);
        }

        .cc-myevents-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 23px;
          border-bottom: 1px solid #303136;
        }

        .cc-myevents-modal-title {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .cc-myevents-modal-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border: 1px solid #414249;
          border-radius: 9px;
          background: #222328;
          color: #e4e4e7;
        }

        .cc-myevents-modal-title h2 {
          margin: 0;
          color: #f4f4f5;
          font-size: 17px;
          font-weight: 650;
        }

        .cc-myevents-modal-title p {
          margin: 5px 0 0;
          color: #92929b;
          font-size: 11px;
        }

        .cc-myevents-modal-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          border: 1px solid #3a3b41;
          border-radius: 7px;
          background: transparent;
          color: #a1a1aa;
          cursor: pointer;
        }

        .cc-myevents-modal-close:hover {
          background: #25262b;
          color: #fff;
        }

        .cc-myevents-modal-form {
          padding: 24px;
        }

        .cc-myevents-modal-field {
          min-width: 0;
          margin-bottom: 20px;
        }

        .cc-myevents-modal-field label {
          display: block;
          margin-bottom: 9px;
          color: #d4d4d8;
          font-size: 11px;
          font-weight: 600;
        }

        .cc-myevents-modal-field input,
        .cc-myevents-modal-field select,
        .cc-myevents-modal-field textarea {
          display: block;
          width: 100%;
          min-height: 43px;
          padding: 10px 12px;
          border: 1px solid #393a40;
          border-radius: 6px;
          outline: none;
          background: #191a1e;
          color: #eeeeef;
          color-scheme: dark;
          font-family: inherit;
          font-size: 12px;
          resize: vertical;
        }

        .cc-myevents-modal-field input:focus,
        .cc-myevents-modal-field select:focus,
        .cc-myevents-modal-field textarea:focus {
          border-color: #929299;
          box-shadow: 0 0 0 3px rgba(255,255,255,0.045);
        }

        .cc-myevents-modal-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .cc-myevents-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          padding-top: 19px;
          border-top: 1px solid #303136;
        }

        .cc-myevents-modal-cancel,
        .cc-myevents-modal-save {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 41px;
          padding: 0 17px;
          border: 1px solid;
          border-radius: 6px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cc-myevents-modal-cancel {
          border-color: #414249;
          background: transparent;
          color: #d4d4d8;
        }

        .cc-myevents-modal-cancel:hover {
          background: #25262b;
        }

        .cc-myevents-modal-save {
          border-color: #f4f4f5;
          background: #f4f4f5;
          color: #101113;
        }

        .cc-myevents-modal-save:hover {
          background: #d4d4d8;
          transform: translateY(-1px);
        }

        @keyframes ccMyEventsFade {
          from {
            opacity: 0;
            transform: translateY(13px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1000px) {
          .cc-myevents-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .cc-myevents-container {
            padding-left: 25px;
            padding-right: 25px;
          }
        }

        @media (max-width: 700px) {
          .cc-myevents-grid {
            grid-template-columns: 1fr;
          }

          .cc-myevents-hero-content {
            align-items: flex-start;
            flex-direction: column;
          }

          .cc-myevents-create {
            width: 100%;
          }
        }

        @media (max-width: 500px) {
          .cc-myevents-container {
            padding-left: 17px;
            padding-right: 17px;
          }

          .cc-myevents-hero {
            padding: 35px 0;
          }

          .cc-myevents-hero h1 {
            font-size: 35px;
          }

          .cc-myevents-hero p {
            font-size: 12px;
          }

          .cc-myevents-main {
            padding-top: 28px;
          }

          .cc-myevents-stats {
            gap: 10px;
            margin-bottom: 38px;
          }

          .cc-myevents-stat-card {
            padding: 15px;
          }

          .cc-myevents-stat-card h2 {
            font-size: 25px;
          }

          .cc-myevents-list-heading h2 {
            font-size: 19px;
          }

          .cc-myevents-card {
            padding: 18px;
          }

          .cc-myevents-card-footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .cc-myevents-modal-header,
          .cc-myevents-modal-form {
            padding: 18px;
          }

          .cc-myevents-modal-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .cc-myevents-modal-actions {
            flex-direction: column-reverse;
          }

          .cc-myevents-modal-cancel,
          .cc-myevents-modal-save {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-myevents *,
          .cc-myevents *::before,
          .cc-myevents *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }

      `}</style>

    </div>
  )
}

export default MyEvents

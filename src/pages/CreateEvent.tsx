import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CalendarPlus,
  MapPin,
  FileText,
  Upload,
  Info,
  CalendarDays,
  Clock,
  Users,
  Building2,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react'

import { useEvents } from '../context/useEvents'

function CreateEvent() {
  const navigate = useNavigate()
  const { addEvent } = useEvents()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    date: '',
    time: '',
    venue: '',
    organizer: '',
    capacity: '',
  })

  const [brochure, setBrochure] = useState<File | null>(null)

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':')
    const hour = Number(hours)
    const period = hour >= 12 ? 'PM' : 'AM'
    const formattedHour = hour % 12 || 12

    return `${String(formattedHour).padStart(2, '0')}:${minutes} ${period}`
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    addEvent({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      date: formData.date,
      time: formatTime(formData.time),
      venue: formData.venue,
      organizer: formData.organizer,
      capacity: Number(formData.capacity),
      registrations: 0,
      status: 'Open',
      approvalStatus: 'Pending',
      isUserCreated: true,
      brochureName: brochure?.name,
    })

    alert('Event submitted successfully! Waiting for staff approval.')

    navigate('/my-events')
  }

  return (
    <div className="cc-create">

      {/* PAGE HEADER */}
      <section className="cc-create-hero">
        <div className="cc-create-container">

          <button
            type="button"
            className="cc-create-back"
            onClick={() => navigate('/events')}
          >
            <ArrowLeft size={16} />
            Back to Events
          </button>

          <div className="cc-create-heading">
            <span className="cc-create-eyebrow">
              <CalendarPlus size={14} />
              STUDENT PORTAL
            </span>

            <h1>Create an Event<span>.</span></h1>

            <p>
              Bring your ideas to life. Create a campus event and
              share an exciting experience with fellow students.
            </p>
          </div>

          <div className="cc-create-hero-meta">
            <div>
              <CalendarDays size={17} />
              <span>Event Planning</span>
            </div>

            <div>
              <CheckCircle2 size={17} />
              <span>Staff Approval</span>
            </div>
          </div>

        </div>
      </section>

      {/* FORM SECTION */}
      <section className="cc-create-main">
        <div className="cc-create-container">

          <div className="cc-create-layout">

            {/* FORM */}
            <div className="cc-create-card">

              <div className="cc-create-card-header">
                <div className="cc-create-heading-icon">
                  <CalendarPlus size={23} />
                </div>

                <div>
                  <h2>Event Information</h2>
                  <p>Fill in the details to get your event started.</p>
                </div>

                <span className="cc-create-required">
                  * Required fields
                </span>
              </div>

              <form onSubmit={handleSubmit}>

                {/* BASIC INFORMATION */}
                <div className="cc-create-section">

                  <div className="cc-create-section-title">
                    <div className="cc-create-section-icon">
                      <FileText size={19} />
                    </div>

                    <div>
                      <h3>Basic Information</h3>
                      <p>Tell us about your event.</p>
                    </div>
                  </div>

                  <div className="cc-create-field">
                    <label htmlFor="title">
                      Event Title <span>*</span>
                    </label>

                    <input
                      id="title"
                      type="text"
                      name="title"
                      placeholder="e.g. Annual Technical Symposium"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cc-create-field">
                    <label htmlFor="description">
                      Event Description <span>*</span>
                    </label>

                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      placeholder="Describe your event, its purpose and activities..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />

                    <span className="cc-create-field-hint">
                      Provide enough information to help students understand your event.
                    </span>
                  </div>

                  <div className="cc-create-grid">

                    <div className="cc-create-field">
                      <label htmlFor="category">
                        Category <span>*</span>
                      </label>

                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select category</option>
                        <option value="Technical">Technical</option>
                        <option value="Workshop">Workshop</option>
                        <option value="Cultural">Cultural</option>
                        <option value="Sports">Sports</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="cc-create-field">
                      <label htmlFor="organizer">
                        Organizer <span>*</span>
                      </label>

                      <input
                        id="organizer"
                        type="text"
                        name="organizer"
                        placeholder="Club / Department name"
                        value={formData.organizer}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="cc-create-field">
                      <label htmlFor="date">
                        Event Date <span>*</span>
                      </label>

                      <div className="cc-create-input-icon">
                        <CalendarDays size={17} />

                        <input
                          id="date"
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                    </div>

                    <div className="cc-create-field">
                      <label htmlFor="time">
                        Event Time <span>*</span>
                      </label>

                      <div className="cc-create-input-icon">
                        <Clock size={17} />

                        <input
                          id="time"
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                  </div>
                </div>

                {/* VENUE AND CAPACITY */}
                <div className="cc-create-section">

                  <div className="cc-create-section-title">
                    <div className="cc-create-section-icon">
                      <MapPin size={19} />
                    </div>

                    <div>
                      <h3>Venue & Capacity</h3>
                      <p>Set the location and participant limit.</p>
                    </div>
                  </div>

                  <div className="cc-create-grid">

                    <div className="cc-create-field">
                      <label htmlFor="venue">
                        Campus Venue <span>*</span>
                      </label>

                      <div className="cc-create-input-icon">
                        <Building2 size={17} />

                        <select
                          id="venue"
                          name="venue"
                          value={formData.venue}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select campus venue</option>
                          <option value="Main Auditorium">Main Auditorium</option>
                          <option value="University Ground">University Ground</option>
                          <option value="Innovation Lab">Innovation Lab</option>
                          <option value="Computer Lab 3">Computer Lab 3</option>
                          <option value="Seminar Hall">Seminar Hall</option>
                          <option value="Sports Complex">Sports Complex</option>
                        </select>
                      </div>
                    </div>

                    <div className="cc-create-field">
                      <label htmlFor="capacity">
                        Maximum Participants <span>*</span>
                      </label>

                      <div className="cc-create-input-icon">
                        <Users size={17} />

                        <input
                          id="capacity"
                          type="number"
                          name="capacity"
                          placeholder="Enter participant limit"
                          min="1"
                          value={formData.capacity}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                  </div>
                </div>

                {/* BROCHURE UPLOAD */}
                <div className="cc-create-section">

                  <div className="cc-create-section-title">
                    <div className="cc-create-section-icon">
                      <Upload size={19} />
                    </div>

                    <div>
                      <h3>Event Brochure</h3>
                      <p>Share additional information about your event.</p>
                    </div>

                    <span className="cc-create-optional">
                      Optional
                    </span>
                  </div>

                  <label className="cc-create-upload">

                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) =>
                        setBrochure(e.target.files?.[0] || null)
                      }
                    />

                    <div className="cc-create-upload-icon">
                      {brochure ? (
                        <FileText size={25} />
                      ) : (
                        <Upload size={25} />
                      )}
                    </div>

                    <div className="cc-create-upload-text">
                      <strong>
                        {brochure
                          ? brochure.name
                          : 'Click to upload your brochure'}
                      </strong>

                      <span>
                        {brochure
                          ? 'PDF selected successfully'
                          : 'PDF files only'}
                      </span>
                    </div>

                    <span className="cc-create-upload-button">
                      Browse Files
                    </span>

                  </label>

                </div>

                {/* APPROVAL NOTICE */}
                <div className="cc-create-notice">
                  <div className="cc-create-notice-icon">
                    <Info size={19} />
                  </div>

                  <div>
                    <h4>Staff Approval Required</h4>

                    <p>
                      Your event will be submitted for staff approval.
                      It will become visible to other students only after
                      it has been approved.
                    </p>
                  </div>
                </div>

                {/* FORM ACTIONS */}
                <div className="cc-create-actions">

                  <button
                    type="button"
                    onClick={() => navigate('/events')}
                    className="cc-create-cancel"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="cc-create-submit"
                  >
                    <CalendarPlus size={17} />
                    Submit for Approval
                  </button>

                </div>

              </form>
            </div>

            {/* SIDE INFORMATION */}
            <aside className="cc-create-sidebar">

              <div className="cc-create-side-card">
                <span className="cc-create-side-label">
                  QUICK GUIDE
                </span>

                <h3>Creating your event</h3>

                <p>
                  A few things to keep in mind while submitting your
                  campus event.
                </p>

                <div className="cc-create-guide-item">
                  <div>01</div>
                  <section>
                    <strong>Event Details</strong>
                    <span>Give your event a clear title and description.</span>
                  </section>
                </div>

                <div className="cc-create-guide-item">
                  <div>02</div>
                  <section>
                    <strong>Choose a Venue</strong>
                    <span>Select the appropriate campus location.</span>
                  </section>
                </div>

                <div className="cc-create-guide-item">
                  <div>03</div>
                  <section>
                    <strong>Submit for Review</strong>
                    <span>Wait for staff approval before publication.</span>
                  </section>
                </div>
              </div>

              <div className="cc-create-side-note">
                <div className="cc-create-side-note-icon">
                  <CheckCircle2 size={19} />
                </div>

                <div>
                  <strong>You're almost there!</strong>
                  <p>
                    Review your information before submitting your event.
                  </p>
                </div>
              </div>

            </aside>

          </div>
        </div>
      </section>

      {/* PAGE STYLES */}
      <style>{`
        .cc-create {
          min-height: 100vh;
          background: #08090b;
          color: #f4f4f5;
          font-family: inherit;
        }

        .cc-create *,
        .cc-create *::before,
        .cc-create *::after {
          box-sizing: border-box;
        }

        .cc-create-container {
          width: 100%;
          max-width: 1440px;
          padding-left: 40px;
          padding-right: 40px;
          margin: 0 auto;
        }

        .cc-create-hero {
          position: relative;
          overflow: hidden;
          padding: 35px 0 58px;
          border-bottom: 1px solid #202124;
          background:
            radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.055), transparent 40%),
            linear-gradient(115deg, #0c0d0f 0%, #101113 55%, #090a0c 100%);
        }

        .cc-create-hero::after {
          content: '';
          position: absolute;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(255,255,255,0.045);
          border-radius: 50%;
          right: -120px;
          top: -230px;
          box-shadow:
            0 0 0 45px rgba(255,255,255,0.015),
            0 0 0 90px rgba(255,255,255,0.012);
          pointer-events: none;
        }

        .cc-create-back {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 0;
          border: none;
          background: transparent;
          color: #a1a1aa;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .cc-create-back:hover {
          color: #fff;
        }

        .cc-create-heading {
          margin-top: 38px;
          position: relative;
          z-index: 1;
        }

        .cc-create-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid #303236;
          border-radius: 6px;
          background: rgba(255,255,255,0.035);
          color: #c4c4ca;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.3px;
        }

        .cc-create-heading h1 {
          margin: 19px 0 10px;
          color: #fafafa;
          font-size: clamp(34px, 4vw, 48px);
          font-weight: 750;
          letter-spacing: -2px;
          line-height: 1.15;
        }

        .cc-create-heading h1 span {
          color: #88888e;
        }

        .cc-create-heading > p {
          max-width: 620px;
          margin: 0;
          color: #a1a1aa;
          font-size: 15px;
          line-height: 1.8;
        }

        .cc-create-hero-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 25px;
          margin-top: 27px;
        }

        .cc-create-hero-meta div {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #b5b5bc;
          font-size: 12px;
        }

        .cc-create-hero-meta svg {
          color: #e4e4e7;
        }

        .cc-create-main {
          padding: 55px 0 85px;
        }

        .cc-create-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 280px;
          align-items: start;
          gap: 25px;
        }

        .cc-create-card {
          min-width: 0;
          overflow: hidden;
          border: 1px solid #292a2e;
          border-radius: 13px;
          background: #101113;
          animation: ccCreateFade 0.6s ease both;
        }

        .cc-create-card-header {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 25px 30px;
          border-bottom: 1px solid #292a2e;
        }

        .cc-create-heading-icon,
        .cc-create-section-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #ededed;
          background: #202125;
          border: 1px solid #34353a;
        }

        .cc-create-heading-icon {
          width: 46px;
          height: 46px;
          border-radius: 10px;
        }

        .cc-create-card-header h2 {
          margin: 0;
          color: #f4f4f5;
          font-size: 17px;
          font-weight: 650;
        }

        .cc-create-card-header p {
          margin: 5px 0 0;
          color: #92929b;
          font-size: 12px;
        }

        .cc-create-required {
          margin-left: auto;
          color: #85858e;
          font-size: 11px;
          white-space: nowrap;
        }

        .cc-create-card form {
          padding: 28px 30px 30px;
        }

        .cc-create-section {
          padding-bottom: 32px;
          margin-bottom: 32px;
          border-bottom: 1px solid #292a2e;
        }

        .cc-create-section:last-of-type {
          margin-bottom: 0;
          border-bottom: none;
        }

        .cc-create-section-title {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 25px;
        }

        .cc-create-section-icon {
          width: 39px;
          height: 39px;
          border-radius: 9px;
        }

        .cc-create-section-title h3 {
          margin: 0;
          color: #eeeeef;
          font-size: 15px;
          font-weight: 650;
        }

        .cc-create-section-title p {
          margin: 4px 0 0;
          color: #85858e;
          font-size: 11px;
        }

        .cc-create-optional {
          margin-left: auto;
          padding: 5px 9px;
          border: 1px solid #34353a;
          border-radius: 5px;
          color: #a1a1aa;
          font-size: 10px;
        }

        .cc-create-field {
          min-width: 0;
          margin-bottom: 22px;
        }

        .cc-create-field:last-child {
          margin-bottom: 0;
        }

        .cc-create-field label {
          display: block;
          margin-bottom: 9px;
          color: #d4d4d8;
          font-size: 12px;
          font-weight: 600;
        }

        .cc-create-field label span {
          color: #f0f0f0;
        }

        .cc-create-field input,
        .cc-create-field textarea,
        .cc-create-field select {
          display: block;
          width: 100%;
          min-height: 45px;
          padding: 11px 13px;
          border: 1px solid #34353a;
          border-radius: 7px;
          outline: none;
          background-color: #17181b;
          color: #ededed;
          font-family: inherit;
          font-size: 12px;
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }

        .cc-create-field input::placeholder,
        .cc-create-field textarea::placeholder {
          color: #66666f;
        }

        .cc-create-field input:focus,
        .cc-create-field textarea:focus,
        .cc-create-field select:focus {
          border-color: #929299;
          background-color: #1b1c20;
          box-shadow: 0 0 0 3px rgba(255,255,255,0.045);
        }

        .cc-create-field textarea {
          min-height: 125px;
          resize: vertical;
          line-height: 1.7;
        }

        .cc-create-field select {
          color-scheme: dark;
          cursor: pointer;
        }

        .cc-create-field input[type="date"],
        .cc-create-field input[type="time"] {
          color-scheme: dark;
        }

        .cc-create-field-hint {
          display: block;
          margin-top: 8px;
          color: #777780;
          font-size: 10px;
          line-height: 1.6;
        }

        .cc-create-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0 20px;
        }

        .cc-create-input-icon {
          position: relative;
        }

        .cc-create-input-icon > svg {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #85858e;
          pointer-events: none;
          z-index: 1;
        }

        .cc-create-input-icon input,
        .cc-create-input-icon select {
          padding-left: 40px;
        }

        .cc-create-upload {
          display: flex;
          align-items: center;
          gap: 17px;
          min-height: 105px;
          padding: 20px;
          border: 1px dashed #494a50;
          border-radius: 9px;
          background: #151619;
          cursor: pointer;
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
        }

        .cc-create-upload:hover {
          border-color: #a1a1aa;
          background: #1a1b1f;
          transform: translateY(-2px);
        }

        .cc-create-upload input {
          display: none;
        }

        .cc-create-upload-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border: 1px solid #3c3d43;
          border-radius: 50%;
          background: #24252a;
          color: #eeeeef;
        }

        .cc-create-upload-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .cc-create-upload-text strong {
          overflow: hidden;
          color: #e4e4e7;
          font-size: 12px;
          font-weight: 600;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .cc-create-upload-text span {
          color: #85858e;
          font-size: 10px;
        }

        .cc-create-upload-button {
          margin-left: auto;
          padding: 9px 13px;
          border: 1px solid #414249;
          border-radius: 6px;
          color: #d4d4d8;
          font-size: 10px;
          font-weight: 600;
          white-space: nowrap;
        }

        .cc-create-notice {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 17px;
          border: 1px solid #37383e;
          border-radius: 8px;
          background: #191a1e;
        }

        .cc-create-notice-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #e4e4e7;
        }

        .cc-create-notice h4 {
          margin: 0;
          color: #eeeeef;
          font-size: 12px;
          font-weight: 650;
        }

        .cc-create-notice p {
          margin: 6px 0 0;
          color: #9999a2;
          font-size: 11px;
          line-height: 1.7;
        }

        .cc-create-actions {
          display: flex;
          justify-content: flex-end;
          gap: 11px;
          margin-top: 28px;
          padding-top: 23px;
          border-top: 1px solid #292a2e;
        }

        .cc-create-cancel,
        .cc-create-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 43px;
          padding: 0 20px;
          border-radius: 7px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cc-create-cancel {
          border: 1px solid #414249;
          background: transparent;
          color: #d4d4d8;
        }

        .cc-create-cancel:hover {
          border-color: #777780;
          background: #202125;
        }

        .cc-create-submit {
          border: 1px solid #f4f4f5;
          background: #f4f4f5;
          color: #101113;
        }

        .cc-create-submit:hover {
          border-color: #d4d4d8;
          background: #d4d4d8;
          transform: translateY(-2px);
          box-shadow: 0 5px 18px rgba(255,255,255,0.08);
        }

        /* SIDEBAR */

        .cc-create-sidebar {
          display: flex;
          flex-direction: column;
          gap: 15px;
          position: sticky;
          top: 100px;
          animation: ccCreateFade 0.7s ease both;
        }

        .cc-create-side-card {
          padding: 24px 21px;
          border: 1px solid #292a2e;
          border-radius: 11px;
          background: #101113;
        }

        .cc-create-side-label {
          color: #a1a1aa;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
        }

        .cc-create-side-card h3 {
          margin: 13px 0 8px;
          color: #f4f4f5;
          font-size: 19px;
          font-weight: 650;
          letter-spacing: -0.5px;
        }

        .cc-create-side-card > p {
          margin: 0;
          color: #92929b;
          font-size: 11px;
          line-height: 1.8;
        }

        .cc-create-guide-item {
          display: flex;
          gap: 12px;
          padding: 19px 0;
          border-bottom: 1px solid #292a2e;
        }

        .cc-create-guide-item:last-child {
          padding-bottom: 0;
          border-bottom: none;
        }

        .cc-create-guide-item > div {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: 30px;
          height: 30px;
          border: 1px solid #38393f;
          border-radius: 7px;
          color: #d4d4d8;
          font-size: 10px;
          font-weight: 700;
        }

        .cc-create-guide-item section {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .cc-create-guide-item strong {
          color: #e4e4e7;
          font-size: 11px;
          font-weight: 650;
        }

        .cc-create-guide-item span {
          color: #85858e;
          font-size: 10px;
          line-height: 1.6;
        }

        .cc-create-side-note {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 17px;
          border: 1px solid #35363b;
          border-radius: 9px;
          background: #151619;
        }

        .cc-create-side-note-icon {
          color: #d4d4d8;
        }

        .cc-create-side-note strong {
          color: #e4e4e7;
          font-size: 11px;
        }

        .cc-create-side-note p {
          margin: 5px 0 0;
          color: #92929b;
          font-size: 10px;
          line-height: 1.7;
        }

        @keyframes ccCreateFade {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1050px) {
          .cc-create-layout {
            grid-template-columns: minmax(0, 1fr) 240px;
            gap: 18px;
          }

          .cc-create-container {
            padding-left: 25px;
            padding-right: 25px;
          }
        }

        @media (max-width: 850px) {
          .cc-create-layout {
            grid-template-columns: 1fr;
          }

          .cc-create-sidebar {
            position: static;
            display: grid;
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .cc-create-container {
            padding-left: 18px;
            padding-right: 18px;
          }

          .cc-create-hero {
            padding: 25px 0 38px;
          }

          .cc-create-heading {
            margin-top: 30px;
          }

          .cc-create-heading h1 {
            font-size: 35px;
            letter-spacing: -1.5px;
          }

          .cc-create-heading > p {
            font-size: 13px;
          }

          .cc-create-main {
            padding: 28px 0 55px;
          }

          .cc-create-card-header {
            flex-wrap: wrap;
            padding: 20px;
          }

          .cc-create-required {
            width: 100%;
            margin-left: 60px;
          }

          .cc-create-card form {
            padding: 22px 19px;
          }

          .cc-create-grid {
            grid-template-columns: 1fr;
          }

          .cc-create-sidebar {
            grid-template-columns: 1fr;
          }

          .cc-create-upload {
            flex-wrap: wrap;
            gap: 12px;
          }

          .cc-create-upload-button {
            margin-left: 60px;
          }

          .cc-create-actions {
            flex-direction: column-reverse;
          }

          .cc-create-cancel,
          .cc-create-submit {
            width: 100%;
          }

          .cc-create-hero-meta {
            gap: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-create *,
          .cc-create *::before,
          .cc-create *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

    </div>
  )
}

export default CreateEvent
import { useState } from 'react'
import {
  Search,
  Plus,
  PackageSearch,
  MapPin,
  CalendarDays,
  Mail,
  X,
  Upload,
  ArrowUpRight,
  CheckCircle2,
  ImagePlus,
} from 'lucide-react'

type ItemType = 'LOST' | 'FOUND'

type ItemStatus = 'ACTIVE' | 'RETURNED'

interface LostFoundItem {
  id: number
  name: string
  type: ItemType
  category: string
  description: string
  location: string
  date: string
  email: string
  image: string
  status: ItemStatus
}

function LostFound() {
  const [items, setItems] = useState<LostFoundItem[]>([])

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [showForm, setShowForm] = useState(false)
  const [preview, setPreview] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    type: 'LOST' as ItemType,
    category: '',
    description: '',
    location: '',
    date: '',
    email: '',
    image: '',
  })

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5 MB.')
      return
    }

    const imageURL = URL.createObjectURL(file)

    setPreview(imageURL)

    setFormData((prev) => ({
      ...prev,
      image: imageURL,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newItem: LostFoundItem = {
      id: Date.now(),
      name: formData.name,
      type: formData.type,
      category: formData.category,
      description: formData.description,
      location: formData.location,
      date: formData.date,
      email: formData.email,
      image: formData.image,
      status: 'ACTIVE',
    }

    setItems((prev) => [newItem, ...prev])

    setFormData({
      name: '',
      type: 'LOST',
      category: '',
      description: '',
      location: '',
      date: '',
      email: '',
      image: '',
    })

    setPreview('')
    setShowForm(false)

    alert('Your report has been submitted successfully!')
  }

  const updateStatus = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: 'RETURNED' }
          : item
      )
    )
  }

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'ALL' || item.type === filter

    return matchesSearch && matchesFilter
  })

  const lostCount = items.filter(
    (item) => item.type === 'LOST' && item.status === 'ACTIVE'
  ).length

  const foundCount = items.filter(
    (item) => item.type === 'FOUND' && item.status === 'ACTIVE'
  ).length

  const returnedCount = items.filter(
    (item) => item.status === 'RETURNED'
  ).length

  return (
    <div className="cc-lost-found">

      <style>{`
        .cc-lost-found {
          min-height: 100vh;
          background: #08090b;
          color: #f4f4f5;
          padding: 50px 6%;
        }

        .cc-lf-container {
          max-width: 1400px;
          margin: auto;
        }

        .cc-lf-hero {
          padding: 42px;
          border: 1px solid #29292f;
          border-radius: 18px;
          background: linear-gradient(120deg, #17171b, #0d0d10);
          margin-bottom: 35px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          flex-wrap: wrap;
        }

        .cc-lf-eyebrow {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: #999;
          margin-bottom: 15px;
        }

        .cc-lf-hero h1 {
          font-size: clamp(30px, 4vw, 45px);
          letter-spacing: -1.5px;
          margin: 0 0 13px;
          font-weight: 600;
        }

        .cc-lf-hero p {
          color: #999;
          font-size: 14px;
          line-height: 1.8;
          max-width: 570px;
          margin: 0;
        }

        .cc-lf-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 13px 19px;
          background: #f4f4f5;
          color: #09090b;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          transition: .25s;
          white-space: nowrap;
        }

        .cc-lf-primary-btn:hover {
          background: #d4d4d8;
          transform: translateY(-2px);
        }

        .cc-lf-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 17px;
          margin-bottom: 38px;
        }

        .cc-lf-stat {
          padding: 22px;
          border: 1px solid #29292f;
          background: #111114;
          border-radius: 13px;
        }

        .cc-lf-stat span {
          color: #92929b;
          font-size: 13px;
        }

        .cc-lf-stat h2 {
          font-size: 29px;
          margin: 12px 0 0;
          font-weight: 600;
        }

        .cc-lf-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .cc-lf-toolbar h2 {
          font-size: 20px;
          margin: 0;
        }

        .cc-lf-controls {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .cc-lf-search {
          position: relative;
        }

        .cc-lf-search svg {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #777;
        }

        .cc-lf-search input,
        .cc-lf-filter {
          height: 43px;
          background: #111114;
          border: 1px solid #303036;
          border-radius: 8px;
          color: #eee;
          outline: none;
          font-size: 13px;
        }

        .cc-lf-search input {
          width: 230px;
          padding: 0 13px 0 40px;
        }

        .cc-lf-filter {
          padding: 0 13px;
        }

        .cc-lf-search input:focus,
        .cc-lf-filter:focus,
        .cc-lf-input:focus,
        .cc-lf-textarea:focus {
          border-color: #888;
        }

        .cc-lf-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .cc-lf-card {
          overflow: hidden;
          background: #111114;
          border: 1px solid #29292f;
          border-radius: 14px;
          transition: .25s;
        }

        .cc-lf-card:hover {
          transform: translateY(-4px);
          border-color: #55555e;
        }

        .cc-lf-image {
          width: 100%;
          height: 190px;
          background: #1a1a1f;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          color: #666;
        }

        .cc-lf-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cc-lf-card-content {
          padding: 20px;
        }

        .cc-lf-badges {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }

        .cc-lf-badge {
          font-size: 10px;
          font-weight: 600;
          padding: 6px 10px;
          border-radius: 30px;
          background: #25252a;
          color: #ddd;
          letter-spacing: .5px;
        }

        .cc-lf-badge.lost {
          color: #fca5a5;
          background: #3b2022;
        }

        .cc-lf-badge.found {
          color: #86efac;
          background: #173323;
        }

        .cc-lf-badge.returned {
          color: #a5b4fc;
          background: #252b45;
        }

        .cc-lf-card h3 {
          font-size: 17px;
          margin: 0 0 9px;
        }

        .cc-lf-description {
          color: #92929b;
          font-size: 12px;
          line-height: 1.7;
          min-height: 40px;
          margin-bottom: 16px;
        }

        .cc-lf-info {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #999;
          font-size: 12px;
          margin-bottom: 11px;
        }

        .cc-lf-card-actions {
          display: flex;
          gap: 9px;
          margin-top: 19px;
          padding-top: 17px;
          border-top: 1px solid #29292f;
        }

        .cc-lf-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          flex: 1;
          padding: 10px;
          border: 1px solid #39393f;
          border-radius: 7px;
          background: transparent;
          color: #ddd;
          text-decoration: none;
          font-size: 11px;
          cursor: pointer;
          transition: .2s;
        }

        .cc-lf-action:hover {
          background: #29292f;
          color: white;
        }

        .cc-lf-return {
          background: #eee;
          color: #09090b;
          border-color: #eee;
        }

        .cc-lf-return:hover {
          background: #ccc;
          color: #09090b;
        }

        .cc-lf-empty {
          grid-column: 1 / -1;
          padding: 75px 20px;
          text-align: center;
          border: 1px solid #29292f;
          background: #111114;
          border-radius: 14px;
        }

        .cc-lf-empty svg {
          color: #777;
          margin-bottom: 17px;
        }

        .cc-lf-empty h3 {
          font-size: 17px;
          margin: 0 0 8px;
        }

        .cc-lf-empty p {
          color: #85858e;
          font-size: 13px;
          margin: 0;
        }

        .cc-lf-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(0,0,0,.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow-y: auto;
        }

        .cc-lf-modal {
          width: 100%;
          max-width: 650px;
          max-height: 90vh;
          overflow-y: auto;
          background: #121216;
          border: 1px solid #38383f;
          border-radius: 15px;
          padding: 27px;
          margin: auto;
        }

        .cc-lf-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .cc-lf-modal-header h2 {
          font-size: 21px;
          margin: 0;
        }

        .cc-lf-close {
          background: transparent;
          border: none;
          color: #aaa;
          cursor: pointer;
        }

        .cc-lf-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 17px;
        }

        .cc-lf-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cc-lf-field.full {
          grid-column: 1 / -1;
        }

        .cc-lf-field label {
          color: #bbb;
          font-size: 12px;
          font-weight: 500;
        }

        .cc-lf-input,
        .cc-lf-textarea {
          width: 100%;
          padding: 12px;
          background: #09090b;
          color: #eee;
          border: 1px solid #33333a;
          border-radius: 7px;
          outline: none;
          font-family: inherit;
          font-size: 13px;
        }

        .cc-lf-input {
          height: 43px;
        }

        .cc-lf-textarea {
          min-height: 95px;
          resize: vertical;
        }

        .cc-lf-upload {
          min-height: 110px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #09090b;
          border: 1px dashed #555;
          border-radius: 9px;
          color: #aaa;
          cursor: pointer;
          font-size: 12px;
          overflow: hidden;
        }

        .cc-lf-upload img {
          width: 100%;
          max-height: 180px;
          object-fit: contain;
        }

        .cc-lf-upload input {
          display: none;
        }

        .cc-lf-form-submit {
          width: 100%;
          margin-top: 22px;
        }

        @media (max-width: 1000px) {
          .cc-lf-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 650px) {
          .cc-lost-found {
            padding: 30px 5%;
          }

          .cc-lf-hero {
            padding: 27px 22px;
          }

          .cc-lf-stats {
            grid-template-columns: 1fr;
          }

          .cc-lf-grid {
            grid-template-columns: 1fr;
          }

          .cc-lf-form-grid {
            grid-template-columns: 1fr;
          }

          .cc-lf-field.full {
            grid-column: auto;
          }

          .cc-lf-search input {
            width: 100%;
          }

          .cc-lf-controls {
            width: 100%;
          }

          .cc-lf-search {
            flex: 1;
          }

          .cc-lf-filter {
            max-width: 130px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cc-lost-found * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="cc-lf-container">

        {/* HERO */}
        <section className="cc-lf-hero">
          <div>
            <div className="cc-lf-eyebrow">
              CampusConnect Community
            </div>

            <h1>Lost & Found</h1>

            <p>
              Lost something on campus or found an item that belongs
              to someone else? Report it here and help reconnect
              belongings with their owners.
            </p>
          </div>

          <button
            className="cc-lf-primary-btn"
            onClick={() => setShowForm(true)}
          >
            <Plus size={17} />
            Report an Item
          </button>
        </section>

        {/* STATISTICS */}
        <section className="cc-lf-stats">
          <div className="cc-lf-stat">
            <span>Active Lost Reports</span>
            <h2>{lostCount}</h2>
          </div>

          <div className="cc-lf-stat">
            <span>Active Found Reports</span>
            <h2>{foundCount}</h2>
          </div>

          <div className="cc-lf-stat">
            <span>Items Returned</span>
            <h2>{returnedCount}</h2>
          </div>
        </section>

        {/* SEARCH AND FILTER */}
        <section>
          <div className="cc-lf-toolbar">
            <h2>Browse Reports</h2>

            <div className="cc-lf-controls">

              <div className="cc-lf-search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search items or locations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="cc-lf-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="ALL">All Reports</option>
                <option value="LOST">Lost Items</option>
                <option value="FOUND">Found Items</option>
              </select>

            </div>
          </div>

          {/* ITEM CARDS */}
          <div className="cc-lf-grid">

            {filteredItems.length === 0 ? (
              <div className="cc-lf-empty">
                <PackageSearch size={40} />

                <h3>No reports found</h3>

                <p>
                  {items.length === 0
                    ? 'No items have been reported yet. Be the first to submit a report.'
                    : 'Try changing your search or filter.'}
                </p>
              </div>
            ) : (
              filteredItems.map((item) => (
                <article className="cc-lf-card" key={item.id}>

                  <div className="cc-lf-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <ImagePlus size={35} />
                    )}
                  </div>

                  <div className="cc-lf-card-content">

                    <div className="cc-lf-badges">
                      <span className={`cc-lf-badge ${
                        item.type === 'LOST' ? 'lost' : 'found'
                      }`}>
                        {item.type}
                      </span>

                      {item.status === 'RETURNED' && (
                        <span className="cc-lf-badge returned">
                          RETURNED
                        </span>
                      )}
                    </div>

                    <h3>{item.name}</h3>

                    <p className="cc-lf-description">
                      {item.description}
                    </p>

                    <div className="cc-lf-info">
                      <PackageSearch size={15} />
                      {item.category}
                    </div>

                    <div className="cc-lf-info">
                      <MapPin size={15} />
                      {item.location}
                    </div>

                    <div className="cc-lf-info">
                      <CalendarDays size={15} />
                      {item.date}
                    </div>

                    <div className="cc-lf-card-actions">

                      <a
                        href={`mailto:${item.email}?subject=${encodeURIComponent(
                          `CampusConnect ${item.type} Item: ${item.name}`
                        )}`}
                        className="cc-lf-action"
                      >
                        <Mail size={14} />
                        Contact
                      </a>

                      {item.status === 'ACTIVE' && (
                        <button
                          className="cc-lf-action cc-lf-return"
                          onClick={() => updateStatus(item.id)}
                        >
                          <CheckCircle2 size={14} />
                          Returned
                        </button>
                      )}

                    </div>
                  </div>
                </article>
              ))
            )}

          </div>
        </section>

        {/* REPORT FORM MODAL */}
        {showForm && (
          <div
            className="cc-lf-modal-overlay"
            onClick={() => setShowForm(false)}
          >
            <div
              className="cc-lf-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="cc-lf-modal-header">
                <h2>Report an Item</h2>

                <button
                  className="cc-lf-close"
                  onClick={() => setShowForm(false)}
                  aria-label="Close form"
                >
                  <X size={23} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="cc-lf-form-grid">

                  <div className="cc-lf-field full">
                    <label>Report Type *</label>

                    <select
                      className="cc-lf-input"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="LOST">I Lost an Item</option>
                      <option value="FOUND">I Found an Item</option>
                    </select>
                  </div>

                  <div className="cc-lf-field">
                    <label>Item Name *</label>

                    <input
                      className="cc-lf-input"
                      name="name"
                      placeholder="e.g. Black Wallet"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cc-lf-field">
                    <label>Category *</label>

                    <select
                      className="cc-lf-input"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select category</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Documents">Documents</option>
                      <option value="Books">Books</option>
                      <option value="Clothing">Clothing</option>
                      <option value="Bags">Bags</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="cc-lf-field full">
                    <label>Description *</label>

                    <textarea
                      className="cc-lf-textarea"
                      name="description"
                      placeholder="Describe the item and any identifying details..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cc-lf-field">
                    <label>Location *</label>

                    <input
                      className="cc-lf-input"
                      name="location"
                      placeholder="e.g. Block 5, Library"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cc-lf-field">
                    <label>Date Lost / Found *</label>

                    <input
                      className="cc-lf-input"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      max={new Date().toLocaleDateString('en-CA')}
                      required
                    />
                  </div>

                  <div className="cc-lf-field full">
                    <label>Contact Email *</label>

                    <input
                      className="cc-lf-input"
                      type="email"
                      name="email"
                      placeholder="Enter your college email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cc-lf-field full">
                    <label>Item Image (Maximum 5 MB)</label>

                    <label className="cc-lf-upload">
                      {preview ? (
                        <img src={preview} alt="Item preview" />
                      ) : (
                        <>
                          <Upload size={23} />
                          <span>Click to upload an item image</span>
                          <small>Image files only</small>
                        </>
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </label>
                  </div>

                </div>

                <button
                  type="submit"
                  className="cc-lf-primary-btn cc-lf-form-submit"
                >
                  Submit Report
                  <ArrowUpRight size={16} />
                </button>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default LostFound
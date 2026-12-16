import { useEffect, useMemo, useState } from 'react'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet'

import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import {
  MapPin,
  Map,
  Navigation,
  Building2,
  Info,
  Compass,
  Search,
  Route,
  ExternalLink,
  RefreshCw,
} from 'lucide-react'

// ------------------------------------------
// CONFIGURATION
// ------------------------------------------

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:8080/api'}/venues`

const CAMPUS_NAME =
  'Sathyabama Institute of Science and Technology, Chennai, Tamil Nadu, India'

const campusCenter: [number, number] = [12.872, 80.221]

// ------------------------------------------
// LEAFLET MARKER ICON
// ------------------------------------------

const customIcon = new L.Icon({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',

  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',

  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',

  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

// ------------------------------------------
// TYPES
// ------------------------------------------

interface CampusVenue {
  id: number
  venueName: string
  building: string
  description?: string | null
  capacity?: number | null
  facilities?: string | null
  category?: string | null
  locationType?: string | null
  latitude?: number | null
  longitude?: number | null
  available?: boolean
}

// ------------------------------------------
// MAP AUTO CENTER COMPONENT
// ------------------------------------------

function MapCenter({
  position,
}: {
  position: [number, number]
}) {
  const map = useMap()

  useEffect(() => {
    map.setView(position, 17)
  }, [map, position])

  return null
}

// ------------------------------------------
// MAIN COMPONENT
// ------------------------------------------

export default function CampusMap() {
  const [venues, setVenues] = useState<CampusVenue[]>([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')

  const [sourceId, setSourceId] = useState('')
  const [destinationId, setDestinationId] = useState('')

  const [selectedVenue, setSelectedVenue] =
    useState<CampusVenue | null>(null)

  // ------------------------------------------
  // FETCH VENUES FROM BACKEND
  // ------------------------------------------

  const fetchVenues = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Unable to fetch campus locations.')
      }

      const data: CampusVenue[] = await response.json()

      setVenues(data)
    } catch (err) {
      console.error('Venue loading error:', err)

      setError(
        'Unable to connect to the backend. Please check whether Spring Boot is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
  const controller = new AbortController()

  const loadVenues = async () => {
    try {
      const response = await fetch(API_URL, {
        signal: controller.signal,
      })

      if (!response.ok) {
        throw new Error('Unable to fetch campus locations.')
      }

      const data: CampusVenue[] = await response.json()

      setVenues(data)
      setError('')
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return
      }

      console.error('Venue loading error:', err)

      setError(
        'Unable to connect to the backend. Please check whether Spring Boot is running.'
      )
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }

  void loadVenues()

  return () => {
    controller.abort()
  }
}, [])

  // ------------------------------------------
  // CATEGORY FILTER
  // ------------------------------------------

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        venues
          .map((venue) => venue.category || 'OTHER')
          .filter(Boolean)
      )
    )

    return uniqueCategories.sort()
  }, [venues])

  // ------------------------------------------
  // SEARCH AND FILTER
  // ------------------------------------------

  const filteredVenues = useMemo(() => {
    return venues.filter((venue) => {
      const matchesSearch =
        venue.venueName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        venue.building
          .toLowerCase()
          .includes(searchTerm.toLowerCase())

      const matchesCategory =
        selectedCategory === 'ALL' ||
        (venue.category || 'OTHER') === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [venues, searchTerm, selectedCategory])

  // ------------------------------------------
  // LOCATIONS WITH GPS COORDINATES
  // ------------------------------------------

  const mappedVenues = filteredVenues.filter(
    (venue) =>
      typeof venue.latitude === 'number' &&
      typeof venue.longitude === 'number' &&
      Number.isFinite(venue.latitude) &&
      Number.isFinite(venue.longitude)
  )

  // ------------------------------------------
  // GOOGLE MAPS WALKING DIRECTIONS
  // ------------------------------------------

  const openWalkingRoute = () => {
    const source = venues.find(
      (venue) => String(venue.id) === sourceId
    )

    const destination = venues.find(
      (venue) => String(venue.id) === destinationId
    )

    if (!source || !destination) {
      alert('Please select both starting location and destination.')
      return
    }

    if (source.id === destination.id) {
      alert('Please select two different locations.')
      return
    }

    const origin =
      `${source.venueName}, ${CAMPUS_NAME}`

    const destinationName =
      `${destination.venueName}, ${CAMPUS_NAME}`

    const params = new URLSearchParams({
      api: '1',
      origin,
      destination: destinationName,
      travelmode: 'walking',
    })

    const googleMapsUrl =
      `https://www.google.com/maps/dir/?${params.toString()}`

    window.open(
      googleMapsUrl,
      '_blank',
      'noopener,noreferrer'
    )
  }

  // ------------------------------------------
  // SELECTED VENUE DETAILS
  // ------------------------------------------

  const getVenueCoordinates = (
    venue: CampusVenue
  ) => {
    if (
      typeof venue.latitude !== 'number' ||
      typeof venue.longitude !== 'number'
    ) {
      return 'Coordinates pending'
    }

    return `${venue.latitude}, ${venue.longitude}`
  }

  // ------------------------------------------
  // STYLES
  // ------------------------------------------

  const styles = {
    page: {
      minHeight: '100vh',
      background: '#090b0a',
      color: '#f5f5f5',
      padding: '35px 5%',
    } as React.CSSProperties,

    container: {
      maxWidth: '1400px',
      margin: '0 auto',
    } as React.CSSProperties,

    heading: {
      fontSize: '36px',
      fontWeight: 800,
      marginBottom: '10px',
    } as React.CSSProperties,

    subtitle: {
      color: '#999',
      marginBottom: '30px',
      lineHeight: 1.6,
    } as React.CSSProperties,

    card: {
      background: '#151916',
      border: '1px solid #29332c',
      borderRadius: '16px',
      padding: '22px',
      marginBottom: '24px',
    } as React.CSSProperties,

    sectionTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: '21px',
      fontWeight: 700,
      marginBottom: '18px',
    } as React.CSSProperties,

    input: {
      width: '100%',
      padding: '13px 15px',
      background: '#0c100d',
      border: '1px solid #344137',
      borderRadius: '9px',
      color: '#fff',
      outline: 'none',
      fontSize: '14px',
      boxSizing: 'border-box',
    } as React.CSSProperties,

    button: {
      padding: '13px 20px',
      border: 'none',
      borderRadius: '9px',
      background: '#a3e635',
      color: '#111',
      fontWeight: 700,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '9px',
    } as React.CSSProperties,

    muted: {
      color: '#999',
      fontSize: '13px',
    } as React.CSSProperties,

    green: {
      color: '#a3e635',
    } as React.CSSProperties,
  }

  // ------------------------------------------
  // UI
  // ------------------------------------------

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* HEADER */}

        <div style={{ marginBottom: '30px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '12px',
              color: '#a3e635',
            }}
          >
            <Map size={25} />

            <span
              style={{
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '2px',
              }}
            >
              CAMPUSCONNECT
            </span>
          </div>

          <h1 style={styles.heading}>
            Campus Map
          </h1>

          <p style={styles.subtitle}>
            Explore Sathyabama campus locations, find facilities
            and get walking directions using Google Maps.
          </p>
        </div>

        {/* STATISTICS */}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '15px',
            marginBottom: '25px',
          }}
        >
          <div style={styles.card}>
            <Building2 color="#a3e635" size={25} />

            <h2 style={{ margin: '12px 0 5px' }}>
              {venues.length}
            </h2>

            <span style={styles.muted}>
              Campus Locations
            </span>
          </div>

          <div style={styles.card}>
            <MapPin color="#a3e635" size={25} />

            <h2 style={{ margin: '12px 0 5px' }}>
              {mappedVenues.length}
            </h2>

            <span style={styles.muted}>
              Locations on Current Map
            </span>
          </div>

          <div style={styles.card}>
            <Navigation color="#a3e635" size={25} />

            <h2 style={{ margin: '12px 0 5px' }}>
              Google Maps
            </h2>

            <span style={styles.muted}>
              Walking Directions
            </span>
          </div>
        </div>

        {/* ROUTE PLANNER */}

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            <Route color="#a3e635" />
            Find Your Route
          </h2>

          <p style={styles.muted}>
            Select your starting point and destination.
            Google Maps will open with walking directions.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '15px',
              marginTop: '20px',
            }}
          >
            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '9px',
                  fontSize: '13px',
                  color: '#aaa',
                }}
              >
                Starting Location
              </label>

              <select
                value={sourceId}
                onChange={(e) => setSourceId(e.target.value)}
                style={styles.input}
              >
                <option value="">
                  Select Starting Location
                </option>

                {venues.map((venue) => (
                  <option
                    key={venue.id}
                    value={String(venue.id)}
                  >
                    {venue.venueName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  marginBottom: '9px',
                  fontSize: '13px',
                  color: '#aaa',
                }}
              >
                Destination
              </label>

              <select
                value={destinationId}
                onChange={(e) =>
                  setDestinationId(e.target.value)
                }
                style={styles.input}
              >
                <option value="">
                  Select Destination
                </option>

                {venues.map((venue) => (
                  <option
                    key={venue.id}
                    value={String(venue.id)}
                  >
                    {venue.venueName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={openWalkingRoute}
            style={{
              ...styles.button,
              marginTop: '20px',
              width: '100%',
            }}
            disabled={loading || venues.length === 0}
          >
            <Navigation size={18} />
            Get Walking Directions
            <ExternalLink size={16} />
          </button>
        </div>

        {/* SEARCH AND FILTER */}

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            <Search color="#a3e635" />
            Search Campus Locations
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '15px',
            }}
          >
            <input
              type="text"
              placeholder="Search buildings or locations..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              style={styles.input}
            />

            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value)
              }
              style={styles.input}
            >
              <option value="ALL">
                All Categories
              </option>

              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* MAP */}

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            <Compass color="#a3e635" />
            Interactive Campus Map
          </h2>

          <div
            style={{
              height: '480px',
              width: '100%',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid #344137',
            }}
          >
            <MapContainer
              center={campusCenter}
              zoom={17}
              scrollWheelZoom={true}
              style={{
                height: '100%',
                width: '100%',
              }}
            >
              <MapCenter position={campusCenter} />

              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {mappedVenues.map((venue) => (
                <Marker
                  key={venue.id}
                  position={[
                    venue.latitude as number,
                    venue.longitude as number,
                  ]}
                  icon={customIcon}
                >
                  <Popup>
                    <strong>{venue.venueName}</strong>

                    <br />

                    {venue.building}

                    <br />

                    {venue.description}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              marginTop: '15px',
            }}
          >
            <Info color="#a3e635" size={18} />

            <span style={styles.muted}>
              Only venues with GPS coordinates appear as
              markers on the interactive map.
            </span>
          </div>
        </div>

        {/* VENUE DIRECTORY */}

        <div style={styles.card}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '15px',
              marginBottom: '20px',
            }}
          >
            <h2 style={styles.sectionTitle}>
              <Building2 color="#a3e635" />
              Campus Venue Directory
            </h2>

            <button
              onClick={fetchVenues}
              style={styles.button}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {loading && (
            <p style={{ color: '#a3e635' }}>
              Loading campus locations...
            </p>
          )}

          {error && (
            <div
              style={{
                padding: '15px',
                background: '#351515',
                borderRadius: '9px',
                color: '#ffaaaa',
              }}
            >
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              <p style={styles.muted}>
                Showing {filteredVenues.length} of {venues.length} locations.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '14px',
                  marginTop: '20px',
                }}
              >
                {filteredVenues.map((venue) => {
                  const hasCoordinates =
                    typeof venue.latitude === 'number' &&
                    typeof venue.longitude === 'number'

                  return (
                    <div
                      key={venue.id}
                      onClick={() =>
                        setSelectedVenue(venue)
                      }
                      style={{
                        background: '#0c100d',
                        border: '1px solid #29332c',
                        borderRadius: '12px',
                        padding: '17px',
                        cursor: 'pointer',
                        transition: '0.2s',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: '10px',
                        }}
                      >
                        <MapPin
                          color="#a3e635"
                          size={21}
                        />

                        <span
                          style={{
                            fontSize: '11px',
                            padding: '5px 8px',
                            borderRadius: '20px',
                            background: hasCoordinates
                              ? '#1c3820'
                              : '#332b17',
                            color: hasCoordinates
                              ? '#a3e635'
                              : '#facc15',
                          }}
                        >
                          {hasCoordinates
                            ? 'Mapped'
                            : 'Coordinates pending'}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: '16px',
                          margin: '13px 0 6px',
                        }}
                      >
                        {venue.venueName}
                      </h3>

                      <p
                        style={{
                          ...styles.muted,
                          margin: 0,
                        }}
                      >
                        {venue.building}
                      </p>

                      <p
                        style={{
                          color: '#777',
                          fontSize: '11px',
                          marginTop: '12px',
                        }}
                      >
                        {venue.category || 'OTHER'}
                      </p>
                    </div>
                  )
                })}
              </div>

              {filteredVenues.length === 0 && (
                <p style={styles.muted}>
                  No matching locations found.
                </p>
              )}
            </>
          )}
        </div>

        {/* SELECTED VENUE DETAILS */}

        {selectedVenue && (
          <div style={styles.card}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '15px',
              }}
            >
              <h2 style={styles.sectionTitle}>
                <Info color="#a3e635" />
                Venue Details
              </h2>

              <button
                onClick={() => setSelectedVenue(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#aaa',
                  cursor: 'pointer',
                  fontSize: '20px',
                }}
              >
                ×
              </button>
            </div>

            <h3 style={styles.green}>
              {selectedVenue.venueName}
            </h3>

            <p style={styles.muted}>
              Building: {selectedVenue.building}
            </p>

            <p style={styles.muted}>
              Description:{' '}
              {selectedVenue.description || 'Not available'}
            </p>

            <p style={styles.muted}>
              Category: {selectedVenue.category || 'OTHER'}
            </p>

            <p style={styles.muted}>
              Capacity: {selectedVenue.capacity ?? 'Not available'}
            </p>

            <p style={styles.muted}>
              Facilities: {selectedVenue.facilities || 'Not available'}
            </p>

            <p style={styles.muted}>
              Coordinates: {getVenueCoordinates(selectedVenue)}
            </p>
          </div>
        )}

        {/* FOOTER NOTE */}

        <div
          style={{
            textAlign: 'center',
            padding: '20px',
            color: '#777',
            fontSize: '12px',
          }}
        >
          CampusConnect · Sathyabama Institute of Science and Technology
        </div>

      </div>
    </div>
  )
}
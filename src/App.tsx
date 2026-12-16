import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateEvent from './pages/CreateEvent'
import MyEvents from './pages/MyEvents'
import MyRegistrations from './pages/MyRegistrations'
import CampusMap from './pages/CampusMap'
import StudentDashboard from './pages/StudentDashboard'
import StaffDashboard from './pages/StaffDashboard'
import AdminDashboard from './pages/AdminDashboard'
import LostFound from './pages/LostFound'

import { RegistrationProvider } from './context/RegistrationContext'
import { EventProvider } from './context/EventContext'

function App() {
  return (
    <BrowserRouter>
      <EventProvider>
        <RegistrationProvider>
          <Routes>
            <Route element={<MainLayout />}>

              <Route path="/" element={<Home />} />

              <Route path="/events" element={<Events />} />

              <Route path="/events/:id" element={<EventDetails />} />

              <Route path="/login" element={<Login />} />

              <Route path="/register" element={<Register />} />

              <Route path="/create-event" element={<CreateEvent />} />

              <Route path="/my-events" element={<MyEvents />} />

              <Route path="/my-registrations" element={<MyRegistrations />} />

              <Route path="/campus-map" element={<CampusMap />} />

              <Route path="/student-dashboard" element={<StudentDashboard />} />

              <Route path="/staff-dashboard" element={<StaffDashboard />} />

              <Route path="/admin-dashboard" element={<AdminDashboard />} />

              <Route path="/lost-found" element={<LostFound />} />

            </Route>
          </Routes>
        </RegistrationProvider>
      </EventProvider>
    </BrowserRouter>
  )
}

export default App
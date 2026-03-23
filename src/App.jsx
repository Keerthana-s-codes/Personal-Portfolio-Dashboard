import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import PageLoader from './components/PageLoader/PageLoader'

const Landing = lazy(() => import('./views/Landing/Landing'))
const Profile = lazy(() => import('./views/Profile/Profile'))
const Projects = lazy(() => import('./views/Projects/Projects'))
const Contact = lazy(() => import('./views/Contact/Contact'))
const Dashboard = lazy(() => import('./views/Dashboard/Dashboard'))

function App() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<Profile />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App

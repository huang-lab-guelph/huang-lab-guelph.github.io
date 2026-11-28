import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import Research from './pages/Research'
import Group from './pages/Group'
import Publications from './pages/Publications'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Teaching from './pages/Teaching'
import LabBuddy from './pages/LabBuddy'
import News from './pages/News'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/group" element={<Group />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/news" element={<News />} />
          <Route path="/teaching" element={<Teaching />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/labbuddy" element={<LabBuddy />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

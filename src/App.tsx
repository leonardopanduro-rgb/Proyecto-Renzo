import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Templates from './pages/Templates'
import TemplateDetail from './pages/TemplateDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-dark-100">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plantillas" element={<Templates />} />
        <Route path="/plantillas/:slug" element={<TemplateDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App

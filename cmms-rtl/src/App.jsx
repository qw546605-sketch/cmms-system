import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import WorkOrders from './pages/WorkOrders' // صفحه اصلی شبیه اسکرین‌شات
import Dashboard from './pages/Dashboard'
import Inspection from './pages/Maintenance/Inspection'
import ToLathe from './pages/Maintenance/ToLathe'
import ToRig from './pages/Maintenance/ToRig'
import Lathe from './pages/Lathe/Lathe'
import UnitA from './pages/Placeholders/UnitA'
import UnitB from './pages/Placeholders/UnitB'
import UnitC from './pages/Placeholders/UnitC'
import UnitD from './pages/Placeholders/UnitD'

export default function App() {
  return (
    <div className="container-fluid">
      <div className="row g-0 min-vh-100">
        <aside className="col-12 col-md-3 col-xl-2 sidebar-gradient">
          <Sidebar />
        </aside>
        <main className="col d-flex flex-column">
          <Topbar />
          <div className="container my-4">
            <Routes>
              <Route path="/" element={<Navigate to="/work-orders" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/work-orders" element={<WorkOrders />} />
              <Route path="/maintenance/inspection" element={<Inspection />} />
              <Route path="/maintenance/to-lathe" element={<ToLathe />} />
              <Route path="/maintenance/to-rig" element={<ToRig />} />
              <Route path="/lathe" element={<Lathe />} />
              <Route path="/unit-a" element={<UnitA />} />
              <Route path="/unit-b" element={<UnitB />} />
              <Route path="/unit-c" element={<UnitC />} />
              <Route path="/unit-d" element={<UnitD />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}
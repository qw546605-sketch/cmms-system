import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import TopNavbar from './components/Layout/TopNavbar';
import Login from './components/Auth/Login';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Dashboard from './components/Dashboard/Dashboard';
import Equipment from './components/Equipment/Equipment';
import WorkOrders from './components/WorkOrders/WorkOrders';
import Maintenance from './components/Maintenance/Maintenance';
import Reports from './components/Reports/Reports';
import { Container, Row, Col } from 'react-bootstrap';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleCollapse = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* صفحه لاگین */}
          <Route path="/login" element={<Login />} />
          
          {/* صفحات محافظت شده */}
          <Route path="/" element={
            <ProtectedRoute>
              <Navigate to="/dashboard" replace />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Row className="g-0 flex-nowrap">
                {sidebarCollapsed ? (
                  <Col className="d-none d-lg-block p-0" style={{ width: 60, flex: '0 0 60px' }}>
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                ) : (
                  <Col lg={3} className="d-none d-lg-block p-0">
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                )}
                <Col className="p-0 flex-grow-1">
                  <div className="main-content">
                    <TopNavbar toggleSidebar={toggleSidebar} onToggleCollapse={toggleCollapse} collapsed={sidebarCollapsed} />
                    <Container fluid className="p-4">
                      <Dashboard />
                    </Container>
                  </div>
                </Col>
              </Row>
            </ProtectedRoute>
          } />
          
          <Route path="/equipment" element={
            <ProtectedRoute>
              <Row className="g-0 flex-nowrap">
                {sidebarCollapsed ? (
                  <Col className="d-none d-lg-block p-0" style={{ width: 60, flex: '0 0 60px' }}>
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                ) : (
                  <Col lg={3} className="d-none d-lg-block p-0">
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                )}
                <Col className="p-0 flex-grow-1">
                  <div className="main-content">
                    <TopNavbar toggleSidebar={toggleSidebar} onToggleCollapse={toggleCollapse} collapsed={sidebarCollapsed} />
                    <Container fluid className="p-4">
                      <Equipment />
                    </Container>
                  </div>
                </Col>
              </Row>
            </ProtectedRoute>
          } />
          
          <Route path="/work-orders" element={
            <ProtectedRoute>
              <Row className="g-0 flex-nowrap">
                {sidebarCollapsed ? (
                  <Col className="d-none d-lg-block p-0" style={{ width: 60, flex: '0 0 60px' }}>
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                ) : (
                  <Col lg={3} className="d-none d-lg-block p-0">
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                )}
                <Col className="p-0 flex-grow-1">
                  <div className="main-content">
                    <TopNavbar toggleSidebar={toggleSidebar} onToggleCollapse={toggleCollapse} collapsed={sidebarCollapsed} />
                    <Container fluid className="p-4">
                      <WorkOrders />
                    </Container>
                  </div>
                </Col>
              </Row>
            </ProtectedRoute>
          } />
          
          <Route path="/maintenance" element={
            <ProtectedRoute>
              <Row className="g-0 flex-nowrap">
                {sidebarCollapsed ? (
                  <Col className="d-none d-lg-block p-0" style={{ width: 60, flex: '0 0 60px' }}>
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                ) : (
                  <Col lg={3} className="d-none d-lg-block p-0">
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                )}
                <Col className="p-0 flex-grow-1">
                  <div className="main-content">
                    <TopNavbar toggleSidebar={toggleSidebar} onToggleCollapse={toggleCollapse} collapsed={sidebarCollapsed} />
                    <Container fluid className="p-4">
                      <Maintenance />
                    </Container>
                  </div>
                </Col>
              </Row>
            </ProtectedRoute>
          } />
          
          <Route path="/reports" element={
            <ProtectedRoute>
              <Row className="g-0 flex-nowrap">
                {sidebarCollapsed ? (
                  <Col className="d-none d-lg-block p-0" style={{ width: 60, flex: '0 0 60px' }}>
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                ) : (
                  <Col lg={3} className="d-none d-lg-block p-0">
                    <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleCollapse} />
                  </Col>
                )}
                <Col className="p-0 flex-grow-1">
                  <div className="main-content">
                    <TopNavbar toggleSidebar={toggleSidebar} onToggleCollapse={toggleCollapse} collapsed={sidebarCollapsed} />
                    <Container fluid className="p-4">
                      <Reports />
                    </Container>
                  </div>
                </Col>
              </Row>
            </ProtectedRoute>
          } />
        </Routes>
        
        {/* Mobile Sidebar */}
        <div className="d-lg-none">
          <Sidebar mobile open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
        
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="position-fixed w-100 h-100 bg-dark bg-opacity-50 d-lg-none"
            style={{ zIndex: 999 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>
    </Router>
  );
}

export default App;
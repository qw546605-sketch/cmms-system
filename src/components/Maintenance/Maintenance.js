import React, { useState } from 'react';
import { Row, Col, Card, Button, Form, Nav } from 'react-bootstrap';
import MaintenanceCalendar from './MaintenanceCalendar';
import MaintenanceSchedules from './MaintenanceSchedules';
import MaintenanceForm from './MaintenanceForm';
import { Modal } from 'react-bootstrap';

const Maintenance = () => {
  const [activeTab, setActiveTab] = useState('calendar');
  const [showModal, setShowModal] = useState(false);
  const [selectedMaintenance, setSelectedMaintenance] = useState(null);

  const handleAddMaintenance = () => {
    setSelectedMaintenance(null);
    setShowModal(true);
  };

  const handleEditMaintenance = (maintenance) => {
    setSelectedMaintenance(maintenance);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedMaintenance(null);
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">برنامه‌ریزی نگهداری</h2>
        <Button variant="primary" onClick={handleAddMaintenance}>
          <i className="bi bi-plus-circle me-2"></i>
          برنامه نگهداری جدید
        </Button>
      </div>

      {/* Quick Stats */}
      <Row className="g-4 mb-4">
        <Col lg={3} md={6}>
          <Card className="metric-card info">
            <Card.Body className="text-center text-white">
              <i className="bi bi-calendar-event fs-1 mb-2"></i>
              <h4>8</h4>
              <p className="mb-0">نگهداری امروز</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card warning">
            <Card.Body className="text-center text-white">
              <i className="bi bi-calendar-week fs-1 mb-2"></i>
              <h4>23</h4>
              <p className="mb-0">نگهداری این هفته</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card success">
            <Card.Body className="text-center text-white">
              <i className="bi bi-check-circle fs-1 mb-2"></i>
              <h4>156</h4>
              <p className="mb-0">نگهداری انجام شده</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card">
            <Card.Body className="text-center text-white">
              <i className="bi bi-exclamation-triangle fs-1 mb-2"></i>
              <h4>12</h4>
              <p className="mb-0">عقب‌افتاده</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Navigation Tabs */}
      <Card className="mb-4">
        <Card.Header className="bg-transparent border-0">
          <Nav variant="pills">
            <Nav.Item>
              <Nav.Link 
                active={activeTab === 'calendar'} 
                onClick={() => setActiveTab('calendar')}
              >
                <i className="bi bi-calendar3 me-2"></i>
                تقویم نگهداری
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link 
                active={activeTab === 'schedules'} 
                onClick={() => setActiveTab('schedules')}
              >
                <i className="bi bi-list-check me-2"></i>
                برنامه‌های نگهداری
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Card.Header>
        <Card.Body>
          {activeTab === 'calendar' && (
            <MaintenanceCalendar onEdit={handleEditMaintenance} />
          )}
          {activeTab === 'schedules' && (
            <MaintenanceSchedules onEdit={handleEditMaintenance} />
          )}
        </Card.Body>
      </Card>

      {/* Maintenance Form Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedMaintenance ? 'ویرایش برنامه نگهداری' : 'ایجاد برنامه نگهداری جدید'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <MaintenanceForm
            maintenance={selectedMaintenance}
            onClose={handleCloseModal}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Maintenance;

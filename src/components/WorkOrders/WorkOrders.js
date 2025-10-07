import React, { useState } from 'react';
import { Row, Col, Card, Button, Form, InputGroup, Modal, Nav } from 'react-bootstrap';
import WorkOrderList from './WorkOrderList';
import WorkOrderForm from './WorkOrderForm';
import WorkOrderKanban from './WorkOrderKanban';

const WorkOrders = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'kanban'

  const handleAddWorkOrder = () => {
    setSelectedWorkOrder(null);
    setShowModal(true);
  };

  const handleEditWorkOrder = (workOrder) => {
    setSelectedWorkOrder(workOrder);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedWorkOrder(null);
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">مدیریت دستورات کار</h2>
        <div className="d-flex gap-2">
          <Nav variant="pills" className="me-3">
            <Nav.Item>
              <Nav.Link 
                active={viewMode === 'list'} 
                onClick={() => setViewMode('list')}
              >
                <i className="bi bi-list-ul me-2"></i>
                فهرست
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link 
                active={viewMode === 'kanban'} 
                onClick={() => setViewMode('kanban')}
              >
                <i className="bi bi-kanban me-2"></i>
                کانبان
              </Nav.Link>
            </Nav.Item>
          </Nav>
          <Button variant="primary" onClick={handleAddWorkOrder}>
            <i className="bi bi-plus-circle me-2"></i>
            دستور کار جدید
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-4">
        <Card.Body>
          <Row className="g-3">
            <Col md={4}>
              <InputGroup>
                <InputGroup.Text>
                  <i className="bi bi-search"></i>
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="جستجوی دستورات کار..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>
            <Col md={3}>
              <Form.Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">همه وضعیت‌ها</option>
                <option value="scheduled">برنامه‌ریزی شده</option>
                <option value="in_progress">در حال انجام</option>
                <option value="pending">در انتظار</option>
                <option value="completed">تکمیل شده</option>
                <option value="cancelled">لغو شده</option>
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
              >
                <option value="all">همه اولویت‌ها</option>
                <option value="urgent">فوری</option>
                <option value="high">بالا</option>
                <option value="medium">متوسط</option>
                <option value="low">پایین</option>
              </Form.Select>
            </Col>
            <Col md={2}>
              <Form.Select>
                <option>همه انواع</option>
                <option>نگهداری پیشگیرانه</option>
                <option>تعمیر اضطراری</option>
                <option>بازرسی</option>
                <option>تعویض قطعه</option>
              </Form.Select>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Work Orders Display */}
      {viewMode === 'list' ? (
        <WorkOrderList
          searchTerm={searchTerm}
          filterStatus={filterStatus}
          filterPriority={filterPriority}
          onEdit={handleEditWorkOrder}
        />
      ) : (
        <WorkOrderKanban
          searchTerm={searchTerm}
          filterPriority={filterPriority}
          onEdit={handleEditWorkOrder}
        />
      )}

      {/* Work Order Form Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {selectedWorkOrder ? 'ویرایش دستور کار' : 'ایجاد دستور کار جدید'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <WorkOrderForm
            workOrder={selectedWorkOrder}
            onClose={handleCloseModal}
          />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default WorkOrders;

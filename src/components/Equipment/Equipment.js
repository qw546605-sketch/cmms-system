import React, { useState } from 'react';
import { Row, Col, Card, Button, Form, InputGroup, Modal } from 'react-bootstrap';
import EquipmentList from './EquipmentList';
import EquipmentForm from './EquipmentForm';

export default function Equipment() {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const handleAdd = () => {
    setSelectedEquipment(null);
    setShowModal(true);
  };

  const handleEdit = (equipment) => {
    setSelectedEquipment(equipment);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedEquipment(null);
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">مدیریت تجهیزات</h2>
        <Button variant="primary" onClick={handleAdd}>
          <i className="bi bi-plus-circle me-2"></i>
          افزودن تجهیز جدید
        </Button>
      </div>

      <Card className="mb-4">
        <Card.Body>
          <Row className="g-3">
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text><i className="bi bi-search"></i></InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="جستجوی تجهیزات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>
            <Col md={3}>
              <Form.Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">همه وضعیت‌ها</option>
                <option value="active">فعال</option>
                <option value="maintenance">در تعمیر</option>
                <option value="inactive">غیرفعال</option>
              </Form.Select>
            </Col>
            <Col md={3}>
              <Form.Select>
                <option>همه دسته‌بندی‌ها</option>
                <option>موتورها</option>
                <option>پمپ‌ها</option>
                <option>کمپرسورها</option>
                <option>مولدها</option>
              </Form.Select>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <EquipmentList
        searchTerm={searchTerm}
        filterStatus={filterStatus}
        onEdit={handleEdit}
      />

      <Modal show={showModal} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedEquipment ? 'ویرایش تجهیز' : 'افزودن تجهیز جدید'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <EquipmentForm equipment={selectedEquipment} onClose={handleClose} />
        </Modal.Body>
      </Modal>
    </div>
  );
}
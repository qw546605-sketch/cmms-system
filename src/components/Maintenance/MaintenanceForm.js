import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Button } from 'react-bootstrap';

const MaintenanceForm = ({ maintenance, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    equipment: '',
    frequency: 'monthly',
    estimatedDuration: '',
    assignedTo: '',
    priority: 'medium',
    description: '',
    tasks: '',
    nextDate: '',
    status: 'active',
    instructions: '',
    requiredParts: ''
  });

  useEffect(() => {
    if (maintenance) {
      setFormData({
        name: maintenance.name || '',
        equipment: maintenance.equipment || '',
        frequency: maintenance.frequency || 'monthly',
        estimatedDuration: maintenance.estimatedDuration || '',
        assignedTo: maintenance.assignedTo || '',
        priority: maintenance.priority || 'medium',
        description: maintenance.description || '',
        tasks: maintenance.tasks ? maintenance.tasks.join('، ') : '',
        nextDate: maintenance.nextMaintenance || '',
        status: maintenance.status || 'active',
        instructions: maintenance.instructions || '',
        requiredParts: maintenance.requiredParts || ''
      });
    }
  }, [maintenance]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Maintenance Schedule data:', formData);
    onClose();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="g-3">
        <Col md={12}>
          <Form.Group>
            <Form.Label>نام برنامه نگهداری *</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>تجهیز *</Form.Label>
            <Form.Select
              name="equipment"
              value={formData.equipment}
              onChange={handleChange}
              required
            >
              <option value="">انتخاب کنید</option>
              <option value="موتور اصلی A1">موتور اصلی A1</option>
              <option value="پمپ آب B2">پمپ آب B2</option>
              <option value="کمپرسور C1">کمپرسور C1</option>
              <option value="مولد D1">مولد D1</option>
              <option value="سیستم کنترل">سیستم کنترل</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>تناوب *</Form.Label>
            <Form.Select
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              required
            >
              <option value="daily">روزانه</option>
              <option value="weekly">هفتگی</option>
              <option value="monthly">ماهانه</option>
              <option value="quarterly">سه‌ماهه</option>
              <option value="semi_annual">شش‌ماهه</option>
              <option value="annual">ساﻻنه</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>مدت زمان تخمینی (ساعت) *</Form.Label>
            <Form.Control
              type="number"
              name="estimatedDuration"
              value={formData.estimatedDuration}
              onChange={handleChange}
              min="0.5"
              step="0.5"
              required
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>مسئول انجام *</Form.Label>
            <Form.Select
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleChange}
              required
            >
              <option value="">انتخاب کنید</option>
              <option value="احمد محمدی">احمد محمدی</option>
              <option value="علی رضایی">علی رضایی</option>
              <option value="مریم احمدی">مریم احمدی</option>
              <option value="حسن کریمی">حسن کریمی</option>
              <option value="فاطمه نوری">فاطمه نوری</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>اولویت</Form.Label>
            <Form.Select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">پایین</option>
              <option value="medium">متوسط</option>
              <option value="high">بالا</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>تاریخ نگهداری بعدی</Form.Label>
            <Form.Control
              type="date"
              name="nextDate"
              value={formData.nextDate}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>وضعیت</Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">فعال</option>
              <option value="inactive">غیرفعال</option>
              <option value="suspended">متوقف شده</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>شرح برنامه نگهداری</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>فهرست کارهای نگهداری</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="tasks"
              value={formData.tasks}
              onChange={handleChange}
              placeholder="کارهای نگهداری را با کاما جدا کنید..."
            />
            <Form.Text className="text-muted">
              مثال: تعویض روغن، بررسی بلبرینگ‌ها، تنظیم کمربند
            </Form.Text>
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>دستورالعمل‌های انجام</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              placeholder="مراحل تفصیلی انجام کار و نکات ایمنی..."
            />
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>قطعات و ابزار مورد نیاز</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="requiredParts"
              value={formData.requiredParts}
              onChange={handleChange}
              placeholder="فهرست قطعات، ابزار و مواد مورد نیاز..."
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="d-flex justify-content-end gap-2 mt-4">
        <Button variant="secondary" onClick={onClose}>
          انصراف
        </Button>
        <Button variant="primary" type="submit">
          <i className="bi bi-check-circle me-2"></i>
          {maintenance ? 'به‌روزرسانی' : 'ایجاد برنامه'}
        </Button>
      </div>
    </Form>
  );
};

export default MaintenanceForm;

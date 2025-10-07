import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Button } from 'react-bootstrap';

export default function EquipmentForm({ equipment, onClose }) {
  const [form, setForm] = useState({
    name: '',
    category: '',
    model: '',
    manufacturer: '',
    serialNumber: '',
    location: '',
    installDate: '',
    warrantyExpiry: '',
    description: '',
    specifications: '',
    status: 'active',
  });

  useEffect(() => {
    if (equipment) {
      setForm({
        name: equipment.name || '',
        category: equipment.category || '',
        model: equipment.model || '',
        manufacturer: equipment.manufacturer || '',
        serialNumber: equipment.serialNumber || '',
        location: equipment.location || '',
        installDate: equipment.installDate || '',
        warrantyExpiry: equipment.warrantyExpiry || '',
        description: equipment.description || '',
        specifications: equipment.specifications || '',
        status: equipment.status || 'active',
      });
    }
  }, [equipment]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // اتصال به بک‌اند در آینده
    console.log('Equipment form submit:', form);
    onClose();
  };

  return (
    <Form onSubmit={onSubmit}>
      <Row className="g-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>نام تجهیز *</Form.Label>
            <Form.Control name="name" value={form.name} onChange={onChange} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>دسته‌بندی *</Form.Label>
            <Form.Select name="category" value={form.category} onChange={onChange} required>
              <option value="">انتخاب کنید</option>
              <option value="موتورها">موتورها</option>
              <option value="پمپ‌ها">پمپ‌ها</option>
              <option value="کمپرسورها">کمپرسورها</option>
              <option value="مولدها">مولدها</option>
              <option value="سایر">سایر</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>مدل</Form.Label>
            <Form.Control name="model" value={form.model} onChange={onChange} />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>سازنده</Form.Label>
            <Form.Control name="manufacturer" value={form.manufacturer} onChange={onChange} />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>شماره سریال</Form.Label>
            <Form.Control name="serialNumber" value={form.serialNumber} onChange={onChange} />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>محل نصب *</Form.Label>
            <Form.Control name="location" value={form.location} onChange={onChange} required />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group>
            <Form.Label>تاریخ نصب</Form.Label>
            <Form.Control type="date" name="installDate" value={form.installDate} onChange={onChange} />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>انقضای گارانتی</Form.Label>
            <Form.Control type="date" name="warrantyExpiry" value={form.warrantyExpiry} onChange={onChange} />
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>وضعیت</Form.Label>
            <Form.Select name="status" value={form.status} onChange={onChange}>
              <option value="active">فعال</option>
              <option value="maintenance">در تعمیر</option>
              <option value="inactive">غیرفعال</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>توضیحات</Form.Label>
            <Form.Control as="textarea" rows={3} name="description" value={form.description} onChange={onChange} />
          </Form.Group>
        </Col>

        <Col md={12}>
          <Form.Group>
            <Form.Label>مشخصات فنی</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="specifications"
              value={form.specifications}
              onChange={onChange}
              placeholder="قدرت، ولتاژ، سرعت و سایر مشخصات فنی..."
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="d-flex justify-content-end gap-2 mt-4">
        <Button variant="secondary" onClick={onClose}>انصراف</Button>
        <Button variant="primary" type="submit">
          <i className="bi bi-check-circle me-2"></i>
          {equipment ? 'به‌روزرسانی' : 'ذخیره'}
        </Button>
      </div>
    </Form>
  );
}
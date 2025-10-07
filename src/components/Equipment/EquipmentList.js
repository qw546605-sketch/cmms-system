import React from 'react';
import { Card, Table, Badge, Button, Row, Col } from 'react-bootstrap';

export default function EquipmentList({ searchTerm, filterStatus, onEdit }) {
  const equipment = [
    { id: 'EQ-001', name: 'موتور اصلی A1', category: 'موتورها', model: 'Siemens 1LA7', serialNumber: 'SN-12345', location: 'سالن تولید A', status: 'active', lastMaintenance: '1402/06/15', nextMaintenance: '1402/09/15', condition: 'عالی' },
    { id: 'EQ-002', name: 'پمپ آب B2', category: 'پمپ‌ها', model: 'Grundfos CR', serialNumber: 'SN-67890', location: 'اتاق پمپ', status: 'maintenance', lastMaintenance: '1402/07/01', nextMaintenance: '1402/10/01', condition: 'نیاز به تعمیر' },
    { id: 'EQ-003', name: 'کمپرسور C1', category: 'کمپرسورها', model: 'Atlas Copco GA', serialNumber: 'SN-11111', location: 'سالن کمپرسور', status: 'active', lastMaintenance: '1402/05/20', nextMaintenance: '1402/08/20', condition: 'خوب' },
    { id: 'EQ-004', name: 'مولد D1', category: 'مولدها', model: 'Caterpillar C32', serialNumber: 'SN-22222', location: 'اتاق مولد', status: 'inactive', lastMaintenance: '1402/04/10', nextMaintenance: '1402/07/10', condition: 'خارج از سرویس' },
  ];

  const statusBadge = (status) => ({
    active: { variant: 'success', text: 'فعال' },
    maintenance: { variant: 'warning', text: 'در تعمیر' },
    inactive: { variant: 'danger', text: 'غیرفعال' },
  }[status] || { variant: 'secondary', text: 'نامشخص' });

  const conditionClass = (condition) => ({
    'عالی': 'text-success',
    'خوب': 'text-primary',
    'نیاز به تعمیر': 'text-warning',
    'خارج از سرویس': 'text-danger',
  }[condition] || 'text-muted');

  const filtered = equipment.filter(item => {
    const s = searchTerm.trim().toLowerCase();
    const matchesSearch = !s ||
      item.name.toLowerCase().includes(s) ||
      item.model.toLowerCase().includes(s) ||
      item.serialNumber.toLowerCase().includes(s);
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesStatus;
    });

  return (
    <>
      <Row className="g-4 mb-4">
        <Col lg={3} md={6}>
          <Card className="metric-card success"><Card.Body className="text-center text-white"><i className="bi bi-check-circle fs-1 mb-2"></i><h4>96</h4><p className="mb-0">تجهیزات فعال</p></Card.Body></Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card warning"><Card.Body className="text-center text-white"><i className="bi bi-exclamation-triangle fs-1 mb-2"></i><h4>14</h4><p className="mb-0">نیاز به تعمیر</p></Card.Body></Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card info"><Card.Body className="text-center text-white"><i className="bi bi-calendar-event fs-1 mb-2"></i><h4>8</h4><p className="mb-0">نگهداری امروز</p></Card.Body></Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card"><Card.Body className="text-center text-white"><i className="bi bi-gear-wide-connected fs-1 mb-2"></i><h4>110</h4><p className="mb-0">کل تجهیزات</p></Card.Body></Card>
        </Col>
      </Row>

      <Card>
        <Card.Header className="bg-transparent border-0">
          <h5 className="mb-0">فهرست تجهیزات</h5>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead>
              <tr>
                <th>شناسه</th>
                <th>نام تجهیز</th>
                <th>دسته‌بندی</th>
                <th>مدل</th>
                <th>شماره سریال</th>
                <th>محل</th>
                <th>وضعیت</th>
                <th>شرایط</th>
                <th>نگهداری بعدی</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => {
                const st = statusBadge(item.status);
                return (
                  <tr key={item.id}>
                    <td className="fw-medium">{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.model}</td>
                    <td className="text-muted">{item.serialNumber}</td>
                    <td>{item.location}</td>
                    <td><Badge bg={st.variant} className="status-badge">{st.text}</Badge></td>
                    <td><span className={`fw-medium ${conditionClass(item.condition)}`}>{item.condition}</span></td>
                    <td>{item.nextMaintenance}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button variant="outline-primary" size="sm" onClick={() => onEdit(item)}><i className="bi bi-pencil"></i></Button>
                        <Button variant="outline-info" size="sm"><i className="bi bi-eye"></i></Button>
                        <Button variant="outline-success" size="sm"><i className="bi bi-wrench"></i></Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  );
}
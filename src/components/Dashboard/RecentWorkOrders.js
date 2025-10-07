import React, { useState } from 'react';
import { Card, Table, Badge, Button, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function RecentWorkOrders() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState('view'); // 'view' | 'edit'
  const [selected, setSelected] = useState(null);

  const rows = [
    { id: 'WO-001', equipment: 'موتور اصلی A1', type: 'نگهداری پیشگیرانه', priority: 'بالا', assignee: 'احمد محمدی', status: 'در حال انجام', dueDate: '1402/07/15' },
    { id: 'WO-002', equipment: 'پمپ آب B2', type: 'تعمیر اضطراری', priority: 'فوری', assignee: 'علی رضایی', status: 'تکمیل شده', dueDate: '1402/07/12' },
    { id: 'WO-003', equipment: 'کمپرسور C1', type: 'بازرسی', priority: 'متوسط', assignee: 'مریم احمدی', status: 'در انتظار', dueDate: '1402/07/18' },
    { id: 'WO-004', equipment: 'مولد D1', type: 'نگهداری پیشگیرانه', priority: 'پایین', assignee: 'حسن کریمی', status: 'برنامه‌ریزی شده', dueDate: '1402/07/20' },
  ];

  const statusVariant = s => ({
    'تکمیل شده': 'success',
    'در حال انجام': 'primary',
    'در انتظار': 'warning',
    'برنامه‌ریزی شده': 'secondary'
  }[s] || 'secondary');

  const priorityClass = p => ({
    'فوری': 'priority-high',
    'بالا': 'priority-high',
    'متوسط': 'priority-medium',
    'پایین': 'priority-low'
  }[p] || '');

  const handleView = (item) => {
    setSelected(item);
    setMode('view');
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setSelected(item);
    setMode('edit');
    setShowModal(true);
  };

  const handleSave = () => {
    // اینجا بعداً به بک‌اند وصل می‌شود
    setShowModal(false);
  };

  const handleNewWorkOrder = () => {
    // هدایت به صفحه دستورات کار
    navigate('/work-orders');
  };

  return (
    <>
      <Card>
        <Card.Header className="bg-transparent border-0 d-flex justify-content-between align-items-center">
          <h5 className="mb-0">دستورات کار اخیر</h5>
          <Button variant="outline-primary" size="sm" onClick={handleNewWorkOrder}>
            <i className="bi bi-plus-circle me-2"></i>
            دستور کار جدید
          </Button>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead>
              <tr>
                <th>شناسه</th>
                <th>تجهیز</th>
                <th>نوع</th>
                <th>اولویت</th>
                <th>مسئول</th>
                <th>وضعیت</th>
                <th>موعد</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td className="fw-medium">{r.id}</td>
                  <td>{r.equipment}</td>
                  <td>{r.type}</td>
                  <td>
                    <span className={`fw-medium ${priorityClass(r.priority)}`}>
                      {r.priority}
                    </span>
                  </td>
                  <td>{r.assignee}</td>
                  <td>
                    <Badge bg={statusVariant(r.status)} className="status-badge">
                      {r.status}
                    </Badge>
                  </td>
                  <td>{r.dueDate}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => handleView(r)}
                      >
                        <i className="bi bi-eye"></i>
                      </Button>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleEdit(r)}
                      >
                        <i className="bi bi-pencil"></i>
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {mode === 'view' ? 'جزئیات دستور کار' : 'ویرایش دستور کار'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selected && (
            <div className="vstack gap-2">
              <div className="d-flex justify-content-between">
                <span className="text-muted">شناسه:</span>
                <span className="fw-medium">{selected.id}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">تجهیز:</span>
                <span className="fw-medium">{selected.equipment}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">نوع:</span>
                <span className="fw-medium">{selected.type}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">اولویت:</span>
                <span className={`fw-medium ${priorityClass(selected.priority)}`}>
                  {selected.priority}
                </span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">مسئول:</span>
                <span className="fw-medium">{selected.assignee}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">وضعیت:</span>
                <Badge bg={statusVariant(selected.status)} className="status-badge">
                  {selected.status}
                </Badge>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">موعد:</span>
                <span className="fw-medium">{selected.dueDate}</span>
              </div>

              {mode === 'edit' && (
                <div className="mt-3">
                  <small className="text-muted d-block mb-2">ویرایش سریع وضعیت:</small>
                  <div className="d-flex flex-wrap gap-2">
                    {['برنامه‌ریزی شده','در انتظار','در حال انجام','تکمیل شده'].map(s => (
                      <Button
                        key={s}
                        size="sm"
                        variant={statusVariant(s)}
                        onClick={() => setSelected(prev => ({ ...prev, status: s }))}
                      >
                        {s}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>بستن</Button>
          {mode === 'edit' && (
            <Button variant="primary" onClick={handleSave}>
              <i className="bi bi-check-circle me-2"></i>
              ذخیره تغییرات
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </>
  );
}
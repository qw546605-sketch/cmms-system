import React from 'react';
import { Card, ProgressBar } from 'react-bootstrap';

const EquipmentStatus = () => {
  const equipmentData = [
    { name: 'موتورها', active: 45, total: 50, percentage: 90 },
    { name: 'پمپ‌ها', active: 28, total: 32, percentage: 87.5 },
    { name: 'کمپرسورها', active: 15, total: 18, percentage: 83.3 },
    { name: 'مولدها', active: 8, total: 10, percentage: 80 },
  ];

  const getProgressVariant = (percentage) => {
    if (percentage >= 90) return 'success';
    if (percentage >= 70) return 'warning';
    return 'danger';
  };

  return (
    <Card className="h-100">
      <Card.Header className="bg-transparent border-0 pb-0">
        <h5 className="mb-0">وضعیت تجهیزات</h5>
      </Card.Header>
      <Card.Body>
        <div className="space-y-4">
          {equipmentData.map((equipment, index) => (
            <div key={index} className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-medium">{equipment.name}</span>
                <span className="text-muted small">
                  {equipment.active}/{equipment.total}
                </span>
              </div>
              <ProgressBar 
                now={equipment.percentage} 
                variant={getProgressVariant(equipment.percentage)}
                style={{ height: '8px' }}
              />
              <div className="text-end mt-1">
                <small className="text-muted">
                  {equipment.percentage.toFixed(1)}% فعال
                </small>
              </div>
            </div>
          ))}
        </div>
        
        <div className="border-top pt-3 mt-3">
          <div className="d-flex justify-content-between">
            <span className="text-muted">مجموع تجهیزات:</span>
            <span className="fw-bold">110</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">تجهیزات فعال:</span>
            <span className="fw-bold text-success">96</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">نیاز به تعمیر:</span>
            <span className="fw-bold text-warning">14</span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default EquipmentStatus;

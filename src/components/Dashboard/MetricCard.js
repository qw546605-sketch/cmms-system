import React from 'react';
import { Card } from 'react-bootstrap';

const MetricCard = ({ title, value, icon, type = 'primary', change }) => {
  const getChangeColor = () => {
    if (change.includes('+')) return 'text-success';
    if (change.includes('-')) return 'text-danger';
    return 'text-muted';
  };

  return (
    <Card className={`metric-card ${type} text-white h-100`}>
      <Card.Body className="d-flex align-items-center">
        <div className="flex-grow-1">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <h6 className="mb-0 text-white-50">{title}</h6>
            <i className={`${icon} fs-4`}></i>
          </div>
          <div className="d-flex align-items-end justify-content-between">
            <h3 className="mb-0">{value}</h3>
            <small className={`${getChangeColor()} fw-bold`}>
              {change}
            </small>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MetricCard;

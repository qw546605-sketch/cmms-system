import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import MetricCard from './MetricCard';
import RecentWorkOrders from './RecentWorkOrders';
import MaintenanceChart from './MaintenanceChart';
import EquipmentStatus from './EquipmentStatus';

const Dashboard = () => {
  const metrics = [
    {
      title: 'تجهیزات فعال',
      value: '156',
      icon: 'bi-gear-wide-connected',
      type: 'success',
      change: '+5%'
    },
    {
      title: 'دستورات کار باز',
      value: '23',
      icon: 'bi-clipboard-check',
      type: 'warning',
      change: '-12%'
    },
    {
      title: 'نگهداری امروز',
      value: '8',
      icon: 'bi-calendar-event',
      type: 'info',
      change: '+3'
    },
    {
      title: 'هزینه ماهانه',
      value: '₹45,000',
      icon: 'bi-currency-dollar',
      type: 'primary',
      change: '+8%'
    }
  ];

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">داشبورد</h2>
        <div className="text-muted">
          <i className="bi bi-calendar3 me-2"></i>
          {new Date().toLocaleDateString('fa-IR')}
        </div>
      </div>

      {/* Metrics Cards */}
      <Row className="g-4 mb-4">
        {metrics.map((metric, index) => (
          <Col lg={3} md={6} key={index}>
            <MetricCard {...metric} />
          </Col>
        ))}
      </Row>

      {/* Charts and Tables */}
      <Row className="g-4">
        <Col lg={8}>
          <Card className="h-100">
            <Card.Header className="bg-transparent border-0 pb-0">
              <h5 className="mb-0">نمودار نگهداری</h5>
            </Card.Header>
            <Card.Body>
              <MaintenanceChart />
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <EquipmentStatus />
        </Col>
      </Row>

      {/* Recent Work Orders */}
      <Row className="g-4 mt-0">
        <Col lg={12}>
          <RecentWorkOrders />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;

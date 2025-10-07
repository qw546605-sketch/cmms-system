import React, { useState } from 'react';
import { Card, Nav, Form, Button } from 'react-bootstrap';
import MaintenanceReports from './MaintenanceReports';
import EquipmentReports from './EquipmentReports';
import CostAnalysis from './CostAnalysis';
import PerformanceMetrics from './PerformanceMetrics';
import { exportSectionToPDF, exportTableToExcel } from '../../utils/export';

export default function Reports() {
  const [active, setActive] = useState('maintenance');
  const [range, setRange] = useState('last_month');

  const exportPDF = () => {
    exportSectionToPDF('report-content', `${active}-report.pdf`);
  };

  const exportExcel = () => {
    // اولویت: اولین جدول داخل بخش گزارش
    const container = document.getElementById('report-content');
    const table = container?.querySelector('table');
    if (table) {
      exportTableToExcel(table, `${active}-report.xlsx`);
    } else {
      // اگر جدولی نبود، کل بخش را PDF بگیرید یا دیتاست اختصاصی برای هر تب بسازید
      exportSectionToPDF('report-content', `${active}-report.pdf`);
    }
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">گزارشات و آنالیز</h2>
        <div className="d-flex gap-2">
          <Form.Select value={range} onChange={(e) => setRange(e.target.value)} style={{ width: 200 }}>
            <option value="today">امروز</option>
            <option value="last_week">هفته گذشته</option>
            <option value="last_month">ماه گذشته</option>
            <option value="last_quarter">سه ماه گذشته</option>
            <option value="last_year">سال گذشته</option>
          </Form.Select>
          <Button variant="outline-success" onClick={exportExcel}>
            <i className="bi bi-file-earmark-excel me-2"></i>خروجی Excel
          </Button>
          <Button variant="outline-danger" onClick={exportPDF}>
            <i className="bi bi-file-earmark-pdf me-2"></i>خروجی PDF
          </Button>
        </div>
      </div>

      <Card className="mb-4">
        <Card.Header className="bg-transparent border-0">
          <Nav variant="pills">
            <Nav.Item><Nav.Link active={active === 'maintenance'} onClick={() => setActive('maintenance')}>
              <i className="bi bi-wrench me-2"></i>گزارش نگهداری
            </Nav.Link></Nav.Item>
            <Nav.Item><Nav.Link active={active === 'equipment'} onClick={() => setActive('equipment')}>
              <i className="bi bi-gear-wide-connected me-2"></i>گزارش تجهیزات
            </Nav.Link></Nav.Item>
            <Nav.Item><Nav.Link active={active === 'cost'} onClick={() => setActive('cost')}>
              <i className="bi bi-currency-dollar me-2"></i>تحلیل هزینه
            </Nav.Link></Nav.Item>
            <Nav.Item><Nav.Link active={active === 'performance'} onClick={() => setActive('performance')}>
              <i className="bi bi-graph-up me-2"></i>شاخص‌های عملکرد
            </Nav.Link></Nav.Item>
          </Nav>
        </Card.Header>
        <Card.Body>
          <div id="report-content">
            {active === 'maintenance' && <MaintenanceReports dateRange={range} />}
            {active === 'equipment' && <EquipmentReports dateRange={range} />}
            {active === 'cost' && <CostAnalysis dateRange={range} />}
            {active === 'performance' && <PerformanceMetrics dateRange={range} />}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
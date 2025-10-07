import React from 'react';
import { Row, Col, Card, Table } from 'react-bootstrap';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export default function MaintenanceReports() {
  const stats = { total: 156, preventive: 98, corrective: 45, emergency: 13, completed: 142, overdue: 8, onTime: 134 };

  const typeData = {
    labels: ['پیشگیرانه','اصلاحی','اضطراری'],
    datasets: [{ data: [stats.preventive, stats.corrective, stats.emergency], backgroundColor: ['#28a745','#ffc107','#dc3545'] }]
  };

  const monthlyData = {
    labels: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],
    datasets: [
      { label: 'انجام شده', data: [25,30,28,35,32,38], backgroundColor: 'rgba(40,167,69,.8)' },
      { label: 'برنامه‌ریزی', data: [28,32,30,37,35,40], backgroundColor: 'rgba(0,123,255,.8)' },
    ]
  };

  const activities = [
    { id:'M-001', equipment:'موتور A1', type:'پیشگیرانه', date:'1402/07/15', duration:4, technician:'احمد', status:'تکمیل', cost:'2,500,000' },
    { id:'M-002', equipment:'پمپ B2', type:'اضطراری', date:'1402/07/12', duration:6, technician:'علی', status:'تکمیل', cost:'1,800,000' },
    { id:'M-003', equipment:'کمپرسور C1', type:'بازرسی', date:'1402/07/10', duration:2, technician:'مریم', status:'تکمیل', cost:'500,000' },
  ];

  return (
    <div>
      <Row className="g-4 mb-4">
        <Col lg={3} md={6}><Card className="metric-card"><Card.Body className="text-center text-white"><i className="bi bi-wrench fs-1 mb-2"></i><h4>{stats.total}</h4><p className="mb-0">کل نگهداری‌ها</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card success"><Card.Body className="text-center text-white"><i className="bi bi-check-circle fs-1 mb-2"></i><h4>{stats.completed}</h4><p className="mb-0">تکمیل شده</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card warning"><Card.Body className="text-center text-white"><i className="bi bi-clock fs-1 mb-2"></i><h4>{stats.overdue}</h4><p className="mb-0">عقب‌افتاده</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card info"><Card.Body className="text-center text-white"><i className="bi bi-calendar-check fs-1 mb-2"></i><h4>{Math.round((stats.onTime/stats.completed)*100)}%</h4><p className="mb-0">به‌موقع</p></Card.Body></Card></Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col lg={6}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">توزیع انواع</h6></Card.Header><Card.Body><div style={{height:300}}><Doughnut data={typeData} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom' }}}} /></div></Card.Body></Card></Col>
        <Col lg={6}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">روند ماهانه</h6></Card.Header><Card.Body><div style={{height:300}}><Bar data={monthlyData} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom' }}, scales:{ y:{ beginAtZero:true }}}} /></div></Card.Body></Card></Col>
      </Row>

      <Card>
        <Card.Header className="bg-transparent border-0"><h6 className="mb-0">فعالیت‌های اخیر</h6></Card.Header>
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead><tr><th>شناسه</th><th>تجهیز</th><th>نوع</th><th>تاریخ</th><th>مدت</th><th>تکنسین</th><th>وضعیت</th><th>هزینه</th></tr></thead>
            <tbody>
              {activities.map(a => (
                <tr key={a.id}>
                  <td className="fw-medium">{a.id}</td><td>{a.equipment}</td><td>{a.type}</td><td>{a.date}</td>
                  <td>{a.duration} ساعت</td><td>{a.technician}</td><td><span className="badge bg-success">{a.status}</span></td><td>{a.cost}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}
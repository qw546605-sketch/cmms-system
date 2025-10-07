import React from 'react';
import { Row, Col, Card, Table, ProgressBar } from 'react-bootstrap';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export default function EquipmentReports() {
  const stats = { total:110, active:96, maintenance:14, uptime:94.5, mtbf:720, mttr:4.2 };

  const availability = {
    labels: ['موتورها','پمپ‌ها','کمپرسورها','مولدها','کنترل'],
    datasets: [{ label: 'درصد در دسترس بودن', data: [96,92,89,98,94], backgroundColor: 'rgba(40,167,69,.8)' }]
  };
  const failures = {
    labels: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],
    datasets: [{ label: 'تعداد خرابی', data: [8,12,6,15,9,11], borderColor: 'rgb(220,53,69)', backgroundColor:'rgba(220,53,69,.1)', tension:.4 }]
  };
  const details = [
    { id:'EQ-001', name:'موتور A1', category:'موتورها', uptime:98.5, mtbf:850, mttr:3.2, last:'1402/05/20', cost:'12,500,000', status:'فعال' },
    { id:'EQ-002', name:'پمپ B2', category:'پمپ‌ها', uptime:89.2, mtbf:520, mttr:6.5, last:'1402/07/08', cost:'8,200,000', status:'در تعمیر' },
    { id:'EQ-003', name:'کمپرسور C1', category:'کمپرسورها', uptime:94.7, mtbf:680, mttr:4.8, last:'1402/06/15', cost:'15,300,000', status:'فعال' },
  ];
  const uptimeVariant = v => (v>=95?'success':v>=90?'warning':'danger');

  return (
    <div>
      <Row className="g-4 mb-4">
        <Col lg={3} md={6}><Card className="metric-card"><Card.Body className="text-center text-white"><i className="bi bi-gear-wide-connected fs-1 mb-2"></i><h4>{stats.total}</h4><p className="mb-0">کل تجهیزات</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card success"><Card.Body className="text-center text-white"><i className="bi bi-check-circle fs-1 mb-2"></i><h4>{stats.active}</h4><p className="mb-0">فعال</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card info"><Card.Body className="text-center text-white"><i className="bi bi-speedometer2 fs-1 mb-2"></i><h4>{stats.uptime}%</h4><p className="mb-0">میانگین آپتایم</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card warning"><Card.Body className="text-center text-white"><i className="bi bi-clock fs-1 mb-2"></i><h4>{stats.mtbf}</h4><p className="mb-0">MTBF (ساعت)</p></Card.Body></Card></Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col lg={6}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">در دسترس بودن</h6></Card.Header><Card.Body><div style={{height:300}}><Bar data={availability} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom' }}, scales:{ y:{ beginAtZero:true }}}} /></div></Card.Body></Card></Col>
        <Col lg={6}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">روند خرابی</h6></Card.Header><Card.Body><div style={{height:300}}><Line data={failures} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom' }}}} /></div></Card.Body></Card></Col>
      </Row>

      <Card>
        <Card.Header className="bg-transparent border-0"><h6 className="mb-0">جزئیات عملکرد</h6></Card.Header>
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead><tr><th>شناسه</th><th>نام تجهیز</th><th>دسته‌بندی</th><th>آپتایم</th><th>MTBF</th><th>MTTR</th><th>آخرین خرابی</th><th>هزینه نگهداری</th><th>وضعیت</th></tr></thead>
            <tbody>
              {details.map(e => (
                <tr key={e.id}>
                  <td className="fw-medium">{e.id}</td><td>{e.name}</td><td>{e.category}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <span className={`text-${uptimeVariant(e.uptime)} fw-bold me-2`}>{e.uptime}%</span>
                      <ProgressBar now={e.uptime} variant={uptimeVariant(e.uptime)} style={{ height: 6, width: 60 }} />
                    </div>
                  </td>
                  <td>{e.mtbf}</td><td>{e.mttr}</td><td>{e.last}</td><td>{e.cost}</td>
                  <td><span className={`badge ${e.status==='فعال'?'bg-success':'bg-warning'}`}>{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}
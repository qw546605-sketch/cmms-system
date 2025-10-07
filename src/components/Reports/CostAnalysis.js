import React from 'react';
import { Row, Col, Card, Table } from 'react-bootstrap';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

export default function CostAnalysis() {
  const fmt = n => new Intl.NumberFormat('fa-IR').format(n) + ' ریال';
  const stats = { total:125000000, labor:45000000, parts:65000000, contractor:15000000, avg:2500000, budget:78 };

  const monthly = {
    labels: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],
    datasets: [
      { label:'نیروی کار', data:[8e6,9.5e6,7.2e6,8.8e6,9.2e6,7.3e6], borderColor:'#36A2EB', backgroundColor:'rgba(54,162,235,.1)', tension:.4 },
      { label:'قطعات', data:[12e6,11.5e6,13.2e6,10.8e6,9.2e6,8.3e6], borderColor:'#FF6384', backgroundColor:'rgba(255,99,132,.1)', tension:.4 },
      { label:'پیمانکار', data:[2.5e6,3e6,2.2e6,2.8e6,1.9e6,2.6e6], borderColor:'#FFCD56', backgroundColor:'rgba(255,205,86,.1)', tension:.4 },
    ]
  };

  const breakdown = {
    labels: ['نیروی کار','قطعات','پیمانکار','سایر'],
    datasets: [{ data:[stats.labor, stats.parts, stats.contractor, stats.total - stats.labor - stats.parts - stats.contractor],
      backgroundColor:['#36A2EB','#FF6384','#FFCD56','#4BC0C0'] }]
  };

  const byEq = [
    { eq:'موتور A1', cat:'موتورها', total:25e6, labor:12e6, parts:10e6, cont:3e6, orders:8, avg:3125000 },
    { eq:'پمپ B2', cat:'پمپ‌ها', total:18.5e6, labor:8.5e6, parts:8e6, cont:2e6, orders:6, avg:3083333 },
    { eq:'کمپرسور C1', cat:'کمپرسورها', total:32e6, labor:15e6, parts:14e6, cont:3e6, orders:10, avg:3200000 },
  ];

  return (
    <div>
      <Row className="g-4 mb-4">
        <Col lg={3} md={6}><Card className="metric-card"><Card.Body className="text-center text-white"><i className="bi bi-currency-dollar fs-1 mb-2"></i><h5>{fmt(stats.total)}</h5><p className="mb-0">کل هزینه‌ها</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card info"><Card.Body className="text-center text-white"><i className="bi bi-person-workspace fs-1 mb-2"></i><h5>{fmt(stats.labor)}</h5><p className="mb-0">نیروی کار</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card warning"><Card.Body className="text-center text-white"><i className="bi bi-gear fs-1 mb-2"></i><h5>{fmt(stats.parts)}</h5><p className="mb-0">قطعات</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card success"><Card.Body className="text-center text-white"><i className="bi bi-calculator fs-1 mb-2"></i><h5>{fmt(stats.avg)}</h5><p className="mb-0">میانگین هر دستور</p></Card.Body></Card></Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col lg={8}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">روند هزینه‌های ماهانه</h6></Card.Header><Card.Body><div style={{height:350}}><Line data={monthly} options={{ responsive:true, maintainAspectRatio:false, legend:{ position:'bottom' }}} /></div></Card.Body></Card></Col>
        <Col lg={4}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">تقسیم‌بندی هزینه‌ها</h6></Card.Header><Card.Body><div style={{height:350}}><Doughnut data={breakdown} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom' }}}} /></div></Card.Body></Card></Col>
      </Row>

      <Card>
        <Card.Header className="bg-transparent border-0"><h6 className="mb-0">هزینه به تفکیک تجهیزات</h6></Card.Header>
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead><tr><th>تجهیز</th><th>دسته‌بندی</th><th>کل هزینه</th><th>نیروی کار</th><th>قطعات</th><th>پیمانکار</th><th>تعداد دستور</th><th>میانگین</th></tr></thead>
            <tbody>
              {byEq.map((r,i)=>(
                <tr key={i}>
                  <td className="fw-medium">{r.eq}</td><td>{r.cat}</td><td className="fw-bold">{fmt(r.total)}</td>
                  <td>{fmt(r.labor)}</td><td>{fmt(r.parts)}</td><td>{fmt(r.cont)}</td><td>{r.orders}</td><td>{fmt(r.avg)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}
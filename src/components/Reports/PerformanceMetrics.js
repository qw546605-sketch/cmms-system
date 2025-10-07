import React from 'react';
import { Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { Radar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, RadialLinearScale, PointElement, LineElement, CategoryScale, LinearScale, Title, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

export default function PerformanceMetrics() {
  const kpi = { oee:85.2, availability:94.5, performance:92.1, quality:98.3, mtbf:720, mttr:4.2, preventive:78, onTime:89 };

  const radar = {
    labels: ['در دسترس بودن','عملکرد','کیفیت','پیشگیرانه','تکمیل به موقع','ایمنی'],
    datasets: [
      { label:'فعلی', data:[94.5,92.1,98.3,78,89,96], backgroundColor:'rgba(54,162,235,.2)', borderColor:'rgba(54,162,235,1)' },
      { label:'هدف', data:[95,90,99,85,95,98], backgroundColor:'rgba(255,99,132,.2)', borderColor:'rgba(255,99,132,1)' },
    ]
  };
  const oeeTrend = {
    labels: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],
    datasets: [{ label:'OEE (%)', data:[82.5,84.2,83.8,85.1,86.3,85.2], borderColor:'rgb(75,192,192)', backgroundColor:'rgba(75,192,192,.2)', tension:.4, fill:true }]
  };

  const kpiColor = (v,t)=> (v/t*100>=95?'success':v/t*100>=85?'warning':'danger');
  const kpiStatus = (v,t)=> (v/t*100>=95?'عالی':v/t*100>=85?'خوب':'نیاز به بهبود');

  const depts = [
    { name:'تولید', oee:87.2, availability:95.1, performance:91.8, quality:99.2, target:85 },
    { name:'تاسیسات', oee:83.5, availability:92.8, performance:89.3, quality:97.8, target:85 },
    { name:'برق', oee:89.1, availability:96.2, performance:94.1, quality:98.5, target:85 },
  ];

  return (
    <div>
      <Row className="g-4 mb-4">
        <Col lg={3} md={6}><Card className="metric-card"><Card.Body className="text-center text-white"><i className="bi bi-speedometer2 fs-1 mb-2"></i><h4>{kpi.oee}%</h4><p className="mb-0">OEE کلی</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card success"><Card.Body className="text-center text-white"><i className="bi bi-check-circle fs-1 mb-2"></i><h4>{kpi.availability}%</h4><p className="mb-0">در دسترس بودن</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card info"><Card.Body className="text-center text-white"><i className="bi bi-graph-up fs-1 mb-2"></i><h4>{kpi.performance}%</h4><p className="mb-0">عملکرد</p></Card.Body></Card></Col>
        <Col lg={3} md={6}><Card className="metric-card warning"><Card.Body className="text-center text-white"><i className="bi bi-star fs-1 mb-2"></i><h4>{kpi.quality}%</h4><p className="mb-0">کیفیت</p></Card.Body></Card></Col>
      </Row>

      <Row className="g-4 mb-4">
        <Col lg={6}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">رادار شاخص‌ها</h6></Card.Header><Card.Body><div style={{height:350}}><Radar data={radar} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom' }}, scales:{ r:{ beginAtZero:true, max:100 }}}} /></div></Card.Body></Card></Col>
        <Col lg={6}><Card><Card.Header className="bg-transparent border-0"><h6 className="mb-0">روند OEE</h6></Card.Header><Card.Body><div style={{height:350}}><Line data={oeeTrend} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom' }}, scales:{ y:{ min:80, max:90 }}}} /></div></Card.Body></Card></Col>
      </Row>

      <Row className="g-4">
        <Col lg={8}>
          <Card>
            <Card.Header className="bg-transparent border-0"><h6 className="mb-0">KPIهای کلیدی</h6></Card.Header>
            <Card.Body>
              <Row className="g-3">
                <Col md={6}>
                  <div className="d-flex justify-content-between mb-1"><span>در دسترس بودن</span><span className="fw-bold">{kpi.availability}%</span></div>
                  <ProgressBar now={kpi.availability} variant={kpiColor(kpi.availability,95)} style={{ height: 8 }} />
                  <small className={`text-${kpiColor(kpi.availability,95)}`}>{kpiStatus(kpi.availability,95)}</small>
                </Col>
                <Col md={6}>
                  <div className="d-flex justify-content-between mb-1"><span>عملکرد</span><span className="fw-bold">{kpi.performance}%</span></div>
                  <ProgressBar now={kpi.performance} variant={kpiColor(kpi.performance,90)} style={{ height: 8 }} />
                  <small className={`text-${kpiColor(kpi.performance,90)}`}>{kpiStatus(kpi.performance,90)}</small>
                </Col>
                <Col md={6}>
                  <div className="d-flex justify-content-between mb-1"><span>کیفیت</span><span className="fw-bold">{kpi.quality}%</span></div>
                  <ProgressBar now={kpi.quality} variant={kpiColor(kpi.quality,99)} style={{ height: 8 }} />
                  <small className={`text-${kpiColor(kpi.quality,99)}`}>{kpiStatus(kpi.quality,99)}</small>
                </Col>
                <Col md={6}>
                  <div className="d-flex justify-content-between mb-1"><span>نگهداری پیشگیرانه</span><span className="fw-bold">{kpi.preventive}%</span></div>
                  <ProgressBar now={kpi.preventive} variant={kpiColor(kpi.preventive,85)} style={{ height: 8 }} />
                  <small className={`text-${kpiColor(kpi.preventive,85)}`}>{kpiStatus(kpi.preventive,85)}</small>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card>
            <Card.Header className="bg-transparent border-0"><h6 className="mb-0">قابلیت اطمینان</h6></Card.Header>
            <Card.Body>
              <div className="mb-3 d-flex justify-content-between"><span>MTBF</span><span className="fw-bold text-success">{kpi.mtbf} ساعت</span></div>
              <div className="mb-3 d-flex justify-content-between"><span>MTTR</span><span className="fw-bold text-info">{kpi.mttr} ساعت</span></div>
              <div className="d-flex justify-content-between"><span>شاخص اطمینان</span><span className="fw-bold text-primary">{Math.round((kpi.mtbf/(kpi.mtbf+kpi.mttr))*100)}%</span></div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
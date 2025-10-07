import React, { useState } from 'react';
import { Row, Col, Card, Badge, Button } from 'react-bootstrap';

export default function MaintenanceCalendar({ onEdit }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // داده‌های نمونه نگهداری
  const maintenanceData = [
    {
      id: 'M-001',
      title: 'تعویض روغن موتور A1',
      equipment: 'موتور اصلی A1',
      date: '2024-10-05',
      time: '09:00',
      duration: 4,
      technician: 'احمد محمدی',
      type: 'پیشگیرانه',
      status: 'scheduled'
    },
    {
      id: 'M-002',
      title: 'بازرسی پمپ آب',
      equipment: 'پمپ آب B2',
      date: '2024-10-06',
      time: '14:00',
      duration: 2,
      technician: 'علی رضایی',
      type: 'بازرسی',
      status: 'completed'
    },
    {
      id: 'M-003',
      title: 'تست مولد اضطراری',
      equipment: 'مولد D1',
      date: '2024-10-08',
      time: '10:00',
      duration: 3,
      technician: 'حسن کریمی',
      type: 'تست',
      status: 'scheduled'
    },
    {
      id: 'M-004',
      title: 'کالیبراسیون سنسورها',
      equipment: 'سیستم کنترل',
      date: '2024-10-10',
      time: '08:00',
      duration: 5,
      technician: 'فاطمه نوری',
      type: 'کالیبراسیون',
      status: 'in_progress'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'scheduled': 'primary',
      'in_progress': 'warning', 
      'completed': 'success',
      'overdue': 'danger'
    };
    return colors[status] || 'secondary';
  };

  const getStatusText = (status) => {
    const texts = {
      'scheduled': 'برنامه‌ریزی شده',
      'in_progress': 'در حال انجام',
      'completed': 'تکمیل شده',
      'overdue': 'عقب‌افتاده'
    };
    return texts[status] || status;
  };

  const getMaintenanceForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return maintenanceData.filter(item => item.date === dateStr);
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // روزهای خالی قبل از ماه
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // روزهای ماه
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const monthNames = [
    'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
  ];

  const weekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

  const days = getDaysInMonth(currentDate);
  const today = new Date();

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  return (
    <div>
      {/* هدر تقویم */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <Button 
            variant="outline-secondary" 
            onClick={() => navigateMonth(-1)}
            className="d-flex align-items-center justify-content-center"
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          >
            <i className="bi bi-chevron-right"></i>
          </Button>
          <h4 className="mb-0">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h4>
          <Button 
            variant="outline-secondary" 
            onClick={() => navigateMonth(1)}
            className="d-flex align-items-center justify-content-center"
            style={{ width: '40px', height: '40px', borderRadius: '50%' }}
          >
            <i className="bi bi-chevron-left"></i>
          </Button>
        </div>
        <Button 
          variant="outline-primary" 
          onClick={() => setCurrentDate(new Date())}
          className="d-flex align-items-center"
        >
          <i className="bi bi-calendar3 me-2"></i>
          امروز
        </Button>
      </div>

      {/* تقویم */}
      <Card>
        <Card.Body className="p-0">
          {/* روزهای هفته */}
          <div className="row g-0">
            {weekDays.map((day, index) => (
              <div key={index} className="col text-center p-3 border-end border-bottom" style={{ background: '#f8f9fa' }}>
                <strong className="text-muted">{day}</strong>
              </div>
            ))}
          </div>
          
          {/* روزهای ماه */}
          <div className="row g-0">
            {days.map((day, index) => {
              const isToday = day && day.toDateString() === today.toDateString();
              const maintenanceItems = day ? getMaintenanceForDate(day) : [];
              
              return (
                <div 
                  key={index} 
                  className="col border-end border-bottom" 
                  style={{ 
                    minHeight: '120px',
                    background: isToday ? 'rgba(13, 110, 253, 0.1)' : 'white'
                  }}
                >
                  <div className="p-2 h-100">
                    {day && (
                      <>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className={`fw-bold ${isToday ? 'text-primary' : ''}`}>
                            {day.getDate()}
                          </span>
                          {isToday && (
                            <Badge bg="primary" className="badge-sm">امروز</Badge>
                          )}
                        </div>
                        
                        {/* آیتم‌های نگهداری */}
                        <div className="space-y-1">
                          {maintenanceItems.slice(0, 2).map((item) => (
                            <div 
                              key={item.id}
                              className="p-1 rounded text-white small cursor-pointer"
                              style={{ 
                                backgroundColor: `var(--bs-${getStatusColor(item.status)})`,
                                fontSize: '0.7rem',
                                cursor: 'pointer'
                              }}
                              onClick={() => onEdit && onEdit(item)}
                            >
                              <div className="fw-medium">{item.time}</div>
                              <div className="text-truncate">{item.title}</div>
                            </div>
                          ))}
                          
                          {maintenanceItems.length > 2 && (
                            <div className="text-center">
                              <Badge bg="secondary" className="badge-sm">
                                +{maintenanceItems.length - 2} بیشتر
                              </Badge>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card.Body>
      </Card>

      {/* خلاصه نگهداری امروز */}
      <Card className="mt-4">
        <Card.Header className="bg-transparent border-0">
          <h6 className="mb-0">
            <i className="bi bi-calendar-event me-2"></i>
            نگهداری‌های امروز
          </h6>
        </Card.Header>
        <Card.Body>
          {getMaintenanceForDate(today).length > 0 ? (
            <Row className="g-3">
              {getMaintenanceForDate(today).map((maintenance) => (
                <Col md={6} key={maintenance.id}>
                  <Card 
                    className="border-start border-4 h-100 cursor-pointer"
                    style={{ 
                      borderColor: `var(--bs-${getStatusColor(maintenance.status)}) !important`,
                      cursor: 'pointer'
                    }}
                    onClick={() => onEdit && onEdit(maintenance)}
                  >
                    <Card.Body className="p-3">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h6 className="mb-0">{maintenance.title}</h6>
                        <Badge bg={getStatusColor(maintenance.status)}>
                          {getStatusText(maintenance.status)}
                        </Badge>
                      </div>
                      <p className="text-muted small mb-2">{maintenance.equipment}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small">
                          <i className="bi bi-clock me-1"></i>
                          {maintenance.time} - {maintenance.duration} ساعت
                        </span>
                        <span className="small">
                          <i className="bi bi-person me-1"></i>
                          {maintenance.technician}
                        </span>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <div className="text-center text-muted py-4">
              <i className="bi bi-calendar-x fs-1 mb-2 d-block"></i>
              <p>نگهداری برنامه‌ریزی شده‌ای برای امروز وجود ندارد</p>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
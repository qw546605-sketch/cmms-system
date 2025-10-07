import React, { useState } from 'react';
import { Navbar, Button, Badge, Modal, ListGroup } from 'react-bootstrap';

export default function TopNavbar({ toggleSidebar, onToggleCollapse }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // نمونه داده‌های نوتیفیکیشن
  const notifications = [
    { id: 1, title: 'نگهداری موتور A1 تکمیل شد', time: '2 ساعت پیش', type: 'success', read: false },
    { id: 2, title: 'دستور کار فوری جدید', time: '4 ساعت پیش', type: 'warning', read: false },
    { id: 3, title: 'گزارش ماهانه آماده است', time: '1 روز پیش', type: 'info', read: true },
  ];

  // نمونه داده‌های پیام‌ها
  const messages = [
    { id: 1, from: 'احمد محمدی', subject: 'درخواست قطعه جدید', time: '1 ساعت پیش', read: false },
    { id: 2, from: 'علی رضایی', subject: 'گزارش تعمیر پمپ', time: '3 ساعت پیش', read: false },
    { id: 3, from: 'مریم احمدی', subject: 'برنامه نگهداری هفته آینده', time: '5 ساعت پیش', read: true },
    { id: 4, from: 'حسن کریمی', subject: 'تایید سفارش قطعات', time: '1 روز پیش', read: true },
    { id: 5, from: 'فاطمه نوری', subject: 'کالیبراسیون سنسورها', time: '2 روز پیش', read: true },
  ];

  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = messages.filter(m => !m.read).length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return 'bi-check-circle-fill text-success';
      case 'warning': return 'bi-exclamation-triangle-fill text-warning';
      case 'info': return 'bi-info-circle-fill text-info';
      default: return 'bi-bell-fill text-primary';
    }
  };

  return (
    <>
      <Navbar className="top-navbar px-4" expand="lg" style={{ minHeight: '70px' }}>
        <div className="d-flex align-items-center w-100">
          <Button 
            variant="outline-secondary" 
            className="d-lg-none me-3"
            onClick={toggleSidebar}
          >
            <i className="bi bi-list"></i>
          </Button>
          
          {/* دکمه جمع کردن سایدبار برای دسکتاپ */}
          <Button 
            variant="outline-secondary" 
            className="d-none d-lg-block me-3"
            onClick={onToggleCollapse}
          >
            <i className="bi bi-chevron-double-right"></i>
          </Button>
          
          <div className="flex-grow-1">
            <h6 className="mb-0 text-muted">خوش آمدید</h6>
          </div>
          
          <div className="d-flex align-items-center">
            {/* نوتیفیکیشن */}
            <div className="position-relative me-3">
              <button 
                className="text-muted"
                onClick={() => setShowNotifications(true)}
                style={{
                  width: '40px', 
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(108, 117, 125, 0.1)',
                  transition: 'all 0.3s ease',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(108, 117, 125, 0.2)';
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(108, 117, 125, 0.1)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                <i className="bi bi-bell fs-5"></i>
              </button>
              {unreadNotifications > 0 && (
                <Badge 
                  bg="danger" 
                  className="position-absolute top-0 start-100 translate-middle badge-sm"
                  style={{ fontSize: '0.7rem' }}
                >
                  {unreadNotifications}
                </Badge>
              )}
            </div>
            
            {/* پیام‌ها */}
            <div className="position-relative me-3">
              <button 
                className="text-muted"
                onClick={() => setShowMessages(true)}
                style={{
                  width: '40px', 
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(108, 117, 125, 0.1)',
                  transition: 'all 0.3s ease',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(108, 117, 125, 0.2)';
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(108, 117, 125, 0.1)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                <i className="bi bi-envelope fs-5"></i>
              </button>
              {unreadMessages > 0 && (
                <Badge 
                  bg="primary" 
                  className="position-absolute top-0 start-100 translate-middle badge-sm"
                  style={{ fontSize: '0.7rem' }}
                >
                  {unreadMessages}
                </Badge>
              )}
            </div>
            
            {/* منوی کاربر */}
            <div className="d-flex align-items-center">
              <button 
                className="text-muted me-2"
                onClick={() => setShowUserMenu(true)}
                style={{
                  width: '40px', 
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(108, 117, 125, 0.1)',
                  transition: 'all 0.3s ease',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(108, 117, 125, 0.2)';
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(108, 117, 125, 0.1)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                <i className="bi bi-person-circle fs-4"></i>
              </button>
              <div>
                <div className="small text-muted">مدیر سیستم</div>
              </div>
            </div>
          </div>
        </div>
      </Navbar>

      {/* مودال نوتیفیکیشن */}
      <Modal show={showNotifications} onHide={() => setShowNotifications(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="bi bi-bell me-2"></i>
            نوتیفیکیشن‌ها
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          <ListGroup variant="flush">
            {notifications.map(notification => (
              <ListGroup.Item 
                key={notification.id}
                className={`d-flex align-items-start ${!notification.read ? 'bg-light' : ''}`}
              >
                <i className={`${getNotificationIcon(notification.type)} me-3 mt-1`}></i>
                <div className="flex-grow-1">
                  <div className="fw-medium">{notification.title}</div>
                  <small className="text-muted">{notification.time}</small>
                </div>
                {!notification.read && (
                  <Badge bg="primary" className="badge-sm">جدید</Badge>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" size="sm">
            همه را خوانده شده علامت‌گذاری کن
          </Button>
          <Button variant="primary" size="sm">
            مشاهده همه
          </Button>
        </Modal.Footer>
      </Modal>

      {/* مودال پیام‌ها */}
      <Modal show={showMessages} onHide={() => setShowMessages(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="bi bi-envelope me-2"></i>
            پیام‌ها
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          <ListGroup variant="flush">
            {messages.map(message => (
              <ListGroup.Item 
                key={message.id}
                className={`d-flex align-items-start ${!message.read ? 'bg-light' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <i className="bi bi-person-circle fs-4 me-3 mt-1 text-muted"></i>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <div className="fw-medium">{message.from}</div>
                      <div className="text-muted">{message.subject}</div>
                    </div>
                    <small className="text-muted">{message.time}</small>
                  </div>
                </div>
                {!message.read && (
                  <Badge bg="primary" className="badge-sm">جدید</Badge>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" size="sm">
            همه را خوانده شده علامت‌گذاری کن
          </Button>
          <Button variant="primary" size="sm">
            مشاهده همه پیام‌ها
          </Button>
        </Modal.Footer>
      </Modal>

      {/* مودال منوی کاربر */}
      <Modal show={showUserMenu} onHide={() => setShowUserMenu(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="bi bi-person-circle me-2"></i>
            پروفایل کاربر
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center mb-4">
            <i className="bi bi-person-circle fs-1 text-muted mb-3"></i>
            <h5>مدیر سیستم</h5>
            <p className="text-muted mb-0">admin@company.com</p>
          </div>
          
          <div className="d-grid gap-2">
            <Button variant="outline-primary" size="sm">
              <i className="bi bi-person me-2"></i>
              ویرایش پروفایل
            </Button>
            <Button variant="outline-secondary" size="sm">
              <i className="bi bi-gear me-2"></i>
              تنظیمات
            </Button>
            <Button variant="outline-info" size="sm">
              <i className="bi bi-question-circle me-2"></i>
              راهنما
            </Button>
            <hr />
            <Button 
              variant="outline-danger" 
              size="sm"
              onClick={() => {
                localStorage.removeItem('user');
                window.location.href = '/login';
              }}
            >
              <i className="bi bi-box-arrow-right me-2"></i>
              خروج از سیستم
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
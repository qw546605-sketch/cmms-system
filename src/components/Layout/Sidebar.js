import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ mobile = false, onClose, collapsed = false, onToggleCollapse }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', label: 'داشبورد', icon: 'bi-speedometer2' },
    { path: '/equipment', label: 'تجهیزات', icon: 'bi-gear-wide-connected' },
    { path: '/work-orders', label: 'دستورات کار', icon: 'bi-clipboard-check' },
    { path: '/maintenance', label: 'برنامه نگهداری', icon: 'bi-calendar-event' },
    { path: '/reports', label: 'گزارشات', icon: 'bi-graph-up' }
  ];

  const handleItemClick = () => {
    if (mobile && onClose) {
      onClose();
    }
  };

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header position-relative">
        <div className="d-flex align-items-center">
          <i className="bi bi-tools text-white fs-3 me-3"></i>
          {!collapsed && (
            <div>
              <h5 className="text-white mb-0">سامانه CMMS</h5>
              <small className="text-white-50">مدیریت نگهداری</small>
            </div>
          )}
        </div>
        
        {/* دکمه جمع کردن - فقط در دسکتاپ */}
        {!mobile && (
          <button
            className="btn btn-sm btn-outline-light"
            onClick={onToggleCollapse}
            style={{ 
              position: 'absolute',
              top: '8px',
              right: '8px',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1001
            }}
          >
            <i className={`bi ${collapsed ? 'bi-chevron-left' : 'bi-chevron-right'}`}></i>
          </button>
        )}
        
        {mobile && (
          <button 
            className="btn btn-sm btn-outline-light position-absolute top-0 start-0 mt-2 ms-2"
            onClick={onClose}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>
      
      <Nav className="flex-column sidebar-nav mt-3">
        {menuItems.map((item) => (
          <Nav.Item key={item.path}>
            <Nav.Link
              as={Link}
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              onClick={handleItemClick}
              title={collapsed ? item.label : ''}
              style={{ position: 'relative' }}
            >
              <i className={`${item.icon} ${collapsed ? '' : 'me-3'}`}></i>
              {!collapsed && item.label}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      <div className="mt-auto p-3">
        <div className="text-white-50 small">
          <i className="bi bi-person-circle me-2"></i>
          {!collapsed && 'کاربر سیستم'}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
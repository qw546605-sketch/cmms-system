import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ mobile = false, open = false, onClose, collapsed = false, onToggleCollapse }) => {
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
    <div className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobile && open ? 'show' : ''}`}>
      {/* دکمه شناور روی لبه سایدبار - فقط دسکتاپ */}
      {!mobile && (
        <button
          type="button"
          className="sidebar-edge-toggle d-none d-lg-flex"
          onClick={onToggleCollapse}
          aria-label="Toggle sidebar"
          title="جمع/باز کردن سایدبار"
        >
          <i className={`bi bi-chevron-right ${collapsed ? 'rotate-180' : ''}`}></i>
        </button>
      )}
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
        
        {/* دکمه جمع کردن دسکتاپ حذف شد؛ تنها از دکمه نوار بالا استفاده می‌شود */}
        
        {mobile && (
          <button 
            className="btn btn-sm btn-outline-light position-absolute top-0 end-0 mt-2 me-2 sidebar-close-btn"
            onClick={onClose}
            style={{ zIndex: 1002 }}
            aria-label="بستن سایدبار"
            title="بستن سایدبار"
          >
            <i className="bi bi-chevron-right"></i>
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
              data-label={item.label}
              style={{ position: 'relative' }}
            >
              <i className={`${item.icon} ${collapsed ? '' : 'me-3'}`}></i>
              {!collapsed && item.label}
              {/* Tooltip سفارشی در حالت جمع‌شده */}
              <span className="sidebar-tooltip">{item.label}</span>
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
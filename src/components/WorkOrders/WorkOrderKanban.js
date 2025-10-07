import React from 'react';
import { Row, Col, Card, Badge } from 'react-bootstrap';

const WorkOrderKanban = ({ searchTerm, filterPriority, onEdit }) => {
  // Sample work orders data (same as in WorkOrderList)
  const workOrders = [
    {
      id: 'WO-001',
      title: 'تعویض روغن موتور اصلی',
      equipment: 'موتور اصلی A1',
      type: 'نگهداری پیشگیرانه',
      priority: 'high',
      assignee: 'احمد محمدی',
      status: 'in_progress',
      dueDate: '1402/07/15',
      estimatedHours: 4
    },
    {
      id: 'WO-002',
      title: 'تعمیر نشتی پمپ آب',
      equipment: 'پمپ آب B2',
      type: 'تعمیر اضطراری',
      priority: 'urgent',
      assignee: 'علی رضایی',
      status: 'completed',
      dueDate: '1402/07/12',
      estimatedHours: 6
    },
    {
      id: 'WO-003',
      title: 'بازرسی سیستم خنک‌کننده',
      equipment: 'کمپرسور C1',
      type: 'بازرسی',
      priority: 'medium',
      assignee: 'مریم احمدی',
      status: 'pending',
      dueDate: '1402/07/18',
      estimatedHours: 2
    },
    {
      id: 'WO-004',
      title: 'تست عملکرد مولد اضطراری',
      equipment: 'مولد D1',
      type: 'نگهداری پیشگیرانه',
      priority: 'low',
      assignee: 'حسن کریمی',
      status: 'scheduled',
      dueDate: '1402/07/20',
      estimatedHours: 3
    },
    {
      id: 'WO-005',
      title: 'تنظیم کالیبراسیون سنسورها',
      equipment: 'سیستم کنترل',
      type: 'نگهداری پیشگیرانه',
      priority: 'medium',
      assignee: 'فاطمه نوری',
      status: 'in_progress',
      dueDate: '1402/07/17',
      estimatedHours: 5
    }
  ];

  const columns = [
    { id: 'scheduled', title: 'برنامه‌ریزی شده', color: 'secondary' },
    { id: 'pending', title: 'در انتظار', color: 'warning' },
    { id: 'in_progress', title: 'در حال انجام', color: 'primary' },
    { id: 'completed', title: 'تکمیل شده', color: 'success' }
  ];

  const getPriorityClass = (priority) => {
    const priorityMap = {
      'urgent': 'priority-high',
      'high': 'priority-high',
      'medium': 'priority-medium',
      'low': 'priority-low'
    };
    return priorityMap[priority] || '';
  };

  const getPriorityText = (priority) => {
    const priorityMap = {
      'urgent': 'فوری',
      'high': 'بالا',
      'medium': 'متوسط',
      'low': 'پایین'
    };
    return priorityMap[priority] || priority;
  };

  const filteredWorkOrders = workOrders.filter(order => {
    const matchesSearch = order.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.equipment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || order.priority === filterPriority;
    
    return matchesSearch && matchesPriority;
  });

  const getOrdersForColumn = (columnId) => {
    return filteredWorkOrders.filter(order => order.status === columnId);
  };

  const WorkOrderCard = ({ order }) => (
    <Card 
      className="mb-3 cursor-pointer" 
      style={{ cursor: 'pointer' }}
      onClick={() => onEdit(order)}
    >
      <Card.Body className="p-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h6 className="mb-0">{order.title}</h6>
          <Badge 
            bg="" 
            className={`${getPriorityClass(order.priority)} badge`}
            style={{ fontSize: '0.7rem' }}
          >
            {getPriorityText(order.priority)}
          </Badge>
        </div>
        
        <p className="text-muted small mb-2">{order.equipment}</p>
        
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-light text-dark">{order.type}</span>
          <small className="text-muted">{order.estimatedHours} ساعت</small>
        </div>
        
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">
            <i className="bi bi-person me-1"></i>
            {order.assignee}
          </small>
          <small className="text-muted">
            <i className="bi bi-calendar me-1"></i>
            {order.dueDate}
          </small>
        </div>
      </Card.Body>
    </Card>
  );

  return (
    <Row className="g-4">
      {columns.map(column => (
        <Col lg={3} md={6} key={column.id}>
          <Card className="h-100">
            <Card.Header className={`bg-${column.color} text-white`}>
              <div className="d-flex justify-content-between align-items-center">
                <h6 className="mb-0">{column.title}</h6>
                <Badge bg="light" text="dark">
                  {getOrdersForColumn(column.id).length}
                </Badge>
              </div>
            </Card.Header>
            <Card.Body style={{ minHeight: '500px', maxHeight: '500px', overflowY: 'auto' }}>
              {getOrdersForColumn(column.id).map(order => (
                <WorkOrderCard key={order.id} order={order} />
              ))}
              
              {getOrdersForColumn(column.id).length === 0 && (
                <div className="text-center text-muted mt-4">
                  <i className="bi bi-clipboard-x fs-1 mb-2 d-block"></i>
                  <small>دستور کاری در این مرحله وجود ندارد</small>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default WorkOrderKanban;

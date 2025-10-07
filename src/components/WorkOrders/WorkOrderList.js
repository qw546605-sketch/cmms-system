import React from 'react';
import { Card, Table, Badge, Button, Row, Col } from 'react-bootstrap';

const WorkOrderList = ({ searchTerm, filterStatus, filterPriority, onEdit }) => {
  // Sample work orders data
  const workOrders = [
    {
      id: 'WO-001',
      title: 'تعویض روغن موتور اصلی',
      equipment: 'موتور اصلی A1',
      type: 'نگهداری پیشگیرانه',
      priority: 'high',
      assignee: 'احمد محمدی',
      status: 'in_progress',
      createdDate: '1402/07/10',
      dueDate: '1402/07/15',
      estimatedHours: 4,
      description: 'تعویض روغن و فیلتر روغن موتور اصلی طبق برنامه نگهداری'
    },
    {
      id: 'WO-002',
      title: 'تعمیر نشتی پمپ آب',
      equipment: 'پمپ آب B2',
      type: 'تعمیر اضطراری',
      priority: 'urgent',
      assignee: 'علی رضایی',
      status: 'completed',
      createdDate: '1402/07/08',
      dueDate: '1402/07/12',
      estimatedHours: 6,
      description: 'رفع نشتی و تعویض واشر پمپ آب'
    },
    {
      id: 'WO-003',
      title: 'بازرسی سیستم خنک‌کننده',
      equipment: 'کمپرسور C1',
      type: 'بازرسی',
      priority: 'medium',
      assignee: 'مریم احمدی',
      status: 'pending',
      createdDate: '1402/07/12',
      dueDate: '1402/07/18',
      estimatedHours: 2,
      description: 'بازرسی عملکرد سیستم خنک‌کننده و کنترل سطح مایع'
    },
    {
      id: 'WO-004',
      title: 'تست عملکرد مولد اضطراری',
      equipment: 'مولد D1',
      type: 'نگهداری پیشگیرانه',
      priority: 'low',
      assignee: 'حسن کریمی',
      status: 'scheduled',
      createdDate: '1402/07/14',
      dueDate: '1402/07/20',
      estimatedHours: 3,
      description: 'تست ماهانه عملکرد مولد اضطراری'
    },
    {
      id: 'WO-005',
      title: 'تنظیم کالیبراسیون سنسورها',
      equipment: 'سیستم کنترل',
      type: 'نگهداری پیشگیرانه',
      priority: 'medium',
      assignee: 'فاطمه نوری',
      status: 'in_progress',
      createdDate: '1402/07/13',
      dueDate: '1402/07/17',
      estimatedHours: 5,
      description: 'کالیبراسیون سنسورهای دما و فشار'
    }
  ];

  const getStatusBadge = (status) => {
    const statusMap = {
      'scheduled': { variant: 'secondary', text: 'برنامه‌ریزی شده' },
      'in_progress': { variant: 'primary', text: 'در حال انجام' },
      'pending': { variant: 'warning', text: 'در انتظار' },
      'completed': { variant: 'success', text: 'تکمیل شده' },
      'cancelled': { variant: 'danger', text: 'لغو شده' }
    };
    return statusMap[status] || { variant: 'secondary', text: 'نامشخص' };
  };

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
                         order.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.assignee.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || order.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Calculate summary statistics
  const totalOrders = filteredWorkOrders.length;
  const completedOrders = filteredWorkOrders.filter(order => order.status === 'completed').length;
  const inProgressOrders = filteredWorkOrders.filter(order => order.status === 'in_progress').length;
  const urgentOrders = filteredWorkOrders.filter(order => order.priority === 'urgent').length;

  return (
    <>
      {/* Summary Cards */}
      <Row className="g-4 mb-4">
        <Col lg={3} md={6}>
          <Card className="metric-card">
            <Card.Body className="text-center text-white">
              <i className="bi bi-clipboard-check fs-1 mb-2"></i>
              <h4>{totalOrders}</h4>
              <p className="mb-0">کل دستورات</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card success">
            <Card.Body className="text-center text-white">
              <i className="bi bi-check-circle fs-1 mb-2"></i>
              <h4>{completedOrders}</h4>
              <p className="mb-0">تکمیل شده</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card info">
            <Card.Body className="text-center text-white">
              <i className="bi bi-arrow-clockwise fs-1 mb-2"></i>
              <h4>{inProgressOrders}</h4>
              <p className="mb-0">در حال انجام</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6}>
          <Card className="metric-card warning">
            <Card.Body className="text-center text-white">
              <i className="bi bi-exclamation-triangle fs-1 mb-2"></i>
              <h4>{urgentOrders}</h4>
              <p className="mb-0">فوری</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Work Orders Table */}
      <Card>
        <Card.Header className="bg-transparent border-0">
          <h5 className="mb-0">فهرست دستورات کار</h5>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead>
              <tr>
                <th>شناسه</th>
                <th>عنوان</th>
                <th>تجهیز</th>
                <th>نوع</th>
                <th>اولویت</th>
                <th>مسئول</th>
                <th>وضعیت</th>
                <th>موعد</th>
                <th>ساعت تخمینی</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filteredWorkOrders.map((order) => {
                const status = getStatusBadge(order.status);
                return (
                  <tr key={order.id}>
                    <td className="fw-medium">{order.id}</td>
                    <td>
                      <div>
                        <div className="fw-medium">{order.title}</div>
                        <small className="text-muted">{order.description}</small>
                      </div>
                    </td>
                    <td>{order.equipment}</td>
                    <td>{order.type}</td>
                    <td>
                      <span className={`fw-medium ${getPriorityClass(order.priority)}`}>
                        {getPriorityText(order.priority)}
                      </span>
                    </td>
                    <td>{order.assignee}</td>
                    <td>
                      <Badge bg={status.variant} className="status-badge">
                        {status.text}
                      </Badge>
                    </td>
                    <td>{order.dueDate}</td>
                    <td>{order.estimatedHours} ساعت</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => onEdit(order)}
                        >
                          <i className="bi bi-pencil"></i>
                        </Button>
                        <Button variant="outline-info" size="sm">
                          <i className="bi bi-eye"></i>
                        </Button>
                        <Button variant="outline-success" size="sm">
                          <i className="bi bi-play-circle"></i>
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  );
};

export default WorkOrderList;

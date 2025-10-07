import React from 'react';
import { Table, Badge, Button, Card } from 'react-bootstrap';

const MaintenanceSchedules = ({ onEdit }) => {
  // Sample maintenance schedules data
  const schedules = [
    {
      id: 'MS-001',
      name: 'نگهداری ماهانه موتورها',
      equipment: 'موتور اصلی A1',
      frequency: 'ماهانه',
      lastMaintenance: '1402/06/15',
      nextMaintenance: '1402/07/15',
      estimatedDuration: 4,
      assignedTo: 'احمد محمدی',
      priority: 'high',
      status: 'active',
      tasks: ['تعویض روغن', 'بررسی بلبرینگ‌ها', 'تنظیم کمربند']
    },
    {
      id: 'MS-002',
      name: 'بازرسی هفتگی پمپ‌ها',
      equipment: 'پمپ آب B2',
      frequency: 'هفتگی',
      lastMaintenance: '1402/07/08',
      nextMaintenance: '1402/07/15',
      estimatedDuration: 2,
      assignedTo: 'علی رضایی',
      priority: 'medium',
      status: 'active',
      tasks: ['بررسی نشتی', 'کنترل فشار', 'تمیزکاری فیلتر']
    },
    {
      id: 'MS-003',
      name: 'تست سه‌ماهه مولد',
      equipment: 'مولد D1',
      frequency: 'سه‌ماهه',
      lastMaintenance: '1402/04/10',
      nextMaintenance: '1402/07/10',
      estimatedDuration: 3,
      assignedTo: 'حسن کریمی',
      priority: 'high',
      status: 'overdue',
      tasks: ['تست عملکرد', 'بررسی سطح سوخت', 'کنترل باتری']
    },
    {
      id: 'MS-004',
      name: 'کالیبراسیون ساﻻنه',
      equipment: 'سیستم کنترل',
      frequency: 'ساﻻنه',
      lastMaintenance: '1401/07/01',
      nextMaintenance: '1402/07/01',
      estimatedDuration: 8,
      assignedTo: 'فاطمه نوری',
      priority: 'medium',
      status: 'completed',
      tasks: ['کالیبراسیون سنسورها', 'به‌روزرسانی نرم‌افزار', 'تست دقت']
    },
    {
      id: 'MS-005',
      name: 'نگهداری روزانه کمپرسور',
      equipment: 'کمپرسور C1',
      frequency: 'روزانه',
      lastMaintenance: '1402/07/13',
      nextMaintenance: '1402/07/14',
      estimatedDuration: 1,
      assignedTo: 'مریم احمدی',
      priority: 'low',
      status: 'active',
      tasks: ['کنترل فشار', 'تخلیه کندانس', 'بررسی صدا']
    }
  ];

  const getStatusBadge = (status) => {
    const statusMap = {
      'active': { variant: 'success', text: 'فعال' },
      'inactive': { variant: 'secondary', text: 'غیرفعال' },
      'overdue': { variant: 'danger', text: 'عقب‌افتاده' },
      'completed': { variant: 'primary', text: 'تکمیل شده' }
    };
    return statusMap[status] || { variant: 'secondary', text: 'نامشخص' };
  };

  const getPriorityClass = (priority) => {
    const priorityMap = {
      'high': 'priority-high',
      'medium': 'priority-medium',
      'low': 'priority-low'
    };
    return priorityMap[priority] || '';
  };

  const getPriorityText = (priority) => {
    const priorityMap = {
      'high': 'بالا',
      'medium': 'متوسط',
      'low': 'پایین'
    };
    return priorityMap[priority] || priority;
  };

  const getFrequencyColor = (frequency) => {
    const frequencyMap = {
      'روزانه': 'info',
      'هفتگی': 'primary',
      'ماهانه': 'warning',
      'سه‌ماهه': 'secondary',
      'ساﻻنه': 'dark'
    };
    return frequencyMap[frequency] || 'secondary';
  };

  return (
    <div>
      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-lg-3 col-md-6">
          <div className="card metric-card success">
            <div className="card-body text-center text-white">
              <i className="bi bi-check-circle fs-1 mb-2"></i>
              <h4>{schedules.filter(s => s.status === 'active').length}</h4>
              <p className="mb-0">برنامه فعال</p>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="card metric-card warning">
            <div className="card-body text-center text-white">
              <i className="bi bi-exclamation-triangle fs-1 mb-2"></i>
              <h4>{schedules.filter(s => s.status === 'overdue').length}</h4>
              <p className="mb-0">عقب‌افتاده</p>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="card metric-card info">
            <div className="card-body text-center text-white">
              <i className="bi bi-calendar-week fs-1 mb-2"></i>
              <h4>{schedules.filter(s => s.frequency === 'هفتگی').length}</h4>
              <p className="mb-0">برنامه هفتگی</p>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <div className="card metric-card">
            <div className="card-body text-center text-white">
              <i className="bi bi-calendar-month fs-1 mb-2"></i>
              <h4>{schedules.filter(s => s.frequency === 'ماهانه').length}</h4>
              <p className="mb-0">برنامه ماهانه</p>
            </div>
          </div>
        </div>
      </div>

      {/* Schedules Table */}
      <Card>
        <Card.Header className="bg-transparent border-0">
          <h5 className="mb-0">برنامه‌های نگهداری</h5>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive className="mb-0">
            <thead>
              <tr>
                <th>شناسه</th>
                <th>نام برنامه</th>
                <th>تجهیز</th>
                <th>تناوب</th>
                <th>آخرین نگهداری</th>
                <th>نگهداری بعدی</th>
                <th>مدت زمان</th>
                <th>مسئول</th>
                <th>اولویت</th>
                <th>وضعیت</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((schedule) => {
                const status = getStatusBadge(schedule.status);
                return (
                  <tr key={schedule.id}>
                    <td className="fw-medium">{schedule.id}</td>
                    <td>
                      <div>
                        <div className="fw-medium">{schedule.name}</div>
                        <small className="text-muted">
                          {schedule.tasks.slice(0, 2).join('، ')}
                          {schedule.tasks.length > 2 && '...'}
                        </small>
                      </div>
                    </td>
                    <td>{schedule.equipment}</td>
                    <td>
                      <Badge bg={getFrequencyColor(schedule.frequency)}>
                        {schedule.frequency}
                      </Badge>
                    </td>
                    <td>{schedule.lastMaintenance}</td>
                    <td className={schedule.status === 'overdue' ? 'text-danger fw-bold' : ''}>
                      {schedule.nextMaintenance}
                    </td>
                    <td>{schedule.estimatedDuration} ساعت</td>
                    <td>{schedule.assignedTo}</td>
                    <td>
                      <span className={`fw-medium ${getPriorityClass(schedule.priority)}`}>
                        {getPriorityText(schedule.priority)}
                      </span>
                    </td>
                    <td>
                      <Badge bg={status.variant} className="status-badge">
                        {status.text}
                      </Badge>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => onEdit(schedule)}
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
    </div>
  );
};

export default MaintenanceSchedules;

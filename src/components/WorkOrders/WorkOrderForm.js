import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Button, Modal } from 'react-bootstrap';

const WorkOrderForm = ({ workOrder, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    equipment: '',
    type: '',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    estimatedHours: '',
    instructions: '',
    requiredParts: '',
    status: 'scheduled'
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    if (workOrder) {
      setFormData({
        title: workOrder.title || '',
        description: workOrder.description || '',
        equipment: workOrder.equipment || '',
        type: workOrder.type || '',
        priority: workOrder.priority || 'medium',
        assignee: workOrder.assignee || '',
        dueDate: workOrder.dueDate || '',
        estimatedHours: workOrder.estimatedHours || '',
        instructions: workOrder.instructions || '',
        requiredParts: workOrder.requiredParts || '',
        status: workOrder.status || 'scheduled'
      });
    }
  }, [workOrder]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Work Order data:', formData);
    onClose();
  };

  // تبدیل میلادی به شمسی
  const toPersianDate = (date) => {
    const persianDate = new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      calendar: 'persian'
    }).format(date);
    
    const [year, month, day] = persianDate.split('/');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  };

  // تبدیل شمسی به میلادی
  const fromPersianDate = (persianDateStr) => {
    const [year, month, day] = persianDateStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    return date;
  };

  // دریافت تاریخ امروز به شمسی
  const getTodayPersian = () => {
    return toPersianDate(new Date());
  };

  // دریافت تاریخ 7 روز آینده به شمسی
  const getNextWeekPersian = () => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    return toPersianDate(nextWeek);
  };

  // انتخاب تاریخ از تقویم شمسی
  const handleDateSelect = (date) => {
    const persianDate = toPersianDate(date);
    setFormData(prev => ({ ...prev, dueDate: persianDate }));
    setSelectedDate(date);
    setShowDatePicker(false);
  };

  // تقویم شمسی سفارشی
  const PersianDatePicker = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    
    const monthNames = [
      'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
      'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
    ];
    
    const weekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
    
    const getDaysInMonth = (date) => {
      const year = date.getFullYear();
      const month = date.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const daysInMonth = lastDay.getDate();
      const startingDayOfWeek = firstDay.getDay();
      
      const days = [];
      
      // روزهای خالی قبل از شروع ماه
      for (let i = 0; i < startingDayOfWeek; i++) {
        days.push(null);
      }
      
      // روزهای ماه
      for (let day = 1; day <= daysInMonth; day++) {
        days.push(new Date(year, month, day));
      }
      
      return days;
    };
    
    const navigateMonth = (direction) => {
      const newDate = new Date(currentDate);
      newDate.setMonth(currentDate.getMonth() + direction);
      setCurrentDate(newDate);
    };
    
    const days = getDaysInMonth(currentDate);
    const today = new Date();
    
    return (
      <div className="persian-date-picker">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Button 
            variant="outline-secondary" 
            size="sm"
            onClick={() => navigateMonth(-1)}
          >
            <i className="bi bi-chevron-right"></i>
          </Button>
          <h6 className="mb-0">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h6>
          <Button 
            variant="outline-secondary" 
            size="sm"
            onClick={() => navigateMonth(1)}
          >
            <i className="bi bi-chevron-left"></i>
          </Button>
        </div>
        
        <div className="row g-0">
          {weekDays.map((day, index) => (
            <div key={index} className="col text-center p-2 border-end border-bottom bg-light">
              <small className="text-muted fw-bold">{day}</small>
            </div>
          ))}
        </div>
        
        <div className="row g-0">
          {days.map((day, index) => {
            const isToday = day && day.toDateString() === today.toDateString();
            const isSelected = day && selectedDate && day.toDateString() === selectedDate.toDateString();
            
            return (
              <div key={index} className="col border-end border-bottom" style={{ minHeight: '40px' }}>
                {day && (
                  <button
                    className={`btn btn-sm w-100 h-100 d-flex align-items-center justify-content-center ${
                      isToday ? 'btn-primary' : isSelected ? 'btn-success' : 'btn-outline-light'
                    }`}
                    onClick={() => handleDateSelect(day)}
                    style={{ 
                      fontSize: '0.8rem',
                      border: 'none',
                      borderRadius: '0'
                    }}
                  >
                    {day.getDate()}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={12}>
            <Form.Group>
              <Form.Label>عنوان دستور کار *</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>تجهیز *</Form.Label>
              <Form.Select
                name="equipment"
                value={formData.equipment}
                onChange={handleChange}
                required
              >
                <option value="">انتخاب کنید</option>
                <option value="موتور اصلی A1">موتور اصلی A1</option>
                <option value="پمپ آب B2">پمپ آب B2</option>
                <option value="کمپرسور C1">کمپرسور C1</option>
                <option value="مولد D1">مولد D1</option>
                <option value="سیستم کنترل">سیستم کنترل</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>نوع دستور کار *</Form.Label>
              <Form.Select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="">انتخاب کنید</option>
                <option value="نگهداری پیشگیرانه">نگهداری پیشگیرانه</option>
                <option value="تعمیر اضطراری">تعمیر اضطراری</option>
                <option value="بازرسی">بازرسی</option>
                <option value="تعویض قطعه">تعویض قطعه</option>
                <option value="کالیبراسیون">کالیبراسیون</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>اولویت *</Form.Label>
              <Form.Select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                required
              >
                <option value="low">پایین</option>
                <option value="medium">متوسط</option>
                <option value="high">بالا</option>
                <option value="urgent">فوری</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>مسئول انجام *</Form.Label>
              <Form.Select
                name="assignee"
                value={formData.assignee}
                onChange={handleChange}
                required
              >
                <option value="">انتخاب کنید</option>
                <option value="احمد محمدی">احمد محمدی</option>
                <option value="علی رضایی">علی رضایی</option>
                <option value="مریم احمدی">مریم احمدی</option>
                <option value="حسن کریمی">حسن کریمی</option>
                <option value="فاطمه نوری">فاطمه نوری</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>موعد انجام *</Form.Label>
              <div className="d-flex gap-2">
                <Form.Control
                  type="text"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  required
                  placeholder="انتخاب تاریخ"
                  readOnly
                  style={{ cursor: 'pointer' }}
                  onClick={() => setShowDatePicker(true)}
                />
                <Button
                  variant="outline-secondary"
                  onClick={() => setShowDatePicker(true)}
                >
                  <i className="bi bi-calendar3"></i>
                </Button>
              </div>
              <Form.Text className="text-muted">
                <small>
                  <i className="bi bi-info-circle me-1"></i>
                  تاریخ امروز: {getTodayPersian()} | 
                  <button 
                    type="button" 
                    className="btn btn-link p-0 me-2"
                    onClick={() => setFormData(prev => ({ ...prev, dueDate: getTodayPersian() }))}
                  >
                    امروز
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-link p-0"
                    onClick={() => setFormData(prev => ({ ...prev, dueDate: getNextWeekPersian() }))}
                  >
                    هفته آینده
                  </button>
                </small>
              </Form.Text>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>ساعت تخمینی</Form.Label>
              <Form.Control
                type="number"
                name="estimatedHours"
                value={formData.estimatedHours}
                onChange={handleChange}
                min="0"
                step="0.5"
              />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Form.Group>
              <Form.Label>وضعیت</Form.Label>
              <Form.Select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="scheduled">برنامه‌ریزی شده</option>
                <option value="pending">در انتظار</option>
                <option value="in_progress">در حال انجام</option>
                <option value="completed">تکمیل شده</option>
                <option value="cancelled">لغو شده</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={12}>
            <Form.Group>
              <Form.Label>شرح کار</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Form.Group>
              <Form.Label>دستورالعمل‌ها</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                placeholder="مراحل انجام کار و نکات ایمنی..."
              />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Form.Group>
              <Form.Label>قطعات مورد نیاز</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="requiredParts"
                value={formData.requiredParts}
                onChange={handleChange}
                placeholder="فهرست قطعات و ابزار مورد نیاز..."
              />
            </Form.Group>
          </Col>
        </Row>

        <div className="d-flex justify-content-end gap-2 mt-4">
          <Button variant="secondary" onClick={onClose}>
            انصراف
          </Button>
          <Button variant="primary" type="submit">
            <i className="bi bi-check-circle me-2"></i>
            {workOrder ? 'به‌روزرسانی' : 'ایجاد دستور کار'}
          </Button>
        </div>
      </Form>

      {/* Modal تقویم شمسی */}
      <Modal show={showDatePicker} onHide={() => setShowDatePicker(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>انتخاب تاریخ</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <PersianDatePicker />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDatePicker(false)}>
            انصراف
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default WorkOrderForm;
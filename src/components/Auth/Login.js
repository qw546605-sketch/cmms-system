import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // شبیه‌سازی لاگین (در واقعیت به API وصل می‌شود)
    setTimeout(() => {
      if (formData.username === 'admin' && formData.password === '123456') {
        // ذخیره اطلاعات کاربر
        localStorage.setItem('user', JSON.stringify({
          username: formData.username,
          loginTime: new Date().toISOString(),
          rememberMe: formData.rememberMe
        }));
        
        // هدایت به داشبورد
        navigate('/dashboard');
      } else {
        setError('نام کاربری یا رمز عبور اشتباه است');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem 1rem'
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            {/* کارت مربعی مدرن */}
            <Card className="shadow-lg border-0" style={{
              borderRadius: '1.5rem',
              backdropFilter: 'blur(10px)',
              background: 'rgba(255, 255, 255, 0.95)'
            }}>
              <Card.Body className="p-4 p-md-5">
                {/* لوگو و عنوان */}
                <div className="text-center mb-4">
                  <div className="mb-3">
                    <div style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                      boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)'
                    }}>
                      <i className="bi bi-tools text-white" style={{ fontSize: '2rem' }}></i>
                    </div>
                  </div>
                  <h3 className="fw-bold text-dark mb-1">سامانه CMMS</h3>
                  <p className="text-muted mb-0">مدیریت نگهداری و تعمیرات</p>
                </div>

                {/* فرم لاگین */}
                <Form onSubmit={handleSubmit}>
                  {error && (
                    <Alert variant="danger" className="text-center border-0" style={{
                      borderRadius: '1rem',
                      background: 'rgba(220, 53, 69, 0.1)',
                      border: '1px solid rgba(220, 53, 69, 0.2)'
                    }}>
                      <i className="bi bi-exclamation-triangle me-2"></i>
                      {error}
                    </Alert>
                  )}

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-medium text-dark">نام کاربری</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="نام کاربری خود را وارد کنید"
                        required
                        className="ps-5 py-3 border-0"
                        style={{
                          borderRadius: '1rem',
                          background: 'rgba(248, 249, 250, 0.8)',
                          fontSize: '1rem',
                          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <i className="bi bi-person position-absolute top-50 start-0 translate-middle-y text-muted ms-3" style={{ fontSize: '1.1rem' }}></i>
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="fw-medium text-dark">رمز عبور</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="رمز عبور خود را وارد کنید"
                        required
                        className="ps-5 pe-5 py-3 border-0"
                        style={{
                          borderRadius: '1rem',
                          background: 'rgba(248, 249, 250, 0.8)',
                          fontSize: '1rem',
                          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <i className="bi bi-lock position-absolute top-50 start-0 translate-middle-y text-muted ms-3" style={{ fontSize: '1.1rem' }}></i>
                      <Button
                        type="button"
                        variant="link"
                        className="position-absolute top-50 end-0 translate-middle-y p-0 me-3"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ color: '#6c757d' }}
                      >
                        <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} style={{ fontSize: '1.1rem' }}></i>
                      </Button>
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Check
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      label="مرا به خاطر بسپار"
                      className="text-muted"
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-100 mb-3 py-3 border-0"
                    disabled={loading}
                    style={{
                      borderRadius: '1rem',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      boxShadow: '0 4px 16px rgba(102, 126, 234, 0.4)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.5)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 16px rgba(102, 126, 234, 0.4)';
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        در حال ورود...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        ورود به سیستم
                      </>
                    )}
                  </Button>
                </Form>

                {/* لینک‌های اضافی */}
                <div className="text-center mb-4">
                  <Button variant="link" size="sm" className="text-muted text-decoration-none">
                    <i className="bi bi-question-circle me-1"></i>
                    فراموشی رمز عبور
                  </Button>
                </div>

                {/* اطلاعات دمو */}
                <div className="p-3 rounded-3" style={{
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  border: '1px solid rgba(102, 126, 234, 0.2)'
                }}>
                  <small className="text-muted d-block mb-2">
                    <i className="bi bi-info-circle me-1"></i>
                    اطلاعات ورود دمو:
                  </small>
                  <small className="text-dark">
                    <strong>نام کاربری:</strong> admin<br />
                    <strong>رمز عبور:</strong> 123456
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
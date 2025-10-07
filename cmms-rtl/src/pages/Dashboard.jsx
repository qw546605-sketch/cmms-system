import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="container-fluid px-0">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="m-0">نمای کلی</h4>
        <form className="d-none d-md-flex" onSubmit={e=>e.preventDefault()}>
          <div className="input-group">
            <input className="form-control" placeholder="...جستجو" />
            <span className="input-group-text"><i className="bi bi-search" /></span>
          </div>
        </form>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6 col-xl-3"><KPI color="kpi-purple" icon="bi-diagram-3" title="کل دارایی‌ها" value="۳۲۴" /></div>
        <div className="col-12 col-md-6 col-xl-3"><KPI color="kpi-blue" icon="bi-clipboard-check" title="دستورات امروز" value="۱۸" /></div>
        <div className="col-12 col-md-6 col-xl-3"><KPI color="kpi-green" icon="bi-check2-circle" title="تکمیل امروز" value="۱۲" /></div>
        <div className="col-12 col-md-6 col-xl-3"><KPI color="kpi-pink" icon="bi-exclamation-triangle" title="فوری‌ها" value="۴" /></div>
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-6">
          <div className="card card-soft h-100">
            <div className="card-body">
              <div className="text-muted small mb-2">فعالیت‌های اخیر</div>
              <ul className="small mb-0">
                <li>بازرسی ۱۲ لوله تکمیل شد</li>
                <li>۱۸ لوله به تراشکاری ارسال شد</li>
                <li>۶ لوله به دکل A ارسال شد</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-12 col-xl-6">
          <div className="card card-soft h-100">
            <div className="card-body">
              <div className="text-muted small mb-2">میانبرها</div>
              <div className="d-flex flex-wrap gap-2">
                <Link className="btn btn-outline-primary btn-sm" to="/work-orders">دستورات کار</Link>
                <Link className="btn btn-outline-primary btn-sm" to="/maintenance/inspection">بازرسی لوله</Link>
                <Link className="btn btn-outline-primary btn-sm" to="/maintenance/to-lathe">ارسال به تراشکاری</Link>
                <Link className="btn btn-outline-primary btn-sm" to="/maintenance/to-rig">ارسال به دکل</Link>
                <Link className="btn btn-outline-primary btn-sm" to="/lathe">صف تراشکاری</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function KPI({ color, icon, title, value }) {
  return (
    <div className={`card-kpi ${color} p-3`}>
      <div className="d-flex align-items-center gap-2"><i className={`bi ${icon}`} /><span>{title}</span></div>
      <div className="value mt-2">{value}</div>
    </div>
  )
}
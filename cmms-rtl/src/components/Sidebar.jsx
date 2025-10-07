import { NavLink } from 'react-router-dom'

const Item = ({ to, icon, label }) => (
  <NavLink to={to} className={({isActive}) => `nav-link d-flex align-items-center gap-2 px-3 py-2 ${isActive?'active':''}`}>
    <i className={`bi ${icon}`} />
    <span>{label}</span>
  </NavLink>
)

export default function Sidebar() {
  return (
    <div className="d-flex flex-column h-100 p-3">
      <div className="d-flex align-items-center gap-2 mb-3">
        <i className="bi bi-scissors fs-4" />
        <div>
          <div className="fw-bold">سامانه CMMS</div>
          <div className="small opacity-75">مدیریت نگهداری</div>
        </div>
      </div>

      <div className="text-white-50 small mb-2">منو</div>
      <Item to="/dashboard" icon="bi-speedometer2" label="داشبورد" />
      <Item to="/work-orders" icon="bi-clipboard-check" label="دستور کار" />
      <Item to="/maintenance/inspection" icon="bi-search" label="بازرسی لوله" />
      <Item to="/maintenance/to-lathe" icon="bi-gear" label="ارسال به تراشکاری" />
      <Item to="/maintenance/to-rig" icon="bi-truck" label="ارسال به دکل" />
      <Item to="/lathe" icon="bi-tools" label="واحد تراشکاری" />

      <div className="text-white-50 small mt-3">واحدهای دیگر</div>
      <Item to="/unit-a" icon="bi-grid" label="واحد A" />
      <Item to="/unit-b" icon="bi-grid" label="واحد B" />
      <Item to="/unit-c" icon="bi-grid" label="واحد C" />
      <Item to="/unit-d" icon="bi-grid" label="واحد D" />

      <div className="mt-auto small opacity-75">کاربر سیستم</div>
    </div>
  )
}
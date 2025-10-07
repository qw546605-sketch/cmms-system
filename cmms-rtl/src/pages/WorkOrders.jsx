import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function WorkOrders() {
  const [items] = useState([
    { id:'WO-001', title:'تعویض روغن موتور اصلی', equip:'موتور A1', type:'نگهداری پیشگیرانه', prio:'بالا', owner:'احمد محمدی', status:'در حال انجام', eta:'۴ ساعت', due:'1402/07/15' },
    { id:'WO-002', title:'تعمیر نشتی پمپ آب', equip:'پمپ B2', type:'تعمیر اضطراری', prio:'فوری', owner:'علی رضایی', status:'تکمیل شده', eta:'۶ ساعت', due:'1402/07/12' },
  ])

  return (
    <div className="container-fluid px-0">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="m-0">مدیریت دستورات کار</h4>
        <div className="d-flex gap-2">
          <button className="btn btn-primary">دستور کار جدید</button>
          <div className="btn-group">
            <button className="btn btn-outline-secondary">فهرست</button>
            <button className="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" />
            <ul className="dropdown-menu">
              <li><button className="dropdown-item">اکسل</button></li>
              <li><button className="dropdown-item">چاپ</button></li>
            </ul>
          </div>
          <div className="btn-group">
            <button className="btn btn-outline-secondary">کانبان</button>
          </div>
          <form className="d-none d-md-flex" onSubmit={e=>e.preventDefault()}>
            <div className="input-group">
              <input className="form-control" placeholder="...جستجوی دستورات کار" />
              <span className="input-group-text"><i className="bi bi-search" /></span>
            </div>
          </form>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card-kpi kpi-pink p-3">
            <div className="d-flex align-items-center gap-2"><i className="bi bi-exclamation-triangle" /><span>فوری</span></div>
            <div className="value mt-2">1</div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card-kpi kpi-blue p-3">
            <div className="d-flex align-items-center gap-2"><i className="bi bi-arrow-repeat" /><span>در حال انجام</span></div>
            <div className="value mt-2">2</div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card-kpi kpi-green p-3">
            <div className="d-flex align-items-center gap-2"><i className="bi bi-check2-circle" /><span>تکمیل شده</span></div>
            <div className="value mt-2">1</div>
          </div>
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <div className="card-kpi kpi-purple p-3">
            <div className="d-flex align-items-center gap-2"><i className="bi bi-clipboard-check" /><span>کل دستورات</span></div>
            <div className="value mt-2">5</div>
          </div>
        </div>
      </div>

      <div className="filter-bar d-flex flex-wrap gap-2 mb-3">
        <div className="btn-group">
          <button className="btn btn-outline-secondary">همه انواع</button>
          <button className="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" />
          <ul className="dropdown-menu">
            <li><button className="dropdown-item">نگهداری</button></li>
            <li><button className="dropdown-item">تعمیر</button></li>
          </ul>
        </div>
        <div className="btn-group">
          <button className="btn btn-outline-secondary">همه اولویت‌ها</button>
          <button className="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" />
          <ul className="dropdown-menu">
            <li><button className="dropdown-item">فوری</button></li>
            <li><button className="dropdown-item">بالا</button></li>
            <li><button className="dropdown-item">عادی</button></li>
          </ul>
        </div>
        <div className="btn-group">
          <button className="btn btn-outline-secondary">همه وضعیت‌ها</button>
          <button className="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" />
          <ul className="dropdown-menu">
            <li><button className="dropdown-item">در حال انجام</button></li>
            <li><button className="dropdown-item">تکمیل شده</button></li>
          </ul>
        </div>
      </div>

      <div className="card card-soft">
        <div className="table-responsive">
          <table className="table table-clean align-middle mb-0">
            <thead>
              <tr>
                <th>عملیات</th>
                <th>ساعت تخمینی</th>
                <th>موعد</th>
                <th>وضعیت</th>
                <th>مسئول</th>
                <th>اولویت</th>
                <th>نوع</th>
                <th>تجهیز</th>
                <th>عنوان</th>
                <th>شناسه</th>
              </tr>
            </thead>
            <tbody>
              {items.map(x => (
                <tr key={x.id}>
                  <td className="text-nowrap">
                    <button className="btn btn-sm btn-outline-secondary me-1"><i className="bi bi-eye" /></button>
                    <button className="btn btn-sm btn-outline-secondary me-1"><i className="bi bi-pencil" /></button>
                    <button className="btn btn-sm btn-outline-secondary"><i className="bi bi-paperclip" /></button>
                  </td>
                  <td>{x.eta}</td>
                  <td>{x.due}</td>
                  <td>
                    {x.status === 'تکمیل شده'
                      ? <span className="badge-soft badge-green">تکمیل شده</span>
                      : <span className="badge-soft badge-blue">در حال انجام</span>}
                  </td>
                  <td>{x.owner}</td>
                  <td>{x.prio === 'فوری'
                      ? <span className="badge-soft badge-pink">فوری</span>
                      : x.prio}</td>
                  <td>{x.type}</td>
                  <td>{x.equip}</td>
                  <td className="fw-semibold">{x.title}</td>
                  <td><Link to="#" className="text-decoration-underline">{x.id}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
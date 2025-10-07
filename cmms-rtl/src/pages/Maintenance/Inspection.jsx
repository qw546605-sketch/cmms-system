import { useState } from 'react'

export default function Inspection() {
  const [items, setItems] = useState([])
  const [pipeId, setPipeId] = useState('')
  const [grade, setGrade] = useState('A')

  function addItem() {
    if (!pipeId) return
    setItems(prev => [{ id: pipeId, grade, status: 'بازرسی شد' }, ...prev])
    setPipeId('')
  }

  return (
    <div className="container-fluid px-0">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="m-0">بازرسی لوله</h4>
        <form className="d-none d-md-flex" onSubmit={e=>e.preventDefault()}>
          <div className="input-group">
            <input className="form-control" placeholder="...جستجو" />
            <span className="input-group-text"><i className="bi bi-search" /></span>
          </div>
        </form>
      </div>

      <div className="card card-soft mb-3">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-12 col-md-4"><input value={pipeId} onChange={e=>setPipeId(e.target.value)} className="form-control" placeholder="شناسه لوله" /></div>
            <div className="col-12 col-md-4">
              <select value={grade} onChange={e=>setGrade(e.target.value)} className="form-select">
                <option value="A">A - سالم</option>
                <option value="B">B - قابل تعمیر</option>
                <option value="C">C - معیوب</option>
              </select>
            </div>
            <div className="col-12 col-md-4"><button onClick={addItem} className="btn btn-primary w-100">افزودن</button></div>
          </div>
        </div>
      </div>

      <div className="card card-soft">
        <div className="table-responsive">
          <table className="table table-clean align-middle mb-0">
            <thead><tr><th>شناسه</th><th>درجه</th><th>وضعیت</th></tr></thead>
            <tbody>
              {items.map(r => <tr key={r.id}><td>{r.id}</td><td>{r.grade}</td><td><span className="badge-soft badge-blue">{r.status}</span></td></tr>)}
              {items.length===0 && <tr><td colSpan={3} className="text-muted">موردی ثبت نشده است</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
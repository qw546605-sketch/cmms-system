import { useState } from 'react'

export default function ToRig() {
  const [shipments, setShipments] = useState([])
  const [pipeId, setPipeId] = useState('')
  const [rig, setRig] = useState('A')

  function add() {
    if (!pipeId) return
    setShipments(prev => [{ id: pipeId, rig, status: 'برنامه‌ریزی ارسال' }, ...prev])
    setPipeId('')
  }

  return (
    <div className="container-fluid px-0">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="m-0">ارسال به دکل</h4>
      </div>

      <div className="card card-soft mb-3">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-12 col-md-4"><input value={pipeId} onChange={e=>setPipeId(e.target.value)} className="form-control" placeholder="شناسه لوله" /></div>
            <div className="col-12 col-md-4">
              <select value={rig} onChange={e=>setRig(e.target.value)} className="form-select">
                <option value="A">دکل A</option><option value="B">دکل B</option><option value="C">دکل C</option>
              </select>
            </div>
            <div className="col-12 col-md-4"><button onClick={add} className="btn btn-primary w-100">افزودن</button></div>
          </div>
        </div>
      </div>

      <div className="card card-soft">
        <div className="table-responsive">
          <table className="table table-clean align-middle mb-0">
            <thead><tr><th>شناسه</th><th>دکل</th><th>وضعیت</th></tr></thead>
            <tbody>
              {shipments.map(r => (
                <tr key={r.id}><td>{r.id}</td><td>{r.rig}</td><td><span className="badge-soft badge-blue">{r.status}</span></td></tr>
              ))}
              {shipments.length===0 && <tr><td colSpan={3} className="text-muted">موردی ثبت نشده است</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
import { useState } from 'react'

export default function ToLathe() {
  const [queue, setQueue] = useState([])
  const [pipeId, setPipeId] = useState('')

  function enqueue() {
    if (!pipeId) return
    setQueue(prev => [{ id: pipeId, status: 'ارسال شد به تراشکاری' }, ...prev])
    setPipeId('')
  }

  return (
    <div className="container-fluid px-0">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="m-0">ارسال به تراشکاری</h4>
      </div>

      <div className="card card-soft mb-3">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-12 col-md-8"><input value={pipeId} onChange={e=>setPipeId(e.target.value)} className="form-control" placeholder="شناسه لوله" /></div>
            <div className="col-12 col-md-4"><button onClick={enqueue} className="btn btn-primary w-100">افزودن به صف</button></div>
          </div>
        </div>
      </div>

      <div className="card card-soft">
        <ul className="list-group list-group-flush">
          {queue.map(x => (
            <li key={x.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span className="fw-semibold">{x.id}</span>
              <span className="badge-soft badge-blue">{x.status}</span>
            </li>
          ))}
          {queue.length===0 && <li className="list-group-item text-muted">موردی در صف نیست</li>}
        </ul>
      </div>
    </div>
  )
}
import { useState } from 'react'

export default function Lathe() {
  const [queue, setQueue] = useState([{ id: 'P-1021', status: 'در انتظار' }])
  const [done, setDone] = useState([])

  function progress(id) {
    setQueue(prev => prev.filter(x => x.id !== id))
    setDone(prev => [{ id, status: 'تعمیر شد و بازگشت' }, ...prev])
  }

  return (
    <div className="container-fluid px-0">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="m-0">واحد تراشکاری</h4>
      </div>

      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <div className="card card-soft h-100">
            <div className="card-body">
              <div className="text-muted small mb-2">صف تعمیر</div>
              <ul className="list-group list-group-flush">
                {queue.map(x => (
                  <li key={x.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">{x.id}</span>
                    <button onClick={() => progress(x.id)} className="btn btn-sm btn-primary">اتمام تعمیر</button>
                  </li>
                ))}
                {queue.length===0 && <li className="list-group-item text-muted">موردی در صف نیست</li>}
              </ul>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="card card-soft h-100">
            <div className="card-body">
              <div className="text-muted small mb-2">بازگشتی‌ها</div>
              <ul className="list-group list-group-flush">
                {done.map(x => (
                  <li key={x.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{x.id}</span>
                    <span className="badge-soft badge-green">{x.status}</span>
                  </li>
                ))}
                {done.length===0 && <li className="list-group-item text-muted">هنوز موردی بازگشت نشده</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
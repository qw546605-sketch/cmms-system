export default function Topbar() {
    return (
      <nav className="navbar bg-white border-bottom sticky-top">
        <div className="container-fluid">
          <div className="ms-auto d-flex align-items-center gap-2">
            <form className="d-flex" onSubmit={e=>e.preventDefault()}>
              <input className="form-control" type="search" placeholder="جستجوی..." />
            </form>
            <button className="btn btn-outline-secondary">خوش آمدید</button>
          </div>
        </div>
      </nav>
    )
  }
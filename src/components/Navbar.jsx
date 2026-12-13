export function NavBar() {
  return (
    <nav className="nav bg-success text-white p-3 justify-content-end fw-bold border-end p-3 mb-3 fw-bold">
      <a className="nav-link text-white active" aria-current="page" href="#">
        Home
      </a>
      <a className="nav-link text-white" href="#">
        Pratice
      </a>
      <a className="nav-link text-white" href="#">
        About
      </a>
    </nav>
  );
}

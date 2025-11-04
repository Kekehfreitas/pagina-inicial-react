import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ padding: "20px", background: "#ddd" }}>
      <nav>
        <Link to="/sobre">Sobre</Link> |{" "}
        <Link to="/contato">Contato</Link> |{" "}
        <Link to="/servicos">Serviços</Link>
      </nav>
    </footer>
  );
}

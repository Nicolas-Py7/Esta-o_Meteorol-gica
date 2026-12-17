function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="footer">
      <span>© {ano} Estação Meteorológica</span>
      <span className="footer-tecnologias">ESP32 · FastAPI · PostgreSQL · React</span>
    </footer>
  )
}

export default Footer;
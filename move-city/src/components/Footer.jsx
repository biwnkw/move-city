export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        
        {/* Sobre */}
        <div className="footer-section">
          <h3>Move City</h3>
          <p>
            Uma iniciativa dedicada à valorização dos catadores de materiais
            recicláveis e à promoção da sustentabilidade urbana.
          </p>
        </div>

        {/* Navegação */}
        <div className="footer-section">
          <h3>Navegação</h3>
          <ul className="footer-links">
            <li><a href="#sobre">Sobre os Catadores</a></li>
            <li><a href="#impacto">Impacto</a></li>
            <li><a href="#historias">Histórias</a></li>
            <li><a href="#regioes">Regiões</a></li>
            <li><a href="#ajudar">Como Ajudar</a></li>
          </ul>
        </div>

        {/* Contato */}
        <div className="footer-section">
          <h3>Contato</h3>
          <ul className="footer-links">
            <li><a href="mailto:contato@movecity.com.br">contato@movecity.com.br</a></li>
            <li><a href="tel:+5511999999999">(11) 99999-9999</a></li>
            <li>Rua Sustentável, 123 - São Paulo, SP</li>
          </ul>
        </div>

        {/* Redes Sociais */}
        <div className="footer-section">
          <h3>Redes Sociais</h3>
          <ul className="footer-links">
            <li>
              <a
                href="https://instagram.com/movecity"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://facebook.com/movecity"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://twitter.com/movecity"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>2024 Move City. Todos os direitos reservados. Desenvolvido com propósito social.</p>
      </div>
    </footer>
  );
}

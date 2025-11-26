export default function Hero() {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const header = document.querySelector(".header");
    const headerHeight = header ? header.offsetHeight : 0;

    window.scrollTo({
      top: section.offsetTop - headerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-container">
        <div className="hero-content">
          <h1 id="hero-title">
            Mover Cidade: quem move a cidade merece ser visto.
          </h1>

          <p>
            Valorizamos os catadores de materiais recicláveis que mantêm nossa
            cidade limpa e sustentável. Conheça suas histórias e descubra como
            você pode contribuir.
          </p>

          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection("historias")}
              aria-label="Conhecer histórias dos catadores"
            >
              Conhecer Histórias
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => scrollToSection("impacto")}
              aria-label="Entender o impacto dos catadores"
            >
              Entender o Impacto
            </button>
          </div>
        </div>

        {/* Imagem principal do Hero (trocando o SVG pela imagem real) */}
        <div className="hero-image">
          <img
            src="/pimp.jpg"  // <- aqui está o nome da sua imagem
            alt="Catadores de materiais recicláveis trabalhando na cidade."
            className="hero-illustration"
          />
        </div>
      </div>
    </section>
  );
}

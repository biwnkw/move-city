export default function Stories({ openModal }) {
  return (
    <section
      id="historias"
      className="stories-section"
      aria-labelledby="stories-title"
    >
      <div className="section-container">
        <h2 id="stories-title" className="section-title">
          Histórias que Inspiram
        </h2>

        <div className="stories-grid">
          {/* --- Maria --- */}
          <article
            className="story-card"
            role="button"
            tabIndex="0"
            aria-label="Ler história completa de Maria Silva"
            onClick={() => openModal("maria")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal("maria");
              }
            }}
          >
            <div className="story-image">
              <img
                src="/maria.png"
                alt="Retrato de Maria Silva, catadora e líder de cooperativa na Zona Norte."
                className="story-photo"
              />
            </div>

            <div className="story-content">
              <h3>Maria Silva</h3>
              <p>
                Há 15 anos nas ruas, Maria ajudou a criar 3 filhos através da
                reciclagem. Hoje, é líder de uma cooperativa com 40 membros.
              </p>
              <span className="read-more">Ler história completa</span>
            </div>
          </article>

          {/* --- João --- */}
          <article
            className="story-card"
            role="button"
            tabIndex="0"
            aria-label="Ler história completa de João Santos"
            onClick={() => openModal("joao")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal("joao");
              }
            }}
          >
            <div className="story-image">
              <img
                src="/joao.png"
                alt="Retrato de João Santos, catador e fundador de um centro de triagem na Zona Leste."
                className="story-photo"
              />
            </div>

            <div className="story-content">
              <h3>João Santos</h3>
              <p>
                De catador a empreendedor: João fundou um centro de triagem que
                emprega 25 pessoas e processa 5 toneladas por dia.
              </p>
              <span className="read-more">Ler história completa</span>
            </div>
          </article>

          {/* --- Ana --- */}
          <article
            className="story-card"
            role="button"
            tabIndex="0"
            aria-label="Ler história completa de Ana Costa"
            onClick={() => openModal("ana")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal("ana");
              }
            }}
          >
            <div className="story-image">
              <img
                src="/ana.png"
                alt="Retrato de Ana Costa, jovem catadora e criadora de conteúdo sobre reciclagem."
                className="story-photo"
              />
            </div>

            <div className="story-content">
              <h3>Ana Costa</h3>
              <p>
                Jovem catadora que usa redes sociais para educar sobre reciclagem,
                alcançando mais de 50 mil pessoas mensalmente.
              </p>
              <span className="read-more">Ler história completa</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

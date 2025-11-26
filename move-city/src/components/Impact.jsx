export default function Impact() {
  return (
    <section id="impacto" className="impact-section" aria-labelledby="impact-title">
      <div className="section-container">
        <h2 id="impact-title" className="section-title">
          O Impacto na Cidade
        </h2>

        {/* CARDS DE IMPACTO */}
        <div className="impact-grid">
          <article className="impact-card">
            <div className="impact-number" aria-label="850 catadores ativos">
              850+
            </div>
            <div className="impact-label">Catadores Ativos</div>
          </article>

          <article className="impact-card">
            <div className="impact-number" aria-label="12 mil toneladas recicladas">
              12mil
            </div>
            <div className="impact-label">Toneladas Recicladas/Ano</div>
          </article>

          <article className="impact-card">
            <div className="impact-number" aria-label="35 por cento de redução">
              35%
            </div>
            <div className="impact-label">Redução em Aterros</div>
          </article>

          <article className="impact-card">
            <div className="impact-number" aria-label="2.500 famílias beneficiadas">
              2.500
            </div>
            <div className="impact-label">Famílias Beneficiadas</div>
          </article>
        </div>

        {/* GRÁFICO */}
        <div className="chart-container">
          <h3
            style={{
              fontFamily: "Poppins, sans-serif",
              color: "#1C3B2A",
              marginBottom: "1rem",
            }}
          >
            Evolução da Coleta Seletiva
          </h3>

          <div
            className="chart-bars"
            role="img"
            aria-label="Gráfico mostrando evolução da coleta seletiva de 2020 a 2024"
          >
            <div className="bar-wrapper">
              <div className="bar" style={{ height: "40%" }} aria-label="2020: 40%"></div>
              <div className="bar-label">2020</div>
            </div>

            <div className="bar-wrapper">
              <div className="bar" style={{ height: "55%" }} aria-label="2021: 55%"></div>
              <div className="bar-label">2021</div>
            </div>

            <div className="bar-wrapper">
              <div className="bar" style={{ height: "70%" }} aria-label="2022: 70%"></div>
              <div className="bar-label">2022</div>
            </div>

            <div className="bar-wrapper">
              <div className="bar" style={{ height: "85%" }} aria-label="2023: 85%"></div>
              <div className="bar-label">2023</div>
            </div>

            <div className="bar-wrapper">
              <div className="bar" style={{ height: "100%" }} aria-label="2024: 100%"></div>
              <div className="bar-label">2024</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

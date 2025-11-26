export default function About() {
  return (
    <section id="sobre" className="about-section" aria-labelledby="about-title">
      <div className="section-container">
        <h2 id="about-title" className="section-title">
          Quem São os Catadores
        </h2>

        <div className="cards-grid">
          {/* Card 1 */}
          <article className="card">
            <div className="card-icon" aria-hidden="true">
              <svg
                width="50"
                height="50"
                viewBox="0 0 50 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M25 10C18.5 10 13 15.5 13 22C13 28.5 25 40 25 40C25 40 37 28.5 37 22C37 15.5 31.5 10 25 10Z"
                  fill="#4F6F52"
                />
                <circle cx="25" cy="22" r="5" fill="#FFFFFF" />
              </svg>
            </div>

            <h3>Trabalhadores Urbanos</h3>
            <p>
              Profissionais essenciais que percorrem diariamente as rotas da
              cidade, coletando materiais recicláveis e contribuindo para a
              limpeza urbana.
            </p>
          </article>

          {/* Card 2 */}
          <article className="card">
            <div className="card-icon" aria-hidden="true">
              <svg
                width="50"
                height="50"
                viewBox="0 0 50 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="25" cy="25" r="15" fill="#4F6F52" />
                <path
                  d="M18 25L23 30L32 20"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3>Agentes Ambientais</h3>
            <p>
              Responsáveis por desviar toneladas de resíduos dos aterros
              sanitários, promovendo a economia circular e a sustentabilidade
              ambiental.
            </p>
          </article>

          {/* Card 3 */}
          <article className="card">
            <div className="card-icon" aria-hidden="true">
              <svg
                width="50"
                height="50"
                viewBox="0 0 50 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="15"
                  y="20"
                  width="20"
                  height="20"
                  fill="#4F6F52"
                  rx="2"
                />
                <path
                  d="M15 15L25 10L35 15V25"
                  stroke="#4F6F52"
                  strokeWidth="2"
                />
                <circle cx="32" cy="32" r="8" fill="#FFFFFF" />
                <path
                  d="M30 32L32 34L34 30"
                  stroke="#4F6F52"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3>Cidadãos Resilientes</h3>
            <p>
              Pessoas que transformam desafios em oportunidades, sustentando
              suas famílias enquanto prestam um serviço vital para toda a
              sociedade.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

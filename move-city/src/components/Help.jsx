export default function Help() {
  return (
    <section id="ajudar" className="help-section" aria-labelledby="help-title">
      <div className="section-container">
        <h2 id="help-title" className="section-title">
          Como Você Pode Ajudar
        </h2>

        <div className="help-grid">
          {/* Card 1 */}
          <article className="help-card">
            <div className="help-icon" aria-hidden="true">
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 30L25 40L45 20"
                  stroke="#4F6F52"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Separe Corretamente</h3>
            <p>
              Lave e separe seus materiais recicláveis. Uma separação adequada
              facilita o trabalho dos catadores e aumenta o valor dos materiais.
            </p>
          </article>

          {/* Card 2 */}
          <article className="help-card">
            <div className="help-icon" aria-hidden="true">
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="30" cy="30" r="20" stroke="#4F6F52" strokeWidth="4" />
                <path
                  d="M30 20V30L35 35"
                  stroke="#4F6F52"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>Entregue em Horários</h3>
            <p>
              Disponibilize seus recicláveis nos horários de coleta. Isso
              otimiza as rotas dos catadores e valoriza seu tempo de trabalho.
            </p>
          </article>

          {/* Card 3 */}
          <article className="help-card">
            <div className="help-icon" aria-hidden="true">
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="30" cy="25" r="10" fill="#4F6F52" />
                <path
                  d="M20 50C20 42 24 38 30 38C36 38 40 42 40 50"
                  stroke="#4F6F52"
                  strokeWidth="4"
                />
                <path
                  d="M42 28C42 28 46 32 46 38"
                  stroke="#4F6F52"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>Respeite os Profissionais</h3>
            <p>
              Trate os catadores com dignidade e respeito. Um simples bom dia e
              reconhecimento fazem toda a diferença.
            </p>
          </article>

          {/* Card 4 */}
          <article className="help-card">
            <div className="help-icon" aria-hidden="true">
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="15"
                  y="20"
                  width="30"
                  height="25"
                  stroke="#4F6F52"
                  strokeWidth="4"
                  rx="2"
                />
                <path
                  d="M20 20V15C20 12 22 10 25 10H35C38 10 40 12 40 15V20"
                  stroke="#4F6F52"
                  strokeWidth="4"
                />
              </svg>
            </div>
            <h3>Apoie Cooperativas</h3>
            <p>
              Doe materiais diretamente às cooperativas locais. Isso garante
              renda fixa e melhores condições de trabalho para os catadores.
            </p>
          </article>

          {/* Card 5 */}
          <article className="help-card">
            <div className="help-icon" aria-hidden="true">
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="25" cy="25" r="8" fill="#4F6F52" />
                <circle cx="40" cy="25" r="8" fill="#4F6F52" />
                <path
                  d="M18 40C18 35 21 32 25 32H40C44 32 47 35 47 40V45H18V40Z"
                  fill="#4F6F52"
                />
              </svg>
            </div>
            <h3>Eduque Sua Comunidade</h3>
            <p>
              Compartilhe informações sobre a importância dos catadores.
              Mobilize vizinhos e colegas para práticas sustentáveis.
            </p>
          </article>

          {/* Card 6 */}
          <article className="help-card">
            <div className="help-icon" aria-hidden="true">
              <svg
                width="60"
                height="60"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M30 15L35 25H45L37 32L40 42L30 36L20 42L23 32L15 25H25L30 15Z"
                  fill="#4F6F52"
                />
              </svg>
            </div>
            <h3>Valorize o Trabalho</h3>
            <p>
              Reconheça publicamente o trabalho dos catadores. Compartilhe suas
              histórias nas redes sociais e incentive outros a fazer o mesmo.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

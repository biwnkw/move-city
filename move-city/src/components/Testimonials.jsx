export default function Testimonials() {
  return (
    <section
      className="testimonials-section"
      aria-labelledby="testimonials-title"
    >
      <div className="section-container">
        <h2 id="testimonials-title" className="section-title">
          O Que Dizem os Moradores
        </h2>

        <div className="testimonials-grid">
          {/* Card 1 */}
          <article className="testimonial-card">
            <p className="testimonial-text">
              "Depois que comecei a separar meus recicláveis, percebi o quanto
              facilita o trabalho dos catadores. É gratificante fazer parte
              dessa mudança."
            </p>
            <p className="testimonial-author">Carlos Mendes</p>
            <p className="testimonial-location">Zona Sul</p>
          </article>

          {/* Card 2 */}
          <article className="testimonial-card">
            <p className="testimonial-text">
              "Nossa rua se organizou para criar um ponto de coleta. Os
              catadores agradecem e a vizinhança está mais limpa. Todos ganham!"
            </p>
            <p className="testimonial-author">Fernanda Lima</p>
            <p className="testimonial-location">Zona Norte</p>
          </article>

          {/* Card 3 */}
          <article className="testimonial-card">
            <p className="testimonial-text">
              "Conhecer as histórias dos catadores mudou minha perspectiva. São
              verdadeiros heróis ambientais que merecem todo nosso respeito."
            </p>
            <p className="testimonial-author">Roberto Alves</p>
            <p className="testimonial-location">Centro</p>
          </article>
        </div>
      </div>
    </section>
  );
}

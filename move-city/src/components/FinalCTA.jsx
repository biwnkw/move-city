export default function FinalCTA() {
  return (
    <section
      id="participar"
      className="cta-final"
      aria-labelledby="cta-final-title"
    >
      <div className="section-container">
        <h2 id="cta-final-title">Faça Parte Dessa Transformação</h2>

        <p>
          Junte-se a nós na valorização dos catadores e na construção de uma
          cidade mais sustentável e justa para todos.
        </p>

        <button
          className="btn btn-light"
          onClick={() => {
            const section = document.getElementById("ajudar");
            const headerHeight =
              document.querySelector(".header")?.offsetHeight || 0;

            window.scrollTo({
              top: section.offsetTop - headerHeight,
              behavior: "smooth",
            });
          }}
        >
          Comece Agora
        </button>
      </div>
    </section>
  );
}

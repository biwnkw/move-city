import { useEffect } from "react";

const storiesData = {
  maria: {
    name: "Maria Silva",
    age: "52 anos",
    region: "Zona Norte",
    fullStory: [
      "Maria Silva começou como catadora há 15 anos, quando perdeu seu emprego em uma fábrica têxtil. No início, enfrentou preconceito e dificuldades, mas nunca desistiu. 'Eu tinha três filhos para criar e não podia me dar ao luxo de desanimar', conta.",
      "Com o tempo, Maria percebeu que muitos catadores enfrentavam os mesmos desafios. Em 2015, ela reuniu 10 colegas e fundou a Cooperativa Reciclar com Dignidade. Hoje, a cooperativa tem 40 membros e processa mais de 8 toneladas de material reciclável por dia.",
      "Seus três filhos se formaram no ensino médio, e o mais novo está cursando Engenharia Ambiental na universidade pública. 'Quando ele me disse que queria trabalhar com sustentabilidade por minha causa, foi o dia mais feliz da minha vida', emociona-se Maria.",
      "Hoje, ela é reconhecida como liderança comunitária e já foi convidada para palestras em escolas e universidades. 'Quero que as pessoas vejam que somos trabalhadores dignos. Cuidamos do meio ambiente e sustentamos nossas famílias com honra.'"
    ]
  },
  joao: {
    name: "João Santos",
    age: "45 anos",
    region: "Zona Leste",
    fullStory: [
      "João Santos conhece cada rua da Zona Leste como a palma de sua mão. Durante 12 anos, percorreu a região com seu carrinho, coletando materiais recicláveis e sonhando em expandir seu trabalho.",
      "Em 2018, com economia própria e um pequeno empréstimo solidário, João alugou um galpão e fundou o Centro de Triagem Futuro Verde. O que começou como um espaço de 200m² hoje é uma operação que emprega 25 pessoas e processa 5 toneladas de materiais diariamente.",
      "O centro não apenas recebe materiais dos catadores da região, mas também oferece treinamentos sobre segurança no trabalho, gestão financeira e empreendedorismo. 'Eu sei o quanto é difícil começar sozinho. Quero facilitar o caminho de outros catadores', explica João.",
      "Seus planos incluem expandir para uma segunda unidade e criar um programa de capacitação profissional. 'Provamos que é possível transformar a reciclagem em um negócio sustentável que beneficia toda a comunidade.'"
    ]
  },
  ana: {
    name: "Ana Costa",
    age: "28 anos",
    region: "Zona Sul",
    fullStory: [
      "Ana Costa representa uma nova geração de catadores. Aos 28 anos, ela combina o trabalho tradicional de coleta com o ativismo digital, usando as redes sociais para educar a população sobre reciclagem e valorização dos catadores.",
      "Formada em Comunicação Social, Ana começou a trabalhar como catadora após a pandemia, quando perdeu seu emprego em uma agência de publicidade. 'No início, foi difícil. Mas eu via uma oportunidade de unir minha formação com um trabalho que realmente faz diferença', conta.",
      "Seu perfil no Instagram (@catadora.consciente) alcança mais de 50 mil pessoas mensalmente. Ana publica dicas de reciclagem, desmistifica o trabalho dos catadores e compartilha histórias inspiradoras. 'Quero quebrar estereótipos e mostrar que somos profissionais qualificados', afirma.",
      "Recentemente, Ana foi convidada para integrar o conselho consultivo de uma grande empresa de reciclagem, onde representa a voz dos catadores independentes. 'É uma vitória coletiva. Estamos conquistando o reconhecimento que sempre merecemos.'"
    ]
  }
};

export default function Modal({ isOpen, onClose, storyKey }) {
  const story = storyKey ? storiesData[storyKey] : null;

  useEffect(() => {
    if (isOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          onClose();
        }
      };

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !story) return null;

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("modal")) {
      onClose();
    }
  };

  return (
    <div
      className="modal active"
      role="dialog"
      aria-labelledby="modal-title"
      aria-modal="true"
      onClick={handleOverlayClick}
    >
      <div className="modal-content">
        <button
          className="modal-close"
          aria-label="Fechar modal"
          onClick={onClose}
        >
          ×
        </button>

        <div className="modal-image" aria-hidden="true">
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="60" cy="45" r="25" fill="#FFFFFF" />
            <path
              d="M60 70C45 70 35 80 35 95H85C85 80 75 70 60 70Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        <h2 id="modal-title">{story.name}</h2>
        <p className="modal-meta">
          {story.age} - {story.region}
        </p>

        <div id="modal-body">
          {story.fullStory.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

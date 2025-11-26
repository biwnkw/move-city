import { useState } from "react";

export default function Regions() {
  const [selectedRegion, setSelectedRegion] = useState("todas");

  const regions = [
    {
      key: "norte",
      title: "Zona Norte",
      text: "Área residencial com alta concentração de cooperativas e pontos de coleta organizados.",
      stats: [
        { label: "Catadores:", value: "180" },
        { label: "Coleta Mensal:", value: "850 ton" },
        { label: "Cooperativas:", value: "12" },
      ],
    },
    {
      key: "sul",
      title: "Zona Sul",
      text: "Região com forte apoio da comunidade e programas de educação ambiental ativos.",
      stats: [
        { label: "Catadores:", value: "220" },
        { label: "Coleta Mensal:", value: "1.100 ton" },
        { label: "Cooperativas:", value: "15" },
      ],
    },
    {
      key: "leste",
      title: "Zona Leste",
      text: "Área industrial com grande volume de materiais recicláveis e crescente organização.",
      stats: [
        { label: "Catadores:", value: "195" },
        { label: "Coleta Mensal:", value: "950 ton" },
        { label: "Cooperativas:", value: "10" },
      ],
    },
    {
      key: "oeste",
      title: "Zona Oeste",
      text: "Região em expansão com novos pontos de coleta e parcerias com empresas locais.",
      stats: [
        { label: "Catadores:", value: "145" },
        { label: "Coleta Mensal:", value: "720 ton" },
        { label: "Cooperativas:", value: "8" },
      ],
    },
    {
      key: "centro",
      title: "Centro",
      text: "Alta densidade comercial com grande volume de papelão, plástico e vidro coletados.",
      stats: [
        { label: "Catadores:", value: "110" },
        { label: "Coleta Mensal:", value: "680 ton" },
        { label: "Cooperativas:", value: "6" },
      ],
    },
  ];

  const visibleRegions =
    selectedRegion === "todas"
      ? regions
      : regions.filter((r) => r.key === selectedRegion);

  return (
    <section
      id="regioes"
      className="regions-section"
      aria-labelledby="regions-title"
    >
      <div className="section-container">
        <h2 id="regions-title" className="section-title">
          Regiões de Atuação
        </h2>

        {/* FILTROS */}
        <div className="regions-filter" role="group" aria-label="Filtrar regiões">
          {[
            { key: "todas", label: "Todas as Regiões" },
            { key: "norte", label: "Zona Norte" },
            { key: "sul", label: "Zona Sul" },
            { key: "leste", label: "Zona Leste" },
            { key: "oeste", label: "Zona Oeste" },
            { key: "centro", label: "Centro" },
          ].map((btn) => (
            <button
              key={btn.key}
              className={`filter-btn ${selectedRegion === btn.key ? "active" : ""}`}
              aria-pressed={selectedRegion === btn.key}
              onClick={() => setSelectedRegion(btn.key)}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* GRID DAS REGIÕES */}
        <div className="regions-grid">
          {visibleRegions.map((region) => (
            <article className="region-card" key={region.key}>
              <h3>{region.title}</h3>
              <p>{region.text}</p>

              <div className="region-stats">
                {region.stats.map((item, index) => (
                  <div className="stat-item" key={index}>
                    <span className="stat-label">{item.label}</span>
                    <span className="stat-value">{item.value}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

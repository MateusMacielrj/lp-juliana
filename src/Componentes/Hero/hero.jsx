import ImgAlimentacao from "../../assets/imagens/alimentacao.png"

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h2>Transforme sua saúde através da alimentação</h2>
          <p>
            Nutricionista especializada em emagrecimento saudável, reeducação alimentar e melhoria da qualidade de vida.
          </p>
          <button className="cta-button">Agende sua consulta nutricional</button>
        </div>
        <div className="hero-image">
         <img src={ImgAlimentacao} alt="Consulta nutricional" />
        </div>
      </div>
    </section>
  )
}

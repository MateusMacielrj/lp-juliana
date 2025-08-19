import ImgSaudavel from "../../assets/imagens/emagrecimento- saudavel.png"
import ImgReducao from "../../assets/imagens/reducao-alimentar.png"
import ImgEsportiva from "../../assets/imagens/nutricao-esportiva.png"

export default function Services() {
  return (
    <section id="servicos" className="services">
      <div className="container">
        <h2>Nossos Serviços</h2>
        <div className="services-grid">
          <div className="service-card">
           <img src={ImgSaudavel}alt="Emagrecimento Saudável" />
            <h3>Emagrecimento Saudável</h3>
            <p>Planos alimentares personalizados para perda de peso de forma sustentável e saudável.</p>
          </div>
          <div className="service-card">
           <img src={ImgReducao} alt="Reeducação Alimentar" />
            <h3>Reeducação Alimentar</h3>
            <p>Mudança de hábitos alimentares para uma vida mais saudável e equilibrada.</p>
          </div>
          <div className="service-card">
            <img src={ImgEsportiva} alt="Nutrição Esportiva" />
            <h3>Nutrição Esportiva</h3>
            <p>Orientação nutricional especializada para atletas e praticantes de atividade física.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

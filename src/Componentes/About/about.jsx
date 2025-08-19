
import ImgPerfil from "../../assets/imagens/perfil-juliana.png"

export default function About() {
  return (
    <section id="sobre" className="about">
      <div className="container">
        <h2>Sobre Juliana</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Nutricionista formada com mais de 8 anos de experiência, especializada em emagrecimento saudável,
              reeducação alimentar e tratamento de distúrbios alimentares.
            </p>
            <p>
              Minha missão é ajudar você a conquistar seus objetivos de saúde através de uma alimentação equilibrada e
              sustentável, respeitando suas preferências e estilo de vida.
            </p>
          </div>
          <div className="about-image">
             <img src={ImgPerfil} alt="Juliana - Nutricionista" />
          </div>
        </div>
      </div>
    </section>
  )
}

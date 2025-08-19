import ImgAntesdepois from "../../assets/imagens/antesdepois.png"

export default function BeforeAfter() {
  return (
    <section id="antes-depois" className="before-after">
      <div className="container">
        <h2>Transformações</h2>
        <div className="before-after-grid">
          <div className="before-after-item">
            <h3>Emagrecimento - 15kg em 6 meses</h3>
            <div className="comparison">
              <div className="before">
               <img src={ImgAntesdepois} alt="Antes do emagrecimento" />
                <span className="label">Antes</span>
              </div>
              <div className="after">
               <img src={ImgAntesdepois} alt="Depois do emagrecimento" />
                <span className="label">Depois</span>
              </div>
            </div>
          </div>

          <div className="before-after-item">
            <h3>Ganho de Massa Muscular</h3>
            <div className="comparison">
              <div className="before">
                <img src={ImgAntesdepois} alt="Antes do ganho de massa" />
                <span className="label">Antes</span>
              </div>
              <div className="after">
                <img src={ImgAntesdepois} alt="Depois do ganho de massa" />
                <span className="label">Depois</span>
              </div>
            </div>
          </div>

          <div className="before-after-item">
            <h3>Reeducação Alimentar</h3>
            <div className="comparison">
              <div className="before">
                <img src={ImgAntesdepois} />
                <span className="label">Antes</span>
              </div>
              <div className="after">
                <img src={ImgAntesdepois} alt="Depois da reeducação" />
                <span className="label">Depois</span>
              </div>
            </div>
          </div>

          <div className="before-after-item">
            <h3>Nutrição Infantil - Melhora na Alimentação</h3>
            <div className="comparison">
              <div className="before">
                <img src={ImgAntesdepois} alt="Antes da nutrição infantil" />
                <span className="label">Antes</span>
              </div>
              <div className="after">
               <img src={ImgAntesdepois} alt="Depois da nutrição infantil" />
                <span className="label">Depois</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

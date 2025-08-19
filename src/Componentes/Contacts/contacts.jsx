import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react"


export default function Contact() {
  return (
    <section id="contato" className="contact">
      <div className="container">
        <h2>Entre em Contato</h2>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <MapPin className="icon" />
              <div>
                <h4>Localização</h4>
                <p>
                  Rua das Flores, 123 - Centro
                  <br />
                  São Paulo, SP - 01234-567
                </p>
              </div>
            </div>
            <div className="contact-item">
              <Phone className="icon" />
              <div>
                <h4>Telefone</h4>
                <p>(11) 99999-9999</p>
              </div>
            </div>
            <div className="contact-item">
              <Mail className="icon" />
              <div>
                <h4>E-mail</h4>
                <p className="email">contato@juliananutricionista.com.br</p>
              </div>
            </div>

            <div className="social-media">
              <h4>Siga-nos nas redes sociais</h4>
              <div className="social-links">
                <a href="#" className="social-link">
                  <Instagram className="social-icon" />
                </a>
                <a href="#" className="social-link">
                  <Facebook className="social-icon" />
                </a>
                <a href="#" className="social-link">
                  <Twitter className="social-icon" />
                </a>
              </div>
            </div>
          </div>

          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6333824!3d-23.5505199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sS%C3%A3o%20Paulo%2C%20SP!5e0!3m2!1spt!2sbr!4v1234567890"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização do consultório"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

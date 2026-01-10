import './App.css'

function App() {
  return (
    <>
      {/* Top Header - Black */}
      <div className="top-header">
        <div className="top-header-content">
          <div className="top-links">

            <a href="#" className="top-link">
              <img
                src="https://cdn.buttercms.com/m3zjj1XQTbucT5d4GfDZ"
                alt="lifemiles"
                className="top-icon"
              />
              lifemiles.com
            </a>
            <span>|</span>
            <a href="#" className="top-link">
              <img
                src="https://cdn.buttercms.com/wSDfSY1aRRmxCqHzaeag"
                alt="ayuda"
                className="top-icon"
              />
              Centro de ayuda
            </a>
            <span>|</span>
            <a href="#" className="top-link">
              <img
                src="https://cdn.buttercms.com/7XmxRcvxSyutTtADkaF4"
                alt="idioma"
                className="top-icon"
              />
              ES
            </a>
            <span>|</span>
            <a href="#" className="top-link">
              <img
                src="https://cdn.buttercms.com/vJ26uYAeTTG2t2Nra5A6"
                alt="pais"
                className="top-icon"
              />
              Colombia
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="header">
        <div className="header-content">
          <div className="logo">
            <img src="https://cdn.buttercms.com/4V0FwDUuSJqNbz38oWCq" alt="" />
          </div>
          <nav className="nav">
            <a href="#" className="nav-link">Acumula millas</a>
            <a href="#" className="nav-link">Usa millas</a>
            <a href="#" className="nav-link">Hoteles y Aliados</a>
            <a href="#" className="nav-link">Promociones</a>
            <a href="#" className="nav-link">Programa elite</a>
          </nav>
          <button className="login-btn">Inicia sesión</button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-container">

          {/* Categories */}
          <div className="categories">
            <button className="category-btn active">
              <img src="https://cdn.buttercms.com/RSowcwCFRNyuHeeS4IbC" alt="" />
              <span className="category-text">Vuelos</span>
            </button>
            <button className="category-btn">
              <img src="https://cdn.buttercms.com/XvIrcT7S1WrdKv2t3gMA" alt="" />
              <span className="category-text">Hoteles</span>
            </button>
            <button className="category-btn">
              <img src="https://cdn.buttercms.com/XvIrcT7S1WrdKv2t3gMA" alt="" />
              <span className="category-text">Autos</span>
            </button>
            <button className="category-btn">
              <img src="https://cdn.buttercms.com/dKBioHYoSDMb0w6O9Nhb" alt="" />
              <span className="category-text">Cruceros</span>
            </button>
            <button className="category-btn">
              <img src="https://cdn.buttercms.com/JHIPfIMQeCsZIG39yRMg" alt="" />
              <span className="category-text">Experiencias</span>
            </button>
          </div>


          {/* Main Content */}
          <div className="hero-content">

            {/* Búsqueda Inteligente */}
            <div className="search-top-row">
              <div className="search-intelligent">
                <select className="intelligent-select">
                  <option>Búsqueda Inteligente</option>
                </select>

              </div>

              {/* Promo / Miles Care */}
              <div className="promo-section">

                <div className="promo-card">
                  <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/Others/logoMilesCare.png" alt="" />
                  <p>Ahora puedes proteger tus viajes desde US$ 2.89</p>

                </div>
              </div>
            </div>


            {/* Second Row: Trip Options */}
            <div className="trip-options-container">
              <div className="trip-options">
                <label className="trip-option">
                  <input type="radio" name="trip" />
                  <span>Ida</span>
                </label>
                <label className="trip-option">
                  <input type="radio" name="trip" defaultChecked />
                  <span>Ida y regreso</span>
                </label>
                <label className="trip-option">
                  <input type="radio" name="trip" />
                  <span>Múltiples ciudades</span>
                </label>
              </div>
            </div>

            {/* Third Row: Search Form */}
            <div className="search-section">
              <form className="search-form">
                <div className="form-row-main">
                  <div className="form-group">
                    <label>Origen</label>
                    <input type="text" placeholder="Aeropuerto" />
                  </div>
                  <div className="form-group">
                    <label>Destino</label>
                    <input type="text" placeholder="Aeropuerto" />
                  </div>
                  <div className="form-group">
                    <label>Fechas</label>
                    <input type="text" placeholder="Fechas ida y vuelta" />
                  </div>
                  <div className="form-group">
                    <label>Pasajeros y cabina</label>
                    <button type="button" className="passenger-btn">1 Adulto o niño, Económica</button>
                  </div>
                  <div className="form-group form-group-search">
                    <button type="submit" className="btn-search">
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="bottom-info">
          <img
            width="145"
            height="22"
            alt="avianca logo"
            src="https://d296xu67oj0g2g.cloudfront.net/website_assets/public/images/fly/avianca-white.svg"
          />
          <img
            width="145"
            height="22"
            alt="star alliance logo"
            src="https://d296xu67oj0g2g.cloudfront.net/website_assets/public/images/fly/star-alliance-white.svg"
          />
        </div>
      </div>

      {/* Otros Servicios */}
      <div className="otros-servicios">
        <div className="otros-servicios-container">
          <h2>Otros servicios</h2>

          <div className="servicios-grid">

            <div className="servicio-card">
              <div className="servicio-imagen miles-care-img">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/TRAVEL/TravelMilesCare.png" alt="" />
              </div>
              <h3>Miles care</h3>
              <p>Ahora puedes proteger tus viajes desde US$2.89.</p>
              <a href="#" className="servicio-link">¡Conoce más aquí!</a>
            </div>

            <div className="servicio-card">
              <div className="servicio-imagen salas-vip-img">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/TRAVEL/TravelUpgrades.png" alt="" />
              </div>
              <h3>Salas VIP</h3>
              <p>Accede a nuestras Salas VIP comprando tu entrada con dinero o millas.</p>
              <a href="#" className="servicio-link">Más información</a>
            </div>

            <div className="servicio-card">
              <div className="servicio-imagen millas-img">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/TRAVEL/TravelMissingMiles.png" alt="" />
              </div>
              <h3>Millas pendientes</h3>
              <p>Solicita millas por vuelos anteriores elegibles.</p>
              <a href="#" className="servicio-link">Solicitar</a>
            </div>

            <div className="servicio-card">
              <div className="servicio-imagen reembolso-img">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/TRAVEL/airRefund.png" alt="" />
              </div>
              <h3>Reembolso con millas</h3>
              <p>Si hiciste una compra con millas y necesitas un reembolso.</p>
              <a href="#" className="servicio-link">Solicitar</a>
            </div>

          </div>
        </div>
      </div>

      {/* Aliados Aéreos */}
      <div className="aliados">
        <div className="aliados-container">

          {/* Left info */}
          <div className="aliados-info">
            <h2>Aliados aéreos</h2>

            <img
              className="star-logo"
              src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20-%20STAR%20ALLIANCE%20PAGE/StarAlliance_B_1.png"
              alt="Star Alliance"
            />

            <p>
              Avianca ha sido una aerolínea miembro de Star Alliance desde junio de 2012.
              A través de Star Alliance, los socios de LifeMiles pueden acumular y redimir
              millas en más de 25 aerolíneas alrededor del mundo
              Avianca ha sido una aerolínea miembro de Star Alliance¹ desde junio de 2012. A través de Star Alliance, los socios de LifeMiles pueden acumular y redimir millas en vuelos de las aerolíneas asociadas en más de 1,250 destinos en todo el mundo. Las millas ganadas con aerolíneas miembro de Star Alliance generalmente contribuyen a tu estatus LifeMiles Élite. Ver detalles de tarifas²
              <br />
              <br />
              1. Las aerolíneas que pertenecen a Star Alliance pueden cambiar en cualquier momento, los acuerdos pueden variar con cada una de ellas, así como la fecha del acuerdo de cada aerolínea con Avianca. Cada aliado de acumulación se reserva el derecho de aceptar solicitudes de acumulación retroactiva, así como el tiempo de recepción de las mismas
              2. No todas las tarifas de las aerolíneas son elegibles para acumular millas. Revisa detalles de cada aerolínea.
            </p>
          </div>

          {/* Right logos */}
          <div className="aliados-logos">
            <div className="logos-grid">
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/300px_(1).png" alt="Aegean Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/AirCanada.png" alt="Air Canada" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/AirChina.png" alt="Air China" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/300px_(2).png" alt="Air India" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/NewZealand.png" alt="Air New Zealand" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/Ana.png" alt="ANA" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/300px_(3).png" alt="Asiana Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/Austrian.png" alt="Austrian Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/avianca-1-4_1.png" alt="Avianca" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/300px_(4).png" alt="Brussels Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/CopaAirlines.png" alt="Copa Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/CroatiaAirlines.png" alt="Croatia Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/EgytAir.png" alt="EgyptAir" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/EthiopianAirlines.png" alt="Ethiopian Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/EvaAir.png" alt="EVA Air" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/LotPolish.png" alt="LOT Polish Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/Lufthansa_w.png" alt="Lufthansa" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/Shenzhen.png" alt="Shenzhen Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/Singapore.png" alt="Singapore Airlines" />
              </div>
              <div className="logo-item">
                <img src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/African.png" alt="South African Airways" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aliados adicionales */}
      <div className="aliados-extra">
        <h3 className="aliados-extra-title">
          GANA O REDIME LIFEMILES EN VUELOS ELEGIBLES EN OTRAS AEROLÍNEAS ALIADAS
        </h3>

        <div className="aliados-extra-grid">

          {/* GOL */}
          <div className="aliado-card">
            <img
              src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/Gol.png"
              alt="GOL"
              className="aliado-logo"
            />

            <ul>
              <li>Vuelos: dentro de Brasil, Sudamérica, Estados Unidos, México y el Caribe</li>
              <li>Las millas acumuladas en vuelos con GOL cuentan para tu estatus LifeMiles Elite</li>
              <li>Asegúrate de brindar tu número LifeMiles para acumular millas</li>
            </ul>
          </div>

          {/* Iberia */}
          <div className="aliado-card">
            <img
              src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/FLY/LOGOS%20AEROLINEAS%20PNG/Iberia.png"
              alt="Iberia"
              className="aliado-logo"
            />

            <ul>
              <li>Vuelos: dentro de España, Centroamérica y entre España y América</li>
              <li>Las millas acumuladas en vuelos de Iberia no califican para estatus Elite</li>
              <li>Asegúrate de brindar tu número LifeMiles para acumular millas</li>
            </ul>
          </div>

          {/* Clic */}
          <div className="aliado-card">
            <img
              src="https://d296xu67oj0g2g.cloudfront.net/lm_cms/images/CMS/VARIOS/LOGO_AIRLINES.png"
              alt="Clic"
              className="aliado-logo clic-logo"
            />

            <ul>
              <li>Vuelos regionales en Colombia vendidos por Avianca y operados por Clic*</li>
              <li>Las millas acumuladas en vuelos de Clic* son calificables para estatus Elite</li>
              <li>Asegúrate de brindar tu número LifeMiles al momento de la compra</li>
            </ul>

            <span className="nota">*Código compartido</span>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-app">
            <p>Descarga nuestra app</p>
            <div className="footer-stores">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
              />
              <img
                src="https://play.google.com/intl/en_us/badges/images/generic/es_badge_web_generic.png"
                alt="Google Play"
              />
            </div>
          </div>

          <div className="footer-social">
            <p>Síguenos</p>
            <div className="social-icons">
              <span></span>
              <span>◎</span>
              <span>in</span>
              <span>▶</span>
              <span>f</span>
            </div>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <h4>Descubre y compra</h4>
            <ul>
              <li>Vuelos baratos</li>
              <li>Vuela con millas</li>
              <li>Reserva hoteles</li>
              <li>Renta autos</li>
              <li>Reserva cruceros</li>
            </ul>
          </div>

          <div>
            <h4>Sobre nosotros</h4>
            <ul>
              <li>Descubre Lifemiles</li>
              <li>Programa elite avianca</li>
              <li>Comercios aliados</li>
              <li>Conviértete en aliado</li>
              <li>Lifemiles empresas</li>
            </ul>
          </div>

          <div>
            <h4>Enlaces rápidos</h4>
            <ul>
              <li>Suscríbete a Lifemiles plus</li>
              <li>Tarjeta de crédito Lifemiles</li>
              <li>Reclama millas</li>
              <li>Reactiva millas</li>
              <li>Compra millas</li>
            </ul>
          </div>

          <div>
            <h4>Atención al cliente</h4>
            <ul>
              <li>Términos y condiciones</li>
              <li>Política de privacidad</li>
              <li>Centro de ayuda</li>
              <li>Contáctanos</li>
              <li>Déjanos tu opinión</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright © lifemiles 2025</span>
          <span className="star-alliance">STAR ALLIANCE ✦</span>
        </div>
      </footer>

    </>


  )
}



export default App

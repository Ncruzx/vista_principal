import './App.css'

function App() {
  return (
    <>
      {/* Top Header - Black */}
      <div className="top-header">
        <div className="top-header-content">
          <div className="top-links">
            <a href="#">lifemiles.com</a>
            <span>|</span>
            <a href="#">Centro de ayuda</a>
            <span>|</span>
            <a href="#">ES</a>
            <span>|</span>
            <a href="#">Colombia</a>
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

            {/* Search Section */}
            <div className="search-section">

              {/* Trip Options */}
              <div className="search-type-container">
                <div className="trip-options">
                  <label className="trip-option">
                    <input type="radio" name="trip" />
                    <span>Ida</span>
                  </label>
                  <label className="trip-option">
                    <input type="radio" name="trip" />
                    <span>Ida y regreso</span>
                  </label>
                  <label className="trip-option">
                    <input type="radio" name="trip" />
                    <span>Múltiples ciudades</span>
                  </label>
                </div>
              </div>

              {/* Search Form */}
              <form className="search-form">

                <div className="form-row">
                  <div className="form-group">
                    <label>Origen</label>
                    <input type="text" placeholder="Código o ciudad (ej: BOG)" />
                  </div>
                  <div className="form-group">
                    <label>Destino</label>
                    <input type="text" placeholder="Código o ciudad (ej: MIA)" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Fecha de salida</label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>Fecha de regreso</label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>Pasajeros</label>
                    <button type="button" className="passenger-btn">1 Adulto, Económica</button>
                  </div>
                </div>

                <div className="form-row">
                  <button type="submit" className="btn-search">Buscar</button>
                </div>

              </form>

              {/* Checkboxes */}
              <div className="search-options">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Mostrar vuelos con paradas</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Precios flexibles</span>
                </label>
              </div>

            </div>

            {/* Promo Section */}
            <div className="promo-section">
              <div className="promo-card">
                <h3>Miles Care</h3>
                <p>Protege tu viaje desde US$ 2.89</p>
                <a href="#" className="promo-link">Más información →</a>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Info */}
        <div className="bottom-info">
          <span>Avianca</span>
          <span className="separator">•</span>
          <span>Star Alliance ✦</span>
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
    </>
  )
}

export default App

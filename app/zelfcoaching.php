<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Zelfcoaching Pakketten - Sterk aan het Werk App</title>
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="app.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <style>
    .package-section {
      padding: 20px 0;
    }
    
    .packages {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-top: 20px;
    }
    
    .package-card {
      background-color: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      position: relative;
    }
    
    .package-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 25px rgba(0,0,0,0.15);
    }
    
    .package-header {
      padding: 20px 15px;
      text-align: center;
      color: white;
    }
    
    .essential .package-header {
      background: linear-gradient(135deg, #2196F3, #1976D2);
    }
    
    .gold .package-header {
      background: linear-gradient(135deg, #FFA000, #FF8F00);
    }
    
    .elite .package-header {
      background: linear-gradient(135deg, #D4AF37, #C19A25);
    }
    
    .personal .package-header {
      background: linear-gradient(135deg, #9C27B0, #8A2BE2);
    }
    
    .package-content {
      padding: 20px;
    }
    
    .feature-list {
      margin-bottom: 15px;
    }
    
    .feature-item {
      display: flex;
      align-items: center;
      margin-bottom: 12px;
    }
    
    .feature-icon {
      margin-right: 10px;
      color: #4CAF50;
      font-weight: bold;
      font-size: 18px;
    }
    
    .price-section {
      padding: 20px;
      border-top: 1px solid #eee;
      text-align: center;
    }
    
    .price {
      font-size: 1.8rem;
      font-weight: bold;
      color: #333;
    }
    
    .price-note {
      font-size: 0.8rem;
      color: #666;
      margin-bottom: 15px;
    }
    
    .most-popular {
      display: inline-block;
      background-color: #8A2BE2;
      color: white;
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 0.8rem;
      margin-top: 5px;
      font-weight: bold;
      box-shadow: 0 3px 8px rgba(138,43,226,0.3);
    }
    
    .preference-question {
      background-color: white;
      border-radius: 12px;
      padding: 25px;
      margin-bottom: 30px;
      text-align: center;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
    }
    
    .preference-question h2 {
      margin-bottom: 15px;
      font-size: 1.4rem;
    }
    
    .preference-buttons {
      display: flex;
      justify-content: center;
      gap: 15px;
      margin-top: 20px;
    }
    
    .preference-button {
      padding: 12px 25px;
      border-radius: 25px;
      border: none;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s;
    }
    
    .pref-self {
      background-color: #f0f0f0;
      color: #333;
    }
    
    .pref-self:hover {
      background-color: #e0e0e0;
    }
    
    .pref-coach {
      background-color: #8A2BE2;
      color: white;
      box-shadow: 0 3px 8px rgba(138,43,226,0.3);
    }
    
    .pref-coach:hover {
      background-color: #7B1FA2;
      transform: translateY(-2px);
    }
    
    .personal-highlight {
      display: none;
      margin-bottom: 30px;
    }
    
    .benefit-tag {
      display: inline-block;
      background-color: #f0f9ff;
      color: #2196F3;
      padding: 4px 10px;
      border-radius: 12px;
      font-size: 0.75rem;
      margin-top: 8px;
      font-weight: 600;
    }
    
    .value-prop {
      position: absolute;
      top: 10px;
      right: 10px;
      background-color: #FF5722;
      color: white;
      font-size: 0.75rem;
      padding: 3px 8px;
      border-radius: 12px;
      font-weight: bold;
      transform: rotate(5deg);
    }

    /* New styles for the info banner */
    .info-banner {
      background: linear-gradient(135deg, #8A2BE2, #7B1FA2);
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      box-shadow: 0 4px 12px rgba(138, 43, 226, 0.2);
    }

    .info-banner i {
      font-size: 24px;
      margin-right: 15px;
    }

    .benefit-card {
      background-color: #f9f9f9;
      border-radius: 10px;
      padding: 20px;
      margin-bottom: 25px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    }

    .benefit-title {
      display: flex;
      align-items: center;
      margin-bottom: 15px;
    }

    .benefit-title i {
      font-size: 24px;
      margin-right: 10px;
      color: #8A2BE2;
    }

    .benefit-title h3 {
      font-size: 1.2rem;
      margin: 0;
      color: #333;
    }

    .benefit-list {
      margin-left: 35px;
    }

    .benefit-list li {
      margin-bottom: 8px;
      position: relative;
    }

    .benefit-list li:before {
      content: "";
      position: absolute;
      left: -15px;
      top: 8px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: #8A2BE2;
    }

    .premium-comparison {
      display: grid;
      grid-template-columns: 1fr;
      gap: 15px;
      margin-bottom: 30px;
    }

    @media (min-width: 768px) {
      .premium-comparison {
        grid-template-columns: 1fr 1fr;
      }
      
      .packages {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 992px) {
      .packages {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .cta-button {
      display: inline-block;
      background-color: #8A2BE2;
      color: white;
      padding: 12px 25px;
      border-radius: 25px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s;
      box-shadow: 0 4px 12px rgba(138, 43, 226, 0.2);
    }

    .cta-button:hover {
      background-color: #7B1FA2;
      transform: translateY(-3px);
      box-shadow: 0 6px 15px rgba(138, 43, 226, 0.3);
    }
    
    /* Tips connection banner */
    .tips-connection {
      background-color: white;
      border-radius: 12px;
      padding: 20px 25px;
      margin: 0 0 30px 0;
      display: flex;
      align-items: center;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
      position: relative;
      overflow: hidden;
      border-left: 5px solid #8A2BE2;
    }
    
    .tips-connection-icon {
      background-color: #f0f0ff;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20px;
      flex-shrink: 0;
    }
    
    .tips-connection-icon i {
      font-size: 24px;
      color: #8A2BE2;
    }
    
    .tips-connection-content {
      flex: 1;
    }
    
    .tips-connection-content h3 {
      font-size: 1.2rem;
      margin: 0 0 8px 0;
      color: #333;
    }
    
    .tips-connection-content p {
      color: #666;
      margin: 0;
      font-size: 0.95rem;
    }
    
    .tips-connection::after {
      content: "";
      position: absolute;
      right: -30px;
      bottom: -30px;
      width: 120px;
      height: 120px;
      background-color: rgba(138, 43, 226, 0.05);
      border-radius: 50%;
      z-index: 0;
    }

    /* Coach photo styles */
    .coach-photo {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid white;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }

    .app-hero {
      position: relative;
      padding-right: 100px;
    }

    .hero-photo-container {
      position: absolute;
      top: -15px;
      right: 0;
      z-index: 1;
    }

    .intro-with-photo {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 25px;
    }

    .intro-text {
      flex: 1;
    }

    .intro-photo-container {
      width: 60px;
      height: 60px;
      flex-shrink: 0;
      margin-top: -30px;
    }

    /* Service funnels */
    .services-funnel {
      background-color: white;
      border-radius: 12px;
      padding: 25px;
      margin: 30px 0;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
    }

    .services-funnel h2 {
      text-align: center;
      margin-bottom: 25px;
      font-size: 1.5rem;
      color: #333;
      position: relative;
      padding-bottom: 10px;
    }

    .services-funnel h2:after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 50px;
      height: 3px;
      background-color: #8A2BE2;
      border-radius: 3px;
    }

    .service-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    @media (min-width: 768px) {
      .service-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .service-card {
      background-color: #f9f9f9;
      border-radius: 10px;
      padding: 20px;
      transition: all 0.3s;
      border-left: 4px solid transparent;
    }

    .service-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.08);
      border-left-color: #8A2BE2;
    }

    .service-icon {
      width: 50px;
      height: 50px;
      background-color: #f0f0ff;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 15px;
    }

    .service-icon i {
      font-size: 24px;
      color: #8A2BE2;
    }

    .service-card h3 {
      margin: 0 0 10px 0;
      font-size: 1.1rem;
      color: #333;
    }

    .service-card p {
      color: #666;
      font-size: 0.9rem;
      margin: 0 0 15px 0;
    }

    .service-cta {
      display: inline-flex;
      align-items: center;
      color: #8A2BE2;
      font-weight: 600;
      font-size: 0.9rem;
      text-decoration: none;
      transition: all 0.2s;
    }

    .service-cta:hover {
      color: #7B1FA2;
    }

    .service-cta i {
      margin-left: 5px;
      font-size: 14px;
    }

    .header-overflow {
      position: relative;
    }

    .header-photo {
      position: absolute;
      top: -40px;
      right: 20px;
      width: 100px;
      height: 100px;
      border-radius: 50%;
      border: 4px solid white;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      z-index: 10;
      object-fit: cover;
    }
  </style>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      const selfBtn = document.getElementById('self-preference');
      const coachBtn = document.getElementById('coach-preference');
      const personalHighlight = document.getElementById('personal-highlight');
      const packagesSection = document.getElementById('packages-section');
      
      coachBtn.addEventListener('click', function() {
        personalHighlight.style.display = 'block';
        document.getElementById('coaching-package').scrollIntoView({behavior: 'smooth'});
      });
      
      selfBtn.addEventListener('click', function() {
        personalHighlight.style.display = 'none';
        packagesSection.scrollIntoView({behavior: 'smooth'});
      });

      // Check if coming from tips page
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('from') && urlParams.get('from') === 'tips') {
        document.getElementById('tips-connection-banner').style.display = 'flex';
        packagesSection.scrollIntoView({behavior: 'smooth'});
      }
    });
  </script>
</head>
<body>
  <div class="app-container">
    <header class="app-header header-overflow">
      <div class="logo">
        <img src="../images/logo.png" alt="Sterk aan het Werk Logo">
      </div>
      <img src="../photos/coach-portrait.jpg" alt="Coach Portrait" class="header-photo">
    </header>
    
    <div class="app-content">
      <div class="app-hero">
        <div class="hero-photo-container">
          <img src="../photos/coach-portrait.jpg" alt="Coach Portrait" class="coach-photo">
        </div>
        <h1>Zelfcoaching Pakketten</h1>
        <p>Boost je carrière met professionele ondersteuning die bij jou past</p>
      </div>

      <div class="intro-with-photo">
        <div class="intro-text">
          <p>Ontdek hoe je met de juiste begeleiding en tools je carrière naar een hoger niveau kunt tillen. Onze zelfcoaching pakketten bieden alle instrumenten die je nodig hebt om professioneel te groeien.</p>
        </div>
        <div class="intro-photo-container">
          <img src="../photos/coach-portrait.jpg" alt="Coach Portrait" class="coach-photo" style="width: 60px; height: 60px;">
        </div>
      </div>

      <div id="tips-connection-banner" class="tips-connection" style="display: none;">
        <div class="tips-connection-icon">
          <i class="fas fa-arrow-right"></i>
        </div>
        <div class="tips-connection-content">
          <h3>Premium Carrièretips Ontgrendelen</h3>
          <p>Je bent hier via onze Premium Carrièretips pagina. Hieronder vind je verschillende premium pakketten die je toegang geven tot exclusieve content en persoonlijke begeleiding voor jouw professionele groei.</p>
        </div>
      </div>
      
      <div class="preference-question">
        <h2>Hoe wil je werken aan jouw professionele groei?</h2>
        <p>We hebben verschillende opties die passen bij jouw behoeften en leerstijl</p>
        
        <div class="preference-buttons">
          <button id="self-preference" class="preference-button pref-self">Zelfstandig werken</button>
          <button id="coach-preference" class="preference-button pref-coach">Met persoonlijke coaching</button>
        </div>
      </div>

      <div class="benefit-card">
        <div class="benefit-title">
          <i class="fas fa-rocket"></i>
          <h3>Waarom kiezen voor onze Premium Pakketten?</h3>
        </div>
        <div class="premium-comparison">
          <div>
            <h4>Gratis Tips</h4>
            <ul class="benefit-list">
              <li>Basis carrièretips</li>
              <li>Algemene adviezen</li>
              <li>Toegang tot openbare content</li>
            </ul>
          </div>
          <div>
            <h4>Premium Toegang</h4>
            <ul class="benefit-list">
              <li>Diepgaande, praktische content</li>
              <li>Downloadbare templates en tools</li>
              <li>Persoonlijk ontwikkelplan</li>
              <li>Stap-voor-stap oefeningen</li>
              <li>Concrete groeistrategieën</li>
            </ul>
          </div>
        </div>
        <div class="info-banner">
          <i class="fas fa-lightbulb"></i>
          <div>
            <strong>Jong Professionals Tip:</strong> Investeren in jezelf is de snelste weg naar carrièregroei. 87% van succesvolle professionals onder de 35 jaar geeft aan dat zelfontwikkeling cruciaal was voor hun carrièresprongen.
          </div>
        </div>
      </div>
      
      <div id="personal-highlight" class="personal-highlight">
        <div class="package-card personal">
          <div class="package-header">
            <h3>Persoonlijke Coaching</h3>
            <span class="most-popular">MEEST EFFECTIEF</span>
          </div>
          <div class="package-content">
            <p><strong>Perfect voor professionals die snelle resultaten willen en persoonlijke begeleiding op prijs stellen.</strong></p>
            <div class="feature-list">
              <div class="feature-item">
                <span class="feature-icon">✓</span>
                <span>10 one-on-one coaching sessies (1 uur)</span>
              </div>
              <div class="feature-item">
                <span class="feature-icon">✓</span>
                <span>Persoonlijk ontwikkelplan op maat van jouw carrièredoelen</span>
              </div>
              <div class="feature-item">
                <span class="feature-icon">✓</span>
                <span>Directe toegang tot alle premium materialen</span>
              </div>
              <div class="feature-item">
                <span class="feature-icon">✓</span>
                <span>Snelle reactie via WhatsApp tussen sessies</span>
              </div>
              <div class="feature-item">
                <span class="feature-icon">✓</span>
                <span>CV, LinkedIn & sollicitatie voorbereiding</span>
              </div>
            </div>
          </div>
          <div class="price-section">
            <div class="price">€1199</div>
            <div class="price-note">totaal excl. btw</div>
            <a href="contact.php?package=platinum&subject=Platinum%20Premium%20Toegang%20Aanvraag&message=Ik%20zou%20graag%20toegang%20willen%20tot%20Platinum%20Premium%20content%20(Persoonlijke%20Coaching).%20Kunt%20u%20mij%20deze%20toegang%20geven%3F" class="cta-button">Ontgrendel Platinum Premium</a>
          </div>
        </div>
      </div>
      
      <section class="package-section" id="pakketten">
        <h2>Beschikbare Premium Pakketten</h2>
        <p>Kies het pakket dat bij jouw ambities past en start vandaag nog met je professionele ontwikkeling.</p>
        
        <div id="packages-section" class="packages">
          <div class="package-card essential">
            <span class="value-prop">Best Deal!</span>
            <div class="package-header">
              <h3>Essential Premium</h3>
            </div>
            <div class="package-content">
              <p><strong>Ideaal als je op een laagdrempelige manier wilt oefenen met zelfcoaching</strong></p>
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Enkel toegang tot de fundamentele zelfcoachings-opdrachten</span>
                </div>
              </div>
            </div>
            <div class="price-section">
              <div class="price">€29</div>
              <div class="price-note">TOTAAL (incl BTW)</div>
              <a href="contact.php?package=essential&subject=Essential%20Premium%20Toegang%20Aanvraag&message=Ik%20zou%20graag%20toegang%20willen%20tot%20Essential%20Premium%20content.%20Kunt%20u%20mij%20deze%20toegang%20geven%3F" class="cta-button">Ontgrendel Essential Premium</a>
            </div>
          </div>
          
          <div class="package-card gold">
            <div class="package-header">
              <h3>Gold Premium</h3>
              <span class="most-popular">POPULAIR</span>
            </div>
            <div class="package-content">
              <p><strong>Perfecte ondersteuning voor hen die streven naar de meest optimale groei.</strong></p>
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Volledige toegang tot alle zelfcoachings-opdrachten (incl. carrière testen)</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Toegang tot uitgebreide handleidingen om jouw sollicitatie tot een succes te brengen.</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Toegang tot maandelijkse, online Q&A sessies waarin deelnemers vragen kunnen stellen.</span>
                </div>
              </div>
            </div>
            <div class="price-section">
              <div class="price">€149</div>
              <div class="price-note">TOTAAL (EXCL. BTW)</div>
              <a href="contact.php?package=gold&subject=Gold%20Premium%20Toegang%20Aanvraag&message=Ik%20zou%20graag%20toegang%20willen%20tot%20Gold%20Premium%20content.%20Kunt%20u%20mij%20deze%20toegang%20geven%3F" class="cta-button">Ontgrendel Gold Premium</a>
            </div>
          </div>
          
          <div class="package-card elite">
            <div class="package-header">
              <h3>Elite Premium</h3>
            </div>
            <div class="package-content">
              <p><strong>Speciaal ontworpen voor diegenen die streven naar het hoogste niveau in carrièreontwikkeling.</strong></p>
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Volledige toegang tot alle zelfcoachings-opdrachten (incl. carrière testen)</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Toegang tot uitgebreide handleidingen om jouw sollicitatie tot een succes te brengen.</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Toegang tot maandelijkse, online Q&A sessies waarin deelnemers vragen kunnen stellen.</span>
                </div>
                 <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Persoonlijke analyse en advies op basis van jouw assessment.</span>
                </div>
                 <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Review van CV en LinkedIn pagina en bijbehorende adviezen</span>
                </div>
              </div>
            </div>
            <div class="price-section">
              <div class="price">€499</div>
              <div class="price-note">TOTAAL (EXCL. BTW)</div>
              <a href="contact.php?package=elite&subject=Elite%20Premium%20Toegang%20Aanvraag&message=Ik%20zou%20graag%20toegang%20willen%20tot%20Elite%20Premium%20content.%20Kunt%20u%20mij%20deze%20toegang%20geven%3F" class="cta-button">Ontgrendel Elite Premium</a>
            </div>
          </div>
          
          <div id="coaching-package" class="package-card personal">
            <div class="package-header">
              <h3>Persoonlijke Coaching</h3>
              <span class="most-popular">MEEST GEKOZEN</span>
            </div>
            <div class="package-content">
              <p><strong>Maximaal resultaat met één-op-één begeleiding</strong></p>
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>10 one-on-one coaching sessies (1 uur)</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Persoonlijk ontwikkelplan op maat</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Directe toegang tot alle premium content</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Snelle reactie via WhatsApp tussen sessies</span>
                </div>
              </div>
              <span class="benefit-tag">Snelste weg naar succes</span>
            </div>
            <div class="price-section">
              <div class="price">€1199</div>
              <div class="price-note">totaal excl. btw</div>
              <a href="contact.php?package=platinum&subject=Platinum%20Premium%20Toegang%20Aanvraag&message=Ik%20zou%20graag%20toegang%20willen%20tot%20Platinum%20Premium%20content%20(Persoonlijke%20Coaching).%20Kunt%20u%20mij%20deze%20toegang%20geven%3F" class="cta-button">Ontgrendel Platinum Premium</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Service Funnel Section -->
      <div class="services-funnel">
        <h2>Meer Diensten om je Carrière te Versterken</h2>
        <div class="service-grid">
          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-chalkboard-teacher"></i>
            </div>
            <h3>Lesgeven & Public Speaking</h3>
            <p>Ervaren public speaker en trainer die professionele sessies verzorgt voor organisaties en onderwijs. Bereik uw doelgroep effectief met boeiende presentaties.</p>
            <a href="lesgeven.php" class="service-cta">
              Bekijk mogelijkheden <i class="fas fa-arrow-right"></i>
            </a>
          </div>
          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-users"></i>
            </div>
            <h3>Workshops & Groepstrainingen</h3>
            <p>Dynamische workshops en trainingen op maat voor uw team of organisatie. Ontwikkel specifieke vaardigheden in een interactieve leeromgeving.</p>
            <a href="diensten.php" class="service-cta">
              Ontdek workshops <i class="fas fa-arrow-right"></i>
            </a>
          </div>
          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-handshake"></i>
            </div>
            <h3>Consult voor Managers</h3>
            <p>Strategisch advies voor leidinggevenden die hun team effectiever willen aansturen. Krijg inzicht in leiderschapsstijlen en teamdynamiek.</p>
            <a href="diensten.php?service=consult" class="service-cta">
              Management advies <i class="fas fa-arrow-right"></i>
            </a>
          </div>
          <div class="service-card">
            <div class="service-icon">
              <i class="fas fa-building"></i>
            </div>
            <h3>Bedrijfstrainingen</h3>
            <p>Complete trainingsoplossingen voor bedrijven die willen investeren in hun medewerkers. Van communicatietraining tot leiderschapsontwikkeling.</p>
            <a href="diensten.php?service=bedrijf" class="service-cta">
              Voor directeuren <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
      
      <div class="app-cta">
        <h2>Nog vragen over onze pakketten?</h2>
        <p>Neem vrijblijvend contact met ons op voor meer informatie.</p>
        <a href="contact.php" class="cta-button">Neem contact op</a>
      </div>
    </div>
    
    <nav class="app-navigatie">
      <a href="index.php" class="nav-item">
        <img src="../images/icons/home.svg" alt="Home">
        <span>Home</span>
      </a>
      <a href="diensten.php" class="nav-item">
        <img src="../images/icons/diensten.svg" alt="Diensten">
        <span>Diensten</span>
      </a>
      <a href="afspraak.php" class="nav-item">
        <img src="../images/icons/afspraak.svg" alt="Afspraak">
        <span>Afspraak</span>
      </a>
      <a href="over.php" class="nav-item">
        <img src="../images/icons/over.svg" alt="Over">
        <span>Over</span>
      </a>
      <a href="portal.php" class="nav-item">
        <img src="../images/icons/portal.svg" alt="Portal">
        <span>Portal</span>
      </a>
    </nav>
  </div>
</body>
</html> 
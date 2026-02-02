<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Diensten - Sterk aan het Werk App</title>
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="app.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <style>
    .app-content {
      padding-bottom: 70px;
    }
    
    .section-title {
      text-align: center;
      margin-bottom: 30px;
      position: relative;
      padding-bottom: 15px;
    }
    
    .section-title:after {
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
    
    .service-hero {
      position: relative;
      background: linear-gradient(135deg, #9C27B0, #673AB7);
      color: white;
      border-radius: 12px;
      padding: 40px 30px;
      margin-bottom: 30px;
      overflow: hidden;
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
    
    .service-hero h1 {
      font-size: 1.8rem;
      margin-top: 0;
      margin-bottom: 10px;
    }
    
    .service-hero p {
      font-size: 1.1rem;
      max-width: 80%;
      margin-bottom: 20px;
      opacity: 0.9;
    }
    
    .hero-cta {
      display: inline-block;
      background-color: white;
      color: #8A2BE2;
      padding: 12px 25px;
      border-radius: 25px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.3s;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    
    .hero-cta:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 15px rgba(0,0,0,0.25);
    }
    
    .service-hero::before {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%);
      z-index: 0;
    }
    
    .hero-photo {
      position: absolute;
      top: 30px;
      right: 30px;
      width: 90px;
      height: 90px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
      z-index: 1;
      object-fit: cover;
    }
    
    .services-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-bottom: 40px;
    }
    
    @media (min-width: 768px) {
      .services-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    
    @media (min-width: 992px) {
      .services-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    
    .service-card {
      background-color: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
      transition: all 0.3s;
      border-top: 4px solid transparent;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    
    .service-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      border-top-color: #8A2BE2;
    }
    
    .service-icon {
      width: 60px;
      height: 60px;
      background-color: #f0f0ff;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 20px;
    }
    
    .service-icon i {
      font-size: 28px;
      color: #8A2BE2;
    }
    
    .service-card h3 {
      margin: 0 0 15px 0;
      font-size: 1.3rem;
      color: #333;
    }
    
    .service-card p {
      color: #666;
      font-size: 0.95rem;
      margin: 0 0 20px 0;
      flex-grow: 1;
    }
    
    .service-cta {
      display: inline-flex;
      align-items: center;
      color: #8A2BE2;
      font-weight: 600;
      font-size: 0.9rem;
      text-decoration: none;
      transition: all 0.2s;
      margin-top: auto;
    }
    
    .service-cta:hover {
      color: #7B1FA2;
    }
    
    .service-cta i {
      margin-left: 5px;
      font-size: 14px;
    }
    
    .premium-packages {
      background-color: white;
      border-radius: 12px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    }
    
    .packages-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-top: 25px;
    }
    
    @media (min-width: 768px) {
      .packages-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    
    .package-card {
      background-color: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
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
    
    .package-content {
      padding: 20px;
      flex-grow: 1;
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
    
    .testimonial-section {
      background-color: white;
      border-radius: 12px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    }
    
    .testimonial-card {
      padding: 20px;
      background-color: #f9f9f9;
      border-radius: 10px;
      margin-bottom: 20px;
      position: relative;
    }
    
    .testimonial-card::before {
      content: """;
      position: absolute;
      top: 0;
      left: 10px;
      font-size: 3rem;
      color: #8A2BE2;
      opacity: 0.2;
      line-height: 1;
    }
    
    .testimonial-content {
      position: relative;
      z-index: 1;
      padding-left: 15px;
    }
    
    .testimonial-author {
      display: flex;
      align-items: center;
      margin-top: 15px;
    }
    
    .author-photo {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      margin-right: 15px;
      object-fit: cover;
    }
    
    .author-name {
      font-weight: 600;
      font-size: 0.9rem;
      color: #333;
    }
    
    .author-title {
      font-size: 0.8rem;
      color: #666;
    }
    
    .director-section {
      background: linear-gradient(135deg, #f9f9f9, #f0f0ff);
      border-radius: 12px;
      padding: 30px;
      margin: 40px 0;
      border-left: 5px solid #8A2BE2;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    }
    
    .director-section h2 {
      margin-top: 0;
      color: #333;
      font-size: 1.4rem;
    }
    
    .director-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-top: 20px;
    }
    
    @media (min-width: 768px) {
      .director-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    
    .director-card {
      background-color: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    }
    
    .director-icon {
      display: flex;
      align-items: center;
      margin-bottom: 15px;
    }
    
    .director-icon i {
      font-size: 20px;
      color: #8A2BE2;
      margin-right: 10px;
    }
    
    .director-card h3 {
      font-size: 1.1rem;
      margin: 0 0 10px 0;
      color: #333;
    }
    
    .director-card p {
      color: #666;
      font-size: 0.9rem;
      margin: 0;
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
    
    .tips-connection {
      background-color: white;
      border-radius: 12px;
      padding: 25px;
      margin: 0 0 30px 0;
      display: flex;
      align-items: center;
      box-shadow: 0 8px 20px rgba(0,0,0,0.1);
      position: relative;
      overflow: hidden;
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
    
    .tips-icon {
      background-color: #f0f0ff;
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20px;
      flex-shrink: 0;
    }
    
    .tips-icon i {
      font-size: 28px;
      color: #8A2BE2;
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
      // Check if coming from tips page
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('from') && urlParams.get('from') === 'tips') {
        document.getElementById('premium-packages').scrollIntoView({behavior: 'smooth'});
      }
      
      // Check if specific service is selected
      if (urlParams.has('service')) {
        const service = urlParams.get('service');
        const element = document.getElementById(service + '-service');
        if (element) {
          element.scrollIntoView({behavior: 'smooth'});
        }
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
      <div class="service-hero">
        <img src="../photos/coach-portrait.jpg" alt="Coach Portrait" class="hero-photo">
        <h1>Professionele Diensten</h1>
        <p>Ontdek het volledige aanbod van diensten om je carrière en professionele ontwikkeling te ondersteunen</p>
        <a href="contact.php" class="hero-cta">Neem contact op</a>
      </div>
      
      <div class="tips-connection">
        <div class="tips-icon">
          <i class="fas fa-lightbulb"></i>
        </div>
        <div>
          <h2 style="margin-top: 0; font-size: 1.3rem;">Ontdek Onze Carrière Tips</h2>
          <p style="margin-bottom: 0;">Naast onze diensten bieden we ook waardevolle carrièretips. Bekijk onze <a href="../src/pages/Tips" style="color: #8A2BE2; font-weight: 600;">Tips pagina</a> voor handige carrière-adviezen en professionele groei strategieën.</p>
        </div>
      </div>
      
      <h2 class="section-title">Onze Diensten</h2>
      
      <div class="services-grid">
        <div class="service-card" id="coaching-service">
          <div class="service-icon">
            <i class="fas fa-comments"></i>
          </div>
          <h3>Persoonlijke Coaching</h3>
          <p>Eén-op-één begeleiding om je professionele doelen te bereiken, obstakels te overwinnen en je potentieel te maximaliseren. Coaching sessies worden afgestemd op jouw specifieke behoeften.</p>
          <a href="zelfcoaching.php" class="service-cta">
            Bekijk pakketten <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        
        <div class="service-card" id="workshop-service">
          <div class="service-icon">
            <i class="fas fa-users"></i>
          </div>
          <h3>Workshops & Trainingen</h3>
          <p>Interactieve workshops en trainingen voor groepen, gericht op specifieke vaardigheden zoals communicatie, leiderschap, presenteren of stressmanagement. Perfect voor teams en organisaties.</p>
          <a href="contact.php?service=workshop" class="service-cta">
            Meer informatie <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        
        <div class="service-card" id="speaking-service">
          <div class="service-icon">
            <i class="fas fa-chalkboard-teacher"></i>
          </div>
          <h3>Lesgeven & Presentaties</h3>
          <p>Professionele workshops, gastcolleges en keynote speeches voor organisaties, evenementen en onderwijsinstellingen over diverse thema's gerelateerd aan professionele ontwikkeling.</p>
          <a href="lesgeven.php" class="service-cta">
            Bekijk mogelijkheden <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        
        <div class="service-card" id="career-service">
          <div class="service-icon">
            <i class="fas fa-briefcase"></i>
          </div>
          <h3>Loopbaanbegeleiding</h3>
          <p>Complete begeleiding bij het bepalen van je carrièrepad, het maken van een carrièreswitch of het vinden van een nieuwe uitdaging die past bij jouw talenten en ambities.</p>
          <a href="contact.php?service=loopbaan" class="service-cta">
            Start traject <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        
        <div class="service-card" id="consult-service">
          <div class="service-icon">
            <i class="fas fa-handshake"></i>
          </div>
          <h3>Consultancy voor Managers</h3>
          <p>Strategisch advies voor leidinggevenden die hun team effectiever willen aansturen. Focus op leiderschap, teamdynamiek en prestatieverbetering in organisaties.</p>
          <a href="contact.php?service=consult" class="service-cta">
            Vraag adviesgesprek <i class="fas fa-arrow-right"></i>
          </a>
        </div>
        
        <div class="service-card" id="corporate-service">
          <div class="service-icon">
            <i class="fas fa-building"></i>
          </div>
          <h3>Bedrijfsprogramma's</h3>
          <p>Op maat gemaakte programma's voor organisaties die willen investeren in hun medewerkers. Inclusief assessment, training en coaching trajecten met focus op meetbare resultaten.</p>
          <a href="contact.php?service=bedrijf" class="service-cta">
            Voor directeuren <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
      
      <div class="director-section">
        <h2>Voor Directeuren en HR-managers</h2>
        <p>Wilt u het maximale uit uw team halen en investeren in de ontwikkeling van uw medewerkers? Onze diensten bieden:</p>
        
        <div class="director-grid">
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Verbeterde Werkprestaties</h3>
            </div>
            <p>Meetbare verbetering in productiviteit, efficiëntie en resultaatgerichtheid door gerichte ontwikkeling van professionele vaardigheden.</p>
          </div>
          
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Hoger Medewerkerstevredenheid</h3>
            </div>
            <p>Verhoogde betrokkenheid en loyaliteit van medewerkers door te investeren in hun persoonlijke en professionele groei.</p>
          </div>
          
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Flexibele Implementatie</h3>
            </div>
            <p>Programma's volledig op maat van uw organisatie, doelstellingen en beschikbare tijd, met minimale verstoring van dagelijkse werkzaamheden.</p>
          </div>
          
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Return on Investment</h3>
            </div>
            <p>Duidelijke ROI door concrete doelstellingen, meetbare resultaten en blijvende impact binnen uw organisatie.</p>
          </div>
        </div>
      </div>
      
      <div class="premium-packages" id="premium-packages">
        <h2 class="section-title">Premium Pakketten</h2>
        <p style="text-align: center; margin-bottom: 20px;">Boost je carrière met toegang tot exclusieve content en persoonlijke begeleiding</p>
        
        <div class="packages-grid">
          <div class="package-card essential">
            <span class="value-prop">Best Deal!</span>
            <div class="package-header">
              <h3>Essential Premium</h3>
            </div>
            <div class="package-content">
              <p><strong>Voor starters die zelfstandig aan hun carrière willen werken</strong></p>
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Basis zelfcoaching materialen</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Zelfstudie in eigen tempo</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Toegang tot premium carrièretips</span>
                </div>
              </div>
            </div>
            <div class="price-section">
              <div class="price">€99</div>
              <div class="price-note">excl. btw</div>
              <a href="zelfcoaching.php?from=tips" class="cta-button">Bekijk Pakket</a>
            </div>
          </div>
          
          <div class="package-card gold">
            <div class="package-header">
              <h3>Gold Premium</h3>
              <span class="most-popular">POPULAIR</span>
            </div>
            <div class="package-content">
              <p><strong>Uitgebreide toolkit voor ambitieuze professionals</strong></p>
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Complete zelfcoaching bibliotheek</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Uitgebreide sollicitatie handleidingen</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Maandelijkse Q&A sessies</span>
                </div>
              </div>
            </div>
            <div class="price-section">
              <div class="price">€299</div>
              <div class="price-note">excl. btw</div>
              <a href="zelfcoaching.php?from=tips" class="cta-button">Bekijk Pakket</a>
            </div>
          </div>
          
          <div class="package-card elite">
            <div class="package-header">
              <h3>Persoonlijke Coaching</h3>
            </div>
            <div class="package-content">
              <p><strong>Het complete pakket voor serieuze carrière groei</strong></p>
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>10 one-on-one coaching sessies</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Persoonlijk ontwikkelplan op maat</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">✓</span>
                  <span>Toegang tot alle premium content</span>
                </div>
              </div>
            </div>
            <div class="price-section">
              <div class="price">€1199</div>
              <div class="price-note">excl. btw</div>
              <a href="zelfcoaching.php?from=tips" class="cta-button">Bekijk Pakket</a>
            </div>
          </div>
        </div>
      </div>
      
      <div class="testimonial-section">
        <h2 class="section-title">Wat Klanten Zeggen</h2>
        
        <div class="testimonial-card">
          <div class="testimonial-content">
            <p>"De coaching sessies hebben mij geholpen een duidelijker beeld te krijgen van mijn carrièrepad en de stappen die ik moet nemen. Binnen 3 maanden had ik een nieuwe baan die beter bij mijn ambities past."</p>
            <div class="testimonial-author">
              <img src="../photos/testimonial1.jpg" alt="Testimonial Auteur" class="author-photo">
              <div>
                <div class="author-name">Laura van den Berg</div>
                <div class="author-title">Marketing Manager</div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="testimonial-card">
          <div class="testimonial-content">
            <p>"De workshops voor ons managementteam hebben geleid tot een merkbare verbetering in de communicatie en samenwerking. Zeer praktisch, direct toepasbaar en met blijvend resultaat."</p>
            <div class="testimonial-author">
              <img src="../photos/testimonial2.jpg" alt="Testimonial Auteur" class="author-photo">
              <div>
                <div class="author-name">Mark Jansen</div>
                <div class="author-title">HR Director, Tech Solutions BV</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="app-cta">
        <h2>Klaar voor de volgende stap in je carrière?</h2>
        <p>Neem vrijblijvend contact op voor meer informatie over onze diensten.</p>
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
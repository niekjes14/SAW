<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lesgeven & Public Speaking - Sterk aan het Werk App</title>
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
    
    .expertise-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-bottom: 40px;
    }
    
    @media (min-width: 768px) {
      .expertise-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    
    @media (min-width: 992px) {
      .expertise-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    
    .expertise-card {
      background-color: white;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
      transition: all 0.3s;
      border-top: 4px solid transparent;
    }
    
    .expertise-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
      border-top-color: #8A2BE2;
    }
    
    .expertise-icon {
      width: 50px;
      height: 50px;
      background-color: #f0f0ff;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 15px;
    }
    
    .expertise-icon i {
      font-size: 24px;
      color: #8A2BE2;
    }
    
    .expertise-card h3 {
      margin: 0 0 10px 0;
      font-size: 1.2rem;
      color: #333;
    }
    
    .expertise-card p {
      color: #666;
      font-size: 0.9rem;
      margin: 0;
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
    
    .pricing-section {
      background-color: white;
      border-radius: 12px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    }
    
    .pricing-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    
    @media (min-width: 768px) {
      .pricing-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    
    .pricing-card {
      border: 1px solid #eee;
      border-radius: 10px;
      padding: 25px;
      transition: all 0.3s;
    }
    
    .pricing-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0,0,0,0.08);
      border-color: #8A2BE2;
    }
    
    .pricing-title {
      font-size: 1.2rem;
      color: #333;
      margin: 0 0 15px 0;
      padding-bottom: 15px;
      border-bottom: 1px solid #eee;
    }
    
    .pricing-feature {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
    }
    
    .pricing-icon {
      color: #4CAF50;
      margin-right: 10px;
    }
    
    .pricing-value {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
      margin: 20px 0;
    }
    
    .pricing-note {
      font-size: 0.8rem;
      color: #666;
      margin-bottom: 20px;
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
    
    .director-section {
      background: linear-gradient(135deg, #f9f9f9, #f0f0ff);
      border-radius: 12px;
      padding: 30px;
      margin-bottom: 30px;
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
    
    .credentials-section {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 20px;
    }
    
    .credential-badge {
      background-color: #f0f0ff;
      color: #8A2BE2;
      font-size: 0.8rem;
      padding: 5px 10px;
      border-radius: 20px;
      font-weight: 500;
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
        <h1>Lesgeven & Public Speaking</h1>
        <p>Professionele kennisoverdracht en inspirerende presentaties voor uw organisatie of onderwijsinstelling</p>
        <a href="contact.php?service=lesgeven" class="hero-cta">Plan een gesprek</a>
      </div>
      
      <h2 class="section-title">Aanbod voor Onderwijsinstellingen</h2>
      <p style="text-align: center; margin-bottom: 30px; max-width: 700px; margin-left: auto; margin-right: auto;">
        Verrijk uw curriculum met boeiende en praktijkgerichte sessies die studenten voorbereiden op een succesvolle carrièrestart. Mijn aanpak combineert academische diepgang met direct toepasbare vaardigheden.
      </p>
      
      <div class="expertise-grid">
        <div class="expertise-card">
          <div class="expertise-icon">
            <i class="fas fa-university"></i>
          </div>
          <h3>Gastcolleges & Collegeseries</h3>
          <p>Inspireer studenten met colleges over carrièreontwikkeling, sollicitatievaardigheden, of persoonlijke effectiviteit, naadloos aansluitend op uw onderwijsprogramma.</p>
        </div>
        
        <div class="expertise-card">
          <div class="expertise-icon">
            <i class="fas fa-users"></i>
          </div>
          <h3>Workshops voor Studenten</h3>
          <p>Interactieve workshops waarin studenten essentiële vaardigheden ontwikkelen, zoals CV-opbouw, netwerken, LinkedIn-profilering en STAR-methode.</p>
        </div>
        
        <div class="expertise-card">
          <div class="expertise-icon">
            <i class="fas fa-chalkboard-teacher"></i>
          </div>
          <h3>Train-de-trainer & Mentorschap</h3>
          <p>Ondersteuning voor docenten of mentoren bij het begeleiden van studenten in hun professionele ontwikkeling.</p>
        </div>
      </div>

      <h2 class="section-title">Aanbod voor Organisaties & Teams</h2>
       <p style="text-align: center; margin-bottom: 30px; max-width: 700px; margin-left: auto; margin-right: auto;">
         Investeer in de groei van uw medewerkers met trainingen en presentaties die direct bijdragen aan betere prestaties, communicatie en werkplezier.
       </p>
      
      <div class="expertise-grid">
         <div class="expertise-card">
          <div class="expertise-icon">
            <i class="fas fa-briefcase"></i>
          </div>
          <h3>Incompany Trainingen (Maatwerk)</h3>
          <p>Ontwikkel specifieke vaardigheden binnen uw team met trainingen op maat, bijvoorbeeld over effectieve communicatie, leiderschap of teamdynamiek.</p>
        </div>
        
        <div class="expertise-card">
          <div class="expertise-icon">
            <i class="fas fa-microphone"></i>
          </div>
          <h3>Keynote Speeches & Presentaties</h3>
          <p>Energieke en inhoudelijk sterke presentaties voor uw bedrijfsevenement, conferentie of teamdag, gericht op motivatie en professionele ontwikkeling.</p>
        </div>
        
        <div class="expertise-card">
          <div class="expertise-icon">
            <i class="fas fa-laptop"></i>
          </div>
          <h3>Webinars & Online Trainingen</h3>
          <p>Flexibele en interactieve online sessies om medewerkers op verschillende locaties te bereiken en te ontwikkelen.</p>
        </div>
      </div>
      
      <div class="director-section">
        <h2>Voor Directeuren en Opleidingsmanagers</h2>
        <p>Waarom kiezen voor mijn expertise voor uw organisatie of onderwijsinstelling:</p>
        
        <div class="director-grid">
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Academische Expertise & Praktijkervaring</h3>
            </div>
            <p>Combinatie van wetenschappelijke kennis en praktische toepassing, waardoor deelnemers direct concrete resultaten zien in hun werk of studie.</p>
          </div>
          
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Maatwerk Programma's</h3>
            </div>
            <p>Trainingen en lezingen volledig afgestemd op uw specifieke doelgroep, branche en leerdoelen voor maximale relevantie en impact.</p>
          </div>
          
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Bewezen Resultaten</h3>
            </div>
            <p>Hoge tevredenheidsscores van deelnemers en blijvende gedragsverandering door focus op implementatie en follow-up.</p>
          </div>
          
          <div class="director-card">
            <div class="director-icon">
              <i class="fas fa-check-circle"></i>
              <h3>Flexibele Planning</h3>
            </div>
            <p>Mogelijkheid tot zowel regelmatige trajecten als eenmalige sessies, op locatie of online, aangepast aan uw agenda en voorkeuren.</p>
          </div>
        </div>
        
        <div class="credentials-section">
          <div class="credential-badge">Wageningen University & Research</div>
          <div class="credential-badge">Universiteit Utrecht</div>
          <div class="credential-badge">10+ jaar ervaring</div>
          <div class="credential-badge">Gecertificeerd trainer</div>
        </div>
      </div>
      
      <div class="testimonial-section">
        <h2 class="section-title">WAAROM ZOU JE VOOR MIJ KIEZEN ALS WORKSHOP HOST/DOCENT?</h2>
        <p style="text-align: center; margin-bottom: 30px; max-width: 700px; margin-left: auto; margin-right: auto;">
          Zoek je iemand die meer doet dan alleen informatie overdragen? Een workshop host die energie brengt, deelnemers inspireert en zorgt voor tastbare resultaten? Dan ben ik de loopbaantrainer die je zoekt.
        </p>
        
        <h3 style="text-align: center; margin-bottom: 20px;">Wat mijn aanpak uniek maakt</h3>
        <p style="text-align: center; margin-bottom: 30px; max-width: 700px; margin-left: auto; margin-right: auto;">
          Ik creëer een dynamische leeromgeving waar echte transformatie plaatsvindt. Door mijn vermogen om snel verbinding te maken met deelnemers ontstaat er een veilige ruimte waarin iedereen actief durft deel te nemen en zich optimaal kan ontwikkelen.
        </p>
        <p style="text-align: center; margin-bottom: 30px; max-width: 700px; margin-left: auto; margin-right: auto;">
          Of je nu een online sollicitatie training zoekt, een persoonlijke ontwikkeling coach of een inspiratiesessie wilt - mijn aanpak is volledig afgestemd op de doelstellingen van jouw organisatie. Samen zorgen we ervoor dat elke workshop niet alleen informatief is, maar vooral inspirerend en direct toepasbaar in de praktijk.
        </p>
        
        <h3 style="text-align: center; margin-bottom: 20px;">Wat je kunt verwachten:</h3>
        <div style="max-width: 700px; margin: 0 auto 30px auto;">
          <ul style="list-style-type: none; padding-left: 0;">
            <li style="margin-bottom: 10px; padding-left: 30px; position: relative;">
              <i class="fas fa-check" style="color: #8A2BE2; position: absolute; left: 0; top: 2px;"></i>
              Een host die energie brengt en deelnemers vanaf minuut één activeert
            </li>
            <li style="margin-bottom: 10px; padding-left: 30px; position: relative;">
              <i class="fas fa-check" style="color: #8A2BE2; position: absolute; left: 0; top: 2px;"></i>
              Doelgerichte sessies die naadloos aansluiten bij de behoeften van jouw organisatie
            </li>
            <li style="margin-bottom: 10px; padding-left: 30px; position: relative;">
              <i class="fas fa-check" style="color: #8A2BE2; position: absolute; left: 0; top: 2px;"></i>
              Een interactieve aanpak waarbij theorie direct wordt vertaald naar praktijk
            </li>
            <li style="margin-bottom: 10px; padding-left: 30px; position: relative;">
              <i class="fas fa-check" style="color: #8A2BE2; position: absolute; left: 0; top: 2px;"></i>
              Een veilige leeromgeving waar iedereen zich gezien en gehoord voelt
            </li>
            <li style="margin-bottom: 10px; padding-left: 30px; position: relative;">
              <i class="fas fa-check" style="color: #8A2BE2; position: absolute; left: 0; top: 2px;"></i>
              Flexibiliteit om in te spelen op wat er in het moment nodig is
            </li>
            <li style="margin-bottom: 10px; padding-left: 30px; position: relative;">
              <i class="fas fa-check" style="color: #8A2BE2; position: absolute; left: 0; top: 2px;"></i>
              Een perfecte balans tussen inhoud, interactie en plezier
            </li>
            <li style="margin-bottom: 10px; padding-left: 30px; position: relative;">
              <i class="fas fa-check" style="color: #8A2BE2; position: absolute; left: 0; top: 2px;"></i>
              Oprechte aandacht voor de groei van elke deelnemer
            </li>
          </ul>
        </div>
        
        <h3 style="text-align: center; margin-bottom: 20px;">Mijn belofte</h3>
        <p style="text-align: center; margin-bottom: 30px; max-width: 700px; margin-left: auto; margin-right: auto;">
          Door mij in te schakelen, kies je voor een workshop host of docent die verder gaat dan het overdragen van kennis. Ik zorg ervoor dat jouw deelnemers geïnspireerd, gemotiveerd en met concrete handvatten de deur uit gaan. Ze verlaten de sessie niet alleen met nieuwe inzichten, maar ook met de motivatie om deze direct toe te passen.
        </p>
        <p style="text-align: center; margin-bottom: 30px; max-width: 700px; margin-left: auto; margin-right: auto; font-weight: bold;">
          Klaar om jouw volgende workshop naar een hoger niveau te tillen? Laten we samen de impact vergroten!
        </p>
      </div>
      
      <div class="testimonial-section">
        <h2 class="section-title">Wat anderen zeggen</h2>
        
        <div class="testimonial-card">
          <div class="testimonial-content">
            <p>"De gastcolleges waren zowel theoretisch sterk als praktisch relevant. Studenten waren erg enthousiast en hebben concrete tools meegekregen die ze direct konden toepassen."</p>
            <div class="testimonial-author">
              <img src="../photos/testimonial1.jpg" alt="Testimonial Author" class="author-photo">
              <div>
                <div class="author-name">Prof. dr. Annemarie de Vries</div>
                <div class="author-title">Opleidingsdirecteur, Universiteit Utrecht</div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="testimonial-card">
          <div class="testimonial-content">
            <p>"De workshop communicatievaardigheden heeft direct geleid tot een verbetering in de interne communicatie van ons team. Zeer waardevolle investering voor onze organisatie."</p>
            <div class="testimonial-author">
              <img src="../photos/testimonial2.jpg" alt="Testimonial Author" class="author-photo">
              <div>
                <div class="author-name">Robert Jansen</div>
                <div class="author-title">HR Directeur, Tech Innovations BV</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="pricing-section">
        <h2 class="section-title">Tarieven</h2>
        
        <div class="pricing-grid">
          <div class="pricing-card">
            <h3 class="pricing-title">Academisch Onderwijs</h3>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Gastcolleges</span>
            </div>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Begeleiding afstudeerprojecten</span>
            </div>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Cursussen en workshops</span>
            </div>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Online en fysiek onderwijs</span>
            </div>
            <div class="pricing-value">Prijs op aanvraag</div>
            <div class="pricing-note">Afhankelijk van omvang en intensiteit</div>
            <a href="contact.php?service=academisch" class="cta-button">Informeer naar mogelijkheden</a>
          </div>
          
          <div class="pricing-card">
            <h3 class="pricing-title">Zakelijke Trainingen</h3>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Corporate workshops</span>
            </div>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Keynote presentaties</span>
            </div>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Maatwerk trainingsprogramma's</span>
            </div>
            <div class="pricing-feature">
              <span class="pricing-icon">✓</span>
              <span>Follow-up en implementatiesessies</span>
            </div>
            <div class="pricing-value">Vanaf €795</div>
            <div class="pricing-note">Exclusief BTW, inclusief voorbereiding en materialen</div>
            <a href="contact.php?service=zakelijk" class="cta-button">Vraag een offerte aan</a>
          </div>
        </div>
      </div>
      
      <div class="app-cta">
        <h2>Interesse in een samenwerking?</h2>
        <p>Neem vrijblijvend contact op voor een kennismakingsgesprek of meer informatie.</p>
        <a href="contact.php?service=lesgeven" class="cta-button">Plan een gesprek</a>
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
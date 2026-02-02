<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Over - Sterk aan het Werk App</title>
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="app.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <style>
    .app-over-profile {
      margin-top: -10px; /* Move profile higher */
      padding-top: 5px;
    }
    
    .app-over-profile img {
      width: 150px;
      height: 150px;
      margin-top: 10px;
    }
    
    .language-toggle {
      position: absolute;
      top: 15px;
      right: 15px;
      z-index: 1001;
      background: transparent;
      border: none;
      cursor: pointer;
      font-weight: bold;
      color: var(--accent);
    }
    
    .logout-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 32px;
      height: 32px;
      position: fixed;
      top: 15px;
      right: 60px;
      z-index: 1001;
      color: var(--accent);
    }
    
    [lang="en"] .nl-content {
      display: none;
    }
    
    [lang="nl"] .en-content {
      display: none;
    }
  </style>
</head>
<body>
  <div class="app-container">
    <header class="app-header">
      <div class="logo">
        <img src="../images/logo.png" alt="Sterk aan het Werk Logo">
      </div>
      <button class="language-toggle" id="langToggle">EN/NL</button>
      <a href="logout.php" class="logout-icon" title="Uitloggen">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
      </a>
    </header>
    
    <div class="app-content">
      <div class="app-over-profile">
        <img src="images/hanneke-portret.jpg" alt="Hanneke van Keulen">
        <h1>Hanneke van Keulen</h1>
        <p class="functie">Loopbaancoach & Trainer</p>
      </div>
      
      <div class="app-over-content">
        <!-- Dutch content -->
        <div class="nl-content">
          <h2>Over mij</h2>
          
          <p><strong>Welkom bij Sterk aan het Werk!</strong> Ik ben Hanneke van Keulen, jouw gedreven loopbaancoach en trainer met een passie voor het ontsluiten van potentieel. Door mijn jarenlange ervaring in loopbaanontwikkeling herken ik direct jouw unieke talenten en mogelijkheden – ook als jij ze zelf nog niet ziet.</p>
          
          <h3>Wat kun je van mij verwachten?</h3>
          
          <div style="margin-bottom: 25px;">
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-shield-alt" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Vertrouwelijke omgeving</strong>
                <p style="margin: 0;">Een veilige ruimte waar je vrijuit kunt spreken over je ambities, twijfels en uitdagingen.</p>
              </div>
            </div>
            
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-bullseye" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Gerichte begeleiding</strong>
                <p style="margin: 0;">Persoonlijke coaching die volledig is afgestemd op jouw situatie en doelen.</p>
              </div>
            </div>
            
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-lightbulb" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Inzicht en helderheid</strong>
                <p style="margin: 0;">Ontdek waar je écht gelukkig van wordt en welke carrièrestappen daarbij passen.</p>
              </div>
            </div>
            
            <div style="display: flex; align-items: center;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-tools" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Praktische handvatten</strong>
                <p style="margin: 0;">Concrete tools en strategieën om direct toe te passen in je zoektocht naar werkgeluk.</p>
              </div>
            </div>
          </div>
          
          <p style="font-weight: 500; margin-bottom: 25px;">Zoek je niet gewoon een (nieuwe) baan, maar een carrière waar je elke dag vol plezier naartoe gaat? Waar je talenten tot bloei komen en waar je écht impact maakt? Als jouw carrièrecoach help ik jou dat te bereiken.</p>
          
          <h3>Mijn aanpak</h3>
          <p>Ik geloof in persoonlijke aandacht en maatwerk. Elk coachingstraject begint bij jouw verhaal en ambities. Met een combinatie van bewezen methodieken en een scherpe intuïtie, help ik je:
          <ul>
            <li>Jouw authentieke kwaliteiten en passies te ontdekken</li>
            <li>Concrete carrièredoelen te formuleren die écht bij je passen</li>
            <li>Een overtuigend persoonlijk verhaal te ontwikkelen voor werkgevers</li>
            <li>Zelfvertrouwen op te bouwen voor sollicitatiegesprekken en onderhandelingen</li>
          </ul>
          </p>
          
          <h3>Resultaten die je kunt verwachten</h3>
          <p>Mijn cliënten ervaren niet alleen vooruitgang in hun loopbaan, maar ook meer energie, zelfvertrouwen en voldoening in hun dagelijks werk. Jouw succes is mijn missie – of je nu zoekt naar een nieuwe uitdaging, promotie wilt maken, of simpelweg meer werkgeluk wilt ervaren.</p>
          
          <p>Als jouw coach en sparringpartner sta ik naast je tijdens elke stap van je loopbaanontwikkeling. We werken samen aan praktische oplossingen én aan de onderliggende vraagstukken die écht het verschil maken in jouw professionele groei.</p>
          
          <blockquote class="testimonial">
            "Hanneke heeft mij geholpen om mijn ware potentieel te zien. Haar coaching was precies wat ik nodig had om die volgende stap in mijn carrière te zetten." <br>
            <span class="client-name">— Lisa, Marketing Manager</span>
          </blockquote>
          
          <p>Ben jij klaar om jouw loopbaan naar het volgende niveau te tillen? Laten we samen ontdekken wat voor jou mogelijk is!</p>
          
          <div class="app-cta">
            <a href="afspraak.php" class="cta-button">Plan een vrijblijvend kennismakingsgesprek</a>
          </div>
        </div>
        
        <!-- English content -->
        <div class="en-content">
          <h2>About me</h2>
          
          <p><strong>Welcome to Sterk aan het Werk!</strong> I'm Hanneke van Keulen, your dedicated career coach and trainer with a passion for unlocking potential. Through my years of experience in career development, I can quickly identify your unique talents and possibilities – even when you don't see them yourself yet.</p>
          
          <h3>What can you expect from me?</h3>
          
          <div style="margin-bottom: 25px;">
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-shield-alt" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Confidential environment</strong>
                <p style="margin: 0;">A safe space where you can freely discuss your ambitions, doubts, and challenges.</p>
              </div>
            </div>
            
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-bullseye" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Targeted guidance</strong>
                <p style="margin: 0;">Personalized coaching completely tailored to your situation and goals.</p>
              </div>
            </div>
            
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-lightbulb" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Insight and clarity</strong>
                <p style="margin: 0;">Discover what truly makes you happy and which career steps align with that.</p>
              </div>
            </div>
            
            <div style="display: flex; align-items: center;">
              <div style="width: 40px; height: 40px; background-color: var(--accent); border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-right: 15px;">
                <i class="fas fa-tools" style="color: white; font-size: 18px;"></i>
              </div>
              <div>
                <strong style="display: block; margin-bottom: 5px;">Practical tools</strong>
                <p style="margin: 0;">Concrete strategies and techniques you can immediately apply in your pursuit of career happiness.</p>
              </div>
            </div>
          </div>
          
          <p style="font-weight: 500; margin-bottom: 25px;">Are you looking for more than just a (new) job, but a career that brings you joy every day? Where your talents flourish and where you truly make an impact? As your career coach, I help you achieve exactly that.</p>
          
          <h3>My approach</h3>
          <p>I believe in personal attention and customized guidance. Every coaching trajectory starts with your story and ambitions. With a combination of proven methodologies and sharp intuition, I help you:
          <ul>
            <li>Discover your authentic qualities and passions</li>
            <li>Formulate concrete career goals that truly match who you are</li>
            <li>Develop a compelling personal narrative for employers</li>
            <li>Build confidence for job interviews and negotiations</li>
          </ul>
          </p>
          
          <h3>Results you can expect</h3>
          <p>My clients experience not only progress in their careers but also more energy, confidence, and satisfaction in their daily work. Your success is my mission – whether you're looking for a new challenge, aiming for a promotion, or simply want more workplace happiness.</p>
          
          <p>As your coach and sparring partner, I stand beside you during every step of your career development. We work together on practical solutions and the underlying questions that truly make a difference in your professional growth.</p>
          
          <blockquote class="testimonial">
            "Hanneke helped me see my true potential. Her coaching was exactly what I needed to take that next step in my career." <br>
            <span class="client-name">— Lisa, Marketing Manager</span>
          </blockquote>
          
          <p>Are you ready to take your career to the next level? Let's discover what's possible for you together!</p>
          
          <div class="app-cta">
            <a href="afspraak.php" class="cta-button">Schedule a free introductory meeting</a>
          </div>
        </div>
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
      <a href="over.php" class="nav-item active">
        <img src="../images/icons/over.svg" alt="Over">
        <span>Over</span>
      </a>
      <a href="portal.php" class="nav-item">
        <img src="../images/icons/portal.svg" alt="Portal">
        <span>Portal</span>
      </a>
    </nav>
  </div>
  
  <script>
    // Language toggle functionality
    document.addEventListener('DOMContentLoaded', function() {
      const langToggle = document.getElementById('langToggle');
      const htmlEl = document.documentElement;
      
      // Set default language to Dutch
      htmlEl.setAttribute('lang', 'nl');
      
      langToggle.addEventListener('click', function() {
        const currentLang = htmlEl.getAttribute('lang');
        const newLang = currentLang === 'nl' ? 'en' : 'nl';
        
        htmlEl.setAttribute('lang', newLang);
        langToggle.textContent = newLang === 'nl' ? 'EN/NL' : 'NL/EN';
      });
    });
  </script>
</body>
</html> 
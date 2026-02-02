<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sterk aan het Werk App</title>
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="app.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
  <div class="app-container">
    <header class="app-header">
      <div class="logo">
        <img src="../images/logo.png" alt="Sterk aan het Werk Logo">
      </div>
    </header>
    
    <div class="app-content">
      <div class="app-hero">
        <h1>Welkom bij Sterk aan het Werk</h1>
        <p>Ontdek wat wij voor jou kunnen betekenen</p>
      </div>
      
      <div class="image-nav-grid">
        <a href="diensten.php" class="image-nav-item">
          <img src="../images/diensten-app.jpg" alt="Diensten">
          <div class="label">Diensten</div>
        </a>
        
        <a href="afspraak.php" class="image-nav-item">
          <img src="../images/afspraak-app.jpg" alt="Afspraak maken">
          <div class="label">Afspraak maken</div>
        </a>
        
        <a href="over.php" class="image-nav-item">
          <img src="../images/over-app.jpg" alt="Over S.a.h.W">
          <div class="label">Over S.a.h.W</div>
        </a>
        
        <a href="portal.php" class="image-nav-item">
          <img src="../images/portal-app.jpg" alt="Inlog Portal">
          <div class="label">Inlog Portal</div>
        </a>
      </div>
      
      <div class="premium-content">
        <h2>Ontgrendel Premium Content</h2>
        <p>Krijg toegang tot exclusieve tips, oefeningen en templates die je helpen om sneller te groeien in je carrière.</p>
        
        <div class="premium-features">
          <div class="feature">
            <span class="feature-icon">✓</span>
            <span class="feature-text">Uitgebreide zelfcoaching oefeningen</span>
          </div>
          <div class="feature">
            <span class="feature-icon">✓</span>
            <span class="feature-text">Professionele CV en sollicitatie templates</span>
          </div>
          <div class="feature">
            <span class="feature-icon">✓</span>
            <span class="feature-text">Stap-voor-stap instructies voor carrièregroei</span>
          </div>
        </div>
        
        <div class="premium-cta">
          <div class="premium-box">
            <h3>Start Vandaag</h3>
            <p>Ontdek hoe je zonder hulp grote stappen kunt zetten in jouw professionele ontwikkeling.</p>
            <a href="http://localhost:3005/diensten/zelfcoaching?scrollTo=pakketten" class="cta-button">Bekijk Premium Pakketten</a>
          </div>
        </div>
      </div>
      
      <div class="app-testimonials">
        <h2>Ervaringen</h2>
        <div class="app-testimonial">
          <div class="quote">
            <p>"De coaching van Hanneke heeft mij enorm geholpen bij het vinden van mijn nieuwe carrièrepad. Zeer aan te raden!"</p>
          </div>
          <div class="client-info">
            <p class="client-name">Eva Smit</p>
          </div>
        </div>
      </div>
    </div>
    
    <nav class="app-navigatie">
      <a href="index.php" class="nav-item active">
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
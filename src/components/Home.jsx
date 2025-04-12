import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import './Home.css'; // Assuming there's a CSS file

const Home = () => {
  const { language } = useLanguage();

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>{translations[language].home.welcome}</h1>
          <p className="subtitle">{translations[language].home.subtitle}</p>
          <div className="hero-cta">
            <Link to="/contact" className="cta-button primary">
              {language === 'nl' ? 'Maak een afspraak' : 'Schedule a meeting'}
            </Link>
            <Link to="/over" className="cta-button secondary">
              {language === 'nl' ? 'Meer over mij' : 'More about me'}
            </Link>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container">
          <div className="intro-flex">
            <div className="intro-content">
              <span className="section-label">Welkom</span>
              <h2 className="section-title">Ontdek jouw unieke loopbaanpad</h2>
              <p>Als professionele loopbaancoach help ik je om koers te bepalen in je carrière. Ik begeleid je bij het ontdekken van je talenten, het verkennen van mogelijkheden en het maken van bewuste keuzes die passen bij wie jij bent.</p>
              <p>Of je nu vastloopt in je huidige functie, een carrièreswitch overweegt, of simpelweg het maximale uit je professionele leven wilt halen - samen creëren we een helder beeld van jouw ideale loopbaan en de concrete stappen om daar te komen.</p>
              <div className="intro-features">
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p>Persoonlijke aanpak</p>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p>Praktische methodes</p>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p>Blijvende resultaten</p>
                </div>
              </div>
            </div>
            <div className="intro-image">
              <img src="/images/intro-image.jpg" alt="Hanneke van Keulen - Loopbaancoach" />
            </div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <span className="section-label">Diensten</span>
          <h2 className="section-title">Wat kan ik voor je betekenen?</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Individuele Coaching</h3>
              <p>Persoonlijke begeleiding om jouw unieke talenten te ontdekken en maximaal te benutten in je loopbaan.</p>
              <Link to="/diensten" className="service-link">Meer informatie</Link>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Groepstrainingen</h3>
              <p>Interactieve leersessies gericht op professionele vaardigheden die direct toepasbaar zijn in je werk.</p>
              <Link to="/diensten" className="service-link">Meer informatie</Link>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 14V17M16 14V17M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2.5 9H21.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9.5 2V8.86" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14.5 2V8.86" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Workshops & Events</h3>
              <p>Inspirerende, compacte sessies met direct toepasbare kennis en vaardigheden voor je professionele ontwikkeling.</p>
              <Link to="/diensten" className="service-link">Meer informatie</Link>
            </div>
          </div>
          <div className="services-cta">
            <Link to="/diensten" className="button-text">Bekijk alle diensten <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <span className="section-label">Ervaringen</span>
          <h2 className="section-title">Wat cliënten zeggen</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-quote">
                <svg width="42" height="36" viewBox="0 0 42 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.575 0.5C5.15 4.24 0.95 10.52 0.95 19.78C0.95 27.86 6.025 35.5 14.525 35.5C20.95 35.5 25.625 30.685 25.625 24.405C25.625 18.265 21.23 13.87 15.37 13.87C14.245 13.87 13.4 14.01 12.415 14.43C13.4 10.1 17.935 6.07 22.75 4.24L11.575 0.5ZM28.975 0.5C22.55 4.24 18.35 10.52 18.35 19.78C18.35 27.86 23.425 35.5 31.925 35.5C38.35 35.5 43.025 30.685 43.025 24.405C43.025 18.265 38.63 13.87 32.77 13.87C31.645 13.87 30.8 14.01 29.815 14.43C30.8 10.1 35.335 6.07 40.15 4.24L28.975 0.5Z" fill="var(--primary-color)" />
                </svg>
              </div>
              <p className="testimonial-text">Door de coaching van Hanneke heb ik mijn droombaan gevonden. Ze hielp me mijn sterke punten te ontdekken en deze effectief te presenteren.</p>
              <div className="testimonial-author">
                <img src="/images/client1.jpg" alt="Marieke de Vries" className="author-image" />
                <div className="author-info">
                  <h4>Marieke de Vries</h4>
                  <p>Marketing Manager</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-quote">
                <svg width="42" height="36" viewBox="0 0 42 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.575 0.5C5.15 4.24 0.95 10.52 0.95 19.78C0.95 27.86 6.025 35.5 14.525 35.5C20.95 35.5 25.625 30.685 25.625 24.405C25.625 18.265 21.23 13.87 15.37 13.87C14.245 13.87 13.4 14.01 12.415 14.43C13.4 10.1 17.935 6.07 22.75 4.24L11.575 0.5ZM28.975 0.5C22.55 4.24 18.35 10.52 18.35 19.78C18.35 27.86 23.425 35.5 31.925 35.5C38.35 35.5 43.025 30.685 43.025 24.405C43.025 18.265 38.63 13.87 32.77 13.87C31.645 13.87 30.8 14.01 29.815 14.43C30.8 10.1 35.335 6.07 40.15 4.24L28.975 0.5Z" fill="var(--primary-color)" />
                </svg>
              </div>
              <p className="testimonial-text">De groepstraining heeft mij geholpen om beter te communiceren met mijn team. De praktische tips pas ik nog dagelijks toe.</p>
              <div className="testimonial-author">
                <img src="/images/client2.jpg" alt="Thomas Jansen" className="author-image" />
                <div className="author-info">
                  <h4>Thomas Jansen</h4>
                  <p>Team Lead IT</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-quote">
                <svg width="42" height="36" viewBox="0 0 42 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.575 0.5C5.15 4.24 0.95 10.52 0.95 19.78C0.95 27.86 6.025 35.5 14.525 35.5C20.95 35.5 25.625 30.685 25.625 24.405C25.625 18.265 21.23 13.87 15.37 13.87C14.245 13.87 13.4 14.01 12.415 14.43C13.4 10.1 17.935 6.07 22.75 4.24L11.575 0.5ZM28.975 0.5C22.55 4.24 18.35 10.52 18.35 19.78C18.35 27.86 23.425 35.5 31.925 35.5C38.35 35.5 43.025 30.685 43.025 24.405C43.025 18.265 38.63 13.87 32.77 13.87C31.645 13.87 30.8 14.01 29.815 14.43C30.8 10.1 35.335 6.07 40.15 4.24L28.975 0.5Z" fill="var(--primary-color)" />
                </svg>
              </div>
              <p className="testimonial-text">De carrière-workshop was precies wat ik nodig had om de knoop door te hakken. Inzichtelijk, praktisch en motiverend.</p>
              <div className="testimonial-author">
                <img src="/images/client3.jpg" alt="Laura Smit" className="author-image" />
                <div className="author-info">
                  <h4>Laura Smit</h4>
                  <p>HR Adviseur</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>{language === 'nl' ? 'Klaar voor de volgende stap in je carrière?' : 'Ready for the next step in your career?'}</h2>
            <p>{language === 'nl' 
              ? 'Plan een vrijblijvend kennismakingsgesprek en ontdek hoe ik je kan helpen om jouw professionele doelen te bereiken.' 
              : 'Schedule a free introductory meeting and discover how I can help you achieve your professional goals.'}</p>
            <div className="cta-buttons">
              <Link to="/contact" className="cta-button primary">
                {language === 'nl' ? 'Plan een kennismakingsgesprek' : 'Schedule an introduction meeting'}
              </Link>
              <Link to="/diensten" className="cta-button secondary">
                {language === 'nl' ? 'Bekijk mijn diensten' : 'View my services'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="image-nav-section">
        <div className="image-nav-grid">
          <Link to="/diensten" className="image-nav-item">
            <div className="image-overlay"></div>
            <img src="/images/diensten-nav.jpg" alt={translations[language].navigation.diensten} />
            <div className="label">{translations[language].navigation.diensten}</div>
          </Link>
          
          <Link to="/over" className="image-nav-item">
            <div className="image-overlay"></div>
            <img src="/images/over-nav.jpg" alt={translations[language].navigation.over} />
            <div className="label">{translations[language].navigation.over}</div>
          </Link>
          
          <Link to="/events" className="image-nav-item">
            <div className="image-overlay"></div>
            <img src="/images/events-nav.jpg" alt={translations[language].navigation.events} />
            <div className="label">{translations[language].navigation.events}</div>
          </Link>
          
          <Link to="/contact" className="image-nav-item">
            <div className="image-overlay"></div>
            <img src="/images/contact-nav.jpg" alt={translations[language].navigation.contact} />
            <div className="label">{translations[language].navigation.contact}</div>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home; 
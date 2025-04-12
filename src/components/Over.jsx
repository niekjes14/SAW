import React from 'react';
import { Link } from 'react-router-dom';

const Over = () => {
  return (
    <div className="over-page">
      <section className="over-hero">
        <div className="over-hero-content">
          <div className="over-hero-text">
            <h1>Over Sterk aan het Werk</h1>
            <p className="subtitel">Ontdek wie ik ben en hoe ik jou kan helpen</p>
          </div>
          <div className="over-hero-image">
            <img src="/images/over-hero.jpg" alt="Sterk aan het Werk" />
          </div>
        </div>
      </section>

      <section className="over-mij">
        <div className="over-mij-content">
          <div className="over-mij-image">
            <img src="/images/hanneke-portret.jpg" alt="Hanneke van Keulen" />
          </div>
          <div className="over-mij-text">
            <h2>Over mij</h2>
            
            <p>Wat leuk dat je hier bent! Laat me mezelf even voorstellen. Mijn naam is Hanneke van Keulen, een gepassioneerde loopbaancoach en trainer die zich inzet om (young) professionals te helpen hun volledige potentieel te benutten. Met jarenlange ervaring in loopbaanontwikkeling en training geloof ik dat ieder individu over unieke talenten en een persoonlijke visie beschikt die kunnen leiden tot transformerend succes.</p>
            
            <p>Mijn aanpak kenmerkt zich door betrokkenheid, doelgerichtheid en persoonlijke aandacht. Ik werk nauw samen met mijn cliënten om duidelijkheid te creëren over wie zij zijn, om hun sterke punten te identificeren en uitdagingen te overwinnen. Door wetenschappelijk onderbouwde strategieën te combineren met intuïtieve inzichten, help ik je om jouw acties af te stemmen op je innerlijke waarden. Daarnaast kan ik je helpen om je ambities duidelijk op papier te zetten en deze vervolgens op een overtuigende manier te presenteren naar potentiële werkgevers. Door deze holistische methode versterk je niet alleen je professionele prestaties, maar ook je algehele welzijn.</p>
            
            <p>Ik zorg ervoor dat elk coaching gesprek en elke training zowel inspirerend als praktisch is. Of je nu een carrièretransitie wilt maken, je kwaliteiten wilt aanscherpen of simpelweg nieuwe kansen wilt verkennen, ik begeleid je stap voor stap. Ik geloof in de kracht van gezamenlijke groei en zet me graag in om je te ondersteunen. Van het visualiseren van je droomcarrière tot het implementeren van uitvoerbare plannen die leiden tot succes: bij mij ben je aan het goede adres.</p>
            
            <p>Wanneer ik niet aan het coachen ben, investeer ik voortdurend in mijn eigen professionele ontwikkeling door op de hoogte te blijven van de nieuwste trends en onderzoeken op het gebied van coaching en persoonlijke groei. Ik kijk ernaar uit om je te helpen je sterke punten te omarmen, uitdagingen aan te gaan en jouw carrièretraject te transformeren tot een pad van blijvende impact en oprechte voldoening. Laten we samen jouw volgende stap zetten!</p>
            
            <Link to="/contact" className="cta-button">Plan een kennismakingsgesprek</Link>
          </div>
        </div>
      </section>

      <section className="missie-visie">
        <div className="missie-visie-content">
          <div className="missie">
            <h2>Mijn Missie</h2>
            <p>Mijn missie is om (young) professionals te helpen hun volledige potentieel te ontdekken en benutten. Door persoonlijke begeleiding en praktische tools help ik je om zelfbewuster en effectiever te worden in je loopbaan en leven.</p>
          </div>
          
          <div className="visie">
            <h2>Mijn Visie</h2>
            <p>Ik geloof in een wereld waarin iedereen met passie en plezier kan werken, door het inzetten van zijn of haar unieke talenten. Door authentiek te zijn en bewuste keuzes te maken, kun je een carrière opbouwen die bij je past en bijdraagt aan je persoonlijke geluk.</p>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="cta-content">
          <h2>Klaar voor de volgende stap in je carrière?</h2>
          <p>Plan een vrijblijvend kennismakingsgesprek waarin we bespreken hoe ik je kan helpen jouw professionele doelen te bereiken.</p>
          <Link to="/contact" className="cta-button">Plan een kennismakingsgesprek</Link>
        </div>
      </section>
    </div>
  );
};

export default Over; 
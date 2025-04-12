type NavigationKeys = 'home' | 'diensten' | 'over' | 'events' | 'tips' | 'contact' | 'login' | 'logout' | 'premium';
type ServiceKeys = 'individueleCoaching' | 'workshops' | 'groepstrainingen' | 'lesgeven';

interface Navigation {
  [key: string]: string;
}

interface Services {
  [key: string]: string;
}

interface IndividueleCoachingTranslations {
  title: string;
  subtitle: string;
  description: string;
  about: {
    title: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
  };
  cta: {
    title: string;
    description: string;
    info1: string;
    info2: string;
    button: string;
  };
  pricing: {
    singleSessions: {
      title: string;
      items: string[];
      price: string;
      button: string;
    };
    package: {
      title: string;
      items: string[];
      price: string;
      button: string;
    };
  };
}

interface WorkshopsPageTranslations {
  column1Title: string;
  column2Title: string;
  column3Title: string;
  column3Description: string;
  column3Item1: string;
  column3Item2: string;
  column3Item3: string;
  column3Item4: string;
}

interface Translations {
  navigation: Navigation;
  services: Services;
  individueleCoaching: IndividueleCoachingTranslations;
  home: {
    welcome: string;
    subtitle: string;
    intro: {
      label: string;
      title: string;
      paragraph1: string;
      paragraph2: string;
      features: {
        personalApproach: string;
        practicalMethods: string;
        lastingResults: string;
      }
    };
    features: {
      title: string;
      personalApproach: {
        title: string;
        description: string;
      };
      expertise: {
        title: string;
        description: string;
      };
      results: {
        title: string;
        description: string;
      };
    };
    testimonials: {
      title: string;
    };
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
    services: {
      title: string;
      subtitle: string;
      button: string;
    };
  };
  over: {
    title: string;
    subtitle: string;
    aboutMe: {
      title: string;
      paragraph1: string;
      paragraph2: string;
      paragraph3: string;
      paragraph4: string;
      ctaButton: string;
    };
    mission: {
      title: string;
      description: string;
    };
    vision: {
      title: string;
      description: string;
    };
    cta: {
      title: string;
      description: string;
      button: string;
    };
  };
  diensten: {
    title: string;
    subtitle: string;
    expertiseLabel: string;
    servicesTitle: string;
    servicesDescription: string;
    moreInfoButton: string;
    cta: {
      title: string;
      description: string;
      contactButton: string;
      scheduleButton: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    contactInfo: {
      title: string;
      email: string;
      availability: {
        title: string;
        days: string;
        hours: string;
      };
      company: {
        title: string;
      };
    };
    form: {
      title: string;
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
      service: string;
      submit: string;
      successMessage: string;
      errorMessage: string;
    };
  };
  workshopsPage: WorkshopsPageTranslations;
  common: {
    kvk: string;
    btw: string;
    other: string;
    priceOnRequest: string;
  };
}

export const translations: Record<'nl' | 'en', Translations> = {
  nl: {
    navigation: {
      home: 'Home',
      diensten: 'Diensten',
      over: 'Over',
      events: 'Events',
      tips: 'Tips',
      contact: 'Contact',
      login: 'Inloggen',
      logout: 'Uitloggen',
      premium: 'Premium'
    },
    services: {
      individueleCoaching: 'Individuele Coaching',
      workshops: 'Workshops',
      groepstrainingen: 'Groepstrainingen',
      lesgeven: 'Lesgeven & Public Speaking'
    },
    individueleCoaching: {
      title: 'Individuele Coaching',
      subtitle: 'Persoonlijke begeleiding op maat voor jouw specifieke ontwikkelvraag.',
      description: 'In individuele coaching sessies werken we samen aan jouw persoonlijke en professionele ontwikkeling. Door middel van gerichte vragen en reflectie help ik je inzichten te krijgen in je eigen gedrag, gedachten en gevoelens. Samen ontdekken we nieuwe mogelijkheden en werken we aan concrete doelen die bijdragen aan jouw groei.',
      about: {
        title: 'Over Individuele Coaching',
        paragraph1: 'Als ervaren loopbaancoach help ik je om jouw unieke talenten te ontdekken en maximaal te benutten. Mijn 1-1 coaching biedt jou een persoonlijke, veilige omgeving waarin we samen stapsgewijs inzichtelijk maken wie je bent, wat je capaciteiten zijn en waar je motivatie en ambities liggen.',
        paragraph2: 'Vervolgens kijken we samen naar jouw ervaringen, interesses en waarden, zodat we een helder beeld vormen van de mogelijkheden die bij jou passen. Met een combinatie van doelgerichte strategieën en intuïtieve inzichten creëren we een concreet actieplan dat perfect aansluit op jouw persoonlijke waarden en professionele doelstellingen.',
        paragraph3: 'Mijn begeleiding bestaat uit online coaching gesprekken, maar kunnen ook aanvullende elementen omvatten, zoals opdrachten of het controleren van je CV en motivatiebrief. Ik geloof in een aanpak die zowel authentiek als resultaatgericht is. Door heldere communicatie en oprechte feedback zorg ik ervoor dat jij stap voor stap groeit en jouw carrière naar een hoger niveau tilt.'
      },
      cta: {
        title: 'Klaar om te Starten?',
        description: 'Ben je klaar om jouw potentieel te ontgrendelen en de volgende stap in jouw loopbaan te zetten? Plan vandaag nog een kennismakingsgesprek in en ontdek hoe mijn 1-1 loopbaancoaching jou kan helpen jouw doelen te bereiken!',
        info1: 'Tijdens zo\'n eerste gesprek bespreken we jouw situatie en jouw wensen, waarna we bekijken hoe ik je het beste kan ondersteunen.',
        info2: 'Na ons eerste gesprek kun je beslissen of je de stap wilt maken om samen jouw carrière verder vorm te geven en de vruchten te plukken van doelgerichte coaching.',
        button: 'Plan een Kennismakingsgesprek'
      },
      pricing: {
        singleSessions: {
          title: 'Tarief losse coaching sessies',
          items: [
            'Coachsessies van 1 uur',
            'Voorbereiding en follow-up van de coachsessies door de coach',
            'Premium account met toegang tot exclusieve content, uitgebreide instructies en downloadbare oefeningen',
            'Hand-outs en maatwerk huiswerkopdrachten',
            '(Beperkt) tussentijds contact per mail'
          ],
          price: '€75,- per uur (excl. BTW)',
          button: 'Plan een Kennismakingsgesprek'
        },
        package: {
          title: 'All-in coachpakket',
          items: [
            'Persoonlijke kennismaking inclusief eerste (mondelinge) advies',
            'Opdrachtbevestiging met korte omschrijving',
            'Coachvoorstel met aanleiding en aanpak',
            '10 coachsessies van 1 uur',
            'Voorbereiding en follow-up\'s door de coach',
            'Premium account met toegang tot exclusieve content, uitgebreide instructies en downloadbare oefeningen',
            'Hand-outs en maatwerk huiswerkopdrachten',
            'Review van CV en LinkedIn pagina en bijbehorende adviezen',
            'Indien gewenst (beperkt) tussentijds contact per mail of Whatsapp met benodigde adviezen of feedback'
          ],
          price: '€950,- totaal (excl. BTW)',
          button: 'Plan een Kennismakingsgesprek'
        }
      }
    },
    home: {
      welcome: 'Welkom bij Sterk aan het Werk',
      subtitle: 'Ontdek wat ik voor jou kunnen betekenen',
      intro: {
        label: 'Welkom',
        title: 'Ontdek jouw unieke loopbaanpad',
        paragraph1: 'Als professionele loopbaancoach help ik je om koers te bepalen in je carrière. Ik begeleid je bij het ontdekken van je talenten, het verkennen van mogelijkheden en het maken van bewuste keuzes die passen bij wie jij bent.',
        paragraph2: 'Of je nu vastloopt in je huidige functie, een carrièreswitch overweegt, of simpelweg het maximale uit je professionele leven wilt halen - samen creëren we een helder beeld van jouw ideale loopbaan en de concrete stappen om daar te komen.',
        features: {
          personalApproach: 'Persoonlijke aanpak',
          practicalMethods: 'Praktische methodes',
          lastingResults: 'Blijvende resultaten'
        }
      },
      features: {
        title: 'Wat maakt mij uniek',
        personalApproach: {
          title: 'Persoonlijke aanpak',
          description: 'Coaching die volledig is afgestemd op jouw specifieke situatie en doelen.'
        },
        expertise: {
          title: 'Professionele expertise',
          description: 'Adviezen afgestemd op wetenschappelijk onderzoek én de praktijk.'
        },
        results: {
          title: 'Duurzame resultaten',
          description: 'Concrete tools en strategieën die je blijvend kunt toepassen in je carrière.'
        }
      },
      testimonials: {
        title: 'Wat Anderen Zeggen'
      },
      cta: {
        title: 'Klaar om je loopbaan naar een hoger niveau te tillen?',
        subtitle: 'Neem vandaag nog contact op om een kennismakingsgesprek in te plannen. Samen kijken we naar jouw specifieke situatie en wat ik voor je kan betekenen.',
        button: 'Word premium lid voor €24,99 en krijg een half jaar toegang tot alle exclusieve content!'
      },
      services: {
        title: 'Begin Vandaag Met Je Toekomst',
        subtitle: 'Of je nu op zoek bent naar een nieuwe uitdaging, wilt groeien in je huidige rol, of een complete carrièreswitch overweegt - ik sta klaar om je te begeleiden bij elke stap.',
        button: 'Ontdek Mijn Diensten'
      }
    },
    over: {
      title: 'Over Sterk aan het Werk',
      subtitle: 'Ontdek wie ik ben en hoe ik jou kan helpen',
      aboutMe: {
        title: 'Over mij',
        paragraph1: 'Wat leuk dat je hier bent! Laat me mezelf even voorstellen. Mijn naam is Hanneke van Keulen, een gepassioneerde loopbaancoach en trainer die zich inzet om (young) professionals te helpen hun volledige potentieel te benutten. Met jarenlange ervaring in loopbaanontwikkeling en training geloof ik dat ieder individu over unieke talenten en een persoonlijke visie beschikt die kunnen leiden tot transformerend succes.',
        paragraph2: 'Mijn aanpak kenmerkt zich door betrokkenheid, doelgerichtheid en persoonlijke aandacht. Ik werk nauw samen met mijn cliënten om duidelijkheid te creëren over wie zij zijn, om hun sterke punten te identificeren en uitdagingen te overwinnen. Door wetenschappelijk onderbouwde strategieën te combineren met intuïtieve inzichten, help ik je om jouw acties af te stemmen op je innerlijke waarden. Daarnaast kan ik je helpen om je ambities duidelijk op papier te zetten en deze vervolgens op een overtuigende manier te presenteren naar potentiële werkgevers. Door deze holistische methode versterk je niet alleen je professionele prestaties, maar ook je algehele welzijn.',
        paragraph3: 'Ik zorg ervoor dat elk coaching gesprek en elke training zowel inspirerend als praktisch is. Of je nu een carrièretransitie wilt maken, je kwaliteiten wilt aanscherpen of simpelweg nieuwe kansen wilt verkennen, ik begeleid je stap voor stap. Ik geloof in de kracht van gezamenlijke groei en zet me graag in om je te ondersteunen. Van het visualiseren van je droomcarrière tot het implementeren van uitvoerbare plannen die leiden tot succes: bij mij ben je aan het goede adres.',
        paragraph4: 'Wanneer ik niet aan het coachen ben, investeer ik voortdurend in mijn eigen professionele ontwikkeling door op de hoogte te blijven van de nieuwste trends en onderzoeken op het gebied van coaching en persoonlijke groei. Ik kijk ernaar uit om je te helpen je sterke punten te omarmen, uitdagingen aan te gaan en jouw carrièretraject te transformeren tot een pad van blijvende impact en oprechte voldoening. Laten we samen jouw volgende stap zetten!',
        ctaButton: 'Plan een kennismakingsgesprek'
      },
      mission: {
        title: 'Mijn Missie',
        description: 'Mijn missie is om (young) professionals te helpen hun volledige potentieel te ontdekken en benutten. Door persoonlijke begeleiding en praktische tools help ik je om zelfbewuster en effectiever te worden in je loopbaan en leven.'
      },
      vision: {
        title: 'Mijn Visie',
        description: 'Ik geloof in een wereld waarin iedereen met passie en plezier kan werken, door het inzetten van zijn of haar unieke talenten. Door authentiek te zijn en bewuste keuzes te maken, kun je een carrière opbouwen die bij je past en bijdraagt aan je persoonlijke geluk.'
      },
      cta: {
        title: 'Klaar voor de volgende stap in je carrière?',
        description: 'Plan een vrijblijvend kennismakingsgesprek waarin we bespreken hoe ik je kan helpen jouw professionele doelen te bereiken.',
        button: 'Plan een kennismakingsgesprek'
      }
    },
    diensten: {
      title: 'Mijn Diensten',
      subtitle: 'Ontdek hoe ik je kan helpen bij het bereiken van je carrièredoelen',
      expertiseLabel: 'Expertise en maatwerk',
      servicesTitle: 'Mijn Diensten',
      servicesDescription: 'Met jarenlange ervaring bied ik verschillende diensten aan, altijd met persoonlijke aandacht en focus op jouw specifieke situatie en doelen.',
      moreInfoButton: 'Meer informatie',
      cta: {
        title: 'Klaar om de Volgende Stap te Zetten?',
        description: 'Laat mij je helpen bij het vinden van je droombaan en het ontwikkelen van je carrière.',
        contactButton: 'Neem contact op',
        scheduleButton: 'Plan een Gesprek'
      }
    },
    contact: {
      title: 'Contact',
      subtitle: 'Neem contact met mij op voor een vrijblijvend gesprek',
      contactInfo: {
        title: 'Mijn Contactgegevens',
        email: 'Email',
        availability: {
          title: 'Beschikbaarheid',
          days: 'Maandag - Vrijdag',
          hours: '13:00 - 17:00'
        },
        company: {
          title: 'Bedrijfsgegevens'
        }
      },
      form: {
        title: 'Stuur mij een bericht',
        name: 'Naam',
        email: 'Email',
        phone: 'Telefoon',
        subject: 'Onderwerp',
        message: 'Bericht',
        service: 'Dienst',
        submit: 'Versturen',
        successMessage: 'Je bericht is succesvol verzonden. Ik neem zo snel mogelijk contact met je op.',
        errorMessage: 'Er is iets misgegaan. Probeer het later opnieuw of neem direct contact op via email.'
      }
    },
    workshopsPage: {
      column1Title: 'Personal Development Trainingen',
      column2Title: 'Professional Development Workshops',
      column3Title: 'Training op Maat',
      column3Description: 'Wil je een workshop of training specifiek voor jouw team of organisatie? Ik ontwikkel samen met jou een programma dat perfect aansluit bij jullie behoeften.',
      column3Item1: 'Specifiek afgestemd op jouw team',
      column3Item2: 'Onderwerpen in overleg',
      column3Item3: 'Aansluitend bij jullie leerdoelen',
      column3Item4: 'Flexibele planning en locatie'
    },
    common: {
      kvk: 'KvK',
      btw: 'BTW',
      other: 'Anders',
      priceOnRequest: 'Prijs op aanvraag'
    }
  },
  en: {
    navigation: {
      home: 'Home',
      diensten: 'Services',
      over: 'About',
      events: 'Events',
      tips: 'Tips',
      contact: 'Contact',
      login: 'Login',
      logout: 'Logout',
      premium: 'Premium'
    },
    services: {
      individueleCoaching: 'Individual Coaching',
      workshops: 'Workshops',
      groepstrainingen: 'Group Training',
      lesgeven: 'Teaching & Public Speaking'
    },
    individueleCoaching: {
      title: 'Individual Coaching',
      subtitle: 'Personalized guidance tailored to your specific development needs.',
      description: 'In individual coaching sessions, we work together on your personal and professional development. Through targeted questions and reflection, I help you gain insights into your own behavior, thoughts, and feelings. Together we discover new possibilities and work on concrete goals that contribute to your growth.',
      about: {
        title: 'About Individual Coaching',
        paragraph1: 'As an experienced career coach, I help you discover your unique talents and maximize them. My 1-1 coaching offers you a personal, safe environment where we systematically clarify who you are, what your capabilities are, and where your motivation and ambitions lie.',
        paragraph2: 'We then look together at your experiences, interests, and values to form a clear picture of the opportunities that suit you. With a combination of goal-oriented strategies and intuitive insights, we create a concrete action plan that perfectly aligns with your personal values and professional objectives.',
        paragraph3: 'My guidance consists of online coaching sessions, but can also include additional elements, such as assignments or reviewing your CV and cover letter. I believe in an approach that is both authentic and results-oriented. Through clear communication and honest feedback, I ensure that you grow step by step and elevate your career to a higher level.'
      },
      cta: {
        title: 'Ready to Start?',
        description: 'Are you ready to unlock your potential and take the next step in your career? Schedule an introductory meeting today and discover how my 1-1 career coaching can help you achieve your goals!',
        info1: 'During this first meeting, we\'ll discuss your situation and your wishes, after which we\'ll look at how I can best support you.',
        info2: 'After our first conversation, you can decide whether you want to take the step to shape your career together and reap the benefits of targeted coaching.',
        button: 'Schedule an Introductory Meeting'
      },
      pricing: {
        singleSessions: {
          title: 'Individual coaching sessions rate',
          items: [
            'Coaching sessions of 1 hour',
            'Preparation and follow-up of coaching sessions by the coach',
            'Premium account with access to exclusive content, extensive instructions, and downloadable exercises',
            'Handouts and customized homework assignments',
            '(Limited) interim contact by email'
          ],
          price: '€75,- per hour (excl. VAT)',
          button: 'Schedule an Introductory Meeting'
        },
        package: {
          title: 'All-inclusive coaching package',
          items: [
            'Personal introduction including first (verbal) advice',
            'Order confirmation with brief description',
            'Coaching proposal with reason and approach',
            '10 coaching sessions of 1 hour',
            'Preparation and follow-ups by the coach',
            'Premium account with access to exclusive content, extensive instructions, and downloadable exercises',
            'Handouts and customized homework assignments',
            'Review of CV and LinkedIn page with accompanying advice',
            'If desired, (limited) interim contact by email or WhatsApp with necessary advice or feedback'
          ],
          price: '€950,- total (excl. VAT)',
          button: 'Schedule an Introductory Meeting'
        }
      }
    },
    home: {
      welcome: 'Welcome to Sterk aan het Werk',
      subtitle: 'Discover what I can do for you',
      intro: {
        label: 'Welcome',
        title: 'Discover your unique career path',
        paragraph1: 'As a professional career coach, I help you navigate your career. I guide you in discovering your talents, exploring possibilities, and making conscious choices that align with who you are.',
        paragraph2: 'Whether you\'re stuck in your current position, considering a career switch, or simply want to get the most out of your professional life - together we create a clear vision of your ideal career and the concrete steps to get there.',
        features: {
          personalApproach: 'Personal approach',
          practicalMethods: 'Practical methods',
          lastingResults: 'Lasting results'
        }
      },
      features: {
        title: 'What makes me unique',
        personalApproach: {
          title: 'Personal approach',
          description: 'Coaching that is completely tailored to your specific situation and goals.'
        },
        expertise: {
          title: 'Professional expertise',
          description: 'Advice based on scientific research and practical experience.'
        },
        results: {
          title: 'Sustainable results',
          description: 'Concrete tools and strategies that you can apply permanently in your career.'
        }
      },
      testimonials: {
        title: 'What Others Say'
      },
      cta: {
        title: 'Ready to take your career to the next level?',
        subtitle: 'Contact me today to schedule an introductory meeting. Together we will look at your specific situation and how I can help you.',
        button: 'Contact me'
      },
      services: {
        title: 'Start With Your Future Today',
        subtitle: 'Whether you\'re looking for a new challenge, want to grow in your current role, or are considering a complete career switch - we are ready to guide you every step of the way.',
        button: 'Discover Our Services'
      }
    },
    over: {
      title: 'About Sterk aan het Werk',
      subtitle: 'Discover who I am and how I can help you',
      aboutMe: {
        title: 'About me',
        paragraph1: 'Great to have you here! Let me introduce myself. My name is Hanneke van Keulen, a passionate career coach and trainer dedicated to helping (young) professionals reach their full potential. With years of experience in career development and training, I believe every individual has unique talents and a personal vision that can lead to transformative success.',
        paragraph2: 'My approach is characterized by commitment, purposefulness, and personal attention. I work closely with my clients to create clarity about who they are, identify their strengths, and overcome challenges. By combining scientifically grounded strategies with intuitive insights, I help you align your actions with your inner values. I can also help you clearly articulate your ambitions on paper and then present them convincingly to potential employers. Through this holistic method, you strengthen not only your professional performance but also your overall well-being.',
        paragraph3: 'I ensure that each coaching conversation and training is both inspiring and practical. Whether you want to make a career transition, refine your qualities, or simply explore new opportunities, I guide you step by step. I believe in the power of collective growth and am committed to supporting you. From visualizing your dream career to implementing actionable plans that lead to success: you\'ve come to the right place.',
        paragraph4: 'When I\'m not coaching, I continuously invest in my own professional development by staying informed about the latest trends and research in coaching and personal growth. I look forward to helping you embrace your strengths, address challenges, and transform your career journey into a path of lasting impact and genuine satisfaction. Let\'s take your next step together!',
        ctaButton: 'Schedule a consultation'
      },
      mission: {
        title: 'My Mission',
        description: 'My mission is to help (young) professionals discover and utilize their full potential. Through personal guidance and practical tools, I help you become more self-aware and effective in your career and life.'
      },
      vision: {
        title: 'My Vision',
        description: 'I believe in a world where everyone can work with passion and joy by utilizing their unique talents. By being authentic and making conscious choices, you can build a career that suits you and contributes to your personal happiness.'
      },
      cta: {
        title: 'Ready for the next step in your career?',
        description: 'Schedule a free consultation where we\'ll discuss how I can help you achieve your professional goals.',
        button: 'Schedule a consultation'
      }
    },
    diensten: {
      title: 'Our Services',
      subtitle: 'Discover how we can help you achieve your career goals',
      expertiseLabel: 'Expertise and customization',
      servicesTitle: 'My Services',
      servicesDescription: 'With years of experience, I offer various services, always with personal attention and focus on your specific situation and goals.',
      moreInfoButton: 'More information',
      cta: {
        title: 'Ready to Take the Next Step?',
        description: 'Let me help you find your dream job and develop your career.',
        contactButton: 'Contact me',
        scheduleButton: 'Schedule a Meeting'
      }
    },
    contact: {
      title: 'Contact',
      subtitle: 'Contact me for a free consultation',
      contactInfo: {
        title: 'My Contact Details',
        email: 'Email',
        availability: {
          title: 'Availability',
          days: 'Monday - Friday',
          hours: '13:00 - 17:00'
        },
        company: {
          title: 'Company Details'
        }
      },
      form: {
        title: 'Send me a message',
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        subject: 'Subject',
        message: 'Message',
        service: 'Service',
        submit: 'Send',
        successMessage: 'Your message has been successfully sent. I will contact you as soon as possible.',
        errorMessage: 'Something went wrong. Please try again later or contact me directly via email.'
      }
    },
    workshopsPage: {
      column1Title: 'Personal Development Training',
      column2Title: 'Professional Development Workshops',
      column3Title: 'Custom Training',
      column3Description: 'Do you want a workshop or training specifically for your team or organization? I will develop a program with you that perfectly fits your needs.',
      column3Item1: 'Specifically tailored to your team',
      column3Item2: 'Topics discussed in consultation',
      column3Item3: 'Aligned with your learning goals',
      column3Item4: 'Flexible planning and location'
    },
    common: {
      kvk: 'Chamber of Commerce',
      btw: 'VAT',
      other: 'Other',
      priceOnRequest: 'Price on request'
    }
  }
}; 
/* Goethe-style A2/B1 mock exams (3 per level): Lesen, Hören, Sprachbausteine (B1), Schreiben. */
const EXAMS = [
  {
    "id": "a2-mock-1",
    "level": "A2",
    "title": "A2 Mock Exam 1",
    "subtitle": "Everyday situations: shopping, appointments, and daily routines.",
    "parts": [
      {
        "id": "a2-mock-1-lesen-1",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 1",
        "instructions": "Match each situation below to the correct advertisement. Read the seven advertisements first. Two advertisements will not be used.",
        "passage": "A) Supermarkt Frisch & Günstig: Wir haben jeden Tag frisches Obst und Gemüse zu günstigen Preisen. Montag bis Samstag von 7 bis 20 Uhr geöffnet. Diese Woche: Äpfel im Angebot!\nB) Friseursalon Schön: Termine von Montag bis Freitag, 9 bis 18 Uhr. Rufen Sie uns an oder kommen Sie vorbei. Wir schneiden und färben Ihre Haare.\nC) Fitnessstudio FitLife: Neue Kurse ab nächster Woche! Yoga, Spinning und mehr. Erste Woche kostenlos testen.\nD) Buchhandlung Lesefreude: Romane, Reiseführer und Zeitschriften für jeden Geschmack. Geöffnet von Dienstag bis Samstag, 10 bis 19 Uhr.\nE) Apotheke am Markt: Medikamente und persönliche Beratung. Unser Team hilft Ihnen gerne bei Fragen zu Ihrer Gesundheit. Notdienst am Wochenende.\nF) Restaurant Sonnenschein: Mittagstisch von Montag bis Freitag. Auch Lieferservice nach Hause – bestellen Sie einfach telefonisch.\nG) Waschsalon Sauber: Waschmaschinen und Trockner rund um die Uhr. 3 Euro pro Stunde. Keine Anmeldung nötig.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Sie brauchen Kopfschmerztabletten und möchten sich beraten lassen.",
            "options": [
              "A) Supermarkt Frisch & Günstig: Wir haben jeden Tag frisches Obst und Gemüse zu günstigen Preisen. Montag bis Samstag von 7 bis 20 Uhr geöffnet. Diese Woche: Äpfel im Angebot!",
              "B) Friseursalon Schön: Termine von Montag bis Freitag, 9 bis 18 Uhr. Rufen Sie uns an oder kommen Sie vorbei. Wir schneiden und färben Ihre Haare.",
              "E) Apotheke am Markt: Medikamente und persönliche Beratung. Unser Team hilft Ihnen gerne bei Fragen zu Ihrer Gesundheit. Notdienst am Wochenende.",
              "G) Waschsalon Sauber: Waschmaschinen und Trockner rund um die Uhr. 3 Euro pro Stunde. Keine Anmeldung nötig."
            ],
            "correct": 2,
            "explain": "The Apotheke am Markt ad explicitly offers medications and personal health advice, matching the need for headache tablets and consultation."
          },
          {
            "prompt": "Ihre Haare sind sehr lang und Sie möchten einen neuen Termin vereinbaren.",
            "options": [
              "C) Fitnessstudio FitLife: Neue Kurse ab nächster Woche! Yoga, Spinning und mehr. Erste Woche kostenlos testen.",
              "B) Friseursalon Schön: Termine von Montag bis Freitag, 9 bis 18 Uhr. Rufen Sie uns an oder kommen Sie vorbei. Wir schneiden und färben Ihre Haare.",
              "D) Buchhandlung Lesefreude: Romane, Reiseführer und Zeitschriften für jeden Geschmack. Geöffnet von Dienstag bis Samstag, 10 bis 19 Uhr.",
              "F) Restaurant Sonnenschein: Mittagstisch von Montag bis Freitag. Auch Lieferservice nach Hause – bestellen Sie einfach telefonisch."
            ],
            "correct": 1,
            "explain": "Friseursalon Schön offers haircut appointments, exactly matching the need to book a hairdresser appointment for long hair."
          },
          {
            "prompt": "Sie möchten gesund essen und günstig Obst und Gemüse kaufen.",
            "options": [
              "A) Supermarkt Frisch & Günstig: Wir haben jeden Tag frisches Obst und Gemüse zu günstigen Preisen. Montag bis Samstag von 7 bis 20 Uhr geöffnet. Diese Woche: Äpfel im Angebot!",
              "E) Apotheke am Markt: Medikamente und persönliche Beratung. Unser Team hilft Ihnen gerne bei Fragen zu Ihrer Gesundheit. Notdienst am Wochenende.",
              "G) Waschsalon Sauber: Waschmaschinen und Trockner rund um die Uhr. 3 Euro pro Stunde. Keine Anmeldung nötig.",
              "C) Fitnessstudio FitLife: Neue Kurse ab nächster Woche! Yoga, Spinning und mehr. Erste Woche kostenlos testen."
            ],
            "correct": 0,
            "explain": "Supermarkt Frisch & Günstig advertises cheap fresh fruit and vegetables every day, directly matching this situation."
          },
          {
            "prompt": "Sie haben keine Zeit zu kochen und möchten Essen nach Hause bestellen.",
            "options": [
              "D) Buchhandlung Lesefreude: Romane, Reiseführer und Zeitschriften für jeden Geschmack. Geöffnet von Dienstag bis Samstag, 10 bis 19 Uhr.",
              "F) Restaurant Sonnenschein: Mittagstisch von Montag bis Freitag. Auch Lieferservice nach Hause – bestellen Sie einfach telefonisch.",
              "B) Friseursalon Schön: Termine von Montag bis Freitag, 9 bis 18 Uhr. Rufen Sie uns an oder kommen Sie vorbei. Wir schneiden und färben Ihre Haare.",
              "C) Fitnessstudio FitLife: Neue Kurse ab nächster Woche! Yoga, Spinning und mehr. Erste Woche kostenlos testen."
            ],
            "correct": 1,
            "explain": "Restaurant Sonnenschein explicitly offers a delivery service to bring food home, matching the need to order food without cooking."
          },
          {
            "prompt": "Sie möchten ein neues Buch für den Urlaub kaufen.",
            "options": [
              "G) Waschsalon Sauber: Waschmaschinen und Trockner rund um die Uhr. 3 Euro pro Stunde. Keine Anmeldung nötig.",
              "A) Supermarkt Frisch & Günstig: Wir haben jeden Tag frisches Obst und Gemüse zu günstigen Preisen. Montag bis Samstag von 7 bis 20 Uhr geöffnet. Diese Woche: Äpfel im Angebot!",
              "D) Buchhandlung Lesefreude: Romane, Reiseführer und Zeitschriften für jeden Geschmack. Geöffnet von Dienstag bis Samstag, 10 bis 19 Uhr.",
              "E) Apotheke am Markt: Medikamente und persönliche Beratung. Unser Team hilft Ihnen gerne bei Fragen zu Ihrer Gesundheit. Notdienst am Wochenende."
            ],
            "correct": 2,
            "explain": "Buchhandlung Lesefreude sells novels and travel guides, matching the wish to buy a new book for vacation."
          }
        ]
      },
      {
        "id": "a2-mock-1-lesen-2",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 2",
        "instructions": "Read the text. Are the statements Richtig (true) or Falsch (false)?",
        "passage": "Anna steht jeden Morgen um sechs Uhr auf. Zuerst duscht sie und frühstückt mit ihrer Familie. Um acht Uhr fährt sie mit dem Bus zur Arbeit, denn ihr Auto ist kaputt. Nach der Arbeit geht sie meistens einkaufen, bevor sie nach Hause kommt. Am Abend kocht sie gern und isst mit ihrem Mann zusammen. Am Wochenende schläft sie länger und trifft Freunde.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Anna steht um sechs Uhr auf.",
            "correct": true,
            "explain": "The text says directly: 'Anna steht jeden Morgen um sechs Uhr auf.'"
          },
          {
            "prompt": "Anna fährt mit dem Auto zur Arbeit.",
            "correct": false,
            "explain": "The text says her car is broken ('ihr Auto ist kaputt') so she takes the bus instead."
          },
          {
            "prompt": "Anna geht nach der Arbeit oft einkaufen.",
            "correct": true,
            "explain": "The text states 'Nach der Arbeit geht sie meistens einkaufen'."
          },
          {
            "prompt": "Anna isst abends allein.",
            "correct": false,
            "explain": "The text says she eats together with her husband in the evening ('isst mit ihrem Mann zusammen')."
          },
          {
            "prompt": "Am Wochenende steht Anna früh auf.",
            "correct": false,
            "explain": "The text says on weekends she sleeps longer ('schläft länger'), not that she gets up early."
          },
          {
            "prompt": "Anna kocht gern am Abend.",
            "correct": true,
            "explain": "The text states 'Am Abend kocht sie gern'."
          }
        ]
      },
      {
        "id": "a2-mock-1-hoeren-1a",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Achtung, liebe Fahrgäste! Der Zug nach München hat heute zehn Minuten Verspätung. Wir bitten um Ihr Verständnis.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Was ist das Problem?",
            "options": [
              "Der Zug fällt aus.",
              "Der Zug kommt später.",
              "Der Zug fährt früher.",
              "Der Bahnhof ist geschlossen."
            ],
            "correct": 1,
            "explain": "The announcement says the train has ten minutes of delay ('Verspätung'), meaning it arrives later."
          }
        ]
      },
      {
        "id": "a2-mock-1-hoeren-1b",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Liebe Kunden, unser Geschäft schließt heute schon um 16 Uhr, weil wir ein Firmenfest haben. Morgen sind wir wieder normal geöffnet.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Warum schließt das Geschäft früher?",
            "options": [
              "Es ist Feiertag.",
              "Es gibt eine Firmenfeier.",
              "Es ist kaputt.",
              "Es ist Sonntag."
            ],
            "correct": 1,
            "explain": "The announcement says they are closing early because of a company party ('Firmenfest')."
          }
        ]
      },
      {
        "id": "a2-mock-1-hoeren-1c",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "A: Guten Tag, ich möchte einen Termin beim Arzt. B: Gerne, haben Sie am Donnerstag um 14 Uhr Zeit? A: Ja, das passt gut.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wann ist der Termin?",
            "options": [
              "Mittwoch 14 Uhr",
              "Donnerstag 14 Uhr",
              "Donnerstag 16 Uhr",
              "Freitag 14 Uhr"
            ],
            "correct": 1,
            "explain": "Speaker B proposes Thursday at 2pm ('Donnerstag um 14 Uhr') and speaker A agrees."
          }
        ]
      },
      {
        "id": "a2-mock-1-hoeren-1d",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Wetterbericht: Heute scheint die Sonne, aber am Nachmittag wird es windig. Morgen regnet es den ganzen Tag.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wie wird das Wetter morgen?",
            "options": [
              "Sonnig",
              "Windig",
              "Regnerisch",
              "Schnee"
            ],
            "correct": 2,
            "explain": "The forecast says tomorrow it will rain all day ('morgen regnet es den ganzen Tag')."
          }
        ]
      },
      {
        "id": "a2-mock-1-hoeren-1e",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Achtung! Der Aufzug ist heute außer Betrieb. Bitte benutzen Sie die Treppe.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Was sollen die Leute benutzen?",
            "options": [
              "Den Aufzug",
              "Die Treppe",
              "Das Auto",
              "Den Bus"
            ],
            "correct": 1,
            "explain": "The announcement directly instructs people to use the stairs ('Bitte benutzen Sie die Treppe') since the elevator is out of service."
          }
        ]
      },
      {
        "id": "a2-mock-1-hoeren-2",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 2",
        "instructions": "You will hear a dialogue about planning a weekend trip. Are the statements Richtig (true) or Falsch (false)?",
        "audioText": "A: Hallo Sofia, hast du Lust, am Wochenende mit mir nach Hamburg zu fahren? B: Das klingt toll! Wann fährt der Zug? A: Der Zug fährt Samstag früh um acht Uhr und kommt um elf Uhr an. B: Super, und wo übernachten wir? A: Ich habe schon ein Hotel in der Nähe vom Bahnhof gebucht, es ist nicht teuer. B: Prima! Was machen wir dort? A: Wir können das Museum besuchen und am Abend essen wir in einem Restaurant am Hafen. B: Klingt perfekt. Ich freue mich schon!",
        "type": "tf",
        "questions": [
          {
            "prompt": "Sofia und ihr Freund fahren am Wochenende nach Hamburg.",
            "correct": true,
            "explain": "The dialogue opens with the invitation to travel to Hamburg together at the weekend, which Sofia accepts."
          },
          {
            "prompt": "Der Zug fährt am Samstagabend.",
            "correct": false,
            "explain": "The train leaves Saturday morning at eight o'clock ('Samstag früh um acht Uhr'), not in the evening."
          },
          {
            "prompt": "Sie haben noch kein Hotel gebucht.",
            "correct": false,
            "explain": "The man says he has already booked a hotel near the station ('Ich habe schon ein Hotel... gebucht')."
          },
          {
            "prompt": "Sie wollen ein Museum besuchen.",
            "correct": true,
            "explain": "He says 'Wir können das Museum besuchen', confirming the museum visit plan."
          },
          {
            "prompt": "Sie essen abends zu Hause.",
            "correct": false,
            "explain": "The dialogue says they will eat in the evening at a restaurant by the harbor ('in einem Restaurant am Hafen'), not at home."
          }
        ]
      },
      {
        "id": "a2-mock-1-schreiben-1",
        "skill": "schreiben",
        "teilLabel": "Schreiben – Teil 1",
        "instructions": "Write a short, informal message (about 30-40 words). Cover all three points below.",
        "type": "writing",
        "prompt": "Your friend invited you to a birthday party, but you cannot come. Write a message to your friend.",
        "bulletPoints": [
          "Thank your friend for the invitation",
          "Explain why you cannot come",
          "Suggest meeting another time"
        ],
        "minWords": 30,
        "sampleAnswer": "Liebe Julia, vielen Dank für die Einladung zu deiner Geburtstagsparty! Ich komme leider nicht, weil ich am Samstag arbeiten muss. Das tut mir sehr leid. Können wir uns nächste Woche treffen und zusammen Kaffee trinken? Ich wünsche dir alles Gute zum Geburtstag! Liebe Grüße, Anna",
        "checklist": [
          "Used an appropriate greeting and closing",
          "Addressed all 3 bullet points",
          "At least 30 words",
          "Verbs correctly conjugated and in position 2 in main clauses"
        ]
      }
    ]
  },
  {
    "id": "a2-mock-2",
    "level": "A2",
    "title": "A2 Mock Exam 2",
    "subtitle": "Travel preparations, weather, and health appointments.",
    "parts": [
      {
        "id": "a2-mock-2-lesen-1",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 1",
        "instructions": "Match each situation below to the correct advertisement. Read the seven advertisements first. Two advertisements will not be used.",
        "passage": "A) Reisebüro Sonnenstrand: Günstige Reisen nach Italien, Spanien und Griechenland. Flug und Hotel aus einer Hand. Beratung kostenlos.\nB) Arztpraxis Dr. Meier: Termine von Montag bis Freitag, auch bei Fieber und Erkältung. Bitte rufen Sie vorher an.\nC) Kaufhaus Mode & Mehr: Koffer, Taschen und Reiseartikel in großer Auswahl. Diese Woche 20% Rabatt auf Koffer.\nD) Bank Sparkasse Nord: Geld wechseln und Reiseschecks. Öffnungszeiten Montag bis Freitag, 9 bis 16 Uhr.\nE) Versicherung SicherReisen: Reiseversicherung schon ab 15 Euro pro Woche. Schutz bei Krankheit und Unfall im Ausland.\nF) Fitnessstudio AktivPlus: Neue Geräte und Kurse für Ihre Fitness. Erste Probewoche gratis.\nG) Bäckerei Goldkorn: Frisches Brot und Brötchen jeden Morgen. Auch Kuchen für Geburtstage.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Sie haben Fieber und Halsschmerzen und brauchen einen Arzttermin.",
            "options": [
              "B) Arztpraxis Dr. Meier: Termine von Montag bis Freitag, auch bei Fieber und Erkältung. Bitte rufen Sie vorher an.",
              "E) Versicherung SicherReisen: Reiseversicherung schon ab 15 Euro pro Woche. Schutz bei Krankheit und Unfall im Ausland.",
              "F) Fitnessstudio AktivPlus: Neue Geräte und Kurse für Ihre Fitness. Erste Probewoche gratis.",
              "G) Bäckerei Goldkorn: Frisches Brot und Brötchen jeden Morgen. Auch Kuchen für Geburtstage."
            ],
            "correct": 0,
            "explain": "Arztpraxis Dr. Meier explicitly offers appointments for fever and colds, matching the symptoms described."
          },
          {
            "prompt": "Sie möchten eine Reise nach Italien günstig buchen.",
            "options": [
              "D) Bank Sparkasse Nord: Geld wechseln und Reiseschecks. Öffnungszeiten Montag bis Freitag, 9 bis 16 Uhr.",
              "C) Kaufhaus Mode & Mehr: Koffer, Taschen und Reiseartikel in großer Auswahl. Diese Woche 20% Rabatt auf Koffer.",
              "A) Reisebüro Sonnenstrand: Günstige Reisen nach Italien, Spanien und Griechenland. Flug und Hotel aus einer Hand. Beratung kostenlos.",
              "F) Fitnessstudio AktivPlus: Neue Geräte und Kurse für Ihre Fitness. Erste Probewoche gratis."
            ],
            "correct": 2,
            "explain": "Reisebüro Sonnenstrand offers cheap trips to Italy specifically, matching the request."
          },
          {
            "prompt": "Ihr Koffer ist kaputt und Sie brauchen einen neuen.",
            "options": [
              "G) Bäckerei Goldkorn: Frisches Brot und Brötchen jeden Morgen. Auch Kuchen für Geburtstage.",
              "C) Kaufhaus Mode & Mehr: Koffer, Taschen und Reiseartikel in großer Auswahl. Diese Woche 20% Rabatt auf Koffer.",
              "B) Arztpraxis Dr. Meier: Termine von Montag bis Freitag, auch bei Fieber und Erkältung. Bitte rufen Sie vorher an.",
              "E) Versicherung SicherReisen: Reiseversicherung schon ab 15 Euro pro Woche. Schutz bei Krankheit und Unfall im Ausland."
            ],
            "correct": 1,
            "explain": "Kaufhaus Mode & Mehr sells suitcases with a current discount, matching the need for a new suitcase."
          },
          {
            "prompt": "Sie möchten vor der Reise Geld wechseln.",
            "options": [
              "A) Reisebüro Sonnenstrand: Günstige Reisen nach Italien, Spanien und Griechenland. Flug und Hotel aus einer Hand. Beratung kostenlos.",
              "F) Fitnessstudio AktivPlus: Neue Geräte und Kurse für Ihre Fitness. Erste Probewoche gratis.",
              "G) Bäckerei Goldkorn: Frisches Brot und Brötchen jeden Morgen. Auch Kuchen für Geburtstage.",
              "D) Bank Sparkasse Nord: Geld wechseln und Reiseschecks. Öffnungszeiten Montag bis Freitag, 9 bis 16 Uhr."
            ],
            "correct": 3,
            "explain": "Bank Sparkasse Nord offers currency exchange and travel checks, matching the need to exchange money before travel."
          },
          {
            "prompt": "Sie brauchen eine Reiseversicherung für den Urlaub.",
            "options": [
              "E) Versicherung SicherReisen: Reiseversicherung schon ab 15 Euro pro Woche. Schutz bei Krankheit und Unfall im Ausland.",
              "B) Arztpraxis Dr. Meier: Termine von Montag bis Freitag, auch bei Fieber und Erkältung. Bitte rufen Sie vorher an.",
              "C) Kaufhaus Mode & Mehr: Koffer, Taschen und Reiseartikel in großer Auswahl. Diese Woche 20% Rabatt auf Koffer.",
              "D) Bank Sparkasse Nord: Geld wechseln und Reiseschecks. Öffnungszeiten Montag bis Freitag, 9 bis 16 Uhr."
            ],
            "correct": 0,
            "explain": "Versicherung SicherReisen offers travel insurance directly, matching the request for vacation insurance."
          }
        ]
      },
      {
        "id": "a2-mock-2-lesen-2",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 2",
        "instructions": "Read the text. Are the statements Richtig (true) or Falsch (false)?",
        "passage": "Markus möchte nächste Woche in den Bergen wandern. Er schaut im Internet nach dem Wetter. Am Montag soll es sonnig und warm sein, aber am Dienstag regnet es stark. Am Mittwoch gibt es Wind, aber keinen Regen. Markus plant deshalb, am Montag zu wandern und am Dienstag zu Hause zu bleiben. Für den Mittwoch möchte er vielleicht einkaufen gehen.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Markus möchte in den Bergen wandern.",
            "correct": true,
            "explain": "The text states 'Markus möchte nächste Woche in den Bergen wandern.'"
          },
          {
            "prompt": "Am Montag regnet es stark.",
            "correct": false,
            "explain": "The text says Monday will be sunny and warm; it is Tuesday that has strong rain."
          },
          {
            "prompt": "Am Dienstag bleibt Markus zu Hause.",
            "correct": true,
            "explain": "The text says he plans to stay home on Tuesday ('am Dienstag zu Hause zu bleiben') because of the rain."
          },
          {
            "prompt": "Am Mittwoch gibt es keinen Wind.",
            "correct": false,
            "explain": "The text says Wednesday will have wind ('Am Mittwoch gibt es Wind'), so this statement is false."
          },
          {
            "prompt": "Markus hat kein Wetter im Internet nachgeschaut.",
            "correct": false,
            "explain": "The text says he checks the weather online ('Er schaut im Internet nach dem Wetter'), contradicting this statement."
          },
          {
            "prompt": "Am Mittwoch möchte Markus vielleicht einkaufen.",
            "correct": true,
            "explain": "The text ends with 'Für den Mittwoch möchte er vielleicht einkaufen gehen.'"
          }
        ]
      },
      {
        "id": "a2-mock-2-hoeren-1a",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Liebe Reisende, der Flug nach Rom hat eine Verspätung von 30 Minuten. Wir bitten Sie, noch im Wartebereich zu bleiben.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wie lange ist die Verspätung?",
            "options": [
              "10 Minuten",
              "20 Minuten",
              "30 Minuten",
              "60 Minuten"
            ],
            "correct": 2,
            "explain": "The announcement states the flight has a delay of 30 minutes ('eine Verspätung von 30 Minuten')."
          }
        ]
      },
      {
        "id": "a2-mock-2-hoeren-1b",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "A: Guten Tag, ich habe starke Kopfschmerzen und etwas Fieber. B: Dann sollten Sie zu Hause bleiben und viel trinken. Nehmen Sie auch diese Tabletten, dreimal am Tag.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Was soll der Patient tun?",
            "options": [
              "Zur Arbeit gehen",
              "Zu Hause bleiben und trinken",
              "Sofort ins Krankenhaus",
              "Sport machen"
            ],
            "correct": 1,
            "explain": "Speaker B advises staying home and drinking plenty ('zu Hause bleiben und viel trinken')."
          }
        ]
      },
      {
        "id": "a2-mock-2-hoeren-1c",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Achtung, liebe Fahrgäste, Gleis 3 ist heute gesperrt. Der Zug nach Berlin fährt von Gleis 5 ab.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Von welchem Gleis fährt der Zug ab?",
            "options": [
              "Gleis 3",
              "Gleis 4",
              "Gleis 5",
              "Gleis 6"
            ],
            "correct": 2,
            "explain": "The announcement says the train to Berlin departs from platform 5 ('fährt von Gleis 5 ab') because platform 3 is closed."
          }
        ]
      },
      {
        "id": "a2-mock-2-hoeren-1d",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Wetterwarnung: Heute Abend gibt es starken Wind und Regen. Bleiben Sie wenn möglich zu Hause.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wovor wird gewarnt?",
            "options": [
              "Hitze",
              "Schnee",
              "Wind und Regen",
              "Nebel"
            ],
            "correct": 2,
            "explain": "The weather warning mentions strong wind and rain ('starken Wind und Regen')."
          }
        ]
      },
      {
        "id": "a2-mock-2-hoeren-1e",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Liebe Kunden, bitte denken Sie daran, Ihren Reisepass und Ihre Versicherungskarte für die Reise mitzubringen.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Was sollen die Kunden mitbringen?",
            "options": [
              "Nur Geld",
              "Reisepass und Versicherungskarte",
              "Nur Kleidung",
              "Ein Buch"
            ],
            "correct": 1,
            "explain": "The announcement directly says to bring passport and insurance card ('Reisepass und Ihre Versicherungskarte')."
          }
        ]
      },
      {
        "id": "a2-mock-2-hoeren-2",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 2",
        "instructions": "You will hear a phone call to a doctor's office about a travel vaccination. Are the statements Richtig (true) or Falsch (false)?",
        "audioText": "A: Guten Tag, Praxis Dr. Keller, was kann ich für Sie tun? B: Guten Tag, ich fahre nächste Woche nach Spanien und brauche eine Impfung. A: Kein Problem, haben Sie am Mittwoch um 10 Uhr Zeit? B: Am Mittwoch kann ich leider nicht, ich arbeite den ganzen Tag. Geht es auch am Donnerstag? A: Ja, Donnerstag um 15 Uhr ist frei. B: Perfekt, das passt gut. A: Bringen Sie bitte Ihren Impfpass mit. B: Mache ich, vielen Dank!",
        "type": "tf",
        "questions": [
          {
            "prompt": "Der Anrufer möchte nach Spanien fahren.",
            "correct": true,
            "explain": "The caller says 'ich fahre nächste Woche nach Spanien'."
          },
          {
            "prompt": "Der Anrufer braucht eine Impfung.",
            "correct": true,
            "explain": "The caller states he needs a vaccination ('brauche eine Impfung')."
          },
          {
            "prompt": "Der Termin ist am Mittwoch um 10 Uhr.",
            "correct": false,
            "explain": "The caller cannot make Wednesday because he works all day; the final appointment is Thursday at 3pm."
          },
          {
            "prompt": "Der Anrufer kann am Mittwoch nicht, weil er arbeitet.",
            "correct": true,
            "explain": "The caller explains 'Am Mittwoch kann ich leider nicht, ich arbeite den ganzen Tag.'"
          },
          {
            "prompt": "Der Anrufer soll nichts mitbringen.",
            "correct": false,
            "explain": "The receptionist asks him to bring his vaccination record ('Bringen Sie bitte Ihren Impfpass mit'), so this statement is false."
          }
        ]
      },
      {
        "id": "a2-mock-2-schreiben-1",
        "skill": "schreiben",
        "teilLabel": "Schreiben – Teil 1",
        "instructions": "Write a short, informal message (about 30-40 words). Cover all three points below.",
        "type": "writing",
        "prompt": "You are sick and cannot go to work today. Write a short message to your colleague or boss.",
        "bulletPoints": [
          "Say that you are sick",
          "Explain your symptoms",
          "Ask them to inform the team or reschedule your meeting"
        ],
        "minWords": 30,
        "sampleAnswer": "Hallo Herr Schmidt, ich bin heute krank und kann leider nicht zur Arbeit kommen. Ich habe Fieber und Halsschmerzen. Könnten Sie bitte das Team informieren und mein Meeting am Nachmittag verschieben? Ich melde mich morgen wieder. Vielen Dank und viele Grüße, Lena",
        "checklist": [
          "Used an appropriate greeting and closing",
          "Addressed all 3 bullet points",
          "At least 30 words",
          "Verbs correctly conjugated and in position 2 in main clauses"
        ]
      }
    ]
  },
  {
    "id": "a2-mock-3",
    "level": "A2",
    "title": "A2 Mock Exam 3",
    "subtitle": "Job schedules, apartment hunting, and weekend leisure activities.",
    "parts": [
      {
        "id": "a2-mock-3-lesen-1",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 1",
        "instructions": "Match each situation below to the correct advertisement. Read the seven advertisements first. Two advertisements will not be used.",
        "passage": "A) Wohnung zu vermieten: 2-Zimmer-Wohnung im Zentrum, 55 Quadratmeter, 650 Euro Kaltmiete. Ab sofort frei.\nB) Café Morgenstund sucht Kellner/in für Samstag und Sonntag, 9 bis 15 Uhr. Erfahrung nicht nötig.\nC) Wanderclub Bergfreunde: Jeden Sonntag wandern wir zusammen in der Natur. Neue Mitglieder herzlich willkommen!\nD) Umzugsfirma Schnell & Sicher: Wir helfen Ihnen beim Umzug – Transport, Kisten packen und mehr. Günstige Preise.\nE) Sprachschule Deutsch Aktiv: Abendkurse Deutsch für Anfänger und Fortgeschrittene, dienstags und donnerstags 18 bis 20 Uhr.\nF) Fahrschule Schnellfahrer: Jetzt den Führerschein machen, flexible Termine.\nG) Tierarztpraxis Dr. Klein: Für Hunde, Katzen und andere Haustiere, auch am Wochenende geöffnet.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Sie suchen eine kleine Wohnung in der Stadt zum Mieten.",
            "options": [
              "A) Wohnung zu vermieten: 2-Zimmer-Wohnung im Zentrum, 55 Quadratmeter, 650 Euro Kaltmiete. Ab sofort frei.",
              "D) Umzugsfirma Schnell & Sicher: Wir helfen Ihnen beim Umzug – Transport, Kisten packen und mehr. Günstige Preise.",
              "F) Fahrschule Schnellfahrer: Jetzt den Führerschein machen, flexible Termine.",
              "G) Tierarztpraxis Dr. Klein: Für Hunde, Katzen und andere Haustiere, auch am Wochenende geöffnet."
            ],
            "correct": 0,
            "explain": "The ad for the 2-room apartment in the city center directly matches the search for a small apartment to rent."
          },
          {
            "prompt": "Sie suchen einen Nebenjob am Wochenende.",
            "options": [
              "C) Wanderclub Bergfreunde: Jeden Sonntag wandern wir zusammen in der Natur. Neue Mitglieder herzlich willkommen!",
              "B) Café Morgenstund sucht Kellner/in für Samstag und Sonntag, 9 bis 15 Uhr. Erfahrung nicht nötig.",
              "E) Sprachschule Deutsch Aktiv: Abendkurse Deutsch für Anfänger und Fortgeschrittene, dienstags und donnerstags 18 bis 20 Uhr.",
              "A) Wohnung zu vermieten: 2-Zimmer-Wohnung im Zentrum, 55 Quadratmeter, 650 Euro Kaltmiete. Ab sofort frei."
            ],
            "correct": 1,
            "explain": "Café Morgenstund is hiring a waiter/waitress specifically for Saturday and Sunday, matching the weekend side job search."
          },
          {
            "prompt": "Sie möchten am Wochenende Sport im Freien machen.",
            "options": [
              "G) Tierarztpraxis Dr. Klein: Für Hunde, Katzen und andere Haustiere, auch am Wochenende geöffnet.",
              "F) Fahrschule Schnellfahrer: Jetzt den Führerschein machen, flexible Termine.",
              "D) Umzugsfirma Schnell & Sicher: Wir helfen Ihnen beim Umzug – Transport, Kisten packen und mehr. Günstige Preise.",
              "C) Wanderclub Bergfreunde: Jeden Sonntag wandern wir zusammen in der Natur. Neue Mitglieder herzlich willkommen!"
            ],
            "correct": 3,
            "explain": "Wanderclub Bergfreunde organizes outdoor hiking every Sunday, matching the wish to do outdoor sport on the weekend."
          },
          {
            "prompt": "Sie brauchen jemanden, der Ihnen beim Umzug hilft.",
            "options": [
              "B) Café Morgenstund sucht Kellner/in für Samstag und Sonntag, 9 bis 15 Uhr. Erfahrung nicht nötig.",
              "D) Umzugsfirma Schnell & Sicher: Wir helfen Ihnen beim Umzug – Transport, Kisten packen und mehr. Günstige Preise.",
              "E) Sprachschule Deutsch Aktiv: Abendkurse Deutsch für Anfänger und Fortgeschrittene, dienstags und donnerstags 18 bis 20 Uhr.",
              "A) Wohnung zu vermieten: 2-Zimmer-Wohnung im Zentrum, 55 Quadratmeter, 650 Euro Kaltmiete. Ab sofort frei."
            ],
            "correct": 1,
            "explain": "Umzugsfirma Schnell & Sicher offers moving help with transport and packing boxes, matching the need for moving assistance."
          },
          {
            "prompt": "Sie möchten abends einen Deutschkurs besuchen.",
            "options": [
              "E) Sprachschule Deutsch Aktiv: Abendkurse Deutsch für Anfänger und Fortgeschrittene, dienstags und donnerstags 18 bis 20 Uhr.",
              "C) Wanderclub Bergfreunde: Jeden Sonntag wandern wir zusammen in der Natur. Neue Mitglieder herzlich willkommen!",
              "G) Tierarztpraxis Dr. Klein: Für Hunde, Katzen und andere Haustiere, auch am Wochenende geöffnet.",
              "F) Fahrschule Schnellfahrer: Jetzt den Führerschein machen, flexible Termine."
            ],
            "correct": 0,
            "explain": "Sprachschule Deutsch Aktiv offers evening German courses on Tuesdays and Thursdays, matching the wish to attend an evening German course."
          }
        ]
      },
      {
        "id": "a2-mock-3-lesen-2",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 2",
        "instructions": "Read the text. Are the statements Richtig (true) or Falsch (false)?",
        "passage": "Paul arbeitet in einem Restaurant in der Stadt. Normalerweise arbeitet er von Dienstag bis Samstag, montags und sonntags hat er frei. Diese Woche muss er aber auch am Montag arbeiten, weil ein Kollege krank ist. Paul freut sich trotzdem, denn er verdient mehr Geld in dieser Woche. Am Sonntag will er mit seiner Familie ins Kino gehen.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Paul arbeitet normalerweise am Montag.",
            "correct": false,
            "explain": "The text says he is normally off on Mondays and Sundays ('montags und sonntags hat er frei')."
          },
          {
            "prompt": "Diese Woche arbeitet Paul auch am Montag.",
            "correct": true,
            "explain": "The text states 'Diese Woche muss er aber auch am Montag arbeiten'."
          },
          {
            "prompt": "Ein Kollege von Paul ist krank.",
            "correct": true,
            "explain": "The text explains the extra shift is because 'ein Kollege krank ist'."
          },
          {
            "prompt": "Paul ist unglücklich, weil er mehr arbeiten muss.",
            "correct": false,
            "explain": "The text says the opposite: he is happy ('Paul freut sich trotzdem') because he earns more money this week."
          },
          {
            "prompt": "Paul hat am Sonntag frei.",
            "correct": true,
            "explain": "The text confirms his normal day off includes Sunday, and he plans to go to the cinema that day."
          },
          {
            "prompt": "Am Sonntag geht Paul allein ins Kino.",
            "correct": false,
            "explain": "The text says he goes to the cinema with his family ('mit seiner Familie ins Kino'), not alone."
          }
        ]
      },
      {
        "id": "a2-mock-3-hoeren-1a",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Liebe Mitarbeiter, die Teambesprechung am Freitag beginnt nicht um 10 Uhr, sondern erst um 11 Uhr.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wann beginnt die Besprechung jetzt?",
            "options": [
              "9 Uhr",
              "10 Uhr",
              "11 Uhr",
              "12 Uhr"
            ],
            "correct": 2,
            "explain": "The announcement says the meeting now starts at 11 o'clock instead of 10 ('sondern erst um 11 Uhr')."
          }
        ]
      },
      {
        "id": "a2-mock-3-hoeren-1b",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "A: Entschuldigung, ist die Wohnung im dritten Stock noch frei? B: Ja, die Wohnung ist noch frei. Möchten Sie sie besichtigen?",
        "type": "mc",
        "questions": [
          {
            "prompt": "Was will die Person wissen?",
            "options": [
              "Ob die Wohnung frei ist",
              "Ob der Aufzug funktioniert",
              "Wie teuer das Haus ist",
              "Wo die Küche ist"
            ],
            "correct": 0,
            "explain": "Speaker A asks directly whether the apartment is still available ('ist die Wohnung... noch frei?')."
          }
        ]
      },
      {
        "id": "a2-mock-3-hoeren-1c",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Achtung, der Parkplatz hinter dem Bürogebäude ist diese Woche wegen Bauarbeiten gesperrt. Bitte parken Sie auf der Straße.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Warum ist der Parkplatz gesperrt?",
            "options": [
              "Wegen eines Festes",
              "Wegen Bauarbeiten",
              "Wegen des Wetters",
              "Wegen eines Unfalls"
            ],
            "correct": 1,
            "explain": "The announcement explains the parking lot is closed because of construction work ('wegen Bauarbeiten')."
          }
        ]
      },
      {
        "id": "a2-mock-3-hoeren-1d",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "Liebe Kursteilnehmer, der Deutschkurs am Donnerstag fällt aus. Wir treffen uns stattdessen am Freitag zur gleichen Zeit.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wann findet der Kurs jetzt statt?",
            "options": [
              "Mittwoch",
              "Donnerstag",
              "Freitag",
              "Samstag"
            ],
            "correct": 2,
            "explain": "The announcement says the course is cancelled Thursday and they meet instead on Friday ('stattdessen am Freitag')."
          }
        ]
      },
      {
        "id": "a2-mock-3-hoeren-1e",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "You will hear five short, separate announcements. Choose the correct answer for each.",
        "audioText": "A: Hast du Lust, heute Abend ins Kino zu gehen? B: Gern, aber ich muss zuerst noch arbeiten bis 19 Uhr.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Was muss die Person zuerst tun?",
            "options": [
              "Einkaufen gehen",
              "Arbeiten",
              "Schlafen",
              "Kochen"
            ],
            "correct": 1,
            "explain": "Speaker B says they must first work until 7pm ('ich muss zuerst noch arbeiten bis 19 Uhr')."
          }
        ]
      },
      {
        "id": "a2-mock-3-hoeren-2",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 2",
        "instructions": "You will hear a phone call about viewing an apartment. Are the statements Richtig (true) or Falsch (false)?",
        "audioText": "A: Hallo, ich rufe wegen der Wohnungsanzeige an. Ist die Zwei-Zimmer-Wohnung noch frei? B: Ja, die ist noch frei. Möchten Sie sie sich ansehen? A: Gern, wann wäre das möglich? B: Wie wäre es am Samstag um 11 Uhr? A: Das passt mir leider nicht, ich arbeite am Samstag. Geht es auch am Sonntag? B: Ja, Sonntag um 14 Uhr ist auch möglich. A: Super, das nehme ich. Wie hoch ist die Miete? B: Die Kaltmiete beträgt 650 Euro im Monat, plus Nebenkosten. A: Alles klar, bis Sonntag dann!",
        "type": "tf",
        "questions": [
          {
            "prompt": "Die Wohnung hat zwei Zimmer.",
            "correct": true,
            "explain": "The caller asks about 'die Zwei-Zimmer-Wohnung', confirming it is a two-room apartment."
          },
          {
            "prompt": "Der Anrufer kann am Samstag zur Besichtigung kommen.",
            "correct": false,
            "explain": "The caller says Saturday does not work for him because he is working ('ich arbeite am Samstag')."
          },
          {
            "prompt": "Der Besichtigungstermin ist am Sonntag um 14 Uhr.",
            "correct": true,
            "explain": "They agree on Sunday at 2pm ('Sonntag um 14 Uhr ist auch möglich')."
          },
          {
            "prompt": "Die Miete beträgt 850 Euro.",
            "correct": false,
            "explain": "The landlord states the cold rent is 650 euros per month ('Die Kaltmiete beträgt 650 Euro'), not 850."
          },
          {
            "prompt": "Die Nebenkosten sind schon in der Miete inklusive.",
            "correct": false,
            "explain": "The landlord says the rent is 650 euros 'plus Nebenkosten', meaning utilities are additional, not included."
          }
        ]
      },
      {
        "id": "a2-mock-3-schreiben-1",
        "skill": "schreiben",
        "teilLabel": "Schreiben – Teil 1",
        "instructions": "Write a short, informal message (about 30-40 words). Cover all three points below.",
        "type": "writing",
        "prompt": "You have free time this weekend. Write a message to a friend inviting them to do something together.",
        "bulletPoints": [
          "Suggest an activity for the weekend",
          "Say when and where to meet",
          "Ask if your friend can come"
        ],
        "minWords": 30,
        "sampleAnswer": "Hallo Max, hast du am Samstag Zeit? Ich möchte gern wandern gehen, das Wetter soll schön sein. Wir könnten uns um 9 Uhr am Bahnhof treffen. Hast du Lust mitzukommen? Schreib mir bald! Liebe Grüße, Tom",
        "checklist": [
          "Used an appropriate greeting and closing",
          "Addressed all 3 bullet points",
          "At least 30 words",
          "Verbs correctly conjugated and in position 2 in main clauses"
        ]
      }
    ]
  },
  {
    "id": "b1-mock-1",
    "level": "B1",
    "title": "B1 Mock Exam 1",
    "subtitle": "Work, environment, and community topics with a formal email about postponing a new job's start date.",
    "parts": [
      {
        "id": "b1-mock-1-lesen-1",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 1",
        "instructions": "Read the article below and choose the correct answer (a, b, c, or d) for each question.",
        "passage": "Die Firma Blautech aus Leipzig hat vor einem Jahr beschlossen, ihren Mitarbeitern mehr Freiheit beim Arbeitsort zu geben. Seitdem können die Angestellten zwischen drei und fünf Tagen pro Woche von zu Hause aus arbeiten, obwohl viele Chefs anfangs skeptisch waren. Die Geschäftsführerin, Frau Nowak, erklärt, dass die Produktivität seit der Einführung des Homeoffice-Modells sogar gestiegen sei. Trotzdem gibt es auch Nachteile: Einige jüngere Mitarbeiter fühlen sich isoliert, weil sie ihre Kollegen kaum noch persönlich treffen. Deshalb hat die Firma einmal im Monat einen gemeinsamen Teamtag eingeführt, an dem alle ins Büro kommen. Nachdem das neue System ein Jahr lang getestet wurde, hat sich gezeigt, dass die Mitarbeiter zufriedener sind als vorher. Während früher jeder Tag im Großraumbüro verbracht wurde, können die Angestellten jetzt selbst entscheiden, wann sie am produktivsten sind. Zwar kostet die Umstellung am Anfang Zeit und Geld, aber langfristig spart die Firma Kosten für Büroflächen. Viele andere Unternehmen in der Region schauen sich das Modell von Blautech inzwischen genau an.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wie hat sich die Firma Blautech verändert?",
            "options": [
              "Sie hat ihre Mitarbeiterzahl verdoppelt.",
              "Sie erlaubt den Angestellten, von zu Hause zu arbeiten.",
              "Sie hat alle Büros geschlossen.",
              "Sie verkauft jetzt Software für andere Firmen."
            ],
            "correct": 1,
            "explain": "The passage states employees can now work from home between three and five days a week."
          },
          {
            "prompt": "Warum fühlen sich manche jüngere Mitarbeiter unwohl?",
            "options": [
              "Weil sie zu viel verdienen.",
              "Weil sie ihre Kollegen selten persönlich sehen.",
              "Weil sie keine Computer haben.",
              "Weil sie zu oft ins Büro müssen."
            ],
            "correct": 1,
            "explain": "The text says some younger employees feel isolated because they rarely meet colleagues in person."
          },
          {
            "prompt": "Was hat die Firma als Reaktion auf die Isolation eingeführt?",
            "options": [
              "Einen monatlichen Teamtag im Büro.",
              "Ein wöchentliches Online-Meeting.",
              "Eine Gehaltserhöhung für alle.",
              "Einen zusätzlichen Urlaubstag."
            ],
            "correct": 0,
            "explain": "The passage mentions a once-a-month team day in the office was introduced for this reason."
          },
          {
            "prompt": "Welcher Vorteil wird für die Firma langfristig genannt?",
            "options": [
              "Sie bekommt mehr Kunden.",
              "Sie spart Kosten für Büroflächen.",
              "Sie muss weniger Steuern zahlen.",
              "Sie gewinnt einen Wirtschaftspreis."
            ],
            "correct": 1,
            "explain": "The text explicitly says the company saves on office space costs in the long run."
          }
        ]
      },
      {
        "id": "b1-mock-1-lesen-2",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 2",
        "instructions": "Read the text below and decide whether each statement is true (richtig) or false (falsch).",
        "passage": "Der Gemeinschaftsgarten 'Grüne Oase' liegt mitten in einem Wohnviertel von Hamburg und wird seit drei Jahren von freiwilligen Anwohnern gepflegt. Jeden Samstagvormittag treffen sich zwischen zehn und zwanzig Menschen, um gemeinsam Gemüse und Kräuter anzupflanzen. Die Idee entstand, nachdem eine brachliegende Fläche hinter einem alten Fabrikgebäude lange Zeit ungenutzt geblieben war. Wer mitmachen möchte, muss keine Erfahrung im Gärtnern haben, denn erfahrene Mitglieder zeigen den Neulingen alles Wichtige. Die Ernte wird unter den Teilnehmern aufgeteilt, ein kleiner Teil wird außerdem an eine örtliche Suppenküche gespendet. Im Winter finden zusätzlich Workshops zum Thema Kompostierung statt, die auch für Nichtmitglieder offen sind. Trotz des großen Erfolgs sucht der Verein noch immer nach einem festen Lagerraum für Werkzeuge und Samen. Die Organisatorin Frau Keller hofft, dass die Stadt bald finanzielle Unterstützung für dieses Projekt bereitstellt.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Der Gemeinschaftsgarten existiert erst seit einem Jahr.",
            "correct": false,
            "explain": "The text says the garden has been maintained by volunteers for three years, not one."
          },
          {
            "prompt": "Man braucht keine Vorerfahrung, um mitzumachen.",
            "correct": true,
            "explain": "The passage explicitly states no gardening experience is needed, as experienced members teach newcomers."
          },
          {
            "prompt": "Ein Teil der Ernte geht an eine Suppenküche.",
            "correct": true,
            "explain": "The text says a small part of the harvest is donated to a local soup kitchen."
          },
          {
            "prompt": "Der Verein hat bereits einen eigenen Lagerraum.",
            "correct": false,
            "explain": "The text says the association is still looking for a permanent storage room for tools and seeds."
          }
        ]
      },
      {
        "id": "b1-mock-1-hoeren-1",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "Listen to the dialogue between two colleagues and choose the correct answer for each question.",
        "audioText": "A: Hast du schon gehört, dass wir ab nächstem Monat flexiblere Arbeitszeiten bekommen? B: Ja, meine Chefin hat das gestern in der Teambesprechung erklärt. Wir können jetzt zwischen sieben und zehn Uhr anfangen. A: Das finde ich super, weil ich dann meine Tochter in die Kita bringen kann, bevor ich zur Arbeit fahre. B: Genau, und außerdem muss man nicht mehr jeden Tag ins Büro kommen, sondern kann auch von zu Hause arbeiten. A: Gibt es trotzdem feste Tage, an denen alle im Büro sein müssen? B: Ja, dienstags und donnerstags sollen alle da sein, damit wir uns persönlich austauschen können. A: Das klingt fair. Ich hoffe, dass es sich auf Dauer bewährt.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Wann darf man laut Gespräch frühestens mit der Arbeit beginnen?",
            "options": [
              "Um sechs Uhr",
              "Um sieben Uhr",
              "Um acht Uhr",
              "Um neun Uhr"
            ],
            "correct": 1,
            "explain": "Speaker B says they can now start between seven and ten o'clock, so seven is the earliest."
          },
          {
            "prompt": "Warum freut sich A über die neue Regelung?",
            "options": [
              "Weil sie mehr Gehalt bekommt.",
              "Weil sie ihre Tochter zur Kita bringen kann.",
              "Weil sie nie mehr ins Büro muss.",
              "Weil sie einen neuen Chef bekommt."
            ],
            "correct": 1,
            "explain": "Speaker A says she can now bring her daughter to daycare before going to work."
          },
          {
            "prompt": "An welchen Tagen müssen alle im Büro sein?",
            "options": [
              "Montag und Mittwoch",
              "Dienstag und Donnerstag",
              "Mittwoch und Freitag",
              "Montag und Freitag"
            ],
            "correct": 1,
            "explain": "Speaker B states everyone should be present on Tuesdays and Thursdays."
          }
        ]
      },
      {
        "id": "b1-mock-1-hoeren-2",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 2",
        "instructions": "Listen to the radio announcement and decide whether each statement is true (richtig) or false (falsch).",
        "audioText": "Liebe Hörerinnen und Hörer, am kommenden Samstag findet in der Innenstadt die jährliche Umwelt-Putzaktion statt. Treffpunkt ist um neun Uhr auf dem Marktplatz, wo Handschuhe und Müllsäcke kostenlos verteilt werden. Die Veranstalter bitten alle Teilnehmer, wetterfeste Kleidung und feste Schuhe zu tragen. Nach der Aktion, die bis etwa dreizehn Uhr dauert, gibt es für alle Helfer ein kostenloses Mittagessen im Bürgerhaus. Wer nicht selbst mitsammeln möchte, kann das Projekt auch mit einer Spende unterstützen. Die Stadt hofft, dass in diesem Jahr mehr Freiwillige kommen als im letzten Jahr, als etwa achtzig Personen teilgenommen haben.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Die Putzaktion beginnt um neun Uhr auf dem Marktplatz.",
            "correct": true,
            "explain": "The announcement states the meeting point is nine o'clock at the market square."
          },
          {
            "prompt": "Teilnehmer müssen ihre eigenen Handschuhe mitbringen.",
            "correct": false,
            "explain": "Gloves and trash bags are distributed free of charge, so participants do not need to bring their own."
          },
          {
            "prompt": "Nach der Aktion bekommen die Helfer ein kostenloses Essen.",
            "correct": true,
            "explain": "The announcement says helpers get a free lunch at the community center afterward."
          },
          {
            "prompt": "Im letzten Jahr haben mehr als hundert Personen teilgenommen.",
            "correct": false,
            "explain": "The announcement says about eighty people participated last year, not more than a hundred."
          }
        ]
      },
      {
        "id": "b1-mock-1-sprachbausteine-1",
        "skill": "sprachbausteine",
        "teilLabel": "Sprachbausteine",
        "instructions": "Choose the correct word or phrase for each gap (1-10) in the text below.",
        "passage": "Seit drei Wochen arbeite ich (1) einer kleinen Agentur in Köln. Am ersten Tag war ich sehr nervös, (2) ich noch niemanden kannte. Mein neuer Chef, (3) Büro direkt neben meinem liegt, hat mir alles genau erklärt. Ich (4) mich schnell an die neuen Kollegen gewöhnen, weil sie alle sehr freundlich sind. Obwohl die Arbeit manchmal anstrengend ist, stelle ich jeden Tag eine kleine Pflanze (5) meinen Schreibtisch, damit ich mich wohlfühle. Letzte Woche (6) wir ein wichtiges Projekt erfolgreich abgeschlossen. Nachdem wir das Projekt (7) hatten, haben wir zusammen gefeiert. Mein Kollege hat mir dabei einen (8) Tipp gegeben, wie ich meine Zeit besser einteilen kann. Ich freue mich schon (9) die neuen Aufgaben, die noch auf mich warten. Am Wochenende werde ich mich etwas ausruhen, (10) ich am Montag wieder voller Energie bin.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Lücke (1)",
            "options": [
              "in",
              "bei",
              "an",
              "auf"
            ],
            "correct": 1,
            "explain": "The fixed expression is 'bei einer Firma arbeiten' (to work at a company), using the preposition 'bei' with the dative case."
          },
          {
            "prompt": "Lücke (2)",
            "options": [
              "weil",
              "obwohl",
              "während",
              "damit"
            ],
            "correct": 0,
            "explain": "'Weil' introduces a reason (she was nervous because she knew no one); the other connectors would not fit the logical relationship."
          },
          {
            "prompt": "Lücke (3)",
            "options": [
              "der",
              "dessen",
              "deren",
              "die"
            ],
            "correct": 1,
            "explain": "'Dessen' is the possessive relative pronoun for a masculine antecedent ('Chef') showing his office belongs to him."
          },
          {
            "prompt": "Lücke (4)",
            "options": [
              "kann",
              "konnte",
              "musste",
              "sollte"
            ],
            "correct": 0,
            "explain": "The surrounding text is in present tense ('arbeite', 'ist', 'freue mich'), so the present modal 'kann' fits the narrative, not a past form."
          },
          {
            "prompt": "Lücke (5)",
            "options": [
              "auf",
              "unter",
              "in",
              "hinter"
            ],
            "correct": 0,
            "explain": "'Auf' is the correct two-way preposition here, describing placing the plant on top of the desk."
          },
          {
            "prompt": "Lücke (6)",
            "options": [
              "haben",
              "sind",
              "hatten",
              "waren"
            ],
            "correct": 0,
            "explain": "The Perfekt of the transitive verb 'abschließen' is formed with the auxiliary 'haben', not 'sein'."
          },
          {
            "prompt": "Lücke (7)",
            "options": [
              "abgeschlossen",
              "abschließen",
              "abgeschlossene",
              "abzuschließen"
            ],
            "correct": 0,
            "explain": "After 'nachdem ... hatten', the Plusquamperfekt needs the past participle 'abgeschlossen', matching the auxiliary 'hatten'."
          },
          {
            "prompt": "Lücke (8)",
            "options": [
              "gute",
              "guter",
              "guten",
              "gutes"
            ],
            "correct": 2,
            "explain": "After the indefinite article 'einen' (masculine accusative), the adjective takes the weak ending '-en': 'einen guten Tipp'."
          },
          {
            "prompt": "Lücke (9)",
            "options": [
              "auf",
              "über",
              "für",
              "an"
            ],
            "correct": 0,
            "explain": "The reflexive verb 'sich freuen auf' (+ Akkusativ) is used for something anticipated in the future, unlike 'sich freuen über' for something already happened."
          },
          {
            "prompt": "Lücke (10)",
            "options": [
              "damit",
              "weil",
              "obwohl",
              "sodass"
            ],
            "correct": 0,
            "explain": "'Damit' introduces a purpose clause (resting in order to have energy on Monday); 'weil' would state a reason, not a goal."
          }
        ]
      },
      {
        "id": "b1-mock-1-schreiben-1",
        "skill": "schreiben",
        "teilLabel": "Schreiben – Teil 1",
        "instructions": "Write a formal email (about 80 words). Cover all three points below. Use an appropriate formal greeting and closing.",
        "type": "writing",
        "prompt": "You recently accepted a new job offer, but a family matter has come up and you need to ask your new employer to postpone your start date by one week. Write a formal email to your new employer (addressed to Frau Nowak).",
        "bulletPoints": [
          "Explain that you need to postpone your start date and why",
          "Apologize for the short notice",
          "Suggest a new start date and thank them for their understanding"
        ],
        "minWords": 80,
        "sampleAnswer": "Sehr geehrte Frau Nowak,\n\nich melde mich bezüglich meines bevorstehenden Arbeitsbeginns bei Ihrem Unternehmen. Leider muss ich Sie bitten, meinen Starttermin um eine Woche zu verschieben, da ein dringender familiärer Termin aufgetreten ist, den ich nicht verschieben kann. Es tut mir sehr leid, dass ich Ihnen diese Änderung erst so kurzfristig mitteilen kann. Wäre es möglich, dass ich meine Stelle stattdessen am 15. Januar antrete? Ich versichere Ihnen, dass ich mich bereits intensiv auf meine neuen Aufgaben vorbereite und mich sehr auf die Zusammenarbeit freue. Für Ihr Verständnis bedanke ich mich im Voraus herzlich.\n\nMit freundlichen Grüßen\nJulia Berger",
        "checklist": [
          "Used correct formal register throughout (Sie-form)",
          "Addressed all 3 bullet points",
          "At least 80 words",
          "Correct formal greeting and closing",
          "Subordinate clauses used correctly (verb at the end)"
        ]
      }
    ]
  },
  {
    "id": "b1-mock-2",
    "level": "B1",
    "title": "B1 Mock Exam 2",
    "subtitle": "Health, diet, and workplace well-being topics with a formal complaint email about a gym membership billing error.",
    "parts": [
      {
        "id": "b1-mock-2-lesen-1",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 1",
        "instructions": "Read the article below and choose the correct answer (a, b, c, or d) for each question.",
        "passage": "Immer mehr Jugendliche in Deutschland klagen über Schlafprobleme, wie eine aktuelle Studie der Universität Münster zeigt. Die Forscher haben herausgefunden, dass viele Teenager noch spät abends am Smartphone sitzen, obwohl sie wissen, dass dies ihren Schlaf stört. Laut der Studie schlafen Jugendliche, die vor dem Einschlafen ein Bildschirmgerät benutzen, im Durchschnitt eine Stunde weniger als andere. Deshalb empfehlen Experten, mindestens eine Stunde vor dem Schlafengehen auf Handy und Computer zu verzichten. Nachdem die Ergebnisse veröffentlicht wurden, haben einige Schulen begonnen, Workshops zum Thema gesunder Schlaf anzubieten. Während ältere Generationen oft noch Bücher vor dem Schlafen lasen, nutzen junge Menschen heute vor allem soziale Medien. Zwar genießen viele Jugendliche den Austausch mit Freunden online, aber sie unterschätzen oft, wie stark das blaue Licht der Bildschirme den Körper wachhält. Die Wissenschaftler raten Eltern, gemeinsam mit ihren Kindern feste Zeiten für die Handynutzung zu vereinbaren.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Was zeigt die Studie der Universität Münster?",
            "options": [
              "Jugendliche schlafen heute mehr als früher.",
              "Smartphone-Nutzung vor dem Schlafen verkürzt den Schlaf.",
              "Jugendliche lesen mehr Bücher als früher.",
              "Schulen haben das Thema Schlaf schon lange im Lehrplan."
            ],
            "correct": 1,
            "explain": "The study found teenagers who use a screen before bed sleep about an hour less on average."
          },
          {
            "prompt": "Was empfehlen Experten laut dem Text?",
            "options": [
              "Mindestens eine Stunde vor dem Schlafen keine Bildschirme zu benutzen.",
              "Jeden Abend mindestens zwei Stunden fernzusehen.",
              "Das Handy nachts ausgeschaltet im Schlafzimmer zu lassen.",
              "Erst nach Mitternacht schlafen zu gehen."
            ],
            "correct": 0,
            "explain": "Experts recommend avoiding phones and computers for at least one hour before going to sleep."
          },
          {
            "prompt": "Wie haben manche Schulen auf die Studie reagiert?",
            "options": [
              "Sie haben Handys komplett verboten.",
              "Sie bieten Workshops zum Thema Schlaf an.",
              "Sie haben die Schulzeiten verändert.",
              "Sie haben Lehrer entlassen."
            ],
            "correct": 1,
            "explain": "The passage states some schools began offering workshops on healthy sleep after the results were published."
          },
          {
            "prompt": "Was unterschätzen Jugendliche laut den Wissenschaftlern?",
            "options": [
              "Die Kosten für neue Smartphones.",
              "Die Wirkung des blauen Lichts auf den Körper.",
              "Die Vorteile von sozialen Medien.",
              "Die Anzahl ihrer Online-Freunde."
            ],
            "correct": 1,
            "explain": "The text says young people often underestimate how strongly blue light from screens keeps the body awake."
          }
        ]
      },
      {
        "id": "b1-mock-2-lesen-2",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 2",
        "instructions": "Read the text below and decide whether each statement is true (richtig) or false (falsch).",
        "passage": "Die Versicherungsgesellschaft Nordlicht AG hat vor sechs Monaten eine firmeninterne Selbsthilfegruppe für gestresste Mitarbeiter gegründet. Einmal pro Woche treffen sich etwa zwölf Angestellte in einem ruhigen Raum, um über ihre Belastungen im Berufsalltag zu sprechen. Geleitet wird die Gruppe von einer ausgebildeten Psychologin, die auch außerhalb der Firma arbeitet. Die Teilnahme ist freiwillig und wird vom Arbeitgeber nicht dokumentiert, damit niemand Nachteile befürchten muss. Viele Mitarbeiter berichten, dass sich ihr Schlaf und ihre Konzentration seit den Treffen verbessert haben. Die Personalabteilung plant, das Angebot im nächsten Jahr auf zwei Standorte auszuweiten. Allerdings müssen die Teilnehmer für die Sitzungen bisher ihre Mittagspause nutzen, was einige als unpraktisch empfinden. Die Geschäftsführung prüft derzeit, ob die Treffen künftig während der Arbeitszeit stattfinden können.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Die Selbsthilfegruppe gibt es schon seit über einem Jahr.",
            "correct": false,
            "explain": "The text says the group was founded six months ago, not more than a year ago."
          },
          {
            "prompt": "Die Teilnahme an der Gruppe ist freiwillig.",
            "correct": true,
            "explain": "The passage explicitly states participation is voluntary."
          },
          {
            "prompt": "Die Sitzungen finden bisher während der regulären Arbeitszeit statt.",
            "correct": false,
            "explain": "The text says participants currently have to use their lunch break for the sessions, not regular working hours."
          },
          {
            "prompt": "Die Firma möchte das Angebot auf weitere Standorte ausweiten.",
            "correct": true,
            "explain": "The HR department is planning to expand the program to two locations next year."
          }
        ]
      },
      {
        "id": "b1-mock-2-hoeren-1",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "Listen to the dialogue at a doctor's office and choose the correct answer for each question.",
        "audioText": "A: Guten Tag, Herr Doktor, ich fühle mich in letzter Zeit ständig müde und schlapp. B: Das kann viele Ursachen haben. Wie sieht denn Ihre Ernährung momentan aus? A: Ehrlich gesagt esse ich oft nur schnell etwas zwischen den Terminen, meistens Fast Food. B: Das könnte tatsächlich ein Grund sein. Ich würde Ihnen empfehlen, mehr Obst und Gemüse zu essen und regelmäßiger zu essen. A: Sollte ich auch mehr Sport machen? B: Ja, schon zwanzig Minuten Bewegung am Tag können einen großen Unterschied machen. Außerdem sollten Sie versuchen, früher ins Bett zu gehen. A: Gut, das werde ich versuchen. Brauche ich noch eine Blutuntersuchung? B: Vorsichtshalber machen wir die, um einen Eisenmangel auszuschließen.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Worüber beschwert sich der Patient?",
            "options": [
              "Über Kopfschmerzen.",
              "Über ständige Müdigkeit.",
              "Über Rückenschmerzen.",
              "Über Schlaflosigkeit."
            ],
            "correct": 1,
            "explain": "The patient says he constantly feels tired and worn out."
          },
          {
            "prompt": "Was isst der Patient momentan oft?",
            "options": [
              "Hausgemachtes Essen.",
              "Fast Food.",
              "Nur Obst und Gemüse.",
              "Gar nichts tagsüber."
            ],
            "correct": 1,
            "explain": "He admits he often quickly eats fast food between appointments."
          },
          {
            "prompt": "Was empfiehlt der Arzt zusätzlich zur Ernährung?",
            "options": [
              "Mehr Medikamente.",
              "Regelmäßige Bewegung.",
              "Weniger Schlaf.",
              "Mehr Kaffee."
            ],
            "correct": 1,
            "explain": "The doctor recommends at least twenty minutes of exercise a day, in addition to dietary changes."
          },
          {
            "prompt": "Warum soll eine Blutuntersuchung gemacht werden?",
            "options": [
              "Um eine Allergie zu finden.",
              "Um einen Eisenmangel auszuschließen.",
              "Um den Blutdruck zu messen.",
              "Um eine Grippe festzustellen."
            ],
            "correct": 1,
            "explain": "The doctor says the blood test is done as a precaution to rule out iron deficiency."
          }
        ]
      },
      {
        "id": "b1-mock-2-hoeren-2",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 2",
        "instructions": "Listen to the radio interview with a nutrition expert and decide whether each statement is true (richtig) or false (falsch).",
        "audioText": "Guten Tag und willkommen zu unserer Gesundheitssendung. Heute habe ich die Ernährungsexpertin Frau Dr. Albrecht zu Gast. Frau Albrecht, viele Menschen glauben, dass man abends keine Kohlenhydrate mehr essen sollte. Stimmt das? Nein, das ist ein weit verbreiteter Irrtum. Entscheidend ist nicht die Uhrzeit, sondern die Gesamtmenge an Kalorien über den Tag verteilt. Wichtiger finde ich, dass Menschen ausreichend Wasser trinken, denn viele verwechseln Durst oft mit Hunger. Außerdem rate ich dazu, Mahlzeiten bewusst und ohne Ablenkung durch Fernsehen oder Handy zu genießen. Das hilft auch dabei, das eigene Sättigungsgefühl besser wahrzunehmen. Zum Schluss möchte ich betonen, dass es keine einzelnen verbotenen Lebensmittel gibt, solange man sich insgesamt ausgewogen ernährt.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Laut Frau Albrecht sollte man abends keine Kohlenhydrate essen.",
            "correct": false,
            "explain": "She calls this a widespread misconception; what matters is total daily calories, not the time of day."
          },
          {
            "prompt": "Die Expertin empfiehlt, ausreichend Wasser zu trinken.",
            "correct": true,
            "explain": "She says drinking enough water is important, since thirst is often confused with hunger."
          },
          {
            "prompt": "Sie rät dazu, beim Essen fernzusehen, um sich zu entspannen.",
            "correct": false,
            "explain": "She actually recommends eating consciously without distractions like TV or phones."
          },
          {
            "prompt": "Laut Frau Albrecht gibt es keine komplett verbotenen Lebensmittel.",
            "correct": true,
            "explain": "She states there are no individually forbidden foods as long as the overall diet is balanced."
          }
        ]
      },
      {
        "id": "b1-mock-2-sprachbausteine-1",
        "skill": "sprachbausteine",
        "teilLabel": "Sprachbausteine",
        "instructions": "Choose the correct word or phrase for each gap (1-10) in the text below.",
        "passage": "Meine Großmutter wohnt (1) einem kleinen Dorf in Bayern, das ungefähr zwei Stunden von meiner Wohnung entfernt liegt. Jedes zweite Wochenende besuche ich sie, (2) sie seit dem Tod meines Großvaters oft allein ist. Meine Großmutter, (3) Garten jedes Jahr wunderschöner wird, verbringt die meiste Zeit draußen bei ihren Blumen. Letzten Sommer (4) wir zusammen einen alten Zaun repariert, der schon seit Jahren kaputt war. Nachdem wir die Arbeit (5) hatten, haben wir uns mit einem selbstgebackenen Kuchen belohnt. Obwohl sie schon über achtzig ist, (6) sie noch jeden Tag spazieren gehen, weil sie sich fit halten möchte. Ich freue (7) immer schon Tage vorher auf unsere Gespräche, denn sie erzählt gerne von früher. Wenn ich ankomme, stelle ich mein Auto immer (8) die Straße vor ihrem Haus. Letztes Mal habe ich ihr einen (9) Blumenstrauß mitgebracht, über den sie sich sehr gefreut hat. Bevor ich wieder abfahre, verspreche ich ihr immer, bald wiederzukommen, (10) sie sich nicht einsam fühlt.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Lücke (1)",
            "options": [
              "in",
              "an",
              "bei",
              "auf"
            ],
            "correct": 0,
            "explain": "'Wohnen in einem Dorf' uses the preposition 'in' with the dative case for a location."
          },
          {
            "prompt": "Lücke (2)",
            "options": [
              "weil",
              "obwohl",
              "damit",
              "während"
            ],
            "correct": 0,
            "explain": "'Weil' introduces the reason she is often alone and why the narrator visits her."
          },
          {
            "prompt": "Lücke (3)",
            "options": [
              "deren",
              "dessen",
              "die",
              "der"
            ],
            "correct": 0,
            "explain": "'Deren' is the possessive relative pronoun for a feminine antecedent ('Großmutter'), showing the garden belongs to her."
          },
          {
            "prompt": "Lücke (4)",
            "options": [
              "haben",
              "sind",
              "hatten",
              "waren"
            ],
            "correct": 0,
            "explain": "The Perfekt of the transitive verb 'reparieren' is formed with 'haben', not 'sein'."
          },
          {
            "prompt": "Lücke (5)",
            "options": [
              "beendet",
              "beenden",
              "beendete",
              "zu beenden"
            ],
            "correct": 0,
            "explain": "After 'nachdem ... hatten', the Plusquamperfekt requires the past participle 'beendet'."
          },
          {
            "prompt": "Lücke (6)",
            "options": [
              "will",
              "muss",
              "darf",
              "soll"
            ],
            "correct": 0,
            "explain": "'Will' (wants to) matches her own wish to stay fit, expressed by 'weil sie sich fit halten möchte', rather than an external obligation."
          },
          {
            "prompt": "Lücke (7)",
            "options": [
              "mich",
              "mir",
              "dich",
              "sich"
            ],
            "correct": 0,
            "explain": "The reflexive verb 'sich freuen auf' requires the accusative reflexive pronoun matching the first-person subject 'ich': 'mich'."
          },
          {
            "prompt": "Lücke (8)",
            "options": [
              "auf",
              "in",
              "an",
              "neben"
            ],
            "correct": 0,
            "explain": "'Auf die Straße stellen' uses the two-way preposition 'auf' with the accusative, describing where the car is placed."
          },
          {
            "prompt": "Lücke (9)",
            "options": [
              "schöne",
              "schöner",
              "schönen",
              "schönes"
            ],
            "correct": 2,
            "explain": "After the indefinite article 'einen' (masculine accusative), the adjective takes the weak ending '-en': 'einen schönen Blumenstrauß'."
          },
          {
            "prompt": "Lücke (10)",
            "options": [
              "damit",
              "weil",
              "obwohl",
              "sodass"
            ],
            "correct": 0,
            "explain": "'Damit' introduces the purpose of the promise (so that she doesn't feel lonely), not a reason or concession."
          }
        ]
      },
      {
        "id": "b1-mock-2-schreiben-1",
        "skill": "schreiben",
        "teilLabel": "Schreiben – Teil 1",
        "instructions": "Write a formal email (about 80 words). Cover all three points below. Use an appropriate formal greeting and closing.",
        "type": "writing",
        "prompt": "You cancelled your gym membership two months ago but were still charged this month. Write a formal email to the gym's customer service department.",
        "bulletPoints": [
          "Explain when and how you cancelled your membership",
          "State the billing problem and the amount charged",
          "Request a refund and confirmation of the cancellation"
        ],
        "minWords": 80,
        "sampleAnswer": "Sehr geehrte Damen und Herren,\n\nich habe meine Mitgliedschaft in Ihrem Fitnessstudio bereits vor zwei Monaten schriftlich per E-Mail gekündigt und auch eine Bestätigung von Ihnen erhalten. Trotzdem wurde mir in diesem Monat erneut der volle Mitgliedsbeitrag in Höhe von 39 Euro von meinem Konto abgebucht. Ich bitte Sie, diesen Betrag so schnell wie möglich zurückzuerstatten, da die Kündigung eindeutig vor dem Fälligkeitsdatum erfolgt ist. Außerdem möchte ich Sie bitten, mir schriftlich zu bestätigen, dass meine Mitgliedschaft tatsächlich beendet wurde, damit es in Zukunft nicht erneut zu einer Abbuchung kommt. Für eine schnelle Rückmeldung wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\nMichael Hartmann",
        "checklist": [
          "Used correct formal register throughout (Sie-form)",
          "Addressed all 3 bullet points",
          "At least 80 words",
          "Correct formal greeting and closing",
          "Subordinate clauses used correctly (verb at the end)"
        ]
      }
    ]
  },
  {
    "id": "b1-mock-3",
    "level": "B1",
    "title": "B1 Mock Exam 3",
    "subtitle": "Further education, apartment hunting, and travel topics with a formal email reporting a broken heater to a landlord.",
    "parts": [
      {
        "id": "b1-mock-3-lesen-1",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 1",
        "instructions": "Read the article below and choose the correct answer (a, b, c, or d) for each question.",
        "passage": "Immer mehr deutsche Studierende entscheiden sich dafür, ein oder zwei Semester im Ausland zu verbringen, bevor sie ihr Studium abschließen. Besonders beliebt sind Austauschprogramme mit Universitäten in Spanien, Schweden und den Niederlanden. Laut einer Umfrage des Deutschen Akademischen Austauschdienstes verbessern Studierende durch einen Auslandsaufenthalt nicht nur ihre Fremdsprachenkenntnisse, sondern auch ihre interkulturelle Kompetenz. Viele Teilnehmer berichten jedoch, dass die Organisation des Aufenthalts am Anfang kompliziert war, weil sie sich um Wohnung, Versicherung und Anerkennung ihrer Kurse gleichzeitig kümmern mussten. Nachdem die ersten Wochen im Ausland überstanden waren, fühlten sich die meisten Studierenden deutlich sicherer. Während einige Studierende das Auslandssemester hauptsächlich zum Reisen nutzen, konzentrieren sich andere voll auf ihr Studium. Zwar kostet ein Auslandssemester zusätzliches Geld, aber durch Stipendien wie Erasmus+ wird ein großer Teil der Kosten übernommen. Experten empfehlen, sich mindestens ein Jahr im Voraus um die Bewerbung zu kümmern.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Welche Länder sind laut Text bei deutschen Studierenden besonders beliebt?",
            "options": [
              "USA, Kanada und Australien",
              "Spanien, Schweden und die Niederlande",
              "Frankreich, Italien und Portugal",
              "China, Japan und Südkorea"
            ],
            "correct": 1,
            "explain": "The text names exchange programs with universities in Spain, Sweden, and the Netherlands as especially popular."
          },
          {
            "prompt": "Was verbessert sich laut der Umfrage durch einen Auslandsaufenthalt?",
            "options": [
              "Nur die Noten im Studium.",
              "Fremdsprachenkenntnisse und interkulturelle Kompetenz.",
              "Ausschließlich die finanzielle Situation.",
              "Nur die sportlichen Fähigkeiten."
            ],
            "correct": 1,
            "explain": "The survey found students improve both foreign language skills and intercultural competence."
          },
          {
            "prompt": "Was fanden viele Teilnehmer am Anfang kompliziert?",
            "options": [
              "Das Heimweh.",
              "Die Organisation von Wohnung, Versicherung und Kursanerkennung.",
              "Das Essen im Ausland.",
              "Die Sprache der Professoren."
            ],
            "correct": 1,
            "explain": "The text says participants had to handle housing, insurance, and course recognition simultaneously, which was complicated at first."
          },
          {
            "prompt": "Wie werden die Kosten eines Auslandssemesters oft reduziert?",
            "options": [
              "Durch Nebenjobs vor Ort.",
              "Durch Stipendien wie Erasmus+.",
              "Durch Kredite der Universität.",
              "Durch Verzicht auf Unterkunft."
            ],
            "correct": 1,
            "explain": "The passage states scholarships like Erasmus+ cover a large portion of the extra costs."
          }
        ]
      },
      {
        "id": "b1-mock-3-lesen-2",
        "skill": "lesen",
        "teilLabel": "Lesen – Teil 2",
        "instructions": "Read the text below and decide whether each statement is true (richtig) or false (falsch).",
        "passage": "Der Wohnungsmarkt in vielen deutschen Großstädten ist in den letzten Jahren immer angespannter geworden, besonders für Studierende und Berufseinsteiger. Lukas, der vor Kurzem von einem kleinen Dorf nach München gezogen ist, musste sich auf über fünfzig Wohnungsanzeigen bewerben, bevor er endlich eine Zusage bekam. Er erzählt, dass bei Besichtigungen oft zwanzig oder mehr Interessenten gleichzeitig anwesend waren. Um seine Chancen zu verbessern, hat er sich eine ausführliche Bewerbungsmappe mit Gehaltsnachweisen und einem persönlichen Anschreiben zusammengestellt. Viele Vermieter bevorzugen außerdem Mieter ohne Haustiere, was für Lukas kein Problem war. Nach drei Monaten intensiver Suche konnte er schließlich eine kleine Zweizimmerwohnung im Stadtteil Schwabing beziehen. Die Miete liegt zwar deutlich höher als in seinem Heimatdorf, doch Lukas ist froh, endlich eine eigene Wohnung gefunden zu haben. Er rät anderen Wohnungssuchenden, sich nicht entmutigen zu lassen und weiterhin aktiv zu suchen.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Lukas hat sich nur auf wenige Wohnungen beworben.",
            "correct": false,
            "explain": "The text says he applied for more than fifty apartment listings, not just a few."
          },
          {
            "prompt": "Bei den Besichtigungen waren oft viele andere Interessenten anwesend.",
            "correct": true,
            "explain": "The passage states twenty or more interested people were often present at viewings at the same time."
          },
          {
            "prompt": "Lukas hat innerhalb einer Woche eine Wohnung gefunden.",
            "correct": false,
            "explain": "It took him three months of intensive searching, not one week, to find an apartment."
          },
          {
            "prompt": "Die neue Wohnung liegt im Stadtteil Schwabing.",
            "correct": true,
            "explain": "The text confirms he moved into a small two-room apartment in the Schwabing district."
          }
        ]
      },
      {
        "id": "b1-mock-3-hoeren-1",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 1",
        "instructions": "Listen to the phone call with a landlord and choose the correct answer for each question.",
        "audioText": "A: Guten Tag, ich rufe wegen der Zweizimmerwohnung in der Gartenstraße an. Ist die Besichtigung am Donnerstag noch möglich? B: Ja, das passt gut. Wären Ihnen sechzehn Uhr recht? A: Ja, das klappt bei mir. Darf ich fragen, ob die Wohnung schon möbliert ist? B: Nein, sie ist komplett leer, aber eine Einbauküche ist vorhanden. A: Perfekt, das wäre mir sogar lieber. Wie hoch ist die Kaution? B: Die Kaution entspricht drei Monatsmieten, das sind in diesem Fall ungefähr zwölfhundert Euro. A: Verstanden, vielen Dank. Dann sehen wir uns am Donnerstag. B: Gerne, bis dahin bringen Sie bitte einen Ausweis und Ihre letzten drei Gehaltsabrechnungen mit.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Worum geht es in dem Telefonat?",
            "options": [
              "Um einen Jobwechsel.",
              "Um die Besichtigung einer Wohnung.",
              "Um eine Reklamation.",
              "Um einen Umzugshelfer."
            ],
            "correct": 1,
            "explain": "The caller is asking about viewing an apartment on Gartenstraße."
          },
          {
            "prompt": "Ist die Wohnung möbliert?",
            "options": [
              "Ja, komplett möbliert.",
              "Nein, sie ist leer, aber mit Einbauküche.",
              "Ja, aber ohne Küche.",
              "Nein, und auch ohne Küche."
            ],
            "correct": 1,
            "explain": "Speaker B says the apartment is completely empty but has a fitted kitchen."
          },
          {
            "prompt": "Wie hoch ist die Kaution ungefähr?",
            "options": [
              "Vierhundert Euro",
              "Achthundert Euro",
              "Zwölfhundert Euro",
              "Zweitausend Euro"
            ],
            "correct": 2,
            "explain": "Speaker B says the deposit equals three months' rent, about twelve hundred euros."
          },
          {
            "prompt": "Was soll der Anrufer zur Besichtigung mitbringen?",
            "options": [
              "Nur einen Ausweis.",
              "Ausweis und die letzten drei Gehaltsabrechnungen.",
              "Einen Mietvertrag.",
              "Eine Kaution in bar."
            ],
            "correct": 1,
            "explain": "Speaker B asks the caller to bring an ID and the last three pay slips."
          }
        ]
      },
      {
        "id": "b1-mock-3-hoeren-2",
        "skill": "hoeren",
        "teilLabel": "Hören – Teil 2",
        "instructions": "Listen to the train station announcement and decide whether each statement is true (richtig) or false (falsch).",
        "audioText": "Sehr geehrte Fahrgäste, der Intercity nach Frankfurt am Main mit planmäßiger Abfahrt um vierzehn Uhr zehn verspätet sich heute um etwa fünfundzwanzig Minuten. Grund dafür ist eine technische Störung an einer Weiche kurz vor dem Hauptbahnhof. Reisende mit Anschlusszügen in Frankfurt werden gebeten, sich am Servicepunkt über alternative Verbindungen zu informieren. Der Zug fährt heute außerdem nicht von Gleis sieben, sondern von Gleis zwölf ab. Wir entschuldigen uns für die entstandenen Unannehmlichkeiten und wünschen Ihnen trotzdem eine angenehme Reise.",
        "type": "tf",
        "questions": [
          {
            "prompt": "Der Zug nach Frankfurt hat heute keine Verspätung.",
            "correct": false,
            "explain": "The announcement states the train is delayed by about twenty-five minutes."
          },
          {
            "prompt": "Der Grund für die Verspätung ist eine technische Störung.",
            "correct": true,
            "explain": "The announcement names a technical fault at a switch point as the reason for the delay."
          },
          {
            "prompt": "Der Zug fährt wie geplant von Gleis sieben ab.",
            "correct": false,
            "explain": "The announcement says the train departs from platform twelve today instead of platform seven."
          },
          {
            "prompt": "Reisende mit Anschlusszügen sollen sich am Servicepunkt informieren.",
            "correct": true,
            "explain": "Passengers with connecting trains are asked to get information at the service point."
          }
        ]
      },
      {
        "id": "b1-mock-3-sprachbausteine-1",
        "skill": "sprachbausteine",
        "teilLabel": "Sprachbausteine",
        "instructions": "Choose the correct word or phrase for each gap (1-10) in the text below.",
        "passage": "Nächsten Monat möchte ich an einem Intensivkurs teilnehmen, (1) meine Deutschkenntnisse vor der Prüfung zu verbessern. Der Kurs findet (2) der Volkshochschule in der Innenstadt statt und dauert vier Wochen. Die Lehrerin, (3) Unterricht sehr abwechslungsreich ist, hat schon vielen Teilnehmern zum erfolgreichen Abschluss verholfen. Letztes Jahr (4) ich bereits einen ähnlichen Kurs besucht, der mir sehr geholfen hat. Nachdem ich mich für den neuen Kurs (5) hatte, bekam ich sofort eine Bestätigung per E-Mail. Für den Kurs (6) ich mir ein neues Lehrbuch kaufen, weil die alte Auflage nicht mehr erhältlich ist. Ich freue mich schon (7) den Beginn des Kurses, obwohl ich auch ein wenig nervös bin. Jeden Morgen hänge ich meinen Stundenplan (8) die Wand über meinem Schreibtisch, damit ich ihn immer im Blick habe. Für die Prüfung brauche ich noch ein (9) Wörterbuch, das mir bei schwierigen Texten hilft. Ich hoffe, dass ich die Prüfung bestehe, (10) ich im nächsten Semester mit dem Studium beginnen kann.",
        "type": "mc",
        "questions": [
          {
            "prompt": "Lücke (1)",
            "options": [
              "um",
              "damit",
              "weil",
              "obwohl"
            ],
            "correct": 0,
            "explain": "'Um ... zu' expresses purpose when the subject of both clauses is the same; 'damit' would be needed only if the subjects differed."
          },
          {
            "prompt": "Lücke (2)",
            "options": [
              "an",
              "in",
              "bei",
              "auf"
            ],
            "correct": 0,
            "explain": "'An der Volkshochschule' is the idiomatic preposition used with educational institutions, similar to 'an der Universität'."
          },
          {
            "prompt": "Lücke (3)",
            "options": [
              "deren",
              "dessen",
              "die",
              "der"
            ],
            "correct": 0,
            "explain": "'Deren' is the possessive relative pronoun for a feminine antecedent ('Lehrerin'), showing the teaching style belongs to her."
          },
          {
            "prompt": "Lücke (4)",
            "options": [
              "habe",
              "bin",
              "hatte",
              "war"
            ],
            "correct": 0,
            "explain": "The Perfekt of 'besuchen' (to attend) is formed with 'haben', not 'sein'."
          },
          {
            "prompt": "Lücke (5)",
            "options": [
              "entschieden",
              "entscheiden",
              "entscheidet",
              "zu entscheiden"
            ],
            "correct": 0,
            "explain": "After 'nachdem ich mich ... hatte', the Plusquamperfekt requires the past participle 'entschieden' (sich entscheiden für)."
          },
          {
            "prompt": "Lücke (6)",
            "options": [
              "muss",
              "kann",
              "darf",
              "soll"
            ],
            "correct": 0,
            "explain": "'Muss' expresses necessity, fitting the reason given afterward: the old edition is no longer available."
          },
          {
            "prompt": "Lücke (7)",
            "options": [
              "auf",
              "über",
              "für",
              "an"
            ],
            "correct": 0,
            "explain": "The reflexive verb 'sich freuen auf' (+ Akkusativ) is used for something anticipated, such as the start of the course."
          },
          {
            "prompt": "Lücke (8)",
            "options": [
              "an",
              "auf",
              "in",
              "neben"
            ],
            "correct": 0,
            "explain": "'An die Wand hängen' uses the two-way preposition 'an' with the accusative, describing the direction of hanging something."
          },
          {
            "prompt": "Lücke (9)",
            "options": [
              "guter",
              "gute",
              "guten",
              "gutes"
            ],
            "correct": 3,
            "explain": "After the indefinite article 'ein' (neuter accusative, same form as nominative), the adjective takes the ending '-es': 'ein gutes Wörterbuch'."
          },
          {
            "prompt": "Lücke (10)",
            "options": [
              "damit",
              "weil",
              "obwohl",
              "sodass"
            ],
            "correct": 0,
            "explain": "'Damit' introduces the purpose of passing the exam (so that studies can begin next semester), not a reason or concession."
          }
        ]
      },
      {
        "id": "b1-mock-3-schreiben-1",
        "skill": "schreiben",
        "teilLabel": "Schreiben – Teil 1",
        "instructions": "Write a formal email (about 80 words). Cover all three points below. Use an appropriate formal greeting and closing.",
        "type": "writing",
        "prompt": "The heater in your rented apartment has not been working properly since last Monday. Write a formal email to your landlord (Herr Fischer) reporting the problem.",
        "bulletPoints": [
          "Describe the problem with the heater and since when it has existed",
          "Explain how it affects you",
          "Request a repair appointment as soon as possible"
        ],
        "minWords": 80,
        "sampleAnswer": "Sehr geehrter Herr Fischer,\n\nich schreibe Ihnen, weil die Heizung in meiner Wohnung seit letztem Montag nicht mehr richtig funktioniert. Obwohl ich die Heizung voll aufgedreht habe, bleibt es in den Zimmern deutlich zu kalt. Das macht mir besonders abends und nachts zu schaffen, da ich kaum schlafen kann. Ich wäre Ihnen sehr dankbar, wenn Sie so schnell wie möglich einen Handwerker schicken könnten, um das Problem zu beheben. Am besten wäre es, wenn der Termin noch in dieser Woche stattfinden könnte, da die Temperaturen weiter sinken sollen. Bitte teilen Sie mir mit, wann ein Besuch möglich ist.\n\nMit freundlichen Grüßen\nAnna Weber",
        "checklist": [
          "Used correct formal register throughout (Sie-form)",
          "Addressed all 3 bullet points",
          "At least 80 words",
          "Correct formal greeting and closing",
          "Subordinate clauses used correctly (verb at the end)"
        ]
      }
    ]
  }
];

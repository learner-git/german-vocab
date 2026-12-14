/* Speaking Practice (Conversation Roleplay) scenarios — local, rule-based keyword/overlap matching, no AI. */
const SPEAKING_SCENARIOS = [
  {
    "id": "a1-daily-1",
    "level": "A1",
    "category": "daily",
    "title": "Beim Bäcker (At the Bakery)",
    "subtitle": "A student orders bread and coffee at a bakery and practices polite requests in the present tense.",
    "persona": "Verkäuferin Frau Keller",
    "turns": [
      {
        "teacherLine": "Guten Tag! Was darf es sein?",
        "teacherLineEn": "Good day! What would you like?",
        "promptEn": "Greet her back and say you would like a bread roll.",
        "acceptableAnswers": [
          "Guten Tag! Ich möchte ein Brötchen, bitte.",
          "Hallo, ich hätte gern ein Brötchen.",
          "Guten Tag, ich möchte gern ein Brötchen kaufen.",
          "Hallo! Ein Brötchen, bitte."
        ],
        "keywords": [
          "möchte",
          "hätte gern",
          "brötchen",
          "bitte"
        ],
        "modelAnswer": "Guten Tag! Ich möchte ein Brötchen, bitte.",
        "correctionTipEn": "möchten is a modal verb — the main verb goes to the end: Ich möchte ein Brötchen kaufen. With just a noun, no second verb is needed: Ich möchte ein Brötchen."
      },
      {
        "teacherLine": "Gerne. Sonst noch etwas?",
        "teacherLineEn": "Sure. Anything else?",
        "promptEn": "Say yes, you'd also like a coffee.",
        "acceptableAnswers": [
          "Ja, ich hätte gern auch einen Kaffee.",
          "Ja, einen Kaffee auch, bitte.",
          "Ja, bitte noch einen Kaffee.",
          "Ja, ich möchte auch einen Kaffee."
        ],
        "keywords": [
          "ja",
          "kaffee",
          "auch",
          "bitte"
        ],
        "modelAnswer": "Ja, ich hätte gern auch einen Kaffee, bitte.",
        "correctionTipEn": "Kaffee is masculine (der Kaffee), so in the accusative it's einen Kaffee, not ein Kaffee."
      },
      {
        "teacherLine": "Kein Problem. Möchten Sie den Kaffee zum Mitnehmen?",
        "teacherLineEn": "No problem. Would you like the coffee to go?",
        "promptEn": "Say yes, to go.",
        "acceptableAnswers": [
          "Ja, zum Mitnehmen, bitte.",
          "Ja, bitte zum Mitnehmen.",
          "Ja, zum Mitnehmen.",
          "Ja, bitte, ich nehme ihn mit."
        ],
        "keywords": [
          "mitnehmen",
          "ja",
          "bitte"
        ],
        "modelAnswer": "Ja, zum Mitnehmen, bitte.",
        "correctionTipEn": "zum Mitnehmen is a fixed phrase (für unterwegs also works) — no need to conjugate a verb here."
      },
      {
        "teacherLine": "Möchten Sie noch ein Stück Kuchen dazu? Der Apfelkuchen ist heute ganz frisch.",
        "teacherLineEn": "Would you like a piece of cake with that? The apple cake is very fresh today.",
        "promptEn": "Politely decline, say that's all.",
        "acceptableAnswers": [
          "Nein, danke. Das ist alles.",
          "Nein danke, das wäre alles.",
          "Nein, vielen Dank, das reicht.",
          "Nein, danke, das ist alles für heute."
        ],
        "keywords": [
          "nein danke",
          "das ist alles",
          "das wäre alles"
        ],
        "modelAnswer": "Nein, danke. Das ist alles.",
        "correctionTipEn": "das wäre alles (‘that would be all’) uses the subjunctive wäre for extra politeness — both wäre and ist are fine at this level."
      },
      {
        "teacherLine": "Gut. Das macht zusammen drei Euro fünfzig. Zahlen Sie bar oder mit Karte?",
        "teacherLineEn": "Alright. That's three fifty altogether. Will you pay cash or by card?",
        "promptEn": "Say you'll pay by card.",
        "acceptableAnswers": [
          "Ich zahle mit Karte.",
          "Mit Karte, bitte.",
          "Ich möchte mit Karte zahlen.",
          "Mit Karte."
        ],
        "keywords": [
          "karte",
          "zahle",
          "bar"
        ],
        "modelAnswer": "Ich zahle mit Karte, bitte.",
        "correctionTipEn": "zahlen mit + dative: mit Karte, mit Bargeld — the preposition mit always takes the dative case."
      },
      {
        "teacherLine": "In Ordnung, halten Sie die Karte bitte an das Gerät.",
        "teacherLineEn": "Alright, please hold your card to the device.",
        "promptEn": "Say okay / alright.",
        "acceptableAnswers": [
          "Okay, mache ich.",
          "In Ordnung.",
          "Gut, einen Moment.",
          "Alles klar."
        ],
        "keywords": [
          "okay",
          "in ordnung",
          "gut",
          "klar"
        ],
        "modelAnswer": "In Ordnung, einen Moment.",
        "correctionTipEn": "einen Moment (‘one moment’) is a handy filler phrase while you complete an action."
      },
      {
        "teacherLine": "Vielen Dank. Einen schönen Tag noch!",
        "teacherLineEn": "Thank you very much. Have a nice day!",
        "promptEn": "Thank her and say goodbye, wishing her a nice day too.",
        "acceptableAnswers": [
          "Danke, Ihnen auch! Auf Wiedersehen.",
          "Vielen Dank, gleichfalls! Tschüss.",
          "Danke schön, Ihnen auch einen schönen Tag. Auf Wiedersehen!",
          "Danke, auf Wiedersehen!"
        ],
        "keywords": [
          "danke",
          "wiedersehen",
          "tschüss",
          "ihnen auch"
        ],
        "modelAnswer": "Danke, Ihnen auch! Auf Wiedersehen.",
        "correctionTipEn": "Ihnen auch (‘you too’, formal) answers a wish politely — gleichfalls is a shorter alternative with the same meaning."
      }
    ]
  },
  {
    "id": "a1-daily-2",
    "level": "A1",
    "category": "daily",
    "title": "Nach dem Weg fragen (Asking for Directions)",
    "subtitle": "A student stops a passerby on the street to ask how to get to the train station.",
    "persona": "Ein Passant, Herr Busch",
    "turns": [
      {
        "teacherLine": "Ja, bitte? Kann ich Ihnen helfen?",
        "teacherLineEn": "Yes? Can I help you?",
        "promptEn": "Politely ask where the train station is.",
        "acceptableAnswers": [
          "Entschuldigung, wo ist der Bahnhof?",
          "Entschuldigen Sie, wie komme ich zum Bahnhof?",
          "Hallo, können Sie mir sagen, wo der Bahnhof ist?",
          "Entschuldigung, ich suche den Bahnhof."
        ],
        "keywords": [
          "bahnhof",
          "wo ist",
          "wie komme ich",
          "entschuldigung"
        ],
        "modelAnswer": "Entschuldigung, wie komme ich zum Bahnhof?",
        "correctionTipEn": "komme zum uses zu + dem = zum before a masculine or neuter noun — zum Bahnhof, zum Supermarkt."
      },
      {
        "teacherLine": "Zu Fuß oder möchten Sie den Bus nehmen?",
        "teacherLineEn": "On foot or would you like to take the bus?",
        "promptEn": "Say you'd prefer to walk.",
        "acceptableAnswers": [
          "Ich gehe lieber zu Fuß.",
          "Zu Fuß, bitte, das ist okay.",
          "Ich möchte lieber laufen.",
          "Zu Fuß ist für mich besser."
        ],
        "keywords": [
          "zu fuß",
          "lieber",
          "laufen",
          "bus"
        ],
        "modelAnswer": "Ich gehe lieber zu Fuß.",
        "correctionTipEn": "lieber (‘rather/preferably’) is placed right after the conjugated verb: Ich gehe lieber zu Fuß."
      },
      {
        "teacherLine": "Der Bahnhof ist nicht weit. Gehen Sie hier geradeaus und dann links.",
        "teacherLineEn": "The station isn't far. Go straight ahead here and then left.",
        "promptEn": "Confirm you understood: straight then left.",
        "acceptableAnswers": [
          "Okay, geradeaus und dann links. Danke.",
          "Ah, geradeaus und dann links, verstehe.",
          "Geradeaus und links, danke schön.",
          "Alles klar, geradeaus und dann links."
        ],
        "keywords": [
          "geradeaus",
          "links",
          "danke",
          "verstehe"
        ],
        "modelAnswer": "Okay, geradeaus und dann links. Danke.",
        "correctionTipEn": "Repeating directions back (geradeaus, dann links) is a natural way to confirm you understood — very common in spoken German."
      },
      {
        "teacherLine": "Genau. Nach der Ampel sehen Sie den Bahnhof schon.",
        "teacherLineEn": "Exactly. After the traffic light you'll already see the station.",
        "promptEn": "Ask how long it takes on foot.",
        "acceptableAnswers": [
          "Wie lange dauert das zu Fuß?",
          "Wie viele Minuten sind das ungefähr?",
          "Wie lange brauche ich zu Fuß dahin?",
          "Ist das weit von hier?"
        ],
        "keywords": [
          "wie lange",
          "zu fuß",
          "minuten",
          "weit"
        ],
        "modelAnswer": "Wie lange dauert das zu Fuß?",
        "correctionTipEn": "dauern (‘to take [time]’) is impersonal: Das dauert zehn Minuten — no subject like ‘ich’ is needed."
      },
      {
        "teacherLine": "Nur fünf Minuten zu Fuß.",
        "teacherLineEn": "Only five minutes on foot.",
        "promptEn": "Thank him for his help.",
        "acceptableAnswers": [
          "Vielen Dank für Ihre Hilfe!",
          "Danke schön!",
          "Vielen Dank, das ist sehr nett.",
          "Danke, das hilft mir sehr."
        ],
        "keywords": [
          "danke",
          "vielen dank",
          "hilfe"
        ],
        "modelAnswer": "Vielen Dank für Ihre Hilfe!",
        "correctionTipEn": "für + accusative: für Ihre Hilfe — Ihre agrees with the feminine noun Hilfe in the accusative."
      },
      {
        "teacherLine": "Kein Problem. Noch einen schönen Tag!",
        "teacherLineEn": "No problem. Have a nice day!",
        "promptEn": "Wish him a nice day too and say goodbye.",
        "acceptableAnswers": [
          "Ihnen auch! Auf Wiedersehen.",
          "Danke, gleichfalls! Tschüss.",
          "Ihnen auch einen schönen Tag, auf Wiedersehen!",
          "Auf Wiedersehen, einen schönen Tag noch!"
        ],
        "keywords": [
          "ihnen auch",
          "wiedersehen",
          "tschüss",
          "schönen tag"
        ],
        "modelAnswer": "Ihnen auch! Auf Wiedersehen.",
        "correctionTipEn": "Ihnen auch mirrors a well-wish back formally — gleichfalls is an even shorter one-word alternative."
      }
    ]
  },
  {
    "id": "a2-daily-1",
    "level": "A2",
    "category": "daily",
    "title": "Beim Arzt (At the Doctor's)",
    "subtitle": "A student checks in at a doctor's office and describes cold symptoms using the Perfekt tense.",
    "persona": "Arzthelferin und Dr. Lindemann",
    "turns": [
      {
        "teacherLine": "Guten Tag! Haben Sie einen Termin?",
        "teacherLineEn": "Good day! Do you have an appointment?",
        "promptEn": "Say yes, at 10 o'clock, with Dr. Lindemann.",
        "acceptableAnswers": [
          "Ja, ich habe einen Termin um zehn Uhr bei Dr. Lindemann.",
          "Ja, um zehn Uhr bei Doktor Lindemann.",
          "Ja, ich habe um zehn Uhr einen Termin.",
          "Ja, ich bin für zehn Uhr angemeldet."
        ],
        "keywords": [
          "termin",
          "zehn uhr",
          "ja",
          "dr"
        ],
        "modelAnswer": "Ja, ich habe einen Termin um zehn Uhr bei Dr. Lindemann.",
        "correctionTipEn": "Time expressions with um go toward the end: ich habe einen Termin um zehn Uhr — um is the fixed preposition for clock time."
      },
      {
        "teacherLine": "Danke. Bitte nehmen Sie im Wartezimmer Platz.",
        "teacherLineEn": "Thanks. Please take a seat in the waiting room.",
        "promptEn": "Say okay, thank you.",
        "acceptableAnswers": [
          "Okay, danke schön.",
          "Gut, vielen Dank.",
          "In Ordnung, danke.",
          "Alles klar, danke schön."
        ],
        "keywords": [
          "danke",
          "okay",
          "in ordnung"
        ],
        "modelAnswer": "Okay, danke schön.",
        "correctionTipEn": "A short acknowledgement is enough here — no need to form a full sentence for a quick confirmation."
      },
      {
        "teacherLine": "Guten Tag, was fehlt Ihnen denn?",
        "teacherLineEn": "Hello, what seems to be the problem?",
        "promptEn": "Say you have a sore throat and a headache.",
        "acceptableAnswers": [
          "Ich habe Halsschmerzen und Kopfschmerzen.",
          "Mein Hals tut weh und ich habe Kopfschmerzen.",
          "Ich habe seit zwei Tagen Halsschmerzen.",
          "Ich fühle mich nicht gut, mein Hals tut weh."
        ],
        "keywords": [
          "halsschmerzen",
          "kopfschmerzen",
          "weh",
          "schmerzen"
        ],
        "modelAnswer": "Ich habe Halsschmerzen und Kopfschmerzen.",
        "correctionTipEn": "German often builds symptom words as compounds: Hals + Schmerzen → Halsschmerzen (sore throat), rather than a separate adjective plus noun."
      },
      {
        "teacherLine": "Seit wann haben Sie diese Beschwerden?",
        "teacherLineEn": "Since when have you had these symptoms?",
        "promptEn": "Say they started yesterday.",
        "acceptableAnswers": [
          "Ich habe das seit gestern.",
          "Das hat gestern angefangen.",
          "Seit gestern Abend habe ich das.",
          "Es hat gestern Morgen angefangen."
        ],
        "keywords": [
          "seit gestern",
          "angefangen",
          "gestern"
        ],
        "modelAnswer": "Das hat gestern angefangen.",
        "correctionTipEn": "anfangen is separable: angefangen is its Partizip II — in the Perfekt it's hat...angefangen, with haben and the past participle at the end."
      },
      {
        "teacherLine": "Haben Sie auch Fieber gemessen?",
        "teacherLineEn": "Have you also taken your temperature?",
        "promptEn": "Say yes, you measured 38.5 degrees this morning.",
        "acceptableAnswers": [
          "Ja, ich habe heute Morgen achtunddreißig Komma fünf gemessen.",
          "Ja, ich habe Fieber gemessen, es waren achtunddreißig Komma fünf.",
          "Ja, heute früh hatte ich achtunddreißig Komma fünf Grad.",
          "Ja, ich habe gemessen — achtunddreißig Komma fünf Grad."
        ],
        "keywords": [
          "gemessen",
          "fieber",
          "grad",
          "komma"
        ],
        "modelAnswer": "Ja, ich habe heute Morgen achtunddreißig Komma fünf gemessen.",
        "correctionTipEn": "messen → gemessen (Perfekt with haben): ich habe gemessen. Temperatures are read digit by digit with Komma for the decimal point."
      },
      {
        "teacherLine": "Das klingt nach einer Erkältung. Ich verschreibe Ihnen etwas gegen die Schmerzen.",
        "teacherLineEn": "That sounds like a cold. I'll prescribe you something for the pain.",
        "promptEn": "Ask if you need to stay home from work.",
        "acceptableAnswers": [
          "Muss ich zu Hause bleiben?",
          "Soll ich im Bett bleiben?",
          "Muss ich krankgeschrieben werden?",
          "Brauche ich eine Krankschreibung?"
        ],
        "keywords": [
          "zu hause bleiben",
          "krankgeschrieben",
          "krankschreibung",
          "muss ich"
        ],
        "modelAnswer": "Muss ich krankgeschrieben werden?",
        "correctionTipEn": "krankschreiben is used as a passive here: krankgeschrieben werden (‘to be signed off sick’) — a very common workplace and doctor expression."
      },
      {
        "teacherLine": "Ja, ich schreibe Sie für drei Tage krank. Gute Besserung!",
        "teacherLineEn": "Yes, I'll sign you off for three days. Get well soon!",
        "promptEn": "Thank the doctor and say goodbye.",
        "acceptableAnswers": [
          "Vielen Dank, Herr Doktor. Auf Wiedersehen!",
          "Danke schön, auf Wiedersehen.",
          "Vielen Dank für alles, auf Wiedersehen!",
          "Danke, Doktor Lindemann. Auf Wiedersehen!"
        ],
        "keywords": [
          "danke",
          "auf wiedersehen",
          "doktor",
          "vielen dank"
        ],
        "modelAnswer": "Vielen Dank, Herr Doktor. Auf Wiedersehen!",
        "correctionTipEn": "Gute Besserung! is the fixed phrase Germans use to wish someone a quick recovery — worth recognizing even if you don't produce it yourself here."
      }
    ]
  },
  {
    "id": "a2-daily-2",
    "level": "A2",
    "category": "daily",
    "title": "Im Kaufhaus: Ein Hemd umtauschen (Returning an Item at a Shop)",
    "subtitle": "A student returns a shirt that doesn't fit and exchanges it for a different size and color.",
    "persona": "Verkäufer Herr Albrecht",
    "turns": [
      {
        "teacherLine": "Guten Tag, womit kann ich Ihnen helfen?",
        "teacherLineEn": "Good day, how can I help you?",
        "promptEn": "Say you bought this shirt last week and want to return it.",
        "acceptableAnswers": [
          "Ich habe dieses Hemd letzte Woche gekauft und möchte es umtauschen.",
          "Ich möchte dieses Hemd zurückgeben, es passt nicht.",
          "Ich habe das letzte Woche hier gekauft und es ist zu klein.",
          "Ich möchte dieses Hemd umtauschen, bitte."
        ],
        "keywords": [
          "umtauschen",
          "gekauft",
          "zurückgeben",
          "hemd"
        ],
        "modelAnswer": "Ich habe dieses Hemd letzte Woche gekauft und möchte es umtauschen.",
        "correctionTipEn": "kaufen → gekauft in the Perfekt with haben: ich habe gekauft. Note umtauschen (‘exchange’) versus zurückgeben (‘give back’) — both work here."
      },
      {
        "teacherLine": "Haben Sie noch den Kassenbon?",
        "teacherLineEn": "Do you still have the receipt?",
        "promptEn": "Say yes, here it is.",
        "acceptableAnswers": [
          "Ja, hier ist er.",
          "Ja, hier, bitte.",
          "Ja, ich habe ihn dabei.",
          "Ja, hier ist der Kassenbon."
        ],
        "keywords": [
          "kassenbon",
          "hier",
          "ja",
          "dabei"
        ],
        "modelAnswer": "Ja, hier ist er.",
        "correctionTipEn": "der Kassenbon is masculine, so the pronoun replacing it is er, not es: hier ist er."
      },
      {
        "teacherLine": "Danke. Was stimmt denn nicht mit dem Hemd?",
        "teacherLineEn": "Thanks. What's wrong with the shirt?",
        "promptEn": "Say it's too small, you'd like a bigger size.",
        "acceptableAnswers": [
          "Es ist zu klein, ich hätte gern eine größere Größe.",
          "Das Hemd ist mir zu klein.",
          "Es passt nicht, ich brauche eine Nummer größer.",
          "Die Größe ist leider zu klein für mich."
        ],
        "keywords": [
          "zu klein",
          "größere größe",
          "passt nicht",
          "größer"
        ],
        "modelAnswer": "Es ist zu klein, ich hätte gern eine größere Größe.",
        "correctionTipEn": "groß → größer (comparative with umlaut) → eine größere Größe, with the adjective ending agreeing with the feminine noun Größe."
      },
      {
        "teacherLine": "Kein Problem, welche Größe brauchen Sie denn?",
        "teacherLineEn": "No problem, what size do you need then?",
        "promptEn": "Say you need size L instead of M.",
        "acceptableAnswers": [
          "Ich brauche Größe L statt M.",
          "Ich bräuchte Größe L, nicht M.",
          "Statt M brauche ich L.",
          "Ich hätte gern L statt M."
        ],
        "keywords": [
          "größe l",
          "statt",
          "brauche",
          "m"
        ],
        "modelAnswer": "Ich brauche Größe L statt M.",
        "correctionTipEn": "statt (‘instead of’) takes the genitive in formal writing, but in spoken German it's used like this without an ending — perfectly natural."
      },
      {
        "teacherLine": "Einen Moment, ich schaue nach... Ja, wir haben L noch in Blau und Grau.",
        "teacherLineEn": "One moment, let me check... Yes, we still have L in blue and grey.",
        "promptEn": "Say you'd like the grey one.",
        "acceptableAnswers": [
          "Ich nehme das graue, bitte.",
          "Das graue gefällt mir besser.",
          "Ich hätte gern das graue Hemd.",
          "Grau, bitte, das nehme ich."
        ],
        "keywords": [
          "grau",
          "nehme",
          "graue",
          "bitte"
        ],
        "modelAnswer": "Ich nehme das graue, bitte.",
        "correctionTipEn": "When grau becomes a noun-substituting adjective (‘the grey one’), it takes the same ending as the noun would: das graue (Hemd)."
      },
      {
        "teacherLine": "Gut, hier ist Ihr neues Hemd in Grau. Möchten Sie sonst noch etwas?",
        "teacherLineEn": "Good, here is your new shirt in grey. Would you like anything else?",
        "promptEn": "Say no thanks, that's all.",
        "acceptableAnswers": [
          "Nein, danke, das ist alles.",
          "Nein danke, das war alles.",
          "Nein, das reicht, danke.",
          "Nein, vielen Dank, das war's."
        ],
        "keywords": [
          "nein danke",
          "das ist alles",
          "das war's"
        ],
        "modelAnswer": "Nein, danke, das ist alles.",
        "correctionTipEn": "das war's (‘that's it’) is a very common colloquial way to end a shopping request — more casual than das ist alles."
      },
      {
        "teacherLine": "Gerne. Einen schönen Tag noch!",
        "teacherLineEn": "You're welcome. Have a nice day!",
        "promptEn": "Thank him and say goodbye.",
        "acceptableAnswers": [
          "Danke, Ihnen auch! Auf Wiedersehen.",
          "Vielen Dank, gleichfalls. Tschüss!",
          "Danke schön, auf Wiedersehen!",
          "Danke, Ihnen auch einen schönen Tag!"
        ],
        "keywords": [
          "danke",
          "wiedersehen",
          "ihnen auch",
          "tschüss"
        ],
        "modelAnswer": "Danke, Ihnen auch! Auf Wiedersehen.",
        "correctionTipEn": "Ihnen auch politely returns the well-wish using the formal Sie-form pronoun Ihnen, matching the shop's formal register."
      }
    ]
  },
  {
    "id": "b1-daily-1",
    "level": "B1",
    "category": "daily",
    "title": "Problem mit dem Vermieter (A Problem with the Landlord)",
    "subtitle": "A student reports a broken heating system to their landlord and negotiates a quick repair.",
    "persona": "Vermieter Herr Steinberg",
    "turns": [
      {
        "teacherLine": "Hallo, Sie wollten mit mir sprechen? Was gibt es?",
        "teacherLineEn": "Hello, you wanted to talk to me? What's up?",
        "promptEn": "Explain that the heating in your apartment has not been working for a week.",
        "acceptableAnswers": [
          "Die Heizung in meiner Wohnung funktioniert seit einer Woche nicht.",
          "Seit einer Woche haben wir keine Heizung, und es wird langsam kalt.",
          "Die Heizung ist seit einer Woche kaputt, das ist ein großes Problem.",
          "Ich wollte mit Ihnen über die Heizung sprechen, sie geht seit einer Woche nicht."
        ],
        "keywords": [
          "heizung",
          "seit einer woche",
          "funktioniert nicht",
          "kaputt"
        ],
        "modelAnswer": "Die Heizung in meiner Wohnung funktioniert seit einer Woche nicht.",
        "correctionTipEn": "seit + dative describes an ongoing situation from a point in the past: seit einer Woche (‘for a week, and still now’), unlike vor einer Woche (‘a week ago’)."
      },
      {
        "teacherLine": "Das tut mir leid, das wusste ich nicht. Haben Sie das schon dem Hausmeister gemeldet?",
        "teacherLineEn": "I'm sorry, I didn't know that. Have you already reported that to the caretaker?",
        "promptEn": "Say yes, you already told the caretaker on Monday, but nothing has happened.",
        "acceptableAnswers": [
          "Ja, ich habe es dem Hausmeister schon am Montag gesagt, aber es ist nichts passiert.",
          "Ja, das habe ich ihm schon am Montag gemeldet, aber es hat sich nichts getan.",
          "Ja, ich habe ihn am Montag informiert, es ist aber bis jetzt nichts passiert.",
          "Ja, ich habe das am Montag gemeldet, trotzdem ist nichts geschehen."
        ],
        "keywords": [
          "hausmeister",
          "montag",
          "nichts passiert",
          "gemeldet"
        ],
        "modelAnswer": "Ja, ich habe es dem Hausmeister schon am Montag gesagt, aber es ist nichts passiert.",
        "correctionTipEn": "After aber (a coordinating conjunction) word order stays normal (subject then verb): ...aber es ist nichts passiert — the verb-to-the-end rule only applies after subordinating conjunctions like weil or dass."
      },
      {
        "teacherLine": "Das ist natürlich ärgerlich. Ich kümmere mich sofort darum.",
        "teacherLineEn": "That's annoying, of course. I'll take care of it right away.",
        "promptEn": "Say you'd appreciate it being fixed by tomorrow, since it's really cold.",
        "acceptableAnswers": [
          "Ich wäre Ihnen dankbar, wenn das bis morgen repariert werden könnte, denn es ist wirklich kalt.",
          "Es wäre super, wenn das bis morgen gemacht werden könnte, es ist nämlich sehr kalt.",
          "Könnten Sie das bitte bis morgen reparieren lassen? Es ist echt kalt in der Wohnung.",
          "Das wäre toll, wenn es bis morgen funktionieren würde, weil es sehr kalt ist."
        ],
        "keywords": [
          "bis morgen",
          "wenn",
          "dankbar",
          "kalt"
        ],
        "modelAnswer": "Ich wäre Ihnen dankbar, wenn das bis morgen repariert werden könnte.",
        "correctionTipEn": "wenn-clauses with Konjunktiv II (könnte, würde) express a polite hypothetical request — the conjugated verb moves to the end of the wenn-clause: wenn das bis morgen repariert werden könnte."
      },
      {
        "teacherLine": "Ich verstehe. Ich rufe gleich einen Handwerker an. Können Sie morgen Vormittag zu Hause sein?",
        "teacherLineEn": "I understand. I'll call a repair person right away. Can you be home tomorrow morning?",
        "promptEn": "Say yes, you'll be home until noon.",
        "acceptableAnswers": [
          "Ja, ich bin bis zwölf Uhr zu Hause.",
          "Ja, morgen Vormittag bin ich da.",
          "Ja, das passt, ich bin bis mittags zu Hause.",
          "Ja, kein Problem, ich bin bis zwölf da."
        ],
        "keywords": [
          "zu hause",
          "bis",
          "vormittag",
          "zwölf"
        ],
        "modelAnswer": "Ja, ich bin bis zwölf Uhr zu Hause.",
        "correctionTipEn": "bis (‘until’) plus a time expression is a fixed, unmarked phrase: bis zwölf Uhr, bis morgen, bis nächste Woche."
      },
      {
        "teacherLine": "Gut, dann organisiere ich das für morgen früh. Gibt es sonst noch etwas?",
        "teacherLineEn": "Good, then I'll organize that for tomorrow morning. Is there anything else?",
        "promptEn": "Say yes, also mention the mailbox lock is broken.",
        "acceptableAnswers": [
          "Ja, außerdem ist das Schloss am Briefkasten kaputt.",
          "Ja, übrigens funktioniert das Briefkastenschloss auch nicht mehr.",
          "Ja, das Schloss vom Briefkasten ist seit Kurzem kaputt.",
          "Ja, ich wollte auch noch sagen, dass der Briefkasten nicht mehr abschließt."
        ],
        "keywords": [
          "briefkasten",
          "schloss",
          "kaputt",
          "außerdem"
        ],
        "modelAnswer": "Ja, außerdem ist das Schloss am Briefkasten kaputt.",
        "correctionTipEn": "außerdem (‘besides, additionally’) is a useful B1 connector for adding a second point — it counts as the first element, so the verb follows right after it: außerdem ist..."
      },
      {
        "teacherLine": "In Ordnung, ich kümmere mich auch darum. Danke, dass Sie mir Bescheid gegeben haben.",
        "teacherLineEn": "Alright, I'll take care of that too. Thanks for letting me know.",
        "promptEn": "Thank him and say you appreciate quick help.",
        "acceptableAnswers": [
          "Vielen Dank, ich freue mich über die schnelle Hilfe.",
          "Danke schön, ich weiß die schnelle Reaktion zu schätzen.",
          "Danke, das ist nett von Ihnen.",
          "Vielen Dank, ich schätze es, dass Sie sich so schnell kümmern."
        ],
        "keywords": [
          "danke",
          "schätze",
          "freue mich",
          "schnelle"
        ],
        "modelAnswer": "Vielen Dank, ich freue mich über die schnelle Hilfe.",
        "correctionTipEn": "sich freuen über + accusative expresses pleasure about something: ich freue mich über die Hilfe — über, not für, is the correct preposition here."
      },
      {
        "teacherLine": "Gerne, melden Sie sich einfach, wenn noch etwas ist. Einen schönen Tag noch.",
        "teacherLineEn": "You're welcome, just let me know if there's anything else. Have a nice day.",
        "promptEn": "Say goodbye and thank him again.",
        "acceptableAnswers": [
          "Danke, Ihnen auch einen schönen Tag. Auf Wiedersehen!",
          "Vielen Dank nochmal, auf Wiedersehen.",
          "Danke schön, bis bald! Auf Wiedersehen.",
          "Alles klar, danke und auf Wiedersehen!"
        ],
        "keywords": [
          "danke",
          "auf wiedersehen",
          "nochmal",
          "bis bald"
        ],
        "modelAnswer": "Danke, Ihnen auch einen schönen Tag. Auf Wiedersehen!",
        "correctionTipEn": "nochmal (short for noch einmal, ‘once more/again’) is common in spoken German to reinforce thanks already given."
      }
    ]
  },
  {
    "id": "b1-daily-2",
    "level": "B1",
    "category": "daily",
    "title": "Terminverschiebung mit einem Freund (Rescheduling with a Friend)",
    "subtitle": "A student negotiates rescheduling a cinema trip with a friend and agrees on a new plan.",
    "persona": "Freund Max",
    "turns": [
      {
        "teacherLine": "Hey, wie geht's? Ich wollte fragen, ob wir unseren Kinobesuch am Samstag vielleicht verschieben könnten.",
        "teacherLineEn": "Hey, how's it going? I wanted to ask if we could maybe reschedule our cinema trip on Saturday.",
        "promptEn": "Ask why, what happened.",
        "acceptableAnswers": [
          "Klar, kein Problem. Warum denn, was ist passiert?",
          "Ach so, was ist denn los?",
          "Okay, verstehe. Was ist passiert?",
          "Kein Problem, aber warum möchtest du verschieben?"
        ],
        "keywords": [
          "warum",
          "was ist passiert",
          "los",
          "verschieben"
        ],
        "modelAnswer": "Klar, kein Problem. Warum denn, was ist passiert?",
        "correctionTipEn": "denn adds a casual, interested tone to a question among friends: Warum denn? — it softens the question and sounds more natural than a bare Warum?"
      },
      {
        "teacherLine": "Ich habe am Samstag leider unerwartet Besuch von meinen Eltern bekommen.",
        "teacherLineEn": "Unfortunately I have an unexpected visit from my parents on Saturday.",
        "promptEn": "Say that's understandable, family comes first, and suggest Sunday instead.",
        "acceptableAnswers": [
          "Das verstehe ich total, Familie geht vor. Wie wäre es stattdessen mit Sonntag?",
          "Kein Problem, das ist völlig okay. Passt dir Sonntag besser?",
          "Verstehe ich, natürlich. Können wir stattdessen am Sonntag gehen?",
          "Alles klar, dann machen wir es doch am Sonntag, oder?"
        ],
        "keywords": [
          "sonntag",
          "stattdessen",
          "verstehe",
          "geht vor"
        ],
        "modelAnswer": "Das verstehe ich total, Familie geht vor. Wie wäre es stattdessen mit Sonntag?",
        "correctionTipEn": "stattdessen (‘instead’) is a connector that stands alone at the front and triggers inversion: stattdessen mit Sonntag — more natural than repeating ‘instead of Saturday’."
      },
      {
        "teacherLine": "Sonntag würde super passen! Welcher Film denn? Hast du schon einen im Kopf?",
        "teacherLineEn": "Sunday would work great! Which film though? Do you have one in mind?",
        "promptEn": "Suggest the new action film and ask if that works for him.",
        "acceptableAnswers": [
          "Ich dachte an den neuen Actionfilm. Passt dir das?",
          "Wie wäre es mit dem neuen Actionfilm? Hast du Lust darauf?",
          "Ich würde gern den neuen Actionfilm sehen, ist das okay für dich?",
          "Was hältst du vom neuen Actionfilm?"
        ],
        "keywords": [
          "actionfilm",
          "passt",
          "hast du lust",
          "was hältst du"
        ],
        "modelAnswer": "Ich dachte an den neuen Actionfilm. Passt dir das?",
        "correctionTipEn": "ich dachte an + accusative (‘I was thinking of’) is a natural way to float a suggestion — an takes the accusative with verbs like denken an."
      },
      {
        "teacherLine": "Klingt gut! Um wie viel Uhr sollen wir uns treffen?",
        "teacherLineEn": "Sounds good! What time should we meet?",
        "promptEn": "Suggest meeting at 6pm in front of the cinema.",
        "acceptableAnswers": [
          "Wie wäre es um achtzehn Uhr vor dem Kino?",
          "Lass uns um sechs vor dem Kino treffen.",
          "Ich schlage achtzehn Uhr vor dem Kino vor.",
          "Treffen wir uns um sechs Uhr abends vor dem Kino?"
        ],
        "keywords": [
          "achtzehn uhr",
          "vor dem kino",
          "sechs uhr",
          "treffen"
        ],
        "modelAnswer": "Wie wäre es um achtzehn Uhr vor dem Kino?",
        "correctionTipEn": "vor dem Kino uses the dative because it describes a fixed location (wo?), not a direction (wohin?) — vor takes dative for static position."
      },
      {
        "teacherLine": "Perfekt, das schreibe ich mir gleich auf. Soll ich noch die Tickets vorher online kaufen?",
        "teacherLineEn": "Perfect, I'll note that down right away. Should I buy the tickets online beforehand?",
        "promptEn": "Say yes, that would be great, since the film could be sold out.",
        "acceptableAnswers": [
          "Ja, das wäre super, der Film könnte ja ausverkauft sein.",
          "Ja, mach das bitte, sonst ist er vielleicht ausverkauft.",
          "Ja, das wäre klug, falls es keine Karten mehr gibt.",
          "Ja, bitte, nicht dass wir sonst keine Plätze mehr bekommen."
        ],
        "keywords": [
          "ausverkauft",
          "online kaufen",
          "wäre super",
          "falls"
        ],
        "modelAnswer": "Ja, das wäre super, der Film könnte ja ausverkauft sein.",
        "correctionTipEn": "könnte (Konjunktiv II of können) expresses a cautious possibility — softer and more natural in conversation than the plain present tense ist."
      },
      {
        "teacherLine": "Gut, mache ich. Bis Sonntag dann!",
        "teacherLineEn": "Good, I'll do that. See you Sunday then!",
        "promptEn": "Say see you then, looking forward to it.",
        "acceptableAnswers": [
          "Bis Sonntag, ich freue mich schon!",
          "Super, bis dann, ich freue mich darauf.",
          "Bis Sonntag! Ich freue mich auf den Film.",
          "Alles klar, bis Sonntag, freu mich schon drauf!"
        ],
        "keywords": [
          "bis sonntag",
          "freue mich",
          "freu mich",
          "bis dann"
        ],
        "modelAnswer": "Bis Sonntag, ich freue mich schon!",
        "correctionTipEn": "sich freuen auf + accusative looks forward to something (ich freue mich auf den Film), while sich freuen über + accusative is about something already given or happened."
      }
    ]
  },
  {
    "id": "business-business-1",
    "level": "Business",
    "category": "business",
    "title": "Daily Standup: Projekt Phoenix",
    "subtitle": "A developer gives a daily standup update covering yesterday's work, today's plan, and blockers.",
    "persona": "Scrum Master Anna",
    "turns": [
      {
        "teacherLine": "Guten Morgen! Fangen wir mit dem Daily an. Können Sie kurz sagen, was Sie gestern gemacht haben?",
        "teacherLineEn": "Good morning! Let's start the daily. Can you briefly say what you did yesterday?",
        "promptEn": "Say you finished deploying the new microservice yesterday.",
        "acceptableAnswers": [
          "Guten Morgen! Ich habe gestern das Deployment des neuen Microservices abgeschlossen.",
          "Gestern habe ich den neuen Microservice fertig deployed.",
          "Ich habe gestern den Microservice erfolgreich in Produktion deployed.",
          "Gestern habe ich das Deployment fertiggestellt und den Microservice released."
        ],
        "keywords": [
          "deployment",
          "microservice",
          "abgeschlossen",
          "gestern"
        ],
        "modelAnswer": "Guten Morgen! Ich habe gestern das Deployment des neuen Microservices abgeschlossen.",
        "correctionTipEn": "English loanwords like deployen often get a weak German participle: deployed or gedeployt — both are common in real teams, though gedeployt follows regular German participle formation (ge- + stem + -t)."
      },
      {
        "teacherLine": "Super, danke. Und was steht heute bei Ihnen an?",
        "teacherLineEn": "Great, thanks. And what's on your plate today?",
        "promptEn": "Say today you'll write unit tests and update the documentation.",
        "acceptableAnswers": [
          "Heute schreibe ich Unit-Tests und aktualisiere die Dokumentation.",
          "Heute stehen Unit-Tests und ein Update der Doku an.",
          "Ich werde heute die Tests schreiben und die Dokumentation aktualisieren.",
          "Heute kümmere ich mich um die Unit-Tests und die Doku."
        ],
        "keywords": [
          "unit-tests",
          "dokumentation",
          "doku",
          "heute"
        ],
        "modelAnswer": "Heute schreibe ich Unit-Tests und aktualisiere die Dokumentation.",
        "correctionTipEn": "With two actions joined by und, each verb needs its own conjugated form in second position of its own clause: ich schreibe... und aktualisiere..."
      },
      {
        "teacherLine": "Gibt es irgendwelche Blocker, über die wir sprechen sollten?",
        "teacherLineEn": "Are there any blockers we should talk about?",
        "promptEn": "Say yes, you're waiting for access to the staging environment.",
        "acceptableAnswers": [
          "Ja, ich warte noch auf den Zugriff auf die Staging-Umgebung.",
          "Ja, ein Blocker: Ich habe noch keinen Zugang zum Staging-System.",
          "Ja, leider warte ich seit gestern auf die Staging-Zugangsdaten.",
          "Ja, mir fehlt noch der Zugriff auf Staging."
        ],
        "keywords": [
          "blocker",
          "staging",
          "zugriff",
          "warte"
        ],
        "modelAnswer": "Ja, ich warte noch auf den Zugriff auf die Staging-Umgebung.",
        "correctionTipEn": "warten auf + accusative (‘to wait for’) — auf triggers accusative here since it's a fixed verb-preposition combination, not a location."
      },
      {
        "teacherLine": "Verstanden, ich kümmere mich heute darum. Wie sieht es mit dem Ticket für den Login-Bug aus?",
        "teacherLineEn": "Understood, I'll take care of that today. How's the ticket for the login bug looking?",
        "promptEn": "Say you found the cause and will push a fix this afternoon.",
        "acceptableAnswers": [
          "Ich habe die Ursache gefunden und werde heute Nachmittag einen Fix pushen.",
          "Die Ursache ist klar, ich pushe den Fix heute Nachmittag.",
          "Ich habe den Bug gefunden und merge den Fix noch heute.",
          "Die Ursache ist identifiziert, der Fix kommt heute Nachmittag."
        ],
        "keywords": [
          "ursache",
          "fix",
          "pushen",
          "heute nachmittag"
        ],
        "modelAnswer": "Ich habe die Ursache gefunden und werde heute Nachmittag einen Fix pushen.",
        "correctionTipEn": "werden + infinitive at the end forms the simple future: ich werde ... pushen — useful for committing to something later today."
      },
      {
        "teacherLine": "Perfekt. Noch irgendwelche Abhängigkeiten zu anderen Teams?",
        "teacherLineEn": "Perfect. Any dependencies on other teams?",
        "promptEn": "Say yes, you need an API change from the backend team.",
        "acceptableAnswers": [
          "Ja, ich brauche noch eine API-Änderung vom Backend-Team.",
          "Ja, wir sind vom Backend-Team abhängig, wegen einer API-Anpassung.",
          "Ja, das Backend-Team muss noch eine API-Änderung liefern.",
          "Ja, es gibt eine Abhängigkeit zum Backend-Team für die API."
        ],
        "keywords": [
          "api",
          "backend-team",
          "abhängigkeit",
          "änderung"
        ],
        "modelAnswer": "Ja, ich brauche noch eine API-Änderung vom Backend-Team.",
        "correctionTipEn": "vom (von + dem) indicates the source or origin of something: eine Änderung vom Backend-Team (‘a change from the backend team’)."
      },
      {
        "teacherLine": "Gut, das nehme ich mit. Dann sehen wir uns morgen wieder im Daily.",
        "teacherLineEn": "Good, I'll note that. Then we'll see each other again tomorrow at the daily.",
        "promptEn": "Say sounds good, see you tomorrow.",
        "acceptableAnswers": [
          "Klingt gut, bis morgen!",
          "Alles klar, bis morgen im Daily.",
          "Perfekt, wir sehen uns morgen.",
          "Gut, bis dann, schönen Tag noch!"
        ],
        "keywords": [
          "bis morgen",
          "klingt gut",
          "sehen uns",
          "daily"
        ],
        "modelAnswer": "Klingt gut, bis morgen!",
        "correctionTipEn": "klingt gut (‘sounds good’) is a very common, natural way to close a short status update in a workplace meeting."
      }
    ]
  },
  {
    "id": "business-business-2",
    "level": "Business",
    "category": "business",
    "title": "Produktionsvorfall melden (Reporting a Production Incident)",
    "subtitle": "A developer discusses a live checkout-service incident with a DevOps colleague, from diagnosis to workaround.",
    "persona": "Kollege Jonas (DevOps-Team)",
    "turns": [
      {
        "teacherLine": "Hallo, ich habe eine wichtige Frage. Ist Ihnen aufgefallen, dass der Checkout-Service gerade Fehler wirft?",
        "teacherLineEn": "Hi, I have an important question. Have you noticed that the checkout service is throwing errors right now?",
        "promptEn": "Say yes, you just saw the alert and are already investigating.",
        "acceptableAnswers": [
          "Ja, ich habe den Alert gerade gesehen und untersuche das Problem schon.",
          "Ja, genau, ich schaue mir das gerade an.",
          "Ja, mir ist das auch aufgefallen, ich bin schon dabei, es zu untersuchen.",
          "Ja, ich habe eben eine Fehlermeldung bekommen und analysiere die Logs."
        ],
        "keywords": [
          "alert",
          "untersuche",
          "gerade",
          "logs"
        ],
        "modelAnswer": "Ja, ich habe den Alert gerade gesehen und untersuche das Problem schon.",
        "correctionTipEn": "schon here emphasizes ‘already in progress’, reassuring a worried colleague that action is already underway, not just planned."
      },
      {
        "teacherLine": "Gut. Wissen Sie schon, was die Ursache sein könnte?",
        "teacherLineEn": "Good. Do you already know what the cause might be?",
        "promptEn": "Say it looks like the database connection is timing out.",
        "acceptableAnswers": [
          "Es sieht so aus, als ob die Datenbankverbindung einen Timeout hat.",
          "Es scheint, dass die Verbindung zur Datenbank abbricht.",
          "Vermutlich liegt es an einem Timeout bei der Datenbankverbindung.",
          "Es könnte an der Datenbankverbindung liegen, die Timeouts wirft."
        ],
        "keywords": [
          "datenbankverbindung",
          "timeout",
          "vermutlich",
          "ursache"
        ],
        "modelAnswer": "Es sieht so aus, als ob die Datenbankverbindung einen Timeout hat.",
        "correctionTipEn": "als ob (‘as if’) sends the conjugated verb to the end of its clause: als ob die Datenbankverbindung einen Timeout hat — a useful connector for cautious hypotheses."
      },
      {
        "teacherLine": "Okay. Wie viele Kunden sind davon betroffen?",
        "teacherLineEn": "Okay. How many customers are affected by this?",
        "promptEn": "Say roughly 15 percent of checkout requests are failing.",
        "acceptableAnswers": [
          "Etwa fünfzehn Prozent der Checkout-Anfragen schlagen gerade fehl.",
          "Ungefähr fünfzehn Prozent der Requests scheitern im Moment.",
          "Grob geschätzt sind fünfzehn Prozent der Bestellungen betroffen.",
          "Circa fünfzehn Prozent der Checkouts funktionieren gerade nicht."
        ],
        "keywords": [
          "prozent",
          "betroffen",
          "fehl",
          "requests"
        ],
        "modelAnswer": "Etwa fünfzehn Prozent der Checkout-Anfragen schlagen gerade fehl.",
        "correctionTipEn": "fehlschlagen is separable: in the present tense the prefix fehl- splits off to the end — die Anfragen schlagen fehl (‘the requests fail’)."
      },
      {
        "teacherLine": "Das ist kritisch. Müssen wir einen Incident eröffnen?",
        "teacherLineEn": "That's critical. Do we need to open an incident?",
        "promptEn": "Say yes, you'll open a P1 incident right away and inform the team.",
        "acceptableAnswers": [
          "Ja, ich eröffne sofort einen P1-Incident und informiere das Team.",
          "Ja, das sollten wir als P1 einstufen, ich mache das gleich.",
          "Ja, ich erstelle gerade das Incident-Ticket und benachrichtige alle.",
          "Ja, auf jeden Fall, ich kümmere mich sofort um den Incident-Prozess."
        ],
        "keywords": [
          "incident",
          "p1",
          "informiere",
          "sofort"
        ],
        "modelAnswer": "Ja, ich eröffne sofort einen P1-Incident und informiere das Team.",
        "correctionTipEn": "sofort (‘immediately’) placed right after ich eröffne signals urgency clearly — German word order is flexible for emphasis as long as the verb stays in second position."
      },
      {
        "teacherLine": "Gut, bitte halten Sie uns im Status-Channel auf dem Laufenden. Haben Sie schon einen Workaround?",
        "teacherLineEn": "Good, please keep us updated in the status channel. Do you already have a workaround?",
        "promptEn": "Say you're restarting the connection pool as a temporary fix.",
        "acceptableAnswers": [
          "Ich starte den Connection-Pool neu, das sollte als temporäre Lösung reichen.",
          "Als Workaround starte ich gerade den Connection-Pool neu.",
          "Ich setze den Connection-Pool zurück, das müsste das Problem kurzfristig lösen.",
          "Ja, ich starte den Pool neu, das ist erstmal ein Workaround."
        ],
        "keywords": [
          "connection-pool",
          "neustarten",
          "workaround",
          "temporär"
        ],
        "modelAnswer": "Ich starte den Connection-Pool neu, das sollte als temporäre Lösung reichen.",
        "correctionTipEn": "neustarten (‘restart’) is separable: it splits in the present tense — ich starte den Pool neu, with neu at the end."
      },
      {
        "teacherLine": "Danke. Halten Sie mich bitte auf dem Laufenden, sobald es eine dauerhafte Lösung gibt.",
        "teacherLineEn": "Thanks. Please keep me posted once there's a permanent solution.",
        "promptEn": "Say you will, and you'll write a post-mortem afterward.",
        "acceptableAnswers": [
          "Mache ich, und im Anschluss schreibe ich noch ein Post-Mortem.",
          "Klar, und danach erstelle ich ein Post-Mortem-Dokument.",
          "Ja, und ich schreibe anschließend einen Vorfallbericht.",
          "Auf jeden Fall, und im Nachgang gibt es noch ein Post-Mortem."
        ],
        "keywords": [
          "post-mortem",
          "danach",
          "mache ich",
          "bericht"
        ],
        "modelAnswer": "Mache ich, und im Anschluss schreibe ich noch ein Post-Mortem.",
        "correctionTipEn": "im Anschluss (‘afterward, following that’) is a more formal workplace alternative to danach — both are correct, but im Anschluss sounds more professional in incident reports."
      },
      {
        "teacherLine": "Perfekt, vielen Dank für die schnelle Reaktion.",
        "teacherLineEn": "Perfect, thank you for the quick response.",
        "promptEn": "Respond modestly, say no problem, that's the job.",
        "acceptableAnswers": [
          "Kein Problem, dafür bin ich ja da.",
          "Gerne, das gehört zum Job.",
          "Kein Ding, ich melde mich, sobald es eine Lösung gibt.",
          "Gerne geschehen, ich bleibe dran."
        ],
        "keywords": [
          "kein problem",
          "gerne",
          "dafür bin ich da",
          "dran"
        ],
        "modelAnswer": "Kein Problem, dafür bin ich ja da.",
        "correctionTipEn": "dafür bin ich ja da (‘that's what I'm here for’) is a natural, modest way to deflect thanks in a German workplace — ja here softens the tone rather than meaning ‘yes’."
      }
    ]
  },
  {
    "id": "business-business-3",
    "level": "Business",
    "category": "business",
    "title": "Sprint-Planning: Backlog priorisieren",
    "subtitle": "A developer discusses backlog priorities, effort estimates, and sprint capacity with the product owner.",
    "persona": "Product Owner Frau Yilmaz",
    "turns": [
      {
        "teacherLine": "Guten Tag! Lassen Sie uns den Backlog für den nächsten Sprint besprechen. Welche Tickets halten Sie für am wichtigsten?",
        "teacherLineEn": "Hello! Let's discuss the backlog for the next sprint. Which tickets do you think are most important?",
        "promptEn": "Say the bug ticket for the payment module should have top priority.",
        "acceptableAnswers": [
          "Ich denke, das Bug-Ticket für das Zahlungsmodul sollte höchste Priorität haben.",
          "Meiner Meinung nach sollten wir zuerst den Bug im Payment-Modul fixen.",
          "Ich würde das Payment-Bug-Ticket ganz oben priorisieren.",
          "Für mich hat der Bug im Zahlungsmodul klar Vorrang."
        ],
        "keywords": [
          "priorität",
          "bug",
          "zahlungsmodul",
          "payment"
        ],
        "modelAnswer": "Ich denke, das Bug-Ticket für das Zahlungsmodul sollte höchste Priorität haben.",
        "correctionTipEn": "Meiner Meinung nach (‘in my opinion’) is a standard business opinion-starter — it counts as the first element, so the verb follows directly: Meiner Meinung nach sollten wir..."
      },
      {
        "teacherLine": "Das verstehe ich. Wie schätzen Sie den Aufwand für dieses Ticket ein?",
        "teacherLineEn": "I understand. How do you estimate the effort for this ticket?",
        "promptEn": "Say you estimate about three story points, since the fix itself is small.",
        "acceptableAnswers": [
          "Ich schätze das auf etwa drei Story Points, der Fix selbst ist klein.",
          "Das sind wahrscheinlich drei Story Points, weil die Änderung überschaubar ist.",
          "Ich würde sagen, drei Story Points reichen, der eigentliche Fix ist nicht groß.",
          "Vermutlich drei Story Points, die Code-Änderung ist relativ gering."
        ],
        "keywords": [
          "story points",
          "schätze",
          "aufwand",
          "klein"
        ],
        "modelAnswer": "Ich schätze das auf etwa drei Story Points, der Fix selbst ist klein.",
        "correctionTipEn": "schätzen auf + accusative (‘to estimate at’) is the fixed combination for giving a numeric estimate: ich schätze das auf drei Story Points."
      },
      {
        "teacherLine": "Gut. Was ist mit dem Feature für den neuen Report-Export? Passt das noch in diesen Sprint?",
        "teacherLineEn": "Good. What about the feature for the new report export? Does that still fit in this sprint?",
        "promptEn": "Say you don't think so, because the team doesn't have enough capacity this sprint.",
        "acceptableAnswers": [
          "Ich glaube nicht, weil das Team in diesem Sprint nicht genug Kapazität hat.",
          "Eher nicht, denn wir haben diesen Sprint schon viel auf dem Teller.",
          "Ich denke, das passt nicht mehr, weil die Kapazität schon ausgeschöpft ist.",
          "Wahrscheinlich nicht, da wir diesen Sprint bereits voll ausgelastet sind."
        ],
        "keywords": [
          "kapazität",
          "sprint",
          "nicht genug",
          "ausgelastet"
        ],
        "modelAnswer": "Ich glaube nicht, weil das Team in diesem Sprint nicht genug Kapazität hat.",
        "correctionTipEn": "weil sends the conjugated verb to the end of its clause: weil das Team ... nicht genug Kapazität hat — a core connector that's easy to get wrong under pressure."
      },
      {
        "teacherLine": "Verstehe. Sollen wir das Feature dann in den nächsten Sprint verschieben?",
        "teacherLineEn": "I see. Should we then move the feature to the next sprint?",
        "promptEn": "Say yes, propose moving it to next sprint and keeping it as top priority there.",
        "acceptableAnswers": [
          "Ja, ich schlage vor, es in den nächsten Sprint zu verschieben und dort hoch zu priorisieren.",
          "Ja, lassen Sie uns das verschieben, aber im nächsten Sprint ganz oben einplanen.",
          "Ja, das wäre sinnvoll, dann nehmen wir es als Erstes im nächsten Sprint.",
          "Ja, verschieben wir es und setzen es im nächsten Sprint auf Platz eins."
        ],
        "keywords": [
          "verschieben",
          "nächsten sprint",
          "vorschlagen",
          "priorität"
        ],
        "modelAnswer": "Ja, ich schlage vor, es in den nächsten Sprint zu verschieben und dort hoch zu priorisieren.",
        "correctionTipEn": "vorschlagen + zu + infinitive (‘to propose to do something’): ich schlage vor, es zu verschieben — the zu-infinitive clause is set off by a comma."
      },
      {
        "teacherLine": "Einverstanden. Gibt es noch offene Fragen zu den anderen Tickets im Sprint?",
        "teacherLineEn": "Agreed. Are there any open questions about the other tickets in the sprint?",
        "promptEn": "Say yes, ask whether the ticket for the new login flow needs design input first.",
        "acceptableAnswers": [
          "Ja, braucht das Ticket für den neuen Login-Flow zuerst noch Input vom Design-Team?",
          "Ja, eine Frage: Müssen wir vorher noch mit dem Design-Team sprechen wegen des Login-Flows?",
          "Ja, ich frage mich, ob wir für den Login-Flow noch ein Design-Review brauchen.",
          "Ja, ist für das Login-Ticket schon ein finales Design vorhanden?"
        ],
        "keywords": [
          "design",
          "login-flow",
          "input",
          "frage"
        ],
        "modelAnswer": "Ja, braucht das Ticket für den neuen Login-Flow zuerst noch Input vom Design-Team?",
        "correctionTipEn": "In a yes/no question, the conjugated verb moves to the very first position: Braucht das Ticket... — subject and verb simply swap places compared to a statement."
      },
      {
        "teacherLine": "Gute Frage, das kläre ich noch mit dem Design-Team ab. Sonst noch etwas?",
        "teacherLineEn": "Good question, I'll clarify that with the design team. Anything else?",
        "promptEn": "Say no, that covers the most important points for you.",
        "acceptableAnswers": [
          "Nein, das deckt für mich die wichtigsten Punkte ab.",
          "Nein, damit sind meine wichtigsten Punkte geklärt.",
          "Nein, das reicht erstmal von meiner Seite.",
          "Nein, für mich passt das so."
        ],
        "keywords": [
          "wichtigsten punkte",
          "reicht",
          "abgedeckt",
          "meine seite"
        ],
        "modelAnswer": "Nein, das deckt für mich die wichtigsten Punkte ab.",
        "correctionTipEn": "abdecken is separable: in the present tense ab splits off to the end — das deckt die Punkte ab (‘that covers the points’)."
      },
      {
        "teacherLine": "Super, dann haben wir den Sprint-Plan. Danke für Ihren Input!",
        "teacherLineEn": "Great, then we have the sprint plan. Thanks for your input!",
        "promptEn": "Say you're welcome and you're looking forward to the sprint.",
        "acceptableAnswers": [
          "Gerne, ich freue mich schon auf den Sprint.",
          "Kein Problem, ich bin schon gespannt auf den Sprint.",
          "Gerne geschehen, auf geht's in den neuen Sprint!",
          "Immer gerne, ich bin gespannt, wie es läuft."
        ],
        "keywords": [
          "gerne",
          "freue mich",
          "gespannt",
          "sprint"
        ],
        "modelAnswer": "Gerne, ich freue mich schon auf den Sprint.",
        "correctionTipEn": "sich freuen auf + accusative (‘to look forward to’) — auf den Sprint, with auf taking the accusative since it expresses anticipation of something upcoming."
      }
    ]
  },
  {
    "id": "a2-daily-3",
    "level": "A2",
    "category": "daily",
    "title": "Wochenendausflug planen (Weekend Trip)",
    "subtitle": "Plan a mountain weekend trip with a friend; practice informal du and dein/deine (dein Zelt, deine Wanderschuhe) plus simple Perfekt.",
    "persona": "Freund Max",
    "turns": [
      {
        "teacherLine": "Hallo! Hast du schon Pläne fürs Wochenende?",
        "teacherLineEn": "Hi! Do you already have plans for the weekend?",
        "promptEn": "Say you don't have plans yet and ask what he wants to do.",
        "acceptableAnswers": [
          "Nein, ich habe noch keine Pläne. Was willst du machen?",
          "Noch nicht. Hast du eine Idee?",
          "Nein, keine Pläne. Was schlägst du vor?"
        ],
        "keywords": [
          "keine pläne",
          "was willst du",
          "idee",
          "noch nicht"
        ],
        "modelAnswer": "Nein, ich habe noch keine Pläne. Was willst du machen?",
        "correctionTipEn": "Use 'noch kein-' (not yet any) before the noun: 'noch keine Pläne', not 'nicht Pläne'."
      },
      {
        "teacherLine": "Ich möchte einen Ausflug in die Berge machen. Kommst du mit?",
        "teacherLineEn": "I'd like to take a trip to the mountains. Are you coming along?",
        "promptEn": "Say yes, you'd love to come along, and ask when he wants to leave.",
        "acceptableAnswers": [
          "Ja, ich komme gern mit! Wann willst du losfahren?",
          "Klar, ich bin dabei! Wann fahren wir los?",
          "Ja klar, sehr gern! Wann geht's los?"
        ],
        "keywords": [
          "ich komme mit",
          "gern",
          "wann",
          "losfahren"
        ],
        "modelAnswer": "Ja, ich komme gern mit! Wann willst du losfahren?",
        "correctionTipEn": "'Mitkommen' is separable: 'du kommst mit', 'ich komme mit' — the prefix goes to the end of the clause."
      },
      {
        "teacherLine": "Super! Wir könnten am Samstag um acht Uhr starten. Hast du einen Rucksack?",
        "teacherLineEn": "Great! We could start Saturday at eight. Do you have a backpack?",
        "promptEn": "Say yes, and ask if he has his own tent too (use 'dein').",
        "acceptableAnswers": [
          "Ja, ich habe einen Rucksack. Hast du dein eigenes Zelt?",
          "Ja, klar. Und hast du schon dein Zelt dabei?",
          "Ja, ich habe einen. Bringst du dein Zelt mit?"
        ],
        "keywords": [
          "rucksack",
          "dein zelt",
          "hast du"
        ],
        "modelAnswer": "Ja, ich habe einen Rucksack. Hast du dein eigenes Zelt?",
        "correctionTipEn": "'Zelt' is neuter, so 'dein' stays unchanged in nominative/accusative: 'dein Zelt' (not 'deine Zelt' or 'deinen Zelt')."
      },
      {
        "teacherLine": "Ja, mein Zelt ist schon im Auto. Sind das deine Wanderschuhe vor der Tür?",
        "teacherLineEn": "Yes, my tent is already in the car. Are those your hiking boots by the door?",
        "promptEn": "Confirm yes, those are your hiking boots, you bought them last week (use Perfekt).",
        "acceptableAnswers": [
          "Ja, das sind meine Wanderschuhe. Ich habe sie letzte Woche gekauft.",
          "Ja, genau, die habe ich letzte Woche gekauft.",
          "Ja, das sind meine. Ich habe sie letzte Woche gekauft."
        ],
        "keywords": [
          "meine wanderschuhe",
          "letzte woche",
          "gekauft"
        ],
        "modelAnswer": "Ja, das sind meine Wanderschuhe. Ich habe sie letzte Woche gekauft.",
        "correctionTipEn": "Perfekt tense: haben + past participle at the end — 'ich habe sie gekauft', not 'ich kaufte' in casual speech."
      },
      {
        "teacherLine": "Perfekt. Sollen wir auch Essen und Wasser mitnehmen?",
        "teacherLineEn": "Perfect. Should we also bring food and water?",
        "promptEn": "Say yes, suggest bringing sandwiches and fruit.",
        "acceptableAnswers": [
          "Ja, wir sollten Brote und Obst mitnehmen.",
          "Gute Idee, ich bringe Sandwiches und Obst mit.",
          "Ja, lass uns Brote und etwas Obst einpacken."
        ],
        "keywords": [
          "brote",
          "obst",
          "mitnehmen",
          "einpacken"
        ],
        "modelAnswer": "Ja, wir sollten Brote und Obst mitnehmen.",
        "correctionTipEn": "With modal verbs (sollen, wollen), the infinitive goes to the very end: 'wir sollten ... mitnehmen'."
      },
      {
        "teacherLine": "Gut. Wo treffen wir uns am Samstag?",
        "teacherLineEn": "Good. Where shall we meet on Saturday?",
        "promptEn": "Suggest meeting at his place.",
        "acceptableAnswers": [
          "Wir können uns bei dir treffen.",
          "Treffen wir uns bei dir vor der Tür?",
          "Ich komme einfach zu dir."
        ],
        "keywords": [
          "bei dir",
          "treffen",
          "zu dir"
        ],
        "modelAnswer": "Wir können uns bei dir treffen.",
        "correctionTipEn": "'Dir' is the dative of 'du', used after prepositions like 'bei' and 'zu': 'bei dir' = at your place."
      },
      {
        "teacherLine": "Gut, bis Samstag dann! Schlaf gut und bring deine gute Laune mit!",
        "teacherLineEn": "Good, see you Saturday then! Sleep well and bring your good mood along!",
        "promptEn": "Say thanks, you're already looking forward to it, and say goodbye.",
        "acceptableAnswers": [
          "Danke, ich freue mich schon darauf! Bis Samstag!",
          "Danke, bis dann! Ich freue mich schon.",
          "Super, bis Samstag! Ich freue mich schon sehr."
        ],
        "keywords": [
          "freue mich",
          "bis samstag",
          "danke"
        ],
        "modelAnswer": "Danke, ich freue mich schon darauf! Bis Samstag!",
        "correctionTipEn": "'Sich freuen auf' + accusative = to look forward to something; 'darauf' refers back to the plan."
      }
    ]
  },
  {
    "id": "a2-daily-4",
    "level": "A2",
    "category": "daily",
    "title": "Der neue Mitbewohner (New Roommate)",
    "subtitle": "Meet your new roommate and talk about daily routines and chores; practice dich (kennenzulernen dich), dir, and dein (dein Zimmer, dein Fahrrad).",
    "persona": "Neue Mitbewohnerin Nina",
    "turns": [
      {
        "teacherLine": "Hi, ich bin Nina, deine neue Mitbewohnerin. Schön, dich kennenzulernen!",
        "teacherLineEn": "Hi, I'm Nina, your new roommate. Nice to meet you!",
        "promptEn": "Introduce yourself and say you're happy to meet her too.",
        "acceptableAnswers": [
          "Hallo, ich bin Anna. Ich freue mich auch, dich kennenzulernen!",
          "Hi Nina, schön dich auch kennenzulernen!",
          "Hallo, freut mich auch sehr, dich kennenzulernen."
        ],
        "keywords": [
          "freut mich",
          "kennenzulernen",
          "dich"
        ],
        "modelAnswer": "Hallo, ich freue mich auch, dich kennenzulernen!",
        "correctionTipEn": "'Kennenlernen' takes a direct object in the accusative: 'dich kennenlernen' (to meet you), not 'dir'."
      },
      {
        "teacherLine": "Soll ich dir die Wohnung zeigen? Hier ist die Küche.",
        "teacherLineEn": "Should I show you the apartment? Here's the kitchen.",
        "promptEn": "Say yes gladly, and ask where your room is.",
        "acceptableAnswers": [
          "Ja, gern! Wo ist mein Zimmer?",
          "Ja, bitte! Und wo ist mein Zimmer?",
          "Gern, danke! Wo ist eigentlich mein Zimmer?"
        ],
        "keywords": [
          "gern",
          "mein zimmer",
          "wo ist"
        ],
        "modelAnswer": "Ja, gern! Wo ist mein Zimmer?",
        "correctionTipEn": "'Dir' here is the dative object of 'zeigen' (to show someone something) — 'dir die Wohnung zeigen'."
      },
      {
        "teacherLine": "Dein Zimmer ist dort hinten, neben dem Bad. Machst du gern Hausarbeit?",
        "teacherLineEn": "Your room is back there, next to the bathroom. Do you like doing housework?",
        "promptEn": "Say you like cooking but not cleaning, and ask what chores she likes.",
        "acceptableAnswers": [
          "Ich koche gern, aber putzen mag ich nicht so. Was machst du lieber?",
          "Ich koche gern, putzen finde ich nicht so toll. Und du?",
          "Kochen mag ich, aber Putzen nicht so sehr. Was magst du lieber machen?"
        ],
        "keywords": [
          "koche gern",
          "putzen",
          "magst du"
        ],
        "modelAnswer": "Ich koche gern, aber putzen mag ich nicht so. Was machst du lieber?",
        "correctionTipEn": "'Gern' + verb expresses liking an activity: 'ich koche gern' = I like cooking, placed right after the verb."
      },
      {
        "teacherLine": "Ich räume gern auf und putze das Bad. Können wir einen Plan für den Müll machen?",
        "teacherLineEn": "I like to tidy up and clean the bathroom. Can we make a plan for the trash?",
        "promptEn": "Agree, and suggest you take out the trash on Mondays.",
        "acceptableAnswers": [
          "Ja, klar. Ich bringe den Müll montags raus.",
          "Gute Idee. Ich kann den Müll am Montag rausbringen.",
          "Ja, das machen wir. Montags bringe ich den Müll raus."
        ],
        "keywords": [
          "müll",
          "montags",
          "rausbringen"
        ],
        "modelAnswer": "Ja, klar. Ich bringe den Müll montags raus.",
        "correctionTipEn": "'Rausbringen' is separable: the prefix 'raus' moves to the end — 'ich bringe den Müll raus'."
      },
      {
        "teacherLine": "Perfekt. Steht dein Fahrrad eigentlich im Flur? Ich wollte fragen, ob ich es manchmal benutzen darf.",
        "teacherLineEn": "Perfect. Is your bike actually in the hallway? I wanted to ask if I can sometimes use it.",
        "promptEn": "Say yes, that's your bike, and she can use it anytime.",
        "acceptableAnswers": [
          "Ja, das ist mein Fahrrad. Du kannst es jederzeit benutzen.",
          "Ja, genau, das ist meins. Du darfst es gern benutzen.",
          "Ja, das gehört mir. Benutz es ruhig, wann du willst."
        ],
        "keywords": [
          "mein fahrrad",
          "jederzeit",
          "benutzen"
        ],
        "modelAnswer": "Ja, das ist mein Fahrrad. Du kannst es jederzeit benutzen.",
        "correctionTipEn": "'Fahrrad' is neuter, so 'dein' doesn't change in nominative: 'dein Fahrrad' (your bike)."
      },
      {
        "teacherLine": "Danke! Und wann stehst du morgens normalerweise auf?",
        "teacherLineEn": "Thanks! And when do you usually get up in the morning?",
        "promptEn": "Say you usually get up at seven and ask about her routine.",
        "acceptableAnswers": [
          "Ich stehe normalerweise um sieben auf. Und du?",
          "Meistens um sieben Uhr. Wann stehst du auf?",
          "Ich stehe meistens um sieben auf. Und wie ist es bei dir?"
        ],
        "keywords": [
          "stehe auf",
          "sieben",
          "und du"
        ],
        "modelAnswer": "Ich stehe normalerweise um sieben auf. Und du?",
        "correctionTipEn": "'Aufstehen' is separable: 'ich stehe auf' — the prefix 'auf' jumps to the end of the main clause."
      },
      {
        "teacherLine": "Ich stehe erst um acht auf, ich bin kein Morgenmensch. Ich glaube, wir werden uns gut verstehen!",
        "teacherLineEn": "I only get up at eight, I'm not a morning person. I think we'll get along well!",
        "promptEn": "Agree and say you think so too.",
        "acceptableAnswers": [
          "Ja, das glaube ich auch!",
          "Das denke ich auch. Ich freue mich darauf.",
          "Ja, ich glaube das auch. Wird bestimmt gut."
        ],
        "keywords": [
          "glaube ich auch",
          "denke ich auch",
          "ja",
          "stimmt"
        ],
        "modelAnswer": "Ja, das glaube ich auch!",
        "correctionTipEn": "When 'das' starts the sentence as the object, the verb comes second: 'Das glaube ich auch', not 'Ich das glaube auch'."
      }
    ]
  },
  {
    "id": "a2-daily-5",
    "level": "A2",
    "category": "daily",
    "title": "Grillabend mit Freunden (BBQ Night)",
    "subtitle": "A friend invites you and your roommate to a BBQ, addressing you both as 'ihr'; practice ihr/euch/euren while answering naturally with wir.",
    "persona": "Freund Tom (ruft dich und deinen Mitbewohner an)",
    "turns": [
      {
        "teacherLine": "Hallo! Ich grille heute Abend bei mir. Kommt ihr vorbei, du und dein Mitbewohner?",
        "teacherLineEn": "Hi! I'm grilling at my place tonight. Are you two coming by, you and your roommate?",
        "promptEn": "Say yes, you'd both love to come, and ask what time.",
        "acceptableAnswers": [
          "Ja, wir kommen beide gern! Um wie viel Uhr?",
          "Klar, wir kommen vorbei! Wann soll es losgehen?",
          "Ja, sehr gern! Um welche Uhrzeit treffen wir uns?"
        ],
        "keywords": [
          "wir kommen",
          "gern",
          "wie viel uhr"
        ],
        "modelAnswer": "Ja, wir kommen beide gern! Um wie viel Uhr?",
        "correctionTipEn": "'Ihr' addresses two or more people (you-all); since you're one of them, you naturally answer back with 'wir' (we)."
      },
      {
        "teacherLine": "Kommt doch so um sieben Uhr. Könnt ihr vielleicht Getränke mitbringen?",
        "teacherLineEn": "Come around seven. Could you two maybe bring drinks?",
        "promptEn": "Say yes, you'll bring some beer and juice.",
        "acceptableAnswers": [
          "Ja, klar, wir bringen Bier und Saft mit.",
          "Kein Problem, wir kümmern uns um die Getränke.",
          "Ja, wir bringen etwas zu trinken mit."
        ],
        "keywords": [
          "bier",
          "getränke",
          "mitbringen"
        ],
        "modelAnswer": "Ja, klar, wir bringen Bier und Saft mit.",
        "correctionTipEn": "'Könnt ihr...?' is the 'ihr' conjugation of können, used for asking a favor from two or more people at once."
      },
      {
        "teacherLine": "Super, danke euch! Esst ihr eigentlich Fleisch, oder soll ich auch etwas Vegetarisches machen?",
        "teacherLineEn": "Great, thanks to you both! Do you eat meat, or should I also make something vegetarian?",
        "promptEn": "Say you both eat everything, no problem.",
        "acceptableAnswers": [
          "Wir essen alles, kein Problem.",
          "Nein, wir essen beide Fleisch, das ist kein Problem.",
          "Wir sind nicht wählerisch, alles ist okay."
        ],
        "keywords": [
          "wir essen",
          "kein problem",
          "alles"
        ],
        "modelAnswer": "Wir essen alles, kein Problem.",
        "correctionTipEn": "'Euch' is the dative/accusative plural of 'ihr' — 'danke euch' means thanks to you two (or more)."
      },
      {
        "teacherLine": "Gut zu wissen! Wisst ihr schon, wie ihr herkommt, mit dem Auto oder zu Fuß?",
        "teacherLineEn": "Good to know! Do you two already know how you're getting here, by car or on foot?",
        "promptEn": "Say you'll come by bike since it's not far.",
        "acceptableAnswers": [
          "Wir kommen mit dem Fahrrad, es ist ja nicht weit.",
          "Ich glaube, wir fahren mit dem Rad, das ist schnell.",
          "Wir kommen zu Fuß, es ist nur zehn Minuten."
        ],
        "keywords": [
          "mit dem fahrrad",
          "nicht weit",
          "zu fuß"
        ],
        "modelAnswer": "Wir kommen mit dem Fahrrad, es ist ja nicht weit.",
        "correctionTipEn": "'Wisst ihr' is the 'ihr' form of wissen (to know) — irregular stem change, used when asking a group."
      },
      {
        "teacherLine": "Perfekt. Bringt auch gerne euren Hund mit, wenn ihr wollt!",
        "teacherLineEn": "Perfect. Feel free to bring your dog along too, if you want!",
        "promptEn": "Say thanks, and that you'll bring him, he loves other dogs.",
        "acceptableAnswers": [
          "Danke, wir bringen ihn mit, er mag andere Hunde sehr gern.",
          "Super, dann bringen wir ihn mit!",
          "Danke, das machen wir, er liebt es, draußen zu sein."
        ],
        "keywords": [
          "bringen ihn mit",
          "danke",
          "hund"
        ],
        "modelAnswer": "Danke, wir bringen ihn mit, er mag andere Hunde sehr gern.",
        "correctionTipEn": "'Euren' is the accusative masculine form of 'euer' (your, plural) before 'Hund' — compare to singular 'deinen Hund'."
      },
      {
        "teacherLine": "Schön! Also bis später, ich freue mich auf euch beide!",
        "teacherLineEn": "Nice! See you later then, I'm looking forward to you both!",
        "promptEn": "Say you're looking forward to it too, and say goodbye.",
        "acceptableAnswers": [
          "Wir freuen uns auch! Bis später!",
          "Wir freuen uns schon sehr, bis gleich!",
          "Danke, bis später dann!"
        ],
        "keywords": [
          "wir freuen uns",
          "bis später",
          "auch",
          "bis gleich"
        ],
        "modelAnswer": "Wir freuen uns auch! Bis später!",
        "correctionTipEn": "'Auf euch' uses 'euch' (accusative of ihr) after 'sich freuen auf' — looking forward to you both."
      }
    ]
  },
  {
    "id": "b1-daily-3",
    "level": "B1",
    "category": "daily",
    "title": "Rat von einem Freund (Advice from a Friend)",
    "subtitle": "Ask a friend for advice about a tough decision; practice dich/dir/deine with obwohl/deshalb connectors and more nuanced opinions.",
    "persona": "Freundin Lea",
    "turns": [
      {
        "teacherLine": "Hey, du klingst irgendwie gestresst. Was ist los?",
        "teacherLineEn": "Hey, you sound kind of stressed. What's going on?",
        "promptEn": "Say you have to decide between two job offers and don't know what to choose.",
        "acceptableAnswers": [
          "Ich muss mich zwischen zwei Jobangeboten entscheiden und weiß nicht, was ich wählen soll.",
          "Ich habe zwei Jobangebote bekommen und kann mich nicht entscheiden.",
          "Ich weiß nicht, welchen Job ich nehmen soll, deshalb bin ich gestresst."
        ],
        "keywords": [
          "zwei jobangebote",
          "entscheiden",
          "weiß nicht"
        ],
        "modelAnswer": "Ich muss mich zwischen zwei Jobangeboten entscheiden und weiß nicht, was ich wählen soll.",
        "correctionTipEn": "'Sich entscheiden zwischen' takes the dative: 'zwischen zwei Jobangeboten', not accusative."
      },
      {
        "teacherLine": "Oh, das klingt kompliziert. Erzähl mir mehr, vielleicht kann ich dir helfen.",
        "teacherLineEn": "Oh, that sounds complicated. Tell me more, maybe I can help you.",
        "promptEn": "Say you'd be really grateful if she could help, because you trust her opinion.",
        "acceptableAnswers": [
          "Das wäre toll, ich vertraue deiner Meinung.",
          "Ich wäre dir sehr dankbar, weil ich deine Meinung schätze.",
          "Das würde mir sehr helfen, ich vertraue dir total."
        ],
        "keywords": [
          "vertraue",
          "deiner meinung",
          "dankbar"
        ],
        "modelAnswer": "Das wäre toll, ich wäre dir sehr dankbar, weil ich deine Meinung schätze.",
        "correctionTipEn": "'Vertrauen' governs the dative, so 'dein' must decline to 'deiner' before the feminine noun 'Meinung': 'deiner Meinung vertrauen'."
      },
      {
        "teacherLine": "Also, einer der Jobs zahlt mehr, aber der andere klingt interessanter. Was ist dir wichtiger, Geld oder Spaß an der Arbeit?",
        "teacherLineEn": "So one job pays more, but the other sounds more interesting. What's more important to you, money or enjoying the work?",
        "promptEn": "Say that even though money is important, you think job satisfaction matters more to you.",
        "acceptableAnswers": [
          "Obwohl Geld wichtig ist, denke ich, dass mir Zufriedenheit im Job wichtiger ist.",
          "Geld ist wichtig, aber ich glaube, Spaß an der Arbeit ist mir wichtiger.",
          "Obwohl das Gehalt eine Rolle spielt, zählt für mich die Zufriedenheit mehr."
        ],
        "keywords": [
          "obwohl",
          "wichtiger",
          "zufriedenheit"
        ],
        "modelAnswer": "Obwohl Geld wichtig ist, denke ich, dass mir Zufriedenheit im Job wichtiger ist.",
        "correctionTipEn": "'Obwohl' is a subordinating conjunction, so the conjugated verb moves to the end of its clause: 'obwohl Geld wichtig ist'."
      },
      {
        "teacherLine": "Das verstehe ich gut. Was würde dich bei dem interessanten Job am meisten begeistern?",
        "teacherLineEn": "I understand that well. What would excite you most about the interesting job?",
        "promptEn": "Say the new projects would motivate you a lot, and that would make you happy.",
        "acceptableAnswers": [
          "Die neuen Projekte würden mich sehr motivieren, und das würde mich glücklich machen.",
          "Mich würden vor allem die neuen Projekte begeistern.",
          "Die spannenden Aufgaben würden mich wirklich motivieren."
        ],
        "keywords": [
          "würden mich",
          "motivieren",
          "begeistern",
          "projekte",
          "glücklich"
        ],
        "modelAnswer": "Die neuen Projekte würden mich sehr motivieren, und das würde mich glücklich machen.",
        "correctionTipEn": "'Mich' is the accusative object of 'motivieren'/'begeistern' — these verbs take a direct object, not dative."
      },
      {
        "teacherLine": "Dann klingt es so, als hättest du schon eine Antwort gefunden, auch wenn du es noch nicht glauben willst.",
        "teacherLineEn": "Then it sounds like you've already found an answer, even if you don't want to believe it yet.",
        "promptEn": "Agree, say she's right, you probably already knew deep down what you wanted.",
        "acceptableAnswers": [
          "Du hast recht, ich wusste es wahrscheinlich schon tief im Inneren.",
          "Stimmt, ich glaube, ich wusste es eigentlich schon.",
          "Du hast recht, ich wollte es mir wohl nur nicht eingestehen."
        ],
        "keywords": [
          "du hast recht",
          "wusste es schon",
          "tief im inneren"
        ],
        "modelAnswer": "Du hast recht, ich wusste es wahrscheinlich schon tief im Inneren.",
        "correctionTipEn": "'Du hast recht' uses 'du' in the nominative as the subject — a fixed phrase meaning 'you're right'."
      },
      {
        "teacherLine": "Deshalb solltest du auf dein Gefühl hören, nicht nur auf das Gehalt.",
        "teacherLineEn": "That's why you should listen to your gut feeling, not just the salary.",
        "promptEn": "Say thanks, you'll think about it tonight and decide tomorrow.",
        "acceptableAnswers": [
          "Danke, ich denke heute Abend noch mal darüber nach und entscheide morgen.",
          "Danke dir, ich überlege es mir heute Nacht und sage dir morgen Bescheid.",
          "Danke für den Rat, ich entscheide mich morgen."
        ],
        "keywords": [
          "danke",
          "entscheide morgen",
          "überlege"
        ],
        "modelAnswer": "Danke, ich denke heute Abend noch mal darüber nach und entscheide morgen.",
        "correctionTipEn": "'Dein Gefühl' is correct unchanged before a neuter noun ('Gefühl') in the accusative after 'auf'."
      },
      {
        "teacherLine": "Gern! Ich freue mich für dich, egal wie du dich entscheidest.",
        "teacherLineEn": "Gladly! I'm happy for you, no matter how you decide.",
        "promptEn": "Thank her for her time and say she's a great friend.",
        "acceptableAnswers": [
          "Danke für deine Zeit, du bist eine tolle Freundin.",
          "Vielen Dank, dass du dir Zeit für mich genommen hast. Du bist die beste Freundin!",
          "Danke, dass du dir die Zeit genommen hast. Du bist wirklich eine gute Freundin."
        ],
        "keywords": [
          "danke",
          "deine zeit",
          "tolle freundin"
        ],
        "modelAnswer": "Danke für deine Zeit, du bist eine tolle Freundin.",
        "correctionTipEn": "'Für dich' uses 'dich' (accusative) after the preposition 'für'; the reflexive 'sich entscheiden' also needs 'dich' here: 'wie du dich entscheidest'."
      }
    ]
  },
  {
    "id": "b1-daily-4",
    "level": "B1",
    "category": "daily",
    "title": "Nach langer Zeit (Catching Up After a Long Time)",
    "subtitle": "Reconnect with an old friend and hear news about a mutual friend; practice sein/seine/seiner (his restaurant, his sister, his old apartment) in context.",
    "persona": "Alter Freund Paul",
    "turns": [
      {
        "teacherLine": "Mensch, das ist aber lange her! Wie geht es dir denn?",
        "teacherLineEn": "Man, it's been a long time! How are you doing?",
        "promptEn": "Say you're doing well, and ask how he's been since you last saw each other.",
        "acceptableAnswers": [
          "Mir geht's gut, danke! Wie ist es dir ergangen, seit wir uns das letzte Mal gesehen haben?",
          "Gut, danke! Und wie geht es dir, seit wir uns nicht mehr gesehen haben?",
          "Mir geht es super! Was hast du die letzte Zeit gemacht?"
        ],
        "keywords": [
          "mir geht's gut",
          "wie geht es dir",
          "lange nicht gesehen"
        ],
        "modelAnswer": "Mir geht's gut, danke! Wie ist es dir ergangen, seit wir uns das letzte Mal gesehen haben?",
        "correctionTipEn": "'Seit' + a clause pushes the verb to the end: 'seit wir uns gesehen haben'."
      },
      {
        "teacherLine": "Mir geht's auch gut! Erinnerst du dich noch an Markus, unseren alten Mitbewohner?",
        "teacherLineEn": "I'm doing well too! Do you still remember Markus, our old roommate?",
        "promptEn": "Say yes of course you remember him, and ask what he's doing now.",
        "acceptableAnswers": [
          "Ja klar, ich erinnere mich gut an ihn. Was macht er jetzt?",
          "Natürlich erinnere ich mich an Markus! Was macht er heute?",
          "Ja, klar, wie geht es ihm denn?"
        ],
        "keywords": [
          "erinnere mich",
          "was macht er",
          "klar"
        ],
        "modelAnswer": "Ja klar, ich erinnere mich gut an ihn. Was macht er jetzt?",
        "correctionTipEn": "'Sich erinnern an' takes the accusative: 'an ihn' (him), referring to Markus."
      },
      {
        "teacherLine": "Er hat vor Kurzem sein eigenes Restaurant eröffnet! Sein Traum ist endlich wahr geworden.",
        "teacherLineEn": "He recently opened his own restaurant! His dream has finally come true.",
        "promptEn": "Say that's amazing, and ask where his restaurant is located.",
        "acceptableAnswers": [
          "Wow, das ist ja toll! Wo liegt sein Restaurant denn?",
          "Das ist fantastisch! Wo ist sein Restaurant?",
          "Super! Und wo befindet sich sein Restaurant genau?"
        ],
        "keywords": [
          "sein restaurant",
          "wo liegt",
          "toll"
        ],
        "modelAnswer": "Wow, das ist ja toll! Wo liegt sein Restaurant denn?",
        "correctionTipEn": "'Sein' (his) refers to a third-person male (Markus); before the neuter noun 'Restaurant' it stays unchanged in the nominative: 'sein Restaurant'."
      },
      {
        "teacherLine": "Es ist in der Innenstadt, direkt neben seiner alten Wohnung.",
        "teacherLineEn": "It's downtown, right next to his old apartment.",
        "promptEn": "Say you'd love to visit his restaurant sometime and try his food.",
        "acceptableAnswers": [
          "Ich würde gern mal sein Restaurant besuchen und sein Essen probieren.",
          "Das würde ich gern besuchen, ich will unbedingt sein Essen probieren.",
          "Ich möchte sein Restaurant besuchen und seine Gerichte probieren."
        ],
        "keywords": [
          "sein restaurant",
          "sein essen",
          "probieren"
        ],
        "modelAnswer": "Ich würde gern mal sein Restaurant besuchen und sein Essen probieren.",
        "correctionTipEn": "'Seiner alten Wohnung' shows 'sein' declined for dative feminine after 'neben' (+dative) — 'seiner', not 'seine'."
      },
      {
        "teacherLine": "Das solltest du machen! Übrigens, hast du gehört, dass seine Schwester auch nach Berlin gezogen ist?",
        "teacherLineEn": "You should do that! By the way, did you hear that his sister also moved to Berlin?",
        "promptEn": "Say no, you didn't know that, and ask if she likes it there.",
        "acceptableAnswers": [
          "Nein, das wusste ich nicht. Gefällt es ihr dort?",
          "Nein, das ist mir neu. Mag sie Berlin?",
          "Nein, keine Ahnung. Gefällt ihr die Stadt?"
        ],
        "keywords": [
          "wusste ich nicht",
          "gefällt es ihr",
          "nein"
        ],
        "modelAnswer": "Nein, das wusste ich nicht. Gefällt es ihr dort?",
        "correctionTipEn": "'Seine Schwester' (his sister) takes the feminine ending 'seine' before a feminine noun — unlike the neuter 'sein Restaurant'."
      },
      {
        "teacherLine": "Ja, sie liebt es dort. Wir sollten uns bald alle mal wieder treffen.",
        "teacherLineEn": "Yes, she loves it there. We should all get together again soon.",
        "promptEn": "Agree enthusiastically, and suggest organizing a reunion with the whole old group.",
        "acceptableAnswers": [
          "Ja, unbedingt! Wir sollten ein Treffen mit der ganzen alten Gruppe organisieren.",
          "Gute Idee, lass uns ein Wiedersehen planen!",
          "Auf jeden Fall, wir sollten uns alle wiedersehen!"
        ],
        "keywords": [
          "unbedingt",
          "treffen organisieren",
          "wiedersehen"
        ],
        "modelAnswer": "Ja, unbedingt! Wir sollten ein Treffen mit der ganzen alten Gruppe organisieren.",
        "correctionTipEn": "'Wir sollten' + infinitive at the end is the standard way to make a group suggestion."
      },
      {
        "teacherLine": "Gute Idee! Ich schreibe dir, sobald ich einen Termin mit allen gefunden habe.",
        "teacherLineEn": "Good idea! I'll write you as soon as I've found a date with everyone.",
        "promptEn": "Say great, you're looking forward to it, and say see you soon.",
        "acceptableAnswers": [
          "Super, ich freue mich schon! Bis bald!",
          "Klasse, ich freue mich darauf! Bis dann!",
          "Toll, ich kann es kaum erwarten! Bis bald!"
        ],
        "keywords": [
          "freue mich",
          "bis bald",
          "super",
          "kaum erwarten"
        ],
        "modelAnswer": "Super, ich freue mich schon! Bis bald!",
        "correctionTipEn": "'Sobald' (as soon as) is a subordinating conjunction, sending the verb to the end: 'sobald ich ... gefunden habe'."
      }
    ]
  },
  {
    "id": "b1-daily-5",
    "level": "B1",
    "category": "daily",
    "title": "Hobbys am Wochenende (Weekend Hobbies)",
    "subtitle": "Chat about weekend hobbies and free time with a friend; practice dich (abholen/mitnehmen dich), dir, and deine/deiner across varied cases.",
    "persona": "Freund Felix",
    "turns": [
      {
        "teacherLine": "Was machst du eigentlich am liebsten, wenn du Freizeit hast?",
        "teacherLineEn": "What do you like to do most when you have free time?",
        "promptEn": "Say you love painting, because it relaxes you.",
        "acceptableAnswers": [
          "Ich male total gern, weil es mich entspannt.",
          "Am liebsten male ich, das entspannt mich total.",
          "Ich male gern in meiner Freizeit, weil mich das beruhigt."
        ],
        "keywords": [
          "male gern",
          "entspannt",
          "weil"
        ],
        "modelAnswer": "Ich male total gern, weil es mich entspannt.",
        "correctionTipEn": "'Weil' sends the conjugated verb to the end of its clause: 'weil es mich entspannt', not 'weil es entspannt mich'."
      },
      {
        "teacherLine": "Das wusste ich gar nicht! Seit wann machst du das schon?",
        "teacherLineEn": "I didn't know that at all! Since when have you been doing that?",
        "promptEn": "Say you've been painting since you were a teenager, although you don't have much time nowadays.",
        "acceptableAnswers": [
          "Ich male schon seit meiner Jugend, obwohl ich heutzutage nicht mehr so viel Zeit habe.",
          "Seit ich Teenager war, male ich, obwohl ich jetzt weniger Zeit dafür habe.",
          "Schon seit vielen Jahren, obwohl ich heute kaum noch Zeit finde."
        ],
        "keywords": [
          "seit",
          "obwohl",
          "zeit"
        ],
        "modelAnswer": "Ich male schon seit meiner Jugend, obwohl ich heutzutage nicht mehr so viel Zeit habe.",
        "correctionTipEn": "'Obwohl' introduces a subordinate clause, so the verb moves to the end: 'obwohl ich ... habe'."
      },
      {
        "teacherLine": "Zeigst du mir mal eines deiner Bilder? Ich bin total neugierig.",
        "teacherLineEn": "Will you show me one of your pictures sometime? I'm really curious.",
        "promptEn": "Say sure, you'll show him your newest painting next time.",
        "acceptableAnswers": [
          "Klar, ich zeige dir nächstes Mal mein neuestes Bild.",
          "Klar, gerne zeige ich dir eines meiner Bilder.",
          "Na klar, beim nächsten Mal zeige ich dir mein neustes Werk."
        ],
        "keywords": [
          "zeige dir",
          "nächstes mal",
          "bild"
        ],
        "modelAnswer": "Klar, ich zeige dir nächstes Mal mein neuestes Bild.",
        "correctionTipEn": "'Eines deiner Bilder' uses the genitive 'deiner' before the plural noun 'Bilder' — 'one of your pictures'."
      },
      {
        "teacherLine": "Und was machst du sonst noch gern, außer Malen?",
        "teacherLineEn": "And what else do you like to do besides painting?",
        "promptEn": "Say you also like going jogging and that it clears your head.",
        "acceptableAnswers": [
          "Ich gehe auch gern joggen, das macht meinen Kopf frei.",
          "Außerdem jogge ich gern, danach fühle ich mich frei im Kopf.",
          "Ich laufe auch gern, das hilft mir, abzuschalten."
        ],
        "keywords": [
          "joggen",
          "gern",
          "kopf frei"
        ],
        "modelAnswer": "Ich gehe auch gern joggen, das macht meinen Kopf frei.",
        "correctionTipEn": "'Gern' + infinitive verb (joggen gehen) expresses a liked activity, placed right after the conjugated verb."
      },
      {
        "teacherLine": "Cool! Würdest du mich mal mitnehmen, wenn du joggen gehst?",
        "teacherLineEn": "Cool! Would you take me along sometime when you go jogging?",
        "promptEn": "Say of course, and offer to pick him up on Saturday.",
        "acceptableAnswers": [
          "Klar, ich hole dich am Samstag ab!",
          "Natürlich, ich nehme dich gern mal mit!",
          "Klar, ich kann dich am Samstag mitnehmen."
        ],
        "keywords": [
          "ich hole dich ab",
          "dich mitnehmen",
          "klar"
        ],
        "modelAnswer": "Klar, ich hole dich am Samstag ab!",
        "correctionTipEn": "'Dich' is the accusative direct object of 'abholen'/'mitnehmen' (to pick up / take along)."
      },
      {
        "teacherLine": "Perfekt, deshalb hab ich schon neue Laufschuhe gekauft!",
        "teacherLineEn": "Perfect, that's why I already bought new running shoes!",
        "promptEn": "Say that's great and ask what color his shoes are.",
        "acceptableAnswers": [
          "Super! Welche Farbe haben deine neuen Schuhe?",
          "Klasse! Welche Farbe sind deine Laufschuhe?",
          "Toll! Was für eine Farbe haben deine Schuhe?"
        ],
        "keywords": [
          "deine schuhe",
          "welche farbe",
          "neuen schuhe"
        ],
        "modelAnswer": "Super! Welche Farbe haben deine neuen Schuhe?",
        "correctionTipEn": "'Deine' takes the plural ending before plural nouns like 'Schuhe' — same form for nominative and accusative plural."
      },
      {
        "teacherLine": "Sie sind blau, meine Lieblingsfarbe! Also, bis Samstag dann.",
        "teacherLineEn": "They're blue, my favorite color! So, see you Saturday then.",
        "promptEn": "Say see you Saturday, and that you're really looking forward to jogging with him.",
        "acceptableAnswers": [
          "Bis Samstag! Ich freue mich schon aufs Joggen mit dir.",
          "Bis dann, ich freue mich wirklich darauf, mit dir zu joggen.",
          "Bis Samstag, ich kann's kaum erwarten, mit dir zu laufen!"
        ],
        "keywords": [
          "bis samstag",
          "mit dir",
          "freue mich"
        ],
        "modelAnswer": "Bis Samstag! Ich freue mich schon aufs Joggen mit dir.",
        "correctionTipEn": "'Mit dir' uses 'dir' (dative) after the preposition 'mit', which always takes the dative case."
      }
    ]
  }
];

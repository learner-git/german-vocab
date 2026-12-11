// Data-driven topics shown inside the "Verbs" section (alongside the separate
// Trennbare Verben screen). Same {title, subtitle, sections} shape as grammar.js —
// rendered by the shared buildTopicDetailHtml() helper in app.js.
const VERB_TOPICS = [
  {
    id: "modal-verbs",
    icon: "🧩",
    title: "Modal Verbs (Modalverben)",
    subtitle: "können, müssen, wollen, sollen, dürfen, mögen/möchten — irregular in the singular, and they always push the main verb to the infinitive at the end.",
    sections: [
      {
        heading: "Present tense conjugation",
        note: "Modal verbs drop the usual ending in **ich/du/er-sie-es** (often with a vowel change), then conjugate completely regularly in the plural. The real verb of the sentence stays in the **infinitive**, at the very end.",
        table: {
          headers: ["Pronoun", "können", "müssen", "wollen", "sollen", "dürfen", "mögen"],
          rows: [
            ["ich", "kann", "muss", "will", "soll", "darf", "mag"],
            ["du", "kannst", "musst", "willst", "sollst", "darfst", "magst"],
            ["er / sie / es", "kann", "muss", "will", "soll", "darf", "mag"],
            ["wir", "können", "müssen", "wollen", "sollen", "dürfen", "mögen"],
            ["ihr", "könnt", "müsst", "wollt", "sollt", "dürft", "mögt"],
            ["sie / Sie", "können", "müssen", "wollen", "sollen", "dürfen", "mögen"],
          ],
        },
      },
      {
        heading: "Each modal verb, with its own meaning and examples",
        connectors: [
          {
            word: "können (can / to be able to)",
            usage: "Ability, capability, or possibility.",
            examples: [
              { de: "Ich kann gut schwimmen.", en: "I can swim well." },
              { de: "Kannst du mir helfen?", en: "Can you help me?" },
              { de: "Wir können heute leider nicht kommen.", en: "Unfortunately we can't come today." },
              { de: "Man kann hier gut parken.", en: "You can park well here." },
            ],
          },
          {
            word: "müssen (must / to have to)",
            usage: "Necessity or obligation. Note: \"müssen nicht\" means \"don't have to\", not \"mustn't\" — for a prohibition, use nicht dürfen instead.",
            examples: [
              { de: "Ich muss heute arbeiten.", en: "I have to work today." },
              { de: "Du musst das nicht machen.", en: "You don't have to do that." },
              { de: "Wir müssen jetzt los.", en: "We have to go now." },
              { de: "Er muss seine Hausaufgaben machen.", en: "He has to do his homework." },
            ],
          },
          {
            word: "wollen (to want)",
            usage: "A wish, plan, or firm intention.",
            examples: [
              { de: "Ich will Deutsch lernen.", en: "I want to learn German." },
              { de: "Willst du mitkommen?", en: "Do you want to come along?" },
              { de: "Sie wollen ein Haus kaufen.", en: "They want to buy a house." },
              { de: "Wir wollen heute Abend ins Kino gehen.", en: "We want to go to the cinema tonight." },
            ],
          },
          {
            word: "sollen (should / to be supposed to)",
            usage: "An obligation set by someone else, a piece of advice, or a request relayed from another person.",
            examples: [
              { de: "Du sollst mehr Wasser trinken.", en: "You should drink more water." },
              { de: "Ich soll um acht Uhr da sein.", en: "I'm supposed to be there at eight o'clock." },
              { de: "Was soll ich tun?", en: "What should I do?" },
              { de: "Er soll seiner Mutter helfen.", en: "He's supposed to help his mother." },
            ],
          },
          {
            word: "dürfen (may / to be allowed to)",
            usage: "Permission — and in the negative (nicht dürfen), a prohibition.",
            examples: [
              { de: "Darf ich hier rauchen?", en: "May I smoke here?" },
              { de: "Du darfst heute länger aufbleiben.", en: "You're allowed to stay up longer today." },
              { de: "Hier darf man nicht parken.", en: "You're not allowed to park here." },
              { de: "Die Kinder dürfen draußen spielen.", en: "The children are allowed to play outside." },
            ],
          },
          {
            word: "mögen / möchten (to like / would like)",
            usage: "mögen expresses a general liking; möchten (its polite subjunctive form) means \"would like\" and is the everyday way to make a polite request.",
            examples: [
              { de: "Ich mag Schokolade.", en: "I like chocolate." },
              { de: "Magst du klassische Musik?", en: "Do you like classical music?" },
              { de: "Ich möchte einen Kaffee, bitte.", en: "I would like a coffee, please." },
              { de: "Möchtest du mitkommen?", en: "Would you like to come along?" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "reflexive-verbs",
    icon: "🪞",
    title: "Reflexive Verbs (Reflexive Verben)",
    subtitle: "Verbs where the action bounces back to the subject — sich freuen, sich interessieren, sich erinnern, and more.",
    sections: [
      {
        heading: "Reflexive pronouns",
        note: "Most reflexive verbs use the **accusative** pronoun. A few — like **sich etwas vorstellen** — use the **dative** instead, because the thing itself already fills the accusative slot.",
        table: {
          headers: ["Pronoun", "Accusative", "Dative"],
          rows: [
            ["ich", "mich", "mir"],
            ["du", "dich", "dir"],
            ["er / sie / es", "sich", "sich"],
            ["wir", "uns", "uns"],
            ["ihr", "euch", "euch"],
            ["sie / Sie", "sich", "sich"],
          ],
        },
      },
      {
        heading: "Common reflexive verbs, with examples",
        connectors: [
          {
            word: "sich freuen auf / über (to look forward to / be happy about)",
            usage: "Accusative reflexive pronoun. freuen auf = looking forward to something upcoming; freuen über = happy about something that already happened.",
            examples: [
              { de: "Ich freue **mich** auf die Ferien.", en: "I'm looking forward to the vacation." },
              { de: "Wir freuen **uns** über das Geschenk.", en: "We're happy about the gift." },
              { de: "Freust du **dich** auf das Wochenende?", en: "Are you looking forward to the weekend?" },
              { de: "Sie freut **sich** über die gute Nachricht.", en: "She's happy about the good news." },
            ],
          },
          {
            word: "sich interessieren für (to be interested in)",
            usage: "Accusative reflexive pronoun.",
            examples: [
              { de: "Ich interessiere **mich** für Musik.", en: "I'm interested in music." },
              { de: "Interessierst du **dich** für Sport?", en: "Are you interested in sports?" },
              { de: "Er interessiert **sich** für Geschichte.", en: "He's interested in history." },
              { de: "Wir interessieren **uns** für die neue Ausstellung.", en: "We're interested in the new exhibition." },
            ],
          },
          {
            word: "sich erinnern an (to remember)",
            usage: "Accusative reflexive pronoun.",
            examples: [
              { de: "Ich erinnere **mich** an meine Kindheit.", en: "I remember my childhood." },
              { de: "Erinnerst du **dich** an mich?", en: "Do you remember me?" },
              { de: "Sie erinnert **sich** an den Urlaub.", en: "She remembers the vacation." },
              { de: "Wir erinnern **uns** gern an die Schulzeit.", en: "We like remembering our school days." },
            ],
          },
          {
            word: "sich fühlen (to feel)",
            usage: "Accusative reflexive pronoun.",
            examples: [
              { de: "Ich fühle **mich** heute müde.", en: "I feel tired today." },
              { de: "Fühlst du **dich** besser?", en: "Do you feel better?" },
              { de: "Er fühlt **sich** nicht wohl.", en: "He doesn't feel well." },
              { de: "Wir fühlen **uns** hier zu Hause.", en: "We feel at home here." },
            ],
          },
          {
            word: "sich beeilen (to hurry)",
            usage: "Accusative reflexive pronoun.",
            examples: [
              { de: "Beeil **dich**, wir sind spät dran!", en: "Hurry up, we're late!" },
              { de: "Ich muss **mich** beeilen.", en: "I have to hurry." },
              { de: "Sie beeilte **sich**, um den Bus zu erreichen.", en: "She hurried to catch the bus." },
              { de: "Wir sollten **uns** beeilen.", en: "We should hurry." },
            ],
          },
          {
            word: "sich (etwas) vorstellen (to imagine / introduce oneself)",
            usage: "Dative reflexive pronoun — \"etwas\" is the accusative object, so sich takes the leftover dative slot.",
            examples: [
              { de: "Ich kann **mir** das gut vorstellen.", en: "I can easily imagine that." },
              { de: "Stell **dir** vor, wer heute angerufen hat!", en: "Imagine who called today!" },
              { de: "Darf ich **mich** vorstellen?", en: "May I introduce myself?" },
              { de: "Er stellt **sich** beim neuen Job vor.", en: "He's introducing himself at the new job." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "prepositional-verbs",
    icon: "🧷",
    title: "Verbs with Fixed Prepositions (Präpositionale Verben)",
    subtitle: "Many German verbs are glued to one specific preposition — and that preposition decides the case, regardless of what the preposition would normally take.",
    sections: [
      {
        heading: "Common verb + preposition pairs",
        note: "These combinations have to be learned together, like vocabulary — the preposition isn't optional, and the case is fixed by the verb, not by the usual preposition rule.",
        connectors: [
          {
            word: "warten auf (AKK) — to wait for",
            usage: "Case: Accusative.",
            examples: [
              { de: "Ich warte auf **den Bus** (AKK).", en: "I'm waiting for the bus." },
              { de: "Worauf wartest du?", en: "What are you waiting for?" },
              { de: "Wir warten auf **dich** (AKK).", en: "We're waiting for you." },
              { de: "Sie wartet auf **eine Antwort** (AKK).", en: "She's waiting for an answer." },
            ],
          },
          {
            word: "denken an (AKK) — to think of/about",
            usage: "Case: Accusative.",
            examples: [
              { de: "Ich denke oft an **dich** (AKK).", en: "I often think of you." },
              { de: "Woran denkst du gerade?", en: "What are you thinking about right now?" },
              { de: "Er denkt an **seine Familie** (AKK).", en: "He's thinking of his family." },
              { de: "Wir denken an **den Urlaub** (AKK).", en: "We're thinking about the vacation." },
            ],
          },
          {
            word: "teilnehmen an (DAT) — to take part in",
            usage: "Case: Dative.",
            examples: [
              { de: "Ich nehme an **dem Kurs** (DAT) teil.", en: "I'm taking part in the course." },
              { de: "Wer nimmt an **der Besprechung** (DAT) teil?", en: "Who's taking part in the meeting?" },
              { de: "Sie nimmt an **einem Wettbewerb** (DAT) teil.", en: "She's taking part in a competition." },
              { de: "Wir nehmen alle an **dem Projekt** (DAT) teil.", en: "We're all taking part in the project." },
            ],
          },
          {
            word: "sprechen über (AKK) / mit (DAT) — to talk about / with",
            usage: "Case: Accusative for the topic (über), dative for the person (mit).",
            examples: [
              { de: "Wir sprechen über **das Projekt** (AKK).", en: "We're talking about the project." },
              { de: "Ich spreche mit **meinem Chef** (DAT).", en: "I'm talking with my boss." },
              { de: "Sprichst du mit **mir** (DAT)?", en: "Are you talking to me?" },
              { de: "Sie sprechen über **die Zukunft** (AKK).", en: "They're talking about the future." },
            ],
          },
          {
            word: "sich bedanken für (AKK) — to thank [someone] for",
            usage: "Case: Accusative.",
            examples: [
              { de: "Ich bedanke mich für **das Geschenk** (AKK).", en: "I thank you for the gift." },
              { de: "Er bedankt sich für **die Hilfe** (AKK).", en: "He thanks you for the help." },
              { de: "Wir bedanken uns für **die Einladung** (AKK).", en: "We thank you for the invitation." },
              { de: "Wofür bedankst du dich?", en: "What are you thanking them for?" },
            ],
          },
          {
            word: "sich verlassen auf (AKK) — to rely on",
            usage: "Case: Accusative.",
            examples: [
              { de: "Ich verlasse mich auf **dich** (AKK).", en: "I'm relying on you." },
              { de: "Kann ich mich auf **dich** (AKK) verlassen?", en: "Can I rely on you?" },
              { de: "Wir verlassen uns auf **das Team** (AKK).", en: "We're relying on the team." },
              { de: "Er verlässt sich auf **sein Gedächtnis** (AKK).", en: "He relies on his memory." },
            ],
          },
        ],
      },
    ],
  },
];

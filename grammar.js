// German grammar reference topics for the "Grammar" screen.
// Each topic has one or more sections; a section is either a list of
// worked examples or a declension/conjugation table. Add new topics here —
// the UI picks them up automatically.
const GRAMMAR_TOPICS = [
  {
    id: "prepositions",
    level: "a2",
    icon: "📍",
    title: "Prepositions (Präpositionen)",
    subtitle: "Every German preposition locks in a case — learn the preposition, and you already know the ending.",
    sections: [
      {
        heading: "Always Accusative",
        note: "**für, durch, gegen, ohne, um, bis, entlang** always take the accusative, no matter what.",
        connectors: [
          {
            word: "für (for)",
            usage: "Case: Accusative, always.",
            examples: [
              { de: "Das Geschenk ist für **deinen Bruder** (AKK).", en: "The gift is for your brother." },
              { de: "Ich kaufe einen Kuchen für **die Party** (AKK).", en: "I'm buying a cake for the party." },
              { de: "Sie arbeitet für **eine große Firma** (AKK).", en: "She works for a large company." },
              { de: "Für **meinen Vater** (AKK) habe ich ein Geschenk gekauft.", en: "I bought a gift for my father." },
            ],
          },
          {
            word: "durch (through)",
            usage: "Case: Accusative, always. Can also mean \"due to / by means of\".",
            examples: [
              { de: "Wir laufen durch **den Park** (AKK).", en: "We're walking through the park." },
              { de: "Das Licht scheint durch **das Fenster** (AKK).", en: "The light shines through the window." },
              { de: "Er reist durch **ganz Europa** (AKK).", en: "He's traveling through all of Europe." },
              { de: "Durch **den Lärm** (AKK) konnte ich nicht schlafen.", en: "Because of the noise, I couldn't sleep." },
            ],
          },
          {
            word: "gegen (against)",
            usage: "Case: Accusative, always. With a time expression it means \"around/about\".",
            examples: [
              { de: "Er spielt gegen **seinen besten Freund** (AKK).", en: "He's playing against his best friend." },
              { de: "Das Auto fuhr gegen **die Wand** (AKK).", en: "The car drove into the wall." },
              { de: "Ich habe nichts gegen **deinen Plan** (AKK).", en: "I have nothing against your plan." },
              { de: "Gegen **acht Uhr** (AKK) komme ich an.", en: "Around eight o'clock I'll arrive." },
            ],
          },
          {
            word: "ohne (without)",
            usage: "Case: Accusative, always.",
            examples: [
              { de: "Ich gehe ohne **meinen Regenschirm** (AKK) aus dem Haus.", en: "I'm leaving the house without my umbrella." },
              { de: "Er trinkt den Kaffee ohne **Zucker** (AKK).", en: "He drinks his coffee without sugar." },
              { de: "Ohne **dich** (AKK) macht das keinen Spaß.", en: "Without you, this isn't fun." },
              { de: "Wir kommen ohne **Auto** (AKK) nicht weit.", en: "We won't get far without a car." },
            ],
          },
          {
            word: "um (around / at)",
            usage: "Case: Accusative, always.",
            examples: [
              { de: "Sie kommt um **neun Uhr** (AKK) an.", en: "She arrives at nine o'clock." },
              { de: "Die Kinder sitzen um **den Tisch** (AKK).", en: "The children are sitting around the table." },
              { de: "Wir reisen um **die ganze Welt** (AKK).", en: "We're traveling around the whole world." },
              { de: "Um **den Preis** (AKK) kämpfen viele Athleten.", en: "Many athletes are fighting for the prize." },
            ],
          },
          {
            word: "bis (until / as far as)",
            usage: "Case: Accusative, but before a noun with an article it almost always teams up with zu/nach (dative) instead — bare bis mainly precedes time words or place names without an article.",
            examples: [
              { de: "Ich bleibe bis **Freitag**.", en: "I'm staying until Friday." },
              { de: "Der Supermarkt hat bis **22 Uhr** (AKK) geöffnet.", en: "The supermarket is open until 10 p.m." },
              { de: "Wir fahren bis **Berlin**.", en: "We're driving as far as Berlin." },
              { de: "Bis **nächste Woche** (AKK)!", en: "See you next week!" },
            ],
          },
          {
            word: "entlang (along)",
            usage: "Case: Accusative — but only when it follows the noun (the usual word order). Placed before the noun, it switches to genitive/dative instead.",
            examples: [
              { de: "Wir gehen **den Fluss** (AKK) entlang.", en: "We're walking along the river." },
              { de: "Die Kinder laufen **die Straße** (AKK) entlang.", en: "The children are running along the street." },
              { de: "Er fährt **die Küste** (AKK) entlang.", en: "He's driving along the coast." },
              { de: "Entlang **des Flusses** (GEN) liegen viele Dörfer.", en: "Along the river lie many villages." },
            ],
          },
        ],
      },
      {
        heading: "Always Dative",
        note: "**aus, bei, mit, nach, seit, von, zu, außer, gegenüber** always take the dative.",
        connectors: [
          {
            word: "aus (from / out of)",
            usage: "Case: Dative, always.",
            examples: [
              { de: "Ich komme aus **der Schweiz** (DAT).", en: "I come from Switzerland." },
              { de: "Er nimmt das Buch aus **dem Regal** (DAT).", en: "He takes the book out of the shelf." },
              { de: "Der Rock ist aus **reiner Seide** (DAT).", en: "The skirt is made of pure silk." },
              { de: "Aus **diesem Grund** (DAT) kann ich nicht kommen.", en: "For this reason, I can't come." },
            ],
          },
          {
            word: "bei (at / with / near)",
            usage: "Case: Dative, always.",
            examples: [
              { de: "Er wohnt bei **seinen Eltern** (DAT).", en: "He lives with his parents." },
              { de: "Wir treffen uns bei **der Arbeit** (DAT).", en: "We're meeting at work." },
              { de: "Bei **schlechtem Wetter** (DAT) bleiben wir zu Hause.", en: "In bad weather, we stay home." },
              { de: "Sie arbeitet bei **einer Bank** (DAT).", en: "She works at a bank." },
            ],
          },
          {
            word: "mit (with)",
            usage: "Case: Dative, always.",
            examples: [
              { de: "Wir fahren mit **dem Zug** (DAT) nach Berlin.", en: "We're traveling to Berlin by train." },
              { de: "Sie schreibt mit **einem Bleistift** (DAT).", en: "She writes with a pencil." },
              { de: "Mit **viel Geduld** (DAT) hat er es geschafft.", en: "With a lot of patience, he managed it." },
              { de: "Ich spreche mit **meiner Mutter** (DAT).", en: "I'm talking with my mother." },
            ],
          },
          {
            word: "nach (after / to)",
            usage: "Case: Dative, always. Used without an article before city/country names and in set phrases like \"nach Hause\".",
            examples: [
              { de: "Nach **der Arbeit** (DAT) gehe ich joggen.", en: "After work I go jogging." },
              { de: "Wir fahren nach **Hause** (DAT).", en: "We're driving home." },
              { de: "Er kommt gleich nach **mir** (DAT).", en: "He's coming right after me." },
              { de: "Nach **dem Essen** (DAT) räumen wir auf.", en: "After the meal, we clean up." },
            ],
          },
          {
            word: "seit (since / for)",
            usage: "Case: Dative, always.",
            examples: [
              { de: "Seit **einem Jahr** (DAT) lerne ich Deutsch.", en: "I've been learning German for a year." },
              { de: "Er wohnt seit **zwei Monaten** (DAT) in Berlin.", en: "He's been living in Berlin for two months." },
              { de: "Seit **dem Unfall** (DAT) hat sie Angst vorm Autofahren.", en: "Since the accident, she's been afraid of driving." },
              { de: "Wir kennen uns seit **der Schulzeit** (DAT).", en: "We've known each other since our school days." },
            ],
          },
          {
            word: "von (from / of / by)",
            usage: "Case: Dative, always.",
            examples: [
              { de: "Das Geschenk ist von **meiner Schwester** (DAT).", en: "The gift is from my sister." },
              { de: "Er erzählt von **seiner Reise** (DAT).", en: "He's talking about his trip." },
              { de: "Von **hier** (DAT) aus sieht man das Meer.", en: "From here you can see the sea." },
              { de: "Das Buch ist von **einem bekannten Autor** (DAT).", en: "The book is by a well-known author." },
            ],
          },
          {
            word: "zu (to)",
            usage: "Case: Dative, always.",
            examples: [
              { de: "Zu **meinem Geburtstag** (DAT) lade ich viele Freunde ein.", en: "For my birthday I'm inviting a lot of friends." },
              { de: "Wir gehen zu **Fuß** (DAT) zur Schule.", en: "We're walking to school." },
              { de: "Sie geht zum **Arzt** (DAT).", en: "She's going to the doctor." },
              { de: "Zu **Weihnachten** (DAT) bekommen die Kinder Geschenke.", en: "At Christmas, the children get presents." },
            ],
          },
          {
            word: "außer (except / besides)",
            usage: "Case: Dative, always.",
            examples: [
              { de: "Außer **meiner Schwester** (DAT) kommt niemand.", en: "Except for my sister, nobody's coming." },
              { de: "Alle waren da außer **ihm** (DAT).", en: "Everyone was there except him." },
              { de: "Außer **Milch** (DAT) haben wir nichts im Kühlschrank.", en: "Except for milk, we have nothing in the fridge." },
              { de: "Sie isst alles außer **Fisch** (DAT).", en: "She eats everything except fish." },
            ],
          },
          {
            word: "gegenüber (across from / toward)",
            usage: "Case: Dative, always. With a pronoun it often comes right after it (\"mir gegenüber\"); with place nouns it can also follow the noun.",
            examples: [
              { de: "Die Bank liegt gegenüber **dem Bahnhof** (DAT).", en: "The bank is across from the train station." },
              { de: "**Mir** (DAT) gegenüber sitzt ein netter Mann.", en: "Across from me sits a nice man." },
              { de: "Gegenüber **seinen Kollegen** (DAT) ist er immer höflich.", en: "Toward his colleagues, he's always polite." },
              { de: "Das Café liegt **dem Park** (DAT) gegenüber.", en: "The café is located across from the park." },
            ],
          },
        ],
      },
      {
        heading: "Two-Way Prepositions (Wechselpräpositionen)",
        note: "**an, auf, hinter, in, neben, über, unter, vor, zwischen** switch case depending on the question: **Wohin?** (movement/direction) → accusative, **Wo?** (fixed location) → dative.",
        connectors: [
          {
            word: "an (at / on — vertical surfaces)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Er hängt das Bild an **die Wand** (AKK).", en: "Where to? He's hanging the picture on the wall." },
              { de: "Wo? Das Bild hängt an **der Wand** (DAT).", en: "Where? The picture is hanging on the wall." },
              { de: "Wohin? Sie setzt sich an **den Tisch** (AKK).", en: "Where to? She sits down at the table." },
              { de: "Wo? Sie sitzt am **Tisch** (DAT).", en: "Where? She's sitting at the table." },
            ],
          },
          {
            word: "auf (on top of)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Ich stelle das Buch auf **den Tisch** (AKK).", en: "Where to? I'm putting the book onto the table." },
              { de: "Wo? Das Buch liegt auf **dem Tisch** (DAT).", en: "Where? The book is lying on the table." },
              { de: "Wohin? Die Katze springt auf **das Sofa** (AKK).", en: "Where to? The cat jumps onto the sofa." },
              { de: "Wo? Die Katze liegt auf **dem Sofa** (DAT).", en: "Where? The cat is lying on the sofa." },
            ],
          },
          {
            word: "hinter (behind)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Er stellt das Fahrrad hinter **das Haus** (AKK).", en: "Where to? He puts the bike behind the house." },
              { de: "Wo? Das Fahrrad steht hinter **dem Haus** (DAT).", en: "Where? The bike is standing behind the house." },
              { de: "Wohin? Die Katze läuft hinter **den Baum** (AKK).", en: "Where to? The cat runs behind the tree." },
              { de: "Wo? Die Katze versteckt sich hinter **dem Baum** (DAT).", en: "Where? The cat is hiding behind the tree." },
            ],
          },
          {
            word: "in (in / into)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Sie geht in **die Küche** (AKK).", en: "Where to? She's going into the kitchen." },
              { de: "Wo? Sie kocht in **der Küche** (DAT).", en: "Where? She's cooking in the kitchen." },
              { de: "Wohin? Wir fahren in **die Stadt** (AKK).", en: "Where to? We're driving into the city." },
              { de: "Wo? Wir wohnen in **der Stadt** (DAT).", en: "Where? We live in the city." },
            ],
          },
          {
            word: "neben (next to)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Stell die Lampe neben **das Bett** (AKK).", en: "Where to? Put the lamp next to the bed." },
              { de: "Wo? Die Lampe steht neben **dem Bett** (DAT).", en: "Where? The lamp is standing next to the bed." },
              { de: "Wohin? Er setzt sich neben **seinen Freund** (AKK).", en: "Where to? He sits down next to his friend." },
              { de: "Wo? Er sitzt neben **seinem Freund** (DAT).", en: "Where? He's sitting next to his friend." },
            ],
          },
          {
            word: "über (over / above)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Der Vogel fliegt über **das Haus** (AKK).", en: "Where to? The bird flies over the house." },
              { de: "Wo? Die Lampe hängt über **dem Tisch** (DAT).", en: "Where? The lamp hangs above the table." },
              { de: "Wohin? Häng das Bild über **das Sofa** (AKK).", en: "Where to? Hang the picture above the sofa." },
              { de: "Wo? Das Bild hängt über **dem Sofa** (DAT).", en: "Where? The picture hangs above the sofa." },
            ],
          },
          {
            word: "unter (under)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Die Katze läuft unter **den Tisch** (AKK).", en: "Where to? The cat runs under the table." },
              { de: "Wo? Die Katze liegt unter **dem Tisch** (DAT).", en: "Where? The cat is lying under the table." },
              { de: "Wohin? Er legt die Schuhe unter **das Bett** (AKK).", en: "Where to? He puts the shoes under the bed." },
              { de: "Wo? Die Schuhe liegen unter **dem Bett** (DAT).", en: "Where? The shoes are lying under the bed." },
            ],
          },
          {
            word: "vor (in front of / before)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Stell das Fahrrad vor **das Haus** (AKK).", en: "Where to? Put the bike in front of the house." },
              { de: "Wo? Das Fahrrad steht vor **dem Haus** (DAT).", en: "Where? The bike is standing in front of the house." },
              { de: "Wohin? Er setzt sich vor **den Fernseher** (AKK).", en: "Where to? He sits down in front of the TV." },
              { de: "Wo? Er sitzt vor **dem Fernseher** (DAT).", en: "Where? He's sitting in front of the TV." },
            ],
          },
          {
            word: "zwischen (between)",
            usage: "Case: Both — accusative for movement (Wohin?), dative for fixed location (Wo?).",
            examples: [
              { de: "Wohin? Stell den Stuhl zwischen **die beiden Tische** (AKK).", en: "Where to? Put the chair between the two tables." },
              { de: "Wo? Der Stuhl steht zwischen **den beiden Tischen** (DAT).", en: "Where? The chair is standing between the two tables." },
              { de: "Wohin? Sie setzt sich zwischen **ihre Freunde** (AKK).", en: "Where to? She sits down between her friends." },
              { de: "Wo? Sie sitzt zwischen **ihren Freunden** (DAT).", en: "Where? She's sitting between her friends." },
            ],
          },
        ],
      },
      {
        heading: "Genitive Prepositions",
        note: "**während, trotz, wegen, statt** formally take the genitive (though **trotz/wegen** are very often heard with the dative in casual speech).",
        examples: [
          { de: "Während **des Unterrichts** (GEN) sollst du nicht sprechen.", en: "You shouldn't talk during class." },
          { de: "Trotz **des schlechten Wetters** (GEN) gehen wir spazieren.", en: "Despite the bad weather, we're going for a walk." },
          { de: "Wegen **der Verspätung** (GEN) haben wir den Zug verpasst.", en: "Because of the delay, we missed the train." },
          { de: "Statt **eines Kaffees** (GEN) trinke ich Tee.", en: "Instead of a coffee, I'm drinking tea." },
        ],
      },
    ],
  },
  {
    id: "connectors",
    level: "a2",
    icon: "🔗",
    title: "Connectors (Konnektoren)",
    subtitle: "Connectors link ideas — but each type has its own rule for where the verb goes. (More nuanced connectors wait for you at B1.)",
    sections: [
      {
        heading: "Which connectors do people actually use most?",
        note: "In everyday spoken German, **und, aber, weil, also, dann, deshalb, sonst** dominate — they're the reflexive, default choices you'll reach for constantly. **denn, trotzdem, außerdem** are common too, but lean a little more formal/written. Once you've got these solid, the B1 level adds more nuanced connectors like obwohl, während, and the correlative pairs (sowohl…als auch, weder…noch).",
      },
      {
        heading: "Coordinating — word order unchanged",
        note: "**und, oder, aber, denn, sondern** join two main clauses; the verb stays in position 2 in both halves. **Denn** and **sondern** are the two exceptions below that can't open a brand-new sentence.",
        connectors: [
          {
            word: "und (and)",
            usage: "The single most-used connector in German, in speech and writing alike.",
            examples: [
              { de: "Ich kaufe Brot und Milch.", en: "I'm buying bread and milk." },
              { de: "Er kocht, und sie deckt den Tisch.", en: "He cooks, and she sets the table." },
              { de: "Und dann hat er einfach aufgelegt.", en: "And then he just hung up. (common, informal way to start a sentence)" },
              { de: "Wir gehen ins Kino, und danach essen wir Pizza.", en: "We're going to the cinema, and afterward we're eating pizza." },
            ],
          },
          {
            word: "oder (or)",
            usage: "Very common in everyday questions and when offering a choice.",
            examples: [
              { de: "Möchtest du Kaffee oder Tee?", en: "Would you like coffee or tea?" },
              { de: "Kommst du mit, oder bleibst du zu Hause?", en: "Are you coming along, or are you staying home?" },
              { de: "Wir können heute oder morgen fahren.", en: "We can go today or tomorrow." },
              { de: "Oder sollen wir doch lieber zu Hause bleiben?", en: "Or should we rather just stay home? (starting a sentence to suggest an alternative)" },
            ],
          },
          {
            word: "aber (but)",
            usage: "Extremely common in daily conversation for any kind of contrast.",
            examples: [
              { de: "Ich bin müde, aber ich muss noch arbeiten.", en: "I'm tired, but I still have to work." },
              { de: "Das Kleid ist schön, aber zu teuer.", en: "The dress is pretty, but too expensive." },
              { de: "Er wollte kommen, aber er hatte keine Zeit.", en: "He wanted to come, but he didn't have time." },
              { de: "Aber das kann doch nicht wahr sein!", en: "But that can't be true! (very common way to open a spoken reaction)" },
            ],
          },
          {
            word: "denn (because/for)",
            usage: "More formal/written than weil — in everyday speech, most people reach for weil instead. Note: denn can never open a new sentence; it always joins onto the clause before it. Word order after denn: denn sits at **Position 0** (doesn't count), then either the subject or an adverbial comes at **Position 1**, the verb at **Position 2**, and if something else took Position 1, the subject shows up at Position 3 — exactly like in a normal main clause.",
            examples: [
              { de: "Wir bleiben zu Hause, denn es regnet.", en: "We're staying home, because it's raining. (Position 1: es, Position 2: regnet)" },
              { de: "Ich hatte einen guten Reiseleiter, denn von Anfang an hatte ich Glück.", en: "I had a good tour guide, because from the start I was lucky. (Position 1: von Anfang an, Position 2: hatte, Position 3: ich)" },
              { de: "Ich muss los, denn der Bus kommt gleich.", en: "I have to go, because the bus is coming soon." },
              { de: "Er aß schnell, denn er hatte großen Hunger.", en: "He ate quickly, because he was very hungry." },
            ],
          },
          {
            word: "sondern (but rather)",
            usage: "Less frequent overall; only usable right after a negative statement, and mostly favored in careful or written German for precision. Like denn, it can't start a fresh sentence on its own.",
            examples: [
              { de: "Das ist nicht mein Buch, sondern deins.", en: "That's not my book, but yours." },
              { de: "Er ist nicht müde, sondern einfach nur gelangweilt.", en: "He's not tired, just bored." },
              { de: "Wir fahren nicht mit dem Auto, sondern mit dem Zug.", en: "We're not going by car, but by train." },
              { de: "Sie wohnt nicht in Berlin, sondern in München.", en: "She doesn't live in Berlin, but in Munich." },
            ],
          },
        ],
      },
      {
        heading: "Wiederholung: recognizing and building Nebensätze",
        note: "A **Nebensatz** (subordinate clause) is easy to spot: it's introduced by a subordinator (weil, dass, wenn, ob…) or a relative pronoun, and its conjugated verb moves to the **very end**. A Nebensatz can come **before or after** the Hauptsatz (main clause) — when it comes first, it fills position 1 of the whole sentence, and the Hauptsatz verb jumps to position 1 of its own clause, right after the comma.",
        table: {
          headers: ["Hauptsatz + Nebensatz", "Nebensatz + Hauptsatz"],
          rows: [
            ["Es freut mich, dass die Sonne scheint.", "Dass die Sonne scheint, freut mich."],
            ["Der Reiseleiter ist wütend, weil die Urlauber sich beschweren.", "Weil die Urlauber sich beschweren, ist der Reiseleiter wütend."],
            ["Ich mache viele Fotos, wenn wir morgen im Louvre sind.", "Wenn wir morgen im Louvre sind, mache ich viele Fotos."],
          ],
        },
      },
      {
        heading: "Subordinating — verb goes to the end",
        note: "**weil, dass, wenn, ob** push the conjugated verb to the very end of their own clause. All of them can also open the sentence — the main clause then follows with the verb right after the comma. (B1 adds more of these: als, falls, obwohl, während, bevor, nachdem, damit, sodass, sobald, solange.)",
        connectors: [
          {
            word: "weil (because)",
            usage: "The everyday, spoken way to give a reason — far more common in daily life than denn.",
            examples: [
              { de: "Ich bleibe zu Hause, weil ich krank bin.", en: "I'm staying home because I'm sick." },
              { de: "Weil es regnet, nehme ich den Regenschirm mit.", en: "Because it's raining, I'm taking the umbrella along." },
              { de: "Er lernt Deutsch, weil er in Deutschland arbeiten möchte.", en: "He's learning German because he wants to work in Germany." },
              { de: "Sie ist glücklich, weil sie die Prüfung bestanden hat.", en: "She's happy because she passed the exam." },
            ],
          },
          {
            word: "dass (that)",
            usage: "Very common — introduces reported facts, opinions, and wishes in both speech and writing.",
            examples: [
              { de: "Ich glaube, dass er Recht hat.", en: "I believe that he's right." },
              { de: "Dass du nicht angerufen hast, hat mich überrascht.", en: "That you didn't call surprised me." },
              { de: "Er weiß, dass die Prüfung morgen ist.", en: "He knows that the exam is tomorrow." },
              { de: "Es ist schade, dass du nicht kommen kannst.", en: "It's a shame that you can't come." },
            ],
          },
          {
            word: "wenn (if / whenever)",
            usage: "Extremely common for conditions and repeated events — one of the most-used subordinators overall.",
            examples: [
              { de: "Wenn du Zeit hast, komm vorbei.", en: "If you have time, come by." },
              { de: "Ich werde glücklich sein, wenn du mich besuchst.", en: "I'll be happy if you visit me." },
              { de: "Wenn es schneit, bleiben die Kinder drinnen.", en: "Whenever it snows, the children stay inside." },
              { de: "Ruf mich an, wenn du angekommen bist.", en: "Call me when you've arrived." },
            ],
          },
          {
            word: "ob (whether / if)",
            usage: "Very common — introduces an indirect yes/no question, never a condition (that's wenn).",
            examples: [
              { de: "Ich weiß nicht, ob er heute kommt.", en: "I don't know whether he's coming today." },
              { de: "Ob es morgen regnet, kann ich nicht sagen.", en: "Whether it will rain tomorrow, I can't say." },
              { de: "Sie fragt, ob du Zeit hast.", en: "She's asking whether you have time." },
              { de: "Ob du Recht hast oder nicht, wir machen es trotzdem so.", en: "Whether you're right or not, we're doing it this way anyway." },
            ],
          },
        ],
      },
      {
        heading: "wenn vs. als — the #1 A2 mix-up",
        note: "Both mean 'when', but they're never interchangeable. **wenn** is for a condition or anything that happens **more than once** — in the present, the future, or repeatedly in the past (immer wenn…). **als** is only for a **single, one-time event in the past** — it happened exactly once and is finished.",
        table: {
          headers: ["Situation", "Use"],
          rows: [
            ["A condition — 'if' (any time)", "wenn — Wenn ich später Zeit habe, rufe ich dich an."],
            ["Something regular/repeated, present or future", "wenn — Wenn ich von der Arbeit komme, mache ich den Fernseher an."],
            ["Something regular/repeated, in the past ('whenever')", "wenn — (Immer) wenn meine Oma zu Besuch kam, habe ich mich gefreut."],
            ["One single, unrepeated event in the past", "als — Als Kai 10 Jahre alt war, war er auf dem Fernsehturm."],
          ],
        },
      },
      {
        heading: "Adverbial connectors — trigger inversion",
        note: "**deshalb, darum, trotzdem, außerdem, deswegen, dann, also, sonst** count as position 1, so the verb comes right after them and the subject follows. Because of how they work, they almost always open the clause. **darum** is a full synonym of **deshalb** — the two are interchangeable in every context.",
        connectors: [
          {
            word: "deshalb (that's why)",
            usage: "Extremely common in everyday speech for stating a result.",
            examples: [
              { de: "Es regnet. Deshalb bleibe ich zu Hause.", en: "It's raining. That's why I'm staying home." },
              { de: "Ich war krank, deshalb konnte ich nicht kommen.", en: "I was sick, that's why I couldn't come." },
              { de: "Deshalb habe ich ihn gleich angerufen.", en: "That's why I called him right away." },
              { de: "Sie hat viel gelernt, deshalb hat sie die Prüfung bestanden.", en: "She studied a lot, that's why she passed the exam." },
            ],
          },
          {
            word: "darum (that's why)",
            usage: "A complete synonym of deshalb — pick whichever sounds better in the sentence, there's no difference in meaning or formality.",
            examples: [
              { de: "Meine Tochter ist 7 Jahre alt, darum bekommt sie eine Ermäßigung.", en: "My daughter is 7 years old, that's why she gets a discount." },
              { de: "Ich hatte Fernweh, darum überlege ich auszuwandern.", en: "I had wanderlust, that's why I'm considering emigrating." },
              { de: "Es war schon spät, darum sind wir nach Hause gefahren.", en: "It was already late, that's why we drove home." },
              { de: "Sie kennt die Stadt gut, darum zeigt sie uns alles.", en: "She knows the city well, that's why she's showing us everything." },
            ],
          },
          {
            word: "trotzdem (nevertheless)",
            usage: "Common in both speech and writing for an unexpected outcome.",
            examples: [
              { de: "Er war krank. Trotzdem ist er zur Arbeit gegangen.", en: "He was sick. Nevertheless, he went to work." },
              { de: "Es regnete stark, trotzdem gingen wir spazieren.", en: "It was raining heavily, nevertheless we went for a walk." },
              { de: "Trotzdem hat sie nicht aufgegeben.", en: "Nevertheless, she didn't give up." },
              { de: "Er hatte keine Erfahrung, trotzdem bekam er den Job.", en: "He had no experience, nevertheless he got the job." },
            ],
          },
          {
            word: "außerdem (besides / moreover)",
            usage: "Common in everyday speech for adding one more point.",
            examples: [
              { de: "Ich habe keine Zeit. Außerdem bin ich müde.", en: "I don't have time. Besides, I'm tired." },
              { de: "Die Wohnung ist teuer, außerdem ist sie zu klein.", en: "The apartment is expensive; besides, it's too small." },
              { de: "Außerdem sollten wir noch Brot kaufen.", en: "Besides, we should also buy bread." },
              { de: "Er ist freundlich, außerdem hilft er immer gern.", en: "He's friendly; moreover, he's always happy to help." },
            ],
          },
          {
            word: "deswegen (because of that)",
            usage: "Common, near-synonym of deshalb in everyday speech.",
            examples: [
              { de: "Der Zug hatte Verspätung. Deswegen habe ich das Meeting verpasst.", en: "The train was delayed. Because of that, I missed the meeting." },
              { de: "Sie hatte Kopfschmerzen, deswegen ging sie früh ins Bett.", en: "She had a headache, so she went to bed early." },
              { de: "Deswegen habe ich mich entschuldigt.", en: "That's why I apologized." },
              { de: "Wir hatten kein Geld, deswegen sind wir zu Hause geblieben.", en: "We had no money, so we stayed home." },
            ],
          },
          {
            word: "dann (then)",
            usage: "Extremely common in everyday speech for sequencing steps.",
            examples: [
              { de: "Wir essen zuerst, dann gehen wir ins Kino.", en: "We'll eat first, then we'll go to the cinema." },
              { de: "Dann hat er mir alles erklärt.", en: "Then he explained everything to me." },
              { de: "Erst lernst du, dann darfst du spielen.", en: "First you study, then you may play." },
              { de: "Dann ruf mich einfach an, wenn du fertig bist.", en: "Then just call me when you're done." },
            ],
          },
          {
            word: "also (so / therefore)",
            usage: "Extremely common filler-connector in spoken German for drawing a conclusion or restarting a thought — one of the most frequent words in casual conversation.",
            examples: [
              { de: "Er hat kein Geld, also kann er nicht mitkommen.", en: "He has no money, so he can't come along." },
              { de: "Also, ich glaube, wir sollten jetzt los.", en: "So, I think we should get going now." },
              { de: "Sie war krank, also blieb sie im Bett.", en: "She was sick, so she stayed in bed." },
              { de: "Also gut, machen wir es so.", en: "All right then, let's do it that way." },
            ],
          },
          {
            word: "sonst (otherwise)",
            usage: "Very common in everyday speech, especially for warnings and consequences.",
            examples: [
              { de: "Beeil dich, sonst verpassen wir den Zug.", en: "Hurry up, otherwise we'll miss the train." },
              { de: "Zieh dir eine Jacke an, sonst wird dir kalt.", en: "Put on a jacket, otherwise you'll get cold." },
              { de: "Nimm einen Regenschirm mit, sonst wirst du nass.", en: "Take an umbrella along, otherwise you'll get wet." },
              { de: "Sonst noch Fragen?", en: "Any other questions? (common set phrase)" },
            ],
          },
        ],
      },
      {
        heading: "Quick decision guide — which connector for which job?",
        table: {
          headers: ["You want to say…", "Use"],
          rows: [
            ["A reason, everyday spoken style", "weil (Nebensatz, verb to the end)"],
            ["A reason, more formal/written style", "denn (Hauptsatz, normal word order)"],
            ["A reported fact, opinion, or wish", "dass"],
            ["A condition, or anything repeated (present/future/past)", "wenn"],
            ["One single, finished event in the past", "als"],
            ["An indirect yes/no question, or doubt", "ob"],
            ["A result — 'that's why'", "deshalb / darum"],
            ["An unexpected outcome", "trotzdem"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Mein erster Alleinreise-Urlaub",
        note: "Read this short A2-level text. Underline every connector you recognize, and notice how weil/dass/wenn/ob send the verb to the end, while denn/deshalb/darum/trotzdem don't.\n\nLetztes Jahr bin ich zum ersten Mal allein verreist, weil ich neue Erfahrungen machen wollte. Ich hatte etwas Angst, denn ich kannte niemanden in der neuen Stadt. Ich wusste nicht, ob ich mich dort wohlfühlen würde.\n\nAls ich am Flughafen ankam, war ich sehr nervös. Aber die Menschen waren freundlich, deshalb habe ich mich schnell entspannt. Ich glaube, dass man manchmal ins Ungewisse reisen muss, wenn man wachsen möchte. Darum sage ich jetzt: Wenn du Zeit hast, reise auch mal allein!\n\nEs hat geregnet, trotzdem war die Reise wunderschön. Ich habe viele Fotos gemacht, und ich habe gelernt, dass man neue Freunde findet, wenn man offen ist.",
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer using the correct connector, just like in the passage.",
        table: {
          headers: ["Frage", "Antwort (mit Konnektor)"],
          rows: [
            ["Warum ist die Person allein verreist?", "Weil sie neue Erfahrungen machen wollte."],
            ["Was wusste die Person nicht, bevor sie ankam?", "Sie wusste nicht, ob sie sich dort wohlfühlen würde."],
            ["Wann war die Person sehr nervös?", "Als sie am Flughafen ankam."],
            ["Warum hat sich die Person schnell entspannt?", "Weil/Denn die Menschen waren freundlich, deshalb hat sie sich entspannt."],
            ["Wie war die Reise, obwohl es geregnet hat?", "Trotzdem war die Reise wunderschön."],
          ],
        },
      },
      {
        heading: "Bonus phrase: Na, und ob!",
        note: "**Na, und ob!** is an enthusiastic way to answer a yes/no question — it means 'Of course!' or 'You bet!', showing you're very sure about something. It playfully reuses **ob** (normally for uncertainty) to express the opposite: total certainty.",
        examples: [
          { de: "Kommst du heute Abend auch zu der Party? — Na, und ob!", en: "Are you coming to the party tonight too? — You bet I am!" },
        ],
      },
    ],
  },
  {
    id: "dative-accusative",
    level: "a2",
    icon: "🎯",
    title: "Dative & Accusative",
    subtitle: "The two cases that trip up every learner — here's how to tell them apart and use them together.",
    sections: [
      {
        heading: "What each case actually does",
        note: "**Akkusativ** marks the direct object (answers **Wen/Was?**). **Dativ** marks the indirect object — usually the receiver (answers **Wem?**).",
        examples: [
          { de: "Ich sehe **den Mann** (AKK). — Wen sehe ich? Den Mann.", en: "I see the man." },
          { de: "Er kauft **ein Auto** (AKK). — Wen/Was kauft er? Ein Auto.", en: "He buys a car." },
          { de: "Ich gebe **dem Mann** (DAT) **das Buch** (AKK). — Wem gebe ich das Buch? Dem Mann.", en: "I give the man the book." },
          { de: "Sie schreibt **ihrer Freundin** (DAT) einen Brief. — Wem schreibt sie einen Brief? Ihrer Freundin.", en: "She writes her friend a letter." },
        ],
      },
      {
        heading: "Definite article declension",
        table: {
          headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [
            ["Nominative", "der", "die", "das", "die"],
            ["Accusative", "den", "die", "das", "die"],
            ["Dative", "dem", "der", "dem", "den (+n)"],
          ],
        },
      },
      {
        heading: "Personal pronoun declension",
        table: {
          headers: ["Nominative", "Accusative", "Dative"],
          rows: [
            ["ich", "mich", "mir"],
            ["du", "dich", "dir"],
            ["er / sie / es", "ihn / sie / es", "ihm / ihr / ihm"],
            ["wir", "uns", "uns"],
            ["ihr", "euch", "euch"],
            ["sie / Sie", "sie / Sie", "ihnen / Ihnen"],
          ],
        },
      },
      {
        heading: "Verbs that always take the dative",
        note: "**helfen, danken, gefallen, gehören, folgen, antworten, glauben, gratulieren, schmecken, passen** — these never take an accusative object, even though they feel like normal transitive verbs in English.",
        connectors: [
          {
            word: "helfen (to help)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Kannst du **mir** (DAT) helfen?", en: "Can you help me?" },
              { de: "Ich helfe **meinem Bruder** (DAT) bei den Hausaufgaben.", en: "I'm helping my brother with his homework." },
              { de: "Die Lehrerin hilft **den Schülern** (DAT).", en: "The teacher helps the students." },
              { de: "Hilfst du **mir** (DAT) bitte kurz?", en: "Can you help me for a second, please?" },
            ],
          },
          {
            word: "danken (to thank)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Ich danke **dir** (DAT) für die Hilfe.", en: "I thank you for the help." },
              { de: "Er dankte **seinem Chef** (DAT) für das Lob.", en: "He thanked his boss for the praise." },
              { de: "Wir danken **Ihnen** (DAT) herzlich.", en: "We thank you warmly." },
              { de: "Sie dankte **ihren Eltern** (DAT) für alles.", en: "She thanked her parents for everything." },
            ],
          },
          {
            word: "gefallen (to please / be liked)",
            usage: "Case: Dative only — the German sentence is built backward from English (\"the gift pleases her\", not \"she likes the gift\").",
            examples: [
              { de: "Das Geschenk gefällt **ihr** (DAT) sehr.", en: "She likes the gift a lot." },
              { de: "Gefällt **dir** (DAT) der Film?", en: "Do you like the movie?" },
              { de: "Die Stadt gefällt **uns** (DAT) gut.", en: "We like the city a lot." },
              { de: "Das neue Kleid gefällt **meiner Mutter** (DAT) nicht.", en: "My mother doesn't like the new dress." },
            ],
          },
          {
            word: "gehören (to belong to)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Das Auto gehört **meinem Vater** (DAT).", en: "The car belongs to my father." },
              { de: "Wem gehört dieser Hund? Er gehört **mir** (DAT).", en: "Whose dog is this? It's mine." },
              { de: "Die Firma gehört **zwei Brüdern** (DAT).", en: "The company belongs to two brothers." },
              { de: "Das Haus gehört **meiner Großmutter** (DAT).", en: "The house belongs to my grandmother." },
            ],
          },
          {
            word: "folgen (to follow)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Der Hund folgt **seinem Herrn** (DAT).", en: "The dog follows its owner." },
              { de: "Bitte folgen Sie **mir** (DAT).", en: "Please follow me." },
              { de: "Sie folgte **dem Weg** (DAT) durch den Wald.", en: "She followed the path through the forest." },
              { de: "Viele Fans folgen **dem Star** (DAT) im Internet.", en: "Many fans follow the star online." },
            ],
          },
          {
            word: "antworten (to answer)",
            usage: "Case: Dative only (the person answered is dative; the thing answered — \"auf eine Frage\" — takes a preposition instead).",
            examples: [
              { de: "Antworte **mir** (DAT) bitte schnell.", en: "Please answer me quickly." },
              { de: "Er antwortete **seiner Kollegin** (DAT) sofort.", en: "He answered his colleague right away." },
              { de: "Ich antworte **dir** (DAT) morgen.", en: "I'll answer you tomorrow." },
              { de: "Warum antwortest du **ihm** (DAT) nicht?", en: "Why aren't you answering him?" },
            ],
          },
          {
            word: "glauben (to believe)",
            usage: "Case: Dative for a person (\"ich glaube dir\"); accusative only shows up with \"das/etwas\" (\"ich glaube das nicht\").",
            examples: [
              { de: "Ich glaube **dir** (DAT).", en: "I believe you." },
              { de: "Niemand glaubt **ihm** (DAT).", en: "Nobody believes him." },
              { de: "Glaubst du **mir** (DAT) jetzt?", en: "Do you believe me now?" },
              { de: "Sie glaubte **ihren Freunden** (DAT) nicht.", en: "She didn't believe her friends." },
            ],
          },
          {
            word: "gratulieren (to congratulate)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Ich gratuliere **dir** (DAT) zum Geburtstag.", en: "I congratulate you on your birthday." },
              { de: "Wir gratulieren **dem Brautpaar** (DAT).", en: "We congratulate the bride and groom." },
              { de: "Er gratulierte **seiner Schwester** (DAT) zur bestandenen Prüfung.", en: "He congratulated his sister on passing the exam." },
              { de: "Gratuliere **ihm** (DAT) von mir!", en: "Congratulate him for me!" },
            ],
          },
          {
            word: "schmecken (to taste good to)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Das Essen schmeckt **mir** (DAT) sehr gut.", en: "The food tastes very good to me." },
              { de: "Schmeckt **dir** (DAT) der Kuchen?", en: "Do you like the taste of the cake?" },
              { de: "Der Kaffee schmeckt **ihm** (DAT) zu bitter.", en: "The coffee tastes too bitter to him." },
              { de: "Die Suppe schmeckt **den Kindern** (DAT) nicht.", en: "The soup doesn't taste good to the children." },
            ],
          },
          {
            word: "passen (to fit / suit)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Die Jacke passt **mir** (DAT) perfekt.", en: "The jacket fits me perfectly." },
              { de: "Passt **dir** (DAT) der Termin am Montag?", en: "Does the appointment on Monday work for you?" },
              { de: "Die Schuhe passen **ihr** (DAT) nicht.", en: "The shoes don't fit her." },
              { de: "Das passt **uns** (DAT) gut.", en: "That works well for us." },
            ],
          },
        ],
      },
      {
        heading: "Word order with two objects",
        note: "Two nouns → **Dative before Accusative**. One pronoun → the pronoun jumps in front of the noun. Two pronouns → **Accusative before Dative**. The four patterns below reuse the same four base sentences so you can compare them directly.",
        connectors: [
          {
            word: "Two nouns → Dative before Accusative",
            usage: "The default, neutral word order whenever both objects are nouns.",
            examples: [
              { de: "Ich schenke **meiner Mutter** (DAT) **einen Blumenstrauß** (AKK).", en: "I'm giving my mother a bouquet." },
              { de: "Er zeigt **dem Kunden** (DAT) **das neue Modell** (AKK).", en: "He shows the customer the new model." },
              { de: "Wir schicken **unseren Freunden** (DAT) **eine Einladung** (AKK).", en: "We're sending our friends an invitation." },
              { de: "Sie erklärt **den Schülern** (DAT) **die Regel** (AKK).", en: "She explains the rule to the students." },
            ],
          },
          {
            word: "Dative pronoun + accusative noun → the pronoun jumps ahead",
            usage: "As soon as one object is a pronoun, it moves in front of the noun — regardless of which case it is.",
            examples: [
              { de: "Ich schenke **ihr** (DAT) einen Blumenstrauß (AKK).", en: "I'm giving her a bouquet." },
              { de: "Er zeigt **ihm** (DAT) das neue Modell (AKK).", en: "He shows him the new model." },
              { de: "Wir schicken **ihnen** (DAT) eine Einladung (AKK).", en: "We're sending them an invitation." },
              { de: "Sie erklärt **ihnen** (DAT) die Regel (AKK).", en: "She explains the rule to them." },
            ],
          },
          {
            word: "Accusative pronoun + dative noun → the pronoun still jumps ahead",
            usage: "Same rule, other direction: the accusative pronoun moves in front of the dative noun.",
            examples: [
              { de: "Ich schenke **ihn** (AKK) meiner Mutter (DAT).", en: "I'm giving it to my mother." },
              { de: "Er zeigt **es** (AKK) dem Kunden (DAT).", en: "He shows it to the customer." },
              { de: "Wir schicken **sie** (AKK) unseren Freunden (DAT).", en: "We're sending it to our friends." },
              { de: "Sie erklärt **sie** (AKK) den Schülern (DAT).", en: "She explains it to the students." },
            ],
          },
          {
            word: "Two pronouns → Accusative before Dative",
            usage: "The one case where the order flips: with two pronouns, accusative always comes first.",
            examples: [
              { de: "Ich schenke **ihn** (AKK) **ihr** (DAT).", en: "I'm giving it to her." },
              { de: "Er zeigt **es** (AKK) **ihm** (DAT).", en: "He shows it to him." },
              { de: "Wir schicken **sie** (AKK) **ihnen** (DAT).", en: "We're sending it to them." },
              { de: "Sie erklärt **sie** (AKK) **ihnen** (DAT).", en: "She explains it to them." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "tenses",
    level: "a2",
    icon: "⏳",
    title: "Present & Past (Präsens, Perfekt, Präteritum)",
    subtitle: "How to actually build a sentence in each tense — forms, auxiliary choice, and word order. (Plusquamperfekt and Futur I are waiting for you at B1.)",
    sections: [
      {
        heading: "Step 1 — Learn these three verbs first",
        note: "**sein, haben, werden** are high-frequency verbs you'll need constantly. Perfekt is built from haben/sein below — and werden becomes essential again once you reach Futur I at B1. Memorize this table before anything else — it pays off immediately.",
        table: {
          headers: ["Pronoun", "sein (to be)", "haben (to have)", "werden (to become / will)"],
          rows: [
            ["ich", "bin", "habe", "werde"],
            ["du", "bist", "hast", "wirst"],
            ["er / sie / es", "ist", "hat", "wird"],
            ["wir", "sind", "haben", "werden"],
            ["ihr", "seid", "habt", "werdet"],
            ["sie / Sie", "sind", "haben", "werden"],
          ],
        },
      },
      {
        heading: "Präsens (Present)",
        note: "Regular endings: **-e, -st, -t, -en, -t, -en**. The verb always sits in **position 2** of a main clause — if something else starts the sentence, the subject moves after the verb.",
        connectors: [
          {
            word: "Regular verb conjugation",
            usage: "Most verbs just add -e, -st, -t, -en, -t, -en to the stem.",
            examples: [
              { de: "Ich lerne jeden Tag Deutsch.", en: "I learn German every day." },
              { de: "Du lernst sehr fleißig.", en: "You study very diligently." },
              { de: "Wir lernen zusammen für die Prüfung.", en: "We're studying together for the exam." },
              { de: "Sie lernen eine neue Sprache.", en: "They are learning a new language." },
            ],
          },
          {
            word: "Stem-vowel change (e → i, e → ie)",
            usage: "A handful of common verbs change their stem vowel only in du/er/sie/es.",
            examples: [
              { de: "Du sprichst sehr gut Deutsch.", en: "You speak German very well. (e → i)" },
              { de: "Er isst jeden Morgen ein Brötchen.", en: "He eats a roll every morning. (e → i)" },
              { de: "Sie liest jeden Abend ein Buch.", en: "She reads a book every evening. (e → ie)" },
              { de: "Siehst du den Vogel dort?", en: "Do you see the bird there? (e → ie)" },
            ],
          },
          {
            word: "Verb-second word order (inversion)",
            usage: "When something other than the subject opens the sentence, the verb still comes second and the subject moves after it.",
            examples: [
              { de: "Jeden Tag lerne ich Deutsch.", en: "Every day, I learn German." },
              { de: "Morgen fährt er nach Berlin.", en: "Tomorrow he's driving to Berlin." },
              { de: "Zum Glück hat sie Zeit.", en: "Luckily, she has time." },
              { de: "In der Küche kocht meine Mutter.", en: "In the kitchen, my mother is cooking." },
            ],
          },
          {
            word: "Present tense for the near future",
            usage: "With a time word, the present tense is the everyday way to talk about planned future events.",
            examples: [
              { de: "Er fährt morgen nach Berlin.", en: "He's driving to Berlin tomorrow." },
              { de: "Wir treffen uns nächste Woche.", en: "We're meeting next week." },
              { de: "Ich rufe dich später an.", en: "I'll call you later." },
              { de: "Sie kommt gleich zurück.", en: "She'll be right back." },
            ],
          },
        ],
      },
      {
        heading: "Perfekt (Conversational past)",
        note: "**haben** or **sein** + Partizip II, with the participle pushed to the end. Use **sein** for motion/change-of-state verbs (gehen, fahren, kommen, aufstehen…); **haben** for almost everything else.",
        connectors: [
          {
            word: "haben-verbs (most verbs)",
            usage: "The default auxiliary for anything that isn't motion or a change of state.",
            examples: [
              { de: "Ich habe gestern einen Film gesehen.", en: "I watched a movie yesterday." },
              { de: "Hast du schon gegessen?", en: "Have you eaten yet?" },
              { de: "Wir haben lange gewartet.", en: "We waited a long time." },
              { de: "Sie hat das Buch gelesen.", en: "She read the book." },
            ],
          },
          {
            word: "sein-verbs (motion / change of state)",
            usage: "gehen, fahren, kommen, aufstehen, werden, wachsen, and similar verbs take sein instead of haben.",
            examples: [
              { de: "Wir sind letztes Jahr nach Italien gefahren.", en: "We went to Italy last year." },
              { de: "Er ist um acht Uhr aufgestanden.", en: "He got up at eight o'clock." },
              { de: "Sie ist schnell gewachsen.", en: "She grew quickly." },
              { de: "Ich bin gestern spät angekommen.", en: "I arrived late yesterday." },
            ],
          },
          {
            word: "Separable verbs (ge- goes in the middle)",
            usage: "The participle's ge- is inserted between the detached prefix and the verb stem.",
            examples: [
              { de: "Er ist um acht Uhr aufgestanden.", en: "He got up at eight o'clock. (auf-ge-standen)" },
              { de: "Ich habe das Licht ausgemacht.", en: "I turned off the light. (aus-ge-macht)" },
              { de: "Sie hat ihre Tasche eingepackt.", en: "She packed her bag. (ein-ge-packt)" },
              { de: "Wir haben den Fernseher angemacht.", en: "We turned on the TV. (an-ge-macht)" },
            ],
          },
          {
            word: "Questions and negation",
            usage: "The auxiliary moves to position 1 for a question; nicht usually sits right before the participle.",
            examples: [
              { de: "Hast du das Buch gelesen?", en: "Have you read the book?" },
              { de: "Ich habe das Buch nicht gelesen.", en: "I haven't read the book." },
              { de: "Ist er schon angekommen?", en: "Has he arrived yet?" },
              { de: "Wir sind nicht ins Kino gegangen.", en: "We didn't go to the cinema." },
            ],
          },
        ],
      },
      {
        heading: "Präteritum (Narrative past) — sein, haben & modal verbs",
        note: "In speech, the Präteritum is mainly used for **sein, haben**, and modal verbs — \"ich war\"/\"ich hatte\" is far more natural than the Perfekt here, even in casual conversation. (The full Präteritum of regular/irregular verbs, used in written narration, is a B1 topic.)",
        connectors: [
          {
            word: "sein & haben",
            usage: "Used in the Präteritum even in casual speech — \"ich war\"/\"ich hatte\" is far more natural than the Perfekt here.",
            examples: [
              { de: "Ich war gestern im Kino.", en: "I was at the cinema yesterday." },
              { de: "Wir hatten keine Zeit.", en: "We didn't have time." },
              { de: "Er war sehr müde.", en: "He was very tired." },
              { de: "Sie hatten viel Glück.", en: "They had a lot of luck." },
            ],
          },
          {
            word: "Modal verbs",
            usage: "Like sein/haben, modal verbs almost always appear in the Präteritum in spoken German too.",
            examples: [
              { de: "Sie konnte nicht kommen.", en: "She couldn't come." },
              { de: "Ich musste gestern arbeiten.", en: "I had to work yesterday." },
              { de: "Wir wollten ins Kino gehen.", en: "We wanted to go to the cinema." },
              { de: "Er durfte als Kind nicht fernsehen.", en: "He wasn't allowed to watch TV as a child." },
            ],
          },
        ],
      },
      {
        heading: "Word order cheat sheet: TeKaMoLo",
        note: "When a sentence stacks several extra details, order them **Te**mporal → **Ka**usal → **Mo**dal → **Lo**kal (time → reason → manner → place).",
        examples: [
          { de: "Ich fahre morgen (Zeit) mit dem Auto (Art) nach Berlin (Ort).", en: "I'm driving to Berlin by car tomorrow." },
          { de: "Wir treffen uns heute (Zeit) wegen der Prüfung (Grund) in der Bibliothek (Ort).", en: "We're meeting today in the library because of the exam." },
          { de: "Er geht heute (Zeit) wegen der Erkältung (Grund) nicht zur Arbeit (Ort).", en: "He's not going to work today because of a cold." },
          { de: "Wir fahren im Sommer (Zeit) mit dem Fahrrad (Art) zum See (Ort).", en: "We're cycling to the lake in summer." },
        ],
      },
      {
        heading: "Partizip II formation patterns",
        note: "**ge-** is the default participle marker — but three situations always skip it: an already-inseparable prefix, an -ieren ending, and (as you saw above) a separable verb tucks ge- into the middle instead of the front.",
        table: {
          headers: ["Pattern", "Infinitive", "Partizip II", "Meaning"],
          rows: [
            ["Regular (weak): ge- + stem + -t", "machen", "gemacht", "made / done"],
            ["Regular (weak): ge- + stem + -t", "spielen", "gespielt", "played"],
            ["Irregular (strong): ge- + changed stem + -en", "sehen", "gesehen", "seen"],
            ["Irregular (strong): ge- + changed stem + -en", "nehmen", "genommen", "taken"],
            ["Separable verb: prefix + ge- + stem", "aufstehen", "aufgestanden", "got up"],
            ["Inseparable prefix (be-, ver-, ent-, er-, ge-, zer-, miss-): no ge-", "verstehen", "verstanden", "understood"],
            ["Verbs ending in -ieren: no ge-, just -t", "studieren", "studiert", "studied"],
          ],
        },
      },
      {
        heading: "Signal words — how to spot the right tense",
        note: "Native speakers often decide the tense before they even think about grammar, just from one clue word in the sentence. Train yourself to notice these.",
        table: {
          headers: ["Tense", "Common signal words"],
          rows: [
            ["Präsens", "jeden Tag, immer, oft, meistens, normalerweise, heute, jetzt, gerade"],
            ["Perfekt / Präteritum (sein, haben, modal verbs)", "gestern, letzte Woche, letztes Jahr, vor zwei Tagen, früher, als, einmal"],
          ],
        },
      },
      {
        heading: "Quick decision guide — which tense do I use?",
        note: "When in doubt, work through this table top to bottom — it covers the overwhelming majority of everyday situations at this level. (Plusquamperfekt and Futur I join this table at B1.)",
        table: {
          headers: ["You want to say…", "Use this tense"],
          rows: [
            ["A routine, habit, fact, or near-future plan", "Präsens"],
            ["A finished action — telling a friend what happened", "Perfekt (the spoken-German default)"],
            ["'I was...' / 'I had...' / 'I could/had to...'", "Präteritum of sein, haben, or a modal verb"],
          ],
        },
      },
      {
        heading: "Präteritum (Simple Past) — Regular weak verbs",
        note: "Regular weak verbs form the Präteritum by adding **-te, -test, -ten, -tet** to the verb stem. These are the same roots you see in Perfekt (gelern-t, gekauf-t), just conjugated differently. This is how narrative texts in German tell stories and historical events.",
        table: {
          headers: ["Pronoun", "lernen", "kaufen", "spielen", "arbeiten"],
          rows: [
            ["ich", "lern**te**", "kauf**te**", "spiel**te**", "arbeit**ete**"],
            ["du", "lern**test**", "kauf**test**", "spiel**test**", "arbeit**etest**"],
            ["er / sie / es", "lern**te**", "kauf**te**", "spiel**te**", "arbeit**ete**"],
            ["wir", "lern**ten**", "kauf**ten**", "spiel**ten**", "arbeit**eten**"],
            ["ihr", "lern**tet**", "kauf**tet**", "spiel**tet**", "arbeit**etet**"],
            ["sie / Sie", "lern**ten**", "kauf**ten**", "spiel**ten**", "arbeit**eten**"],
          ],
        },
      },
      {
        heading: "Essential regular weak verbs in Präteritum",
        note: "These 12 verbs appear constantly in narratives, news articles, and books. Learning their stems now unlocks your ability to recognize German stories.",
        table: {
          headers: ["Infinitive", "Präteritum (ich)", "English", "Example"],
          rows: [
            ["kaufen", "kaufte", "bought", "Sie kaufte ein neues Auto."],
            ["spielen", "spielte", "played", "Wir spielten im Park."],
            ["arbeiten", "arbeitete", "worked", "Er arbeitete lange Stunden."],
            ["warten", "wartete", "waited", "Ich wartete auf den Bus."],
            ["machen", "machte", "made / did", "Sie machte das sehr gut."],
            ["fragen", "fragte", "asked", "Er fragte nach dem Weg."],
            ["zeigen", "zeigte", "showed", "Ich zeigte ihm das Bild."],
            ["suchen", "suchte", "searched / looked for", "Wir suchten überall."],
            ["brauchen", "brauchte", "needed", "Du brauchtest Hilfe."],
            ["kochen", "kochte", "cooked", "Meine Mutter kochte das Abendessen."],
            ["danken", "dankte", "thanked", "Sie dankte mir sehr."],
            ["zählen", "zählte", "counted", "Das Kind zählte bis zehn."],
          ],
        },
      },
      {
        heading: "Präteritum (Simple Past) — Irregular strong verbs",
        note: "Irregular verbs change their stem vowel and use **-∅, -st, -∅, -en, -t, -en** endings (no -te-, just the base ending). These are the backbone of German narrative — every story has these.",
        table: {
          headers: ["Infinitive", "Stem vowel change", "ich/er", "du", "wir/sie", "Example"],
          rows: [
            ["gehen", "e → i", "ging", "gingst", "gingen", "Ich ging nach Hause."],
            ["sehen", "e → a", "sah", "sahst", "sahen", "Wir sahen den Film."],
            ["nehmen", "e → a", "nahm", "nahmst", "nahmen", "Er nahm das Buch."],
            ["sprechen", "e → a", "sprach", "sprachst", "sprachen", "Sie sprachen Deutsch."],
            ["essen", "e → a", "aß", "aßt", "aßen", "Wir aßen Brot."],
            ["lesen", "e → a", "las", "last", "lasen", "Ich las die Zeitung."],
            ["fahren", "a → u", "fuhr", "fuhrst", "fuhren", "Sie fuhr nach Berlin."],
            ["tragen", "a → u", "trug", "trugst", "trugen", "Er trug einen Hut."],
            ["fallen", "a → ie", "fiel", "fielst", "fielen", "Das Bild fiel herunter."],
            ["schlafen", "a → ie", "schlief", "schliefst", "schliefen", "Ich schlief gut."],
            ["laufen", "au → ie", "lief", "liefst", "liefen", "Wir liefen schnell."],
            ["rufen", "u → ie", "rief", "riefst", "riefen", "Sie rief um Hilfe."],
            ["finden", "i → a", "fand", "fandst", "fanden", "Wir fanden die Lösung."],
            ["trinken", "i → a", "trank", "trankst", "tranken", "Er trank Kaffee."],
            ["singen", "i → a", "sang", "sangst", "sangen", "Sie sang ein Lied."],
          ],
        },
      },
      {
        heading: "Perfekt vs. Präteritum — when and where you encounter each",
        note: "Both are 'past tense,' but Perfekt lives in conversation and speech; Präteritum lives in books and formal writing. Understanding this distinction is essential for A2 reading comprehension.",
        connectors: [
          {
            word: "Perfekt — The spoken past",
            usage: "In face-to-face conversation, German speakers say 'Ich habe gegessen' (I've eaten / I ate), never the Präteritum of regular verbs. Perfekt is what you hear in cafés, in phone conversations, in friendly emails.",
            examples: [
              { de: "Hast du schon gegessen?", en: "Have you eaten yet?" },
              { de: "Ja, ich habe gerade Mittagessen gehabt.", en: "Yes, I just ate lunch." },
              { de: "Wir haben einen Film gesehen.", en: "We watched a movie." },
              { de: "Wie war dein Tag? — Ich habe viel gelernt.", en: "How was your day? — I learned a lot." },
            ],
          },
          {
            word: "Präteritum — The written past (narratives, news, literature)",
            usage: "In newspapers, novels, fairy tales, and formal historical writing, German uses Präteritum for regular verbs. 'Es war einmal...' (Once upon a time) opens every German fairy tale in Präteritum, never Perfekt.",
            examples: [
              { de: "Es war einmal ein König und eine Königin.", en: "Once upon a time there was a king and a queen." },
              { de: "Sie lebten in einem großen Schloss.", en: "They lived in a big castle." },
              { de: "Der König zeigte seinem Sohn das Land.", en: "The king showed his son the land." },
              { de: "In der Zeitung las ich, dass es gestern regnete.", en: "I read in the news that it rained yesterday." },
            ],
          },
          {
            word: "Special exception: sein, haben, modals always use Präteritum in speech",
            usage: "These are so frequent that even Germans say 'Ich war...' and 'Ich hatte...' in conversation, never Perfekt. But regular verbs? Only Perfekt in speech.",
            examples: [
              { de: "Ich war gestern im Kino.", en: "I was at the cinema yesterday. (spoken)" },
              { de: "Wir hatten keine Zeit.", en: "We didn't have time. (spoken)" },
              { de: "Ich konnte nicht kommen.", en: "I couldn't come. (spoken)" },
              { de: "Aber: Ich habe ein Buch gelesen. (spoken, NOT 'Ich las')", en: "I read a book. (Never 'I read' in Präteritum in speech)" },
            ],
          },
        ],
      },
      {
        heading: "Where you encounter Präteritum — recognition strategy",
        note: "To build confidence in A2 reading, learn to spot Präteritum in context. These are the places where native German writers use it — recognizing these patterns will unlock your reading comprehension.",
        connectors: [
          {
            word: "Fairy tales and folklore",
            usage: "Every German fairy tale starts with 'Es war einmal...' and stays in Präteritum throughout. This is your first real narrative German.",
            examples: [
              { de: "Rotkäppchen ging durch den Wald. Sie trug einen roten Hut und einen Korb mit Essen für ihre Großmutter.", en: "Little Red Riding Hood walked through the forest. She wore a red hat and carried a basket of food for her grandmother." },
              { de: "Ein Wolf kam aus den Büschen. 'Wohin gehst du?' fragte er.", en: "A wolf came out of the bushes. 'Where are you going?' he asked." },
            ],
          },
          {
            word: "Newspaper articles and historical events",
            usage: "News is always Präteritum — 'Gestern geschah... Die Polizei fand...' This is where you encounter real narrative German outside textbooks.",
            examples: [
              { de: "Gestern Morgen kam es zu einem Unfall auf der Autobahn. Drei Autos waren beteiligt. Niemand wurde schwer verletzt.", en: "Yesterday morning there was an accident on the highway. Three cars were involved. Nobody was seriously injured." },
              { de: "Der Präsident besuchte das Land und sprach vor dem Parlament.", en: "The president visited the country and spoke before parliament." },
            ],
          },
          {
            word: "Novels and longer fictional narratives",
            usage: "Any book or lengthy story — mystery, romance, adventure — will be in Präteritum. Learning to read this fluently separates A2 from true intermediate German.",
            examples: [
              { de: "Sie saß am Fenster und las ein Buch. Plötzlich hörte sie einen Schrei. Sie sprang auf und lief zur Tür.", en: "She sat by the window reading a book. Suddenly she heard a scream. She jumped up and ran to the door." },
            ],
          },
        ],
      },
      {
        heading: "A2 Reading practice: Rotkäppchen excerpt",
        note: "This fairy tale excerpt introduces you to Präteritum in authentic context. Read through, then answer the questions.",
        examples: [
          { de: "**Rotkäppchen**\n\nEs war einmal ein kleines Mädchen. Alle nannten es Rotkäppchen, weil es immer ein rotes Käppchen trug. Eines Tages sagte die Mutter: 'Rotkäppchen, deine Großmutter ist krank. Nimm diesen Kuchen und geh zu ihr. Essen Sie beide zusammen.' Das Mädchen machte sich sofort auf den Weg. Es ging durch den dunklen Wald. Unterwegs traf es einen großen, bösen Wolf. 'Wohin gehst du?' fragte der Wolf. 'Ich gehe zu meiner Großmutter,' antwortete Rotkäppchen. 'Sie wohnt im Haus am Ende des Waldes.' Der Wolf lief schneller, kam zuerst bei der Großmutter an, aß sie auf und versteckte sich im Bett. Dann kam Rotkäppchen an und sagte: 'Großmutter, warum hast du so große Augen?' Der Wolf sprang aus dem Bett...", en: "**Little Red Riding Hood**\n\nOnce upon a time there was a little girl. Everyone called her Little Red Riding Hood because she always wore a red cap. One day her mother said: 'Little Red Riding Hood, your grandmother is sick. Take this cake and go to her. You'll eat together.' The girl set off immediately. She walked through the dark forest. Along the way, she met a big, evil wolf. 'Where are you going?' asked the wolf. 'I'm going to my grandmother,' answered Little Red Riding Hood. 'She lives in the house at the end of the forest.' The wolf ran faster, arrived at the grandmother's first, ate her and hid in the bed. Then Little Red Riding Hood arrived and said: 'Grandmother, why do you have such big eyes?' The wolf jumped out of the bed..." },
        ],
      },
      {
        heading: "Recognition patterns — spotting Präteritum verbs",
        note: "In reading, you won't have time to conjugate. Train your eye to recognize these patterns instantly — by the ending, by the stem change, by context clues.",
        connectors: [
          {
            word: "Weak verb pattern: -te endings",
            usage: "Weak verbs always end in -te, -test, -ten, -tet. If you see 'mach**te**,' 'lern**te**,' 'kauf**test**' — it's Präteritum, guaranteed.",
            examples: [
              { de: "Sie machte das Fenster auf.", en: "She opened the window." },
              { de: "Wir lernten neue Wörter.", en: "We learned new words." },
              { de: "Du fragtest eine gute Frage.", en: "You asked a good question." },
            ],
          },
          {
            word: "Strong verb pattern: vowel change + no -te",
            usage: "Strong verbs change their stem vowel and end without -te. 'He **s**aw,' 'she **w**ent,' 'they **d**rank' — these look different from their infinitive.",
            examples: [
              { de: "Wir **s**ahen einen Film.", en: "We s**aw** a movie." },
              { de: "Sie **g**ing nach Hause.", en: "She **w**ent home." },
              { de: "Er **t**rank Kaffee.", en: "He **d**rank coffee." },
            ],
          },
          {
            word: "Context clue: Time adverbs",
            usage: "When you see 'gestern' (yesterday), 'früher' (earlier), 'einmal' (once), 'vor zwei Wochen' (two weeks ago), the whole passage is probably in Präteritum.",
            examples: [
              { de: "**Früher** ging ich zur Schule. Ich lernte viel.", en: "**Previously** I went to school. I learned a lot." },
              { de: "**Gestern** war es heiß. Ich kaufte ein Eis.", en: "**Yesterday** it was hot. I bought an ice cream." },
            ],
          },
        ],
      },
      {
        heading: "Lightning drill — rapid recognition",
        note: "These 10 quick questions build confidence. Can you spot the Präteritum verbs and name their infinitive? This is exam-style preparation.",
        examples: [
          { de: "1. Sie **spielte** Tennis. → spielen (Infinitive)", en: "1. She played tennis. → spielen (Infinitive)" },
          { de: "2. Er **sah** einen Film. → sehen", en: "2. He saw a movie. → sehen" },
          { de: "3. Wir **fuhren** nach Berlin. → fahren", en: "3. We drove to Berlin. → fahren" },
          { de: "4. Sie **fragten** eine Frage. → fragen", en: "4. They asked a question. → fragen" },
          { de: "5. Ich **las** ein Buch. → lesen", en: "5. I read a book. → lesen" },
          { de: "6. Du **schriebst** einen Brief. → schreiben", en: "6. You wrote a letter. → schreiben" },
          { de: "7. Er **aß** einen Apfel. → essen", en: "7. He ate an apple. → essen" },
          { de: "8. Wir **liefen** schnell. → laufen", en: "8. We ran fast. → laufen" },
          { de: "9. Sie **schliefen** lange. → schlafen", en: "9. They slept long. → schlafen" },
          { de: "10. Es **regnete** die ganze Nacht. → regnen", en: "10. It rained all night. → regnen" },
        ],
      },
    ],
  },
  {
    id: "indefinite-pronouns",
    level: "a2",
    icon: "🧩",
    title: "Indefinitpronomen — Indefinite Pronouns",
    subtitle: "Stand-in words for people, things, and amounts — used when who/what/how many isn't known or doesn't need to be named.",
    sections: [
      {
        heading: "What are Indefinitpronomen? (Lernziele)",
        note: "**Lernziele:** explain what Indefinitpronomen are, and use them confidently in everyday German. Indefinitpronomen replace a noun when the person, thing, or its quantity is either unknown or not specifically stated. There are three groups: pronouns only for **things** (etwas, nichts), pronouns only for **people** (man, jemand, niemand), and pronouns for **both people and things** (alle, jede, einige, manche, ein, kein).",
        examples: [
          { de: "Alle Menschen können atmen.", en: "All people can breathe." },
          { de: "Niemand kann fliegen.", en: "Nobody can fly." },
          { de: "Etwas ist doch nicht in Ordnung.", en: "Something really isn't right." },
          { de: "Jemand wird schon kommen.", en: "Somebody will surely come." },
        ],
      },
      {
        heading: "Only for things — etwas and nichts",
        note: "**etwas** (something) and **nichts** (nothing) stand in for a thing that isn't named. Neither one is ever declined — the same form is used in every case (nominative, accusative, dative).",
        connectors: [
          {
            word: "etwas (something)",
            usage: "Very common. Use it whenever you mean an unspecified thing.",
            examples: [
              { de: "Ich habe etwas für dich mitgebracht.", en: "I've brought something for you." },
              { de: "Kannst du etwas einkaufen gehen?", en: "Can you go buy something?" },
              { de: "Hast du etwas von Hemingway gelesen?", en: "Have you read anything by Hemingway?" },
              { de: "Etwas stimmt hier nicht.", en: "Something's not right here." },
            ],
          },
          {
            word: "nichts (nothing)",
            usage: "Very common. The negation of etwas — just as unchanging, and used the same way in every case.",
            examples: [
              { de: "Ich habe nichts mehr da.", en: "I don't have anything left." },
              { de: "Es gab viele Angebote, aber wir haben nichts gekauft.", en: "There were many deals, but we bought nothing." },
              { de: "Nein, ich habe nichts von ihm gehört.", en: "No, I haven't heard anything from him." },
              { de: "Der Arzt hat nichts gefunden.", en: "The doctor didn't find anything." },
            ],
          },
        ],
      },
      {
        heading: "Only for people — man, jemand, niemand",
        note: "These pronouns stand for people and are only used in the singular. **man** is the impersonal 'one/people/you' for talking about people in general. **jemand** (somebody) names one unspecified person; **niemand** (nobody) is its negation. Adding **irgend-** (irgendjemand, irgendetwas) stresses that the person or thing is completely unspecified.",
        connectors: [
          {
            word: "man (one / people / you — impersonal)",
            usage: "Extremely common for generalizations, rules, and instructions. Only exists in the nominative — the accusative is 'einen' and the dative is 'einem'.",
            examples: [
              { de: "In Deutschland isst man gerne Brot.", en: "In Germany, people like to eat bread." },
              { de: "Man kann nie wissen.", en: "You can never know." },
              { de: "Hier darf man nicht rauchen.", en: "You're not allowed to smoke here." },
              { de: "Das ärgert einen wirklich.", en: "That really annoys you (one)." },
            ],
          },
          {
            word: "jemand (somebody)",
            usage: "Common. Names one unspecified person. Adding irgend- (irgendjemand) emphasizes that it could be absolutely anyone.",
            examples: [
              { de: "Kann mir jemand helfen?", en: "Can somebody help me?" },
              { de: "Es hat jemand an der Tür geklopft.", en: "Somebody knocked at the door." },
              { de: "Ich glaube, ich habe jemanden gehört.", en: "I think I heard somebody." },
              { de: "Hat irgendjemand meinen Schlüssel gesehen?", en: "Has anybody at all seen my key?" },
            ],
          },
          {
            word: "niemand (nobody)",
            usage: "Common. The negation of jemand. Also takes an optional -em/-en ending in the dative/accusative.",
            examples: [
              { de: "Niemand kann fliegen.", en: "Nobody can fly." },
              { de: "Er hat gewartet, aber niemand ist gekommen.", en: "He waited, but nobody came." },
              { de: "Ich kenne hier niemanden.", en: "I don't know anybody here." },
              { de: "Sie hat mit niemandem gesprochen.", en: "She didn't speak with anybody." },
            ],
          },
        ],
      },
      {
        heading: "Declension — man, jemand, niemand",
        table: {
          headers: ["Pronoun", "Nominativ", "Dativ", "Akkusativ"],
          rows: [
            ["man", "man", "einem", "einen"],
            ["jemand", "jemand", "jemand(em)", "jemand(en)"],
            ["niemand", "niemand", "niemand(em)", "niemand(en)"],
          ],
        },
      },
      {
        heading: "jeder and manche (singular) — declined like 'der'",
        note: "**jeder** (every/each) and **manche** (some) agree with the noun they replace, in gender and case — they decline exactly like the definite article der/die/das.",
        connectors: [
          {
            word: "jeder (every / each one)",
            usage: "Common. Refers to each individual member of a group, one by one.",
            examples: [
              { de: "Jeder Mensch hat seine eigene Geschichte.", en: "Every person has their own story." },
              { de: "Ich habe mit jedem im Team gesprochen.", en: "I've spoken with every single person on the team." },
              { de: "Jede Woche gehe ich einkaufen.", en: "Every week I go shopping." },
              { de: "Das weiß doch jedes Kind!", en: "Even every child knows that!" },
            ],
          },
          {
            word: "manche (some — singular, one unspecified item)",
            usage: "Less common in the singular than in the plural, but still heard in both speech and writing.",
            examples: [
              { de: "Manchem Schüler fällt Deutsch leicht.", en: "For some students, German comes easily." },
              { de: "Manche Fehler passieren einfach.", en: "Some mistakes just happen." },
              { de: "Mit mancher Ausrede komme ich einfach nicht durch.", en: "Some excuses just don't work for me." },
              { de: "Manches Problem löst sich von selbst.", en: "Some problems solve themselves." },
            ],
          },
        ],
      },
      {
        heading: "Declension — jeder and manche (singular)",
        table: {
          headers: ["Case", "Maskulin", "Feminin", "Neutrum"],
          rows: [
            ["Nominativ (jeder)", "jeder", "jede", "jedes"],
            ["Akkusativ (jeder)", "jeden", "jede", "jedes"],
            ["Dativ (jeder)", "jedem", "jeder", "jedem"],
            ["Nominativ (manche)", "mancher", "manche", "manches"],
            ["Akkusativ (manche)", "manchen", "manche", "manches"],
            ["Dativ (manche)", "manchem", "mancher", "manchem"],
          ],
        },
      },
      {
        heading: "alle, einige and manche (plural) — quantity words",
        note: "**alle** (all), **einige** (a few/several) and **manche** (some) are normally used in the plural for groups of people or things. In the singular, they only refer to things: alles (everything), einiges (a few things), manches (some things).",
        connectors: [
          {
            word: "alle (all — plural)",
            usage: "Very common. Refers to the whole group, no exceptions.",
            examples: [
              { de: "Ich denke, alle haben in dieser Stunde etwas gelernt.", en: "I think everyone learned something in this lesson." },
              { de: "Alle kommen zu meinem Geburtstag.", en: "Everyone is coming to my birthday." },
              { de: "Nach dem Diplom gebe ich allen ein Geschenk.", en: "After the diploma, I'll give everyone a gift." },
              { de: "Alle waren mit dem Ergebnis zufrieden.", en: "Everyone was happy with the result." },
            ],
          },
          {
            word: "einige (a few / several — plural)",
            usage: "Common in everyday speech — a handful, more than one or two but not 'most'.",
            examples: [
              { de: "Haben dir schon einige bestätigt, dass sie kommen?", en: "Have a few already confirmed they're coming?" },
              { de: "Ich habe einige Bücher über dieses Thema gelesen.", en: "I've read a few books on this topic." },
              { de: "Einige Kollegen waren noch im Büro.", en: "A few colleagues were still in the office." },
              { de: "Wir haben einige Probleme gelöst.", en: "We solved a few problems." },
            ],
          },
          {
            word: "manche (some, but not all — plural)",
            usage: "Common, often paired with andere (others) for contrast.",
            examples: [
              { de: "Manche wollen Pasta essen, andere bevorzugen einen Salat.", en: "Some want to eat pasta, others prefer a salad." },
              { de: "Manche Leute trinken morgens Kaffee, andere Tee.", en: "Some people drink coffee in the morning, others tea." },
              { de: "Manche Studenten lernen besser allein.", en: "Some students learn better alone." },
              { de: "Mit manchen Freunden rede ich jeden Tag.", en: "I talk with some friends every day." },
            ],
          },
        ],
      },
      {
        heading: "Declension — alle, einige, manche (plural)",
        table: {
          headers: ["Pronoun", "Nominativ", "Dativ", "Akkusativ"],
          rows: [
            ["alle", "alle", "allen", "alle"],
            ["einige", "einige", "einigen", "einige"],
            ["manche", "manche", "manchen", "manche"],
          ],
        },
      },
      {
        heading: "ein and kein — one (unspecified) / none",
        note: "**ein** stands in for 'a/an + noun' when you don't repeat the noun itself — it exists only in the singular. **kein** is its negation ('not a / no...') and, unlike ein, also has a plural form (keine = none). Both decline like the indefinite article.",
        connectors: [
          {
            word: "ein (one — unspecified)",
            usage: "Common for answering 'do you have a...?' without repeating the noun.",
            examples: [
              { de: "Hast du ein Auto? — Ja, ich habe eins.", en: "Do you have a car? — Yes, I have one." },
              { de: "Sie haben viele Bücher. Haben Sie eines gelesen?", en: "They have many books. Have you read one?" },
              { de: "Ich brauche einen Stift — hast du einen?", en: "I need a pen — do you have one?" },
              { de: "Eine von ihnen hat mir geholfen.", en: "One of them helped me." },
            ],
          },
          {
            word: "kein (no / none)",
            usage: "Common — the negation of ein. Unlike ein, kein also has a plural form (keine).",
            examples: [
              { de: "Nein, ich habe keins.", en: "No, I don't have one (none)." },
              { de: "Ich brauche einen Stift, aber ich habe keinen dabei.", en: "I need a pen, but I don't have one with me." },
              { de: "Keiner von uns wusste die Antwort.", en: "None of us knew the answer." },
              { de: "Wir haben keine Zeit mehr.", en: "We don't have any time left." },
            ],
          },
        ],
      },
      {
        heading: "Declension — ein and kein",
        table: {
          headers: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural (kein only)"],
          rows: [
            ["Nominativ", "einer / keiner", "eine / keine", "eins / keins", "— / keine"],
            ["Akkusativ", "einen / keinen", "eine / keine", "eins / keins", "— / keine"],
            ["Dativ", "einem / keinem", "einer / keiner", "einem / keinem", "— / keinen"],
          ],
        },
      },
      {
        heading: "Quick reference — which pronoun for which situation?",
        note: "Tip: alle, einige and manche are usually plural ('some things/people'), while jeder and ein/kein are singular ('each one' / 'one').",
        table: {
          headers: ["Situation", "Use"],
          rows: [
            ["Talking about people in general, impersonally", "man"],
            ["One unspecified person / no person at all", "jemand / niemand"],
            ["One unspecified thing / no thing at all", "etwas / nichts"],
            ["Each individual one, one by one", "jeder / jede / jedes"],
            ["An unspecified single item ('one') / none of it", "ein / kein"],
            ["A handful, a few (plural)", "einige"],
            ["Some, but not all (singular or plural)", "manche"],
            ["The entire group (plural)", "alle"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Im Wartezimmer",
        note: "Read this short A2-level text. It's full of Indefinitpronomen in context — notice how **man, jemand, niemand, etwas, nichts, jeder, alle, einige, manche, ein/kein** each show up naturally in everyday speech.\n\nIm Wartezimmer beim Arzt sitzen heute **einige** Leute. **Jeder** wartet geduldig auf seinen Termin. Eine Frau fragt: „Hat **jemand** eine Zeitschrift für mich? Ich habe **nichts** zum Lesen mitgebracht.“ **Niemand** antwortet sofort, aber dann sagt ein älterer Mann: „Ich habe **eine** hier — möchten Sie **eine**?“ Die Frau freut sich: „Ja, gern, danke!“\n\n**Manche** Leute im Wartezimmer sind nervös, **andere** sind ganz entspannt. **Man** merkt sofort, wer zum ersten Mal hier ist. Ein kleines Kind fragt seine Mutter: „Tut das weh?“ Die Mutter antwortet: „Nein, das tut **keinem** Kind weh, das ist ganz einfach.“\n\nNach einer Weile ruft die Arzthelferin: „Ist hier **jemand**, der schon seit einer Stunde wartet?“ **Alle** schauen sich an, aber **keiner** meldet sich. „Gut,“ sagt sie, „dann ist heute **alles** schnell gegangen.“ **Jeder** lächelt — ein guter Tag beim Arzt, das hat **nicht jeder**.",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["das Wartezimmer, -", "the waiting room"],
            ["geduldig", "patient(ly)"],
            ["die Zeitschrift, -en", "the magazine"],
            ["sich freuen", "to be glad / pleased"],
            ["sich melden", "to speak up / raise your hand"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and try to answer using the correct Indefinitpronomen, just like in the passage. Then check your answers below.",
        table: {
          headers: ["Frage", "Antwort (mit Indefinitpronomen)"],
          rows: [
            ["Was hat die Frau nicht mitgebracht?", "Sie hat nichts zum Lesen mitgebracht."],
            ["Wer antwortet der Frau zuerst?", "Niemand antwortet sofort — dann meldet sich ein älterer Mann."],
            ["Wie reagieren die Leute im Wartezimmer auf das Warten?", "Manche sind nervös, andere sind entspannt."],
            ["Tut der Arztbesuch einem Kind weh — laut der Mutter?", "Nein, das tut keinem Kind weh."],
            ["Wer meldet sich, als die Arzthelferin fragt?", "Keiner meldet sich — alle schauen sich nur an."],
          ],
        },
      },
      {
        heading: "Bonus idiom: Man kann nie wissen",
        note: "**Man kann nie wissen** (\"you/one can never know\") uses **man** to mean 'you never know what might happen' — a common everyday expression for 'better safe than sorry'.",
        examples: [
          { de: "Ich habe immer einen Schirm in der Tasche. Man kann nie wissen!", en: "I always carry an umbrella in my bag. You can never know!" },
          { de: "Nimm lieber etwas Geld mit — man kann nie wissen.", en: "Better bring some money along — you never know." },
        ],
      },
      {
        heading: "Sentence Patterns — How to Build a Sentence with Indefinite Pronouns",
        note: "These patterns show where indefinite pronouns fit into German sentences. They usually replace a noun in the accusative or nominative position. Notice how the verb agrees with the subject — not with the pronoun!",
        
        connectors: [
          {
            word: "Pattern 1: JEDER/JEDE as subject (nominative) — verb is singular",
            usage: "JEDER/JEDE means 'each one' or 'everyone.' As the subject, it makes the verb SINGULAR (like 'he/she' — not plural).",
            examples: [
              { de: "Jeder hat einen Traum. (singular verb: hat)", en: "Everyone has a dream." },
              { de: "Jede von euch kann das schaffen.", en: "Each of you can do that." },
              { de: "Jeder in der Klasse muss zum Unterricht kommen.", en: "Everyone in the class must come to class." },
            ],
          },
          {
            word: "Pattern 2: ALLE as subject (nominative) — verb is PLURAL",
            usage: "ALLE means 'everyone/all.' As the subject, it makes the verb PLURAL. Compare: Jeder kommt (singular) vs. Alle kommen (plural).",
            examples: [
              { de: "Alle wollen ins Kino gehen. (plural verb: wollen)", en: "Everyone wants to go to the cinema." },
              { de: "Alle sind bereit für das Spiel.", en: "Everyone is ready for the game." },
              { de: "Alle haben ihre Hausaufgaben gemacht.", en: "Everyone did their homework." },
            ],
          },
          {
            word: "Pattern 3: NICHTS/NIEMAND as subject — verb is singular",
            usage: "NICHTS (nothing) and NIEMAND (no one) are singular subjects. The verb is SINGULAR, just like JEDER.",
            examples: [
              { de: "Nichts ist einfach. (singular: ist)", en: "Nothing is easy." },
              { de: "Niemand weiß die Antwort.", en: "No one knows the answer." },
              { de: "Nichts hilft mir bei dieser Aufgabe.", en: "Nothing helps me with this task." },
            ],
          },
          {
            word: "Pattern 4: EINE/EINEN/EINEM in accusative or dative position",
            usage: "Use ONE/EINE when you need accusative or dative. EINEN (acc.) / EINEM (dat.). The article-like ending changes with case, but the sentence structure stays the same.",
            examples: [
              { de: "Ich sehe einen von ihnen. (accusative: einen)", en: "I see one of them." },
              { de: "Ich helfe einem von euch. (dative: einem)", en: "I'm helping one of you." },
              { de: "Das Buch gefällt einer von uns sehr.", en: "One of us really likes the book." },
            ],
          },
          {
            word: "Pattern 5: MANCHE/EINIGE with plural verbs",
            usage: "MANCHE (some) and EINIGE (some/several) are plural. The verb is PLURAL, never singular.",
            examples: [
              { de: "Manche kommen pünktlich, andere sind immer spät. (plural: kommen...sind)", en: "Some come on time, others are always late." },
              { de: "Einige haben Haustiere, aber nicht alle.", en: "Some have pets, but not everyone." },
              { de: "Manche Schüler lernen gerne, einige aber nicht.", en: "Some students like to learn, but some don't." },
            ],
          },
        ],
      },
      {
        heading: "Common Mistakes — What NOT to Do with Indefinite Pronouns",
        note: "These are the MOST COMMON errors German learners make with indefinite pronouns. Learn what's WRONG so you don't say it!",
        
        table: {
          headers: ["What learners say (WRONG)", "What's the problem?", "How to say it (CORRECT)", "Why it's correct"],
          rows: [
            [
              "❌ Alle kommt zum Unterricht.",
              "ALLE is plural, so the verb must be PLURAL (kommen), not singular (kommt).",
              "✅ Alle kommen zum Unterricht.",
              "Alle + plural verb (kommen). Think: 'they come' (plural), not 'he comes' (singular)."
            ],
            [
              "❌ Jeder haben einen Freund.",
              "JEDER is singular, so the verb must be SINGULAR (hat), not plural (haben).",
              "✅ Jeder hat einen Freund.",
              "Jeder + singular verb (hat). Think: 'he has' (singular), not 'they have' (plural)."
            ],
            [
              "❌ Ich kenne keinen von das Buch.",
              "KEINEN is accusative (following a verb), but it should agree with the NOUN. 'Von das Buch' is wrong article/case. Should be 'von dem Buch' (dative after preposition).",
              "✅ Ich kenne keinen von dem Buch.",
              "Dative after preposition 'von': 'von dem Buch'. Or: 'Ich kenne das Buch nicht' (simpler)."
            ],
            [
              "❌ Nichts sind fertig.",
              "NICHTS is singular (like 'it' or 'nothing'), so verb is singular: ist (not sind).",
              "✅ Nichts ist fertig.",
              "Nichts + singular verb (ist). Think: 'Nothing IS' (singular), not 'Nothing ARE' (plural)."
            ],
            [
              "❌ Einige person hat das gesagt.",
              "EINIGE is plural, so if you use a noun after it, the noun must be plural (Personen, not person). Or just use EINIGE without a noun: 'Einige haben das gesagt.'",
              "✅ Einige Personen haben das gesagt. OR: Einige haben das gesagt.",
              "Match plural: Einige + plural noun (Personen) + plural verb (haben)."
            ],
          ],
        },
      },
      {
        heading: "Exercise: Fill in the Blanks with Indefinite Pronouns",
        note: "PART A: Read the passage. PART B: Fill in the blanks with the correct indefinite pronoun (jeder, jede, alle, keiner, niemand, nichts, manche, etc.). Then check your answers below.",
        
        examples: [
          {
            de: "**PASSAGE: Im Klassenzimmer**\n\n(1) _______ Schüler in unserer Klasse hat ein Lieblingsfach. (2) _______ mögen Mathe, (3) _______ mögen Sprachen, und (4) _______ mögen Sport. Aber (5) _______ Schüler mag alle Fächer — das ist normal.\n\n(6) _______ von uns hat Hausaufgaben für heute. Der Lehrer sagt: (7) _______ muss die Aufgaben bis morgen abgeben. (8) _______ in der Klasse ist faul — (9) _______ arbeitet hart.\n\nMein bester Freund fragt mich: 'Hast du (10) _______ verstanden?' Ich antworte: 'Ja, ich verstehe fast (11) _______ . Aber (12) _______ fehlt mir noch — Frage Nummer 5.'",
            
            en: "EXERCISE: Read the passage about a classroom. Each blank (1-12) needs an indefinite pronoun. Write your answer. After, check the answers below."
          }
        ],
      },
      {
        heading: "Exercise Answers & Explanation",
        note: "Review each answer. Notice the patterns: nominative subjects take -er (jeder), accusative takes -en (keinen), and plural verbs follow manche/alle.",
        
        table: {
          headers: ["Blank #", "Answer", "Pronoun", "Why this answer?", "Grammar rule"],
          rows: [
            ["1", "Jeder", "jeder (nom. singular)", "Subject of 'hat' — needs singular verb", "JEDER + singular verb"],
            ["2", "Manche", "manche (nom. plural)", "Subject of 'mögen' (plural) — not 'alle'", "MANCHE + plural verb"],
            ["3", "Andere/Einige", "andere/einige (nom. plural)", "Subject of 'mögen' (plural) — meaning 'some (others)'", "EINIGE/ANDERE + plural verb"],
            ["4", "Andere", "andere (nom. plural)", "Subject of 'mögen' (plural) — meaning 'yet others'", "ANDERE + plural verb"],
            ["5", "Kein", "kein (nom. singular)", "Subject of 'mag' (singular) — negating 'Schüler'", "KEIN + singular noun + singular verb"],
            ["6", "Alle/Jeder", "alle/jeder (nom. plural/singular)", "Subject of 'hat' — 'Everyone has' (can be singular or plural meaning)", "ALLE + plural OR JEDER + singular"],
            ["7", "Jeder", "jeder (nom. singular)", "Subject of 'muss' (singular) — meaning 'everyone'", "JEDER + singular verb"],
            ["8", "Niemand/Keiner", "niemand/keiner (nom. singular)", "Subject of 'ist' (singular) — meaning 'no one is'", "NIEMAND + singular verb"],
            ["9", "Alle", "alle (nom. plural)", "Subject of 'arbeitet' — but wait, should be 'arbeiten' (plural)!", "ALLE + plural verb (arbeiten)"],
            ["10", "Alles/Nichts", "alles/nichts (accusative)", "Object of 'verstanden' — 'Have you understood everything/nothing?'", "ALLES/NICHTS + accusative"],
            ["11", "Alles/Nichts", "alles/nichts (accusative)", "Object of 'verstehe' — 'I understand almost everything/nothing'", "ALLES/NICHTS + accusative"],
            ["12", "Etwas/Eine Frage", "etwas (accusative) or eine Frage", "Object of 'fehlt' (dative: mir fehlt etwas) — 'I'm missing something'", "ETWAS + singular (or any noun)"],
          ],
        },
      },
    ],
  },
  {
    id: "indirekte-rede",
    level: "a2",
    icon: "💬",
    title: "Indirekte Rede — Reported Speech (dass & ob)",
    subtitle: "Reporting what someone said, thought, or asked — without quoting them directly. Statements use dass, yes/no questions use ob — and German handles tense differently than English.",
    sections: [
      {
        heading: "What is Indirekte Rede, and why do we need it? (Lernziele)",
        note: "**Lernziele:** express indirect (reported) speech with **dass** and **ob**, and use the conjunction **ob** correctly. Imagine a friend tells you something, and later you want to tell somebody else what they said — without quoting them word for word. That's **indirekte Rede**: instead of repeating the exact quote in quotation marks (direkte Rede), you report it inside your own sentence, as a subordinate clause. Statements (direkte Rede: „Ich bin müde.“) become **dass**-clauses. Yes/No questions (direkte Rede: „Magst du Pizza?“) become **ob**-clauses.",
        examples: [
          { de: "Er sagt: „Ich bin müde.“ → Er sagt, dass er müde ist.", en: "He says: 'I'm tired.' → He says that he's tired." },
          { de: "Sie fragt: „Magst du Pizza?“ → Sie fragt, ob ich Pizza mag.", en: "She asks: 'Do you like pizza?' → She asks whether I like pizza." },
          { de: "Wir meinen, dass im Kino keine guten Filme laufen.", en: "We think that there are no good films playing at the cinema." },
          { de: "Sie denken, dass sie heute Abend kochen werden.", en: "They think that they'll cook tonight." },
        ],
      },
      {
        heading: "Rule 1 — the verb moves to the end",
        note: "**dass**- and **ob**-clauses are Nebensätze (subordinate clauses): the conjugated verb jumps all the way to the **end** of its own clause. If there's a modal verb, it goes last, right after the main verb. This also changes the main clause's verb position: **Hauptsatz vor Nebensatz** → the main verb stays in position 2, right after the subject. **Hauptsatz nach Nebensatz** → the main verb comes directly after the comma.",
        examples: [
          { de: "Ich weiß, dass die Aufgabe sehr schwierig ist.", en: "I know that the task is very difficult." },
          { de: "Dass die Aufgabe sehr schwierig ist, weiß ich.", en: "That the task is very difficult, I know." },
          { de: "Er hofft, dass seine Antwort richtig ist.", en: "He hopes that his answer is correct." },
          { de: "Ihr fragt, ob wir gemeinsam Urlaub machen können.", en: "You all ask whether we can go on vacation together." },
        ],
      },
      {
        heading: "Rule 2 — the tense usually stays the same (no backshift!)",
        note: "This is the detail that trips up most English speakers: in English, reported speech shifts the tense backward ('I am tired' → 'he said he **was** tired'). **German doesn't do this in everyday dass-/ob-clauses.** Just keep the same tense the person actually used — present stays present, Perfekt stays Perfekt — no matter what tense the reporting verb (sagt, sagte, hat gesagt...) is in.",
        examples: [
          { de: "direkt: „Ich treibe regelmäßig Sport.“ → indirekt: Ich sagte, dass ich regelmäßig Sport treibe.", en: "direct: 'I exercise regularly.' → indirect: I said that I exercise regularly. (NOT 'exercised' — Präsens stays Präsens!)" },
          { de: "direkt: „Ich habe schon gegessen.“ → indirekt: Er hat gesagt, dass er schon gegessen hat.", en: "direct: 'I've already eaten.' → indirect: He said that he's already eaten. (Perfekt stays Perfekt.)" },
          { de: "direkt: „Wir werden zehn Kilo abnehmen.“ → indirekt: Sie glauben, dass sie zehn Kilo abnehmen werden.", en: "direct: 'We'll lose ten kilos.' → indirect: They believe that they'll lose ten kilos. (Futur I stays Futur I.)" },
        ],
      },
      {
        heading: "Rule 3 — the pronoun almost always changes",
        note: "The one thing that *does* change is the **pronoun** — because you're now speaking about the person, not as the person. Drop the quotation marks and colon, add **dass**, send the verb to the end, keep the tense — but check every pronoun carefully. Direkte Rede „Ich schwimme gern“ (du sagst das) becomes indirekte Rede „dass **du** gern schwimmst“, never „dass **ich** gern schwimme“.",
        examples: [
          { de: "direkt: „Ich schwimme gern.“ (du sagst) → Du sagst, dass du gern schwimmst.", en: "direct: 'I like to swim.' (you say it) → You say that you like to swim." },
          { de: "direkt: „Timo und ich ernähren uns gesund.“ (Alexandra meinte) → Alexandra meinte, dass Timo und sie sich gesund ernähren.", en: "direct: 'Timo and I eat healthily.' (Alexandra said it) → Alexandra said that she and Timo eat healthily." },
          { de: "direkt: „Ich kann gut kochen.“ (Timo sagt) → Timo sagt, dass er gut kochen kann.", en: "direct: 'I can cook well.' (Timo says it) → Timo says that he can cook well." },
        ],
      },
      {
        heading: "Vocabulary: which phrases introduce a dass-clause?",
        note: "A **dass**-clause isn't only for reporting speech — the same pattern expresses feelings, certainty, and opinions too. Recognizing these trigger phrases makes it much easier to build your own sentences.",
        table: {
          headers: ["Function", "Trigger phrases", "Example"],
          rows: [
            ["Reporting what was said", "er/sie hat gesagt, dass…", "Er hat gesagt, dass er heute Pizza macht."],
            ["Feelings or a judgement", "ich bin froh/traurig, dass…; ich habe Angst, dass…; ich freue mich, dass…", "Ich bin froh, dass du gekommen bist."],
            ["Certainty or knowledge", "ich weiß, dass…; ich bin mir sicher, dass…; es ist wichtig, dass…", "Ich bin mir sicher, dass er Recht hat."],
            ["A thought or opinion", "ich glaube/denke/meine, dass…; ich bin der Meinung, dass…", "Ich denke, dass du nett bist."],
          ],
        },
      },
      {
        heading: "Yes/No questions → ob-clauses (Indirekte Fragen)",
        note: "A direct Ja-/Nein-Frage (one that could be answered with ja or nein) is never reported with dass — it takes **ob** instead, with exactly the same rules: verb to the end, tense stays the same, pronoun changes. Compare: „Magst du Bananen?“ → Sie fragt mich, **ob** ich Bananen mag.",
        examples: [
          { de: "Sie fragt mich, ob ich Bananen mag.", en: "She asks me whether I like bananas. (direct: „Magst du Bananen?“)" },
          { de: "Er fragt, ob ich ihn mag.", en: "He asks whether I like him. (direct: „Magst du mich?“)" },
          { de: "Der Kellner fragt mich, ob ich noch etwas bestellen möchte.", en: "The waiter asks me whether I'd like to order anything else. (direct: „Möchten Sie noch etwas bestellen?“)" },
          { de: "Meine Eltern wollen wissen, ob ich am Wochenende komme.", en: "My parents want to know whether I'm coming on the weekend. (direct: „Kommst du am Wochenende?“)" },
        ],
      },
      {
        heading: "ob or dass? Quick decision guide",
        table: {
          headers: ["What's being reported", "Conjunction to use"],
          rows: [
            ["A statement (a fact, feeling, opinion, or thing said)", "dass"],
            ["A Yes/No question (one that could be answered with ja/nein)", "ob"],
          ],
        },
      },
      {
        heading: "Quick reference — the whole process in 3 steps",
        table: {
          headers: ["Step", "What to do"],
          rows: [
            ["1. Choose the conjunction", "Statement → dass. Yes/No question → ob."],
            ["2. Move the verb", "Send the conjugated verb (and any modal verb) to the very end of the clause."],
            ["3. Check pronoun — keep tense", "Adjust the pronoun to match who's speaking now; leave the tense exactly as it was."],
          ],
        },
      },
      {
        heading: "Did you know? Formal German has a second way",
        note: "In **news reports and formal writing**, German often uses a special reporting mood called **Konjunktiv I** instead of dass/ob + normal tense — for example, a newspaper might write „er **sei** müde“ instead of „dass er müde ist“. You don't need this yet: for everyday conversation, the dass-/ob-pattern on this page is exactly what native speakers use. You'll meet Konjunktiv I at a later level.",
      },
      {
        heading: "📖 Lesetext: Ein Tag mit Freunden",
        note: "Read this short A2-level text. It's full of **dass**- and **ob**-clauses in context — notice how the verb always goes to the end, and how the tense never shifts backward.\n\nHeute war ein interessanter Tag. Am Morgen habe ich mit meiner Freundin Lena telefoniert. Sie **hat gesagt, dass** sie heute keine Zeit hat, weil sie viel arbeiten muss. Ich **habe gefragt, ob** wir uns am Abend treffen können. Sie **hat gesagt, dass** das kein Problem ist.\n\nAm Nachmittag habe ich Tom getroffen. Er **hat erzählt, dass** er ein neues Fahrrad gekauft hat. Ich **habe gefragt, ob** es teuer war. Tom **hat gesagt, dass** es nicht so teuer war, weil es im Angebot war. Er **hat** auch **gesagt, dass** er morgen eine lange Fahrradtour machen möchte. Ich **habe gefragt, ob** ich mitkommen kann. Er **hat gesagt, dass** das eine gute Idee ist.\n\nAm Abend habe ich Lena getroffen. Sie **hat gefragt, ob** ich Hunger habe. Ich **habe gesagt, dass** ich sehr hungrig bin. Wir sind zusammen essen gegangen und haben viel gelacht.",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["im Angebot sein", "to be on sale / on offer"],
            ["die Fahrradtour, -en", "the bike tour/ride"],
            ["erzählen", "to tell / recount"],
            ["lachen", "to laugh"],
            ["mitkommen", "to come along"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and try to answer using **dass** or **ob**, just like in the passage. Then check your answers below.",
        table: {
          headers: ["Frage", "Antwort (mit dass/ob)"],
          rows: [
            ["Was hat Lena am Morgen gesagt?", "Lena hat gesagt, dass sie heute keine Zeit hat."],
            ["Was hat die Erzählerin Lena gefragt?", "Sie hat gefragt, ob sie sich am Abend treffen können."],
            ["Was hat Tom über sein Fahrrad erzählt?", "Tom hat erzählt, dass er ein neues Fahrrad gekauft hat."],
            ["Was hat die Erzählerin über den Preis gefragt?", "Sie hat gefragt, ob es teuer war."],
            ["Was hat Lena am Abend gefragt?", "Sie hat gefragt, ob die Erzählerin Hunger hat."],
          ],
        },
      },
      {
        heading: "Bonus idiom: Meine Rede!",
        note: "**Meine Rede!** literally means \"my speech!\" — used when you completely agree with what somebody has just said or reported. It means \"That's what I've been saying!\" or \"I think so too!\"",
        examples: [
          { de: "Wir müssen mal nach New York fliegen. Nils hat gesagt, dass es echt schön dort ist. — Meine Rede!", en: "We really have to fly to New York sometime. Nils said that it's really beautiful there. — Exactly, that's what I think too!" },
        ],
      },
      {
        heading: "Sentence Patterns — How to Build an Indirect Speech Sentence",
        note: "These patterns show the exact structure of an indirect speech sentence. Notice how the verb position changes and where dass/ob go.",
        
        connectors: [
          {
            word: "Pattern 1: Statement using DASS (Main verb position 2)",
            usage: "Report a plain statement. Main clause verb stays in position 2; dass-clause verb jumps to the end.",
            examples: [
              { de: "Er sagt, dass er Pizza mag. (Main: Er sagt / Nebensatz: dass...mag)", en: "He says that he likes pizza." },
              { de: "Sie glaubt, dass das Wetter morgen schön wird.", en: "She believes that the weather will be nice tomorrow." },
              { de: "Wir meinen, dass sie Recht hat.", en: "We think that she's right." },
            ],
          },
          {
            word: "Pattern 2: Yes/No question using OB (Same as dass-pattern)",
            usage: "Report a question answerable with ja/nein. Use ob instead of dass; verb still at end.",
            examples: [
              { de: "Sie fragt mich, ob ich Bananen mag. (direct: 'Magst du Bananen?')", en: "She asks me whether I like bananas." },
              { de: "Der Chef fragt, ob du früher gehen kannst.", en: "The boss asks whether you can leave earlier." },
              { de: "Meine Eltern wollen wissen, ob ich am Wochenende komme.", en: "My parents want to know whether I'm coming on the weekend." },
            ],
          },
          {
            word: "Pattern 3: W-question using W-word directly (NO ob or dass)",
            usage: "Report a question starting with WHO/WHAT/WHERE/WHY. The W-word goes in the dass-clause position, verb at end.",
            examples: [
              { de: "Er fragt, wo ich wohne. (direct: 'Wo wohnst du?')", en: "He asks where I live." },
              { de: "Sie möchte wissen, warum du nicht kommst.", en: "She wants to know why you're not coming." },
              { de: "Der Lehrer fragt, was die Schüler gelernt haben.", en: "The teacher asks what the students learned." },
            ],
          },
          {
            word: "Pattern 4: With modal verbs (Modal at the VERY END)",
            usage: "If the original sentence has a modal, it comes LAST in the indirect clause. Main verb before modal.",
            examples: [
              { de: "Er sagt, dass er Deutsch sprechen kann. (main: sprechen, modal: kann)", en: "He says that he can speak German." },
              { de: "Sie meint, dass sie heute nicht kommen möchte.", en: "She thinks that she doesn't want to come today." },
              { de: "Wir wissen, dass das Wetter morgen schön sein wird.", en: "We know that the weather will be nice tomorrow." },
            ],
          },
        ],
      },
      {
        heading: "Transformation Checklist: Direct → Indirect Speech",
        note: "Use this checklist EVERY TIME you transform direct speech to indirect. It's the guaranteed path to correctness.",
        
        table: {
          headers: ["Step", "What to do", "Example", "Check"],
          rows: [
            [
              "1️⃣ IDENTIFY",
              "What type is the original sentence?",
              "\"Ich bin müde.\" (statement) | \"Hast du Zeit?\" (yes/no question)",
              "Is it a statement or a question answerable by ja/nein?"
            ],
            [
              "2️⃣ CHOOSE",
              "Pick dass or ob",
              "Statement → dass | Question → ob",
              "Did you pick the right conjunction?"
            ],
            [
              "3️⃣ EXTRACT",
              "Write out the full original sentence",
              "Ich bin müde. (what the person said)",
              "Do you have the complete sentence?"
            ],
            [
              "4️⃣ MOVE VERB",
              "Take the conjugated verb and move it to the END",
              "dass [subject] [objects] [VERB AT END]",
              "Did you move the verb all the way to the end?"
            ],
            [
              "5️⃣ CHANGE PRONOUN",
              "Update pronouns (ich→er, du→sie, etc.)",
              "Ich → Er (he reports it now, not the person)",
              "Does the pronoun match who's speaking now?"
            ],
            [
              "6️⃣ VERIFY TENSE",
              "Check that tense STAYED THE SAME",
              "Präsens in direct → Präsens in indirect (NOT past!)",
              "Did you NOT shift the tense backward?"
            ],
            [
              "7️⃣ FINAL CHECK",
              "Read it aloud. Does it sound like German?",
              "Er sagt, dass er müde ist. (yes, sounds right!)",
              "Would a German speaker say this?"
            ],
          ],
        },
      },
      {
        heading: "Exercise: Transform Direct Speech to Indirect Speech",
        note: "PART A shows what people said (direct speech). PART B asks you to report it (indirect speech). Fill in the blanks using dass or ob, adjust pronouns, and move verbs to the end.",
        
        examples: [
          {
            de: "**PART A — Direkte Rede (What they said):**\n\nWaiter: \"Guten Tag! Willkommen in unserem Restaurant.\"\nCustomer: \"Ich möchte einen Salat und einen Kaffee.\"\nWaiter: \"Haben Sie Allergien?\"\nCustomer: \"Nein, ich bin nicht allergisch gegen nichts.\"\nWaiter: \"Sehr gut. Ich bringe Ihnen die Speisen in 20 Minuten.\"\n\n**PART B — Indirekte Rede (Report what happened - fill in the blanks):**\n\nDer Kellner begrüßt den Gast und sagt, _______ (dass/ob) er (den Gast) _______. Der Gast antwortet, _______ (dass/ob) er einen Salat und einen Kaffee _______. Der Kellner fragt, _______ (dass/ob) der Gast Allergien _______. Der Gast antwortet, _______ (dass/ob) er nicht allergisch gegen nichts _______. Der Kellner meint, _______ (dass/ob) die Speisen in 20 Minuten _______.",
            
            en: "EXERCISE: Transform each line from direct to indirect speech. Fill in: (1) the conjunction (dass/ob), (2) the correct verb form at the end. 5 transformations total."
          }
        ],
      },
      {
        heading: "Exercise Answers & Explanation",
        note: "Review which conjunction you used (dass or ob) and whether the verb is in the correct position (at the end of the clause).",
        table: {
          headers: ["Original Quote", "Reported as", "Why this conjunction?", "Verb Position"],
          rows: [
            ["\"Guten Tag!\" (statement)", "dass er willkommen heißt", "Statement = dass", "Verb at end: heißt"],
            ["\"Ich möchte Salat und Kaffee.\" (statement)", "dass er Salat und Kaffee haben möchte", "Statement = dass", "Main verb before modal: haben + möchte"],
            ["\"Haben Sie Allergien?\" (yes/no question)", "ob der Gast Allergien hat", "Yes/No question = ob", "Verb at end: hat"],
            ["\"Ich bin nicht allergisch.\" (statement)", "dass er nicht allergisch ist", "Statement = dass", "Verb at end: ist"],
            ["\"Ich bringe Ihnen Speisen.\" (statement)", "dass die Speisen in 20 Minuten kommen", "Statement = dass", "Verb at end: kommen"],
          ],
        },
      },
    ],
  },
  {
    id: "daily-idioms",
    level: "a2",
    icon: "🗣️",
    title: "Redewendungen — Daily Idioms & Phrases",
    subtitle: "Fixed everyday expressions native speakers use constantly — greetings, small talk, polite requests, and a few colorful figurative idioms.",
    sections: [
      {
        heading: "What are Redewendungen? (Lernziele)",
        note: "**Lernziele:** recognize and use common fixed expressions (Redewendungen) that German speakers use every day, and understand which ones are literal vs. figurative. A Redewendung is a phrase you learn **as a whole unit** — you don't build it word by word from grammar rules, you just memorize it the way native speakers say it. Knowing a handful of these makes you sound far more natural, even with simple grammar.",
        examples: [
          { de: "Wie geht's? — Mir geht's gut, danke!", en: "How's it going? — I'm doing well, thanks!" },
          { de: "Kein Problem!", en: "No problem!" },
          { de: "Ich drücke dir die Daumen!", en: "I'll keep my fingers crossed for you!" },
          { de: "Das ist mir Wurst.", en: "I don't care. (lit. 'That's sausage to me.')" },
        ],
      },
      {
        heading: "Greetings & small talk",
        note: "These phrases open and close almost every everyday conversation. **Wie geht's?** is informal (du); the formal version with Sie is **Wie geht es Ihnen?**.",
        connectors: [
          {
            word: "Wie geht's? (How's it going?)",
            usage: "The standard informal follow-up to Hallo — always expect a short answer back.",
            examples: [
              { de: "Hallo! Wie geht's?", en: "Hi! How's it going?" },
              { de: "Wie geht's dir heute?", en: "How are you doing today?" },
              { de: "Mir geht's gut, danke, und dir?", en: "I'm doing well, thanks, and you?" },
              { de: "Wie geht es Ihnen? (formell)", en: "How are you? (formal)" },
            ],
          },
          {
            word: "Bis bald! / Bis später! (See you soon! / See you later!)",
            usage: "A casual way to say goodbye when you expect to see the person again soon.",
            examples: [
              { de: "Tschüss, bis bald!", en: "Bye, see you soon!" },
              { de: "Ich muss jetzt los. Bis später!", en: "I have to go now. See you later!" },
              { de: "Bis morgen!", en: "See you tomorrow!" },
              { de: "Wir sehen uns nächste Woche. Bis dann!", en: "We'll see each other next week. See you then!" },
            ],
          },
          {
            word: "Schönen Tag noch! (Have a nice day!)",
            usage: "A friendly closing line, especially from shop staff, waiters, or when leaving a short conversation.",
            examples: [
              { de: "Danke schön! Schönen Tag noch!", en: "Thank you! Have a nice day!" },
              { de: "Schönes Wochenende noch!", en: "Have a nice rest of your weekend!" },
              { de: "Schönen Feierabend!", en: "Enjoy the rest of your evening (after work)!" },
              { de: "Schönen Urlaub noch!", en: "Enjoy the rest of your vacation!" },
            ],
          },
          {
            word: "Viel Glück! (Good luck!)",
            usage: "Said before an exam, interview, or any situation where luck would help.",
            examples: [
              { de: "Viel Glück bei der Prüfung!", en: "Good luck on the exam!" },
              { de: "Viel Glück für das Vorstellungsgespräch!", en: "Good luck with the job interview!" },
              { de: "Viel Erfolg und viel Glück!", en: "Lots of success and good luck!" },
              { de: "Danke, das brauche ich!", en: "Thanks, I need that!" },
            ],
          },
        ],
      },
      {
        heading: "Everyday reactions & fillers",
        note: "Short reflex phrases you use constantly to react to what someone just said — much more natural than a full sentence.",
        connectors: [
          {
            word: "Kein Problem! (No problem!)",
            usage: "Used to reassure someone after they apologize or ask for a favor.",
            examples: [
              { de: "Entschuldigung, ich bin spät dran! — Kein Problem!", en: "Sorry, I'm running late! — No problem!" },
              { de: "Kannst du mir helfen? — Klar, kein Problem!", en: "Can you help me? — Sure, no problem!" },
              { de: "Das macht gar nichts, kein Problem.", en: "That's totally fine, no problem." },
              { de: "Kein Problem, ich habe Zeit.", en: "No problem, I have time." },
            ],
          },
          {
            word: "Macht nichts! (Never mind! / It doesn't matter!)",
            usage: "Used to dismiss a small mistake or inconvenience.",
            examples: [
              { de: "Ich habe deinen Stift verloren. — Macht nichts, ich habe noch einen.", en: "I lost your pen. — Never mind, I have another one." },
              { de: "Tut mir leid, ich konnte nicht anrufen. — Macht nichts!", en: "Sorry, I couldn't call. — It doesn't matter!" },
              { de: "Macht nichts, das kann passieren.", en: "Never mind, that can happen." },
              { de: "Kein Problem, macht nichts.", en: "No problem, it doesn't matter." },
            ],
          },
          {
            word: "Na klar! (Of course! / Sure thing!)",
            usage: "An enthusiastic, very common way to say 'yes, obviously' or 'of course'.",
            examples: [
              { de: "Kommst du mit? — Na klar!", en: "Are you coming along? — Of course!" },
              { de: "Hilfst du mir? — Na klar, gerne!", en: "Will you help me? — Sure, gladly!" },
              { de: "Na klar doch, kein Problem!", en: "Of course, no problem!" },
              { de: "Magst du Schokolade? — Na klar!", en: "Do you like chocolate? — Of course!" },
            ],
          },
          {
            word: "Echt? (Really?)",
            usage: "A quick, informal way to show surprise at news you just heard.",
            examples: [
              { de: "Ich habe im Lotto gewonnen! — Echt?", en: "I won the lottery! — Really?" },
              { de: "Echt jetzt? Das glaube ich nicht!", en: "Really, right now? I don't believe that!" },
              { de: "Sie zieht nach Berlin um. — Echt? Wann denn?", en: "She's moving to Berlin. — Really? When?" },
              { de: "Das ist echt cool!", en: "That's really cool!" },
            ],
          },
        ],
      },
      {
        heading: "Polite requests & offers",
        note: "Everyday ways to ask for something or offer help without sounding too direct — all built from grammar you already know (Präsens, möchte).",
        connectors: [
          {
            word: "Kannst du mir helfen? (Can you help me?)",
            usage: "The standard, friendly way to ask for help informally. Formal: Können Sie mir helfen?",
            examples: [
              { de: "Entschuldigung, kannst du mir helfen?", en: "Excuse me, can you help me?" },
              { de: "Können Sie mir bitte helfen?", en: "Could you please help me? (formal)" },
              { de: "Kannst du mir kurz helfen, das zu tragen?", en: "Can you help me carry this for a moment?" },
              { de: "Natürlich, womit kann ich helfen?", en: "Of course, what can I help with?" },
            ],
          },
          {
            word: "Ich möchte gern... (I would like...)",
            usage: "The everyday polite way to order, request, or ask for something — used constantly in shops, cafés, and restaurants.",
            examples: [
              { de: "Ich möchte gern einen Kaffee, bitte.", en: "I would like a coffee, please." },
              { de: "Ich möchte gern einen Termin vereinbaren.", en: "I would like to make an appointment." },
              { de: "Wir möchten gern die Speisekarte sehen.", en: "We would like to see the menu." },
              { de: "Möchten Sie noch etwas dazu?", en: "Would you like anything else with that?" },
            ],
          },
          {
            word: "Entschuldigung, wo ist...? (Excuse me, where is...?)",
            usage: "The classic way to start a question to a stranger — polite and attention-getting.",
            examples: [
              { de: "Entschuldigung, wo ist der Bahnhof?", en: "Excuse me, where is the train station?" },
              { de: "Entschuldigung, wissen Sie, wo die Toilette ist?", en: "Excuse me, do you know where the restroom is?" },
              { de: "Entschuldigen Sie, wie komme ich zum Marktplatz?", en: "Excuse me, how do I get to the market square?" },
              { de: "Entschuldigung, können Sie mir den Weg zeigen?", en: "Excuse me, can you show me the way?" },
            ],
          },
          {
            word: "Danke, gleichfalls! (Thanks, likewise!)",
            usage: "The quick, natural reply when someone wishes you something good first.",
            examples: [
              { de: "Schönen Tag noch! — Danke, gleichfalls!", en: "Have a nice day! — Thanks, likewise!" },
              { de: "Guten Appetit! — Danke, gleichfalls!", en: "Enjoy your meal! — Thanks, you too!" },
              { de: "Frohe Weihnachten! — Danke, gleichfalls!", en: "Merry Christmas! — Thanks, you too!" },
              { de: "Schönes Wochenende! — Gleichfalls!", en: "Have a nice weekend! — Same to you!" },
            ],
          },
        ],
      },
      {
        heading: "Colorful figurative idioms (Redewendungen)",
        note: "These phrases don't mean what they literally say — the meaning is figurative. They're extremely common in casual, everyday German, so it's worth learning the fixed meaning rather than translating word for word.",
        connectors: [
          {
            word: "(jemandem) die Daumen drücken (lit. 'to press someone's thumbs')",
            usage: "Means 'to keep your fingers crossed' for somebody — wishing them good luck.",
            examples: [
              { de: "Ich drücke dir die Daumen für die Prüfung!", en: "I'll keep my fingers crossed for you for the exam!" },
              { de: "Wir drücken euch die Daumen!", en: "We're keeping our fingers crossed for you (plural)!" },
              { de: "Drück mir die Daumen, ich habe morgen ein Vorstellungsgespräch.", en: "Keep your fingers crossed for me, I have a job interview tomorrow." },
              { de: "Danke, dass ihr mir die Daumen drückt!", en: "Thanks for keeping your fingers crossed for me!" },
            ],
          },
          {
            word: "Schwein haben (lit. 'to have pig')",
            usage: "Means 'to be lucky' — a very common, casual way to say somebody got lucky.",
            examples: [
              { de: "Du hast aber Schwein gehabt!", en: "You really got lucky there!" },
              { de: "Ich hatte Schwein — der Bus kam genau pünktlich.", en: "I got lucky — the bus arrived right on time." },
              { de: "Wir haben Schwein gehabt mit dem Wetter.", en: "We got lucky with the weather." },
              { de: "Er hat wieder Schwein gehabt und den Zug noch erreicht.", en: "He got lucky again and still caught the train." },
            ],
          },
          {
            word: "Das ist mir Wurst (lit. 'That's sausage to me')",
            usage: "Means 'I don't care / it's all the same to me' — informal and very common.",
            examples: [
              { de: "Was wir heute essen, ist mir Wurst.", en: "What we eat today, I don't care." },
              { de: "Ob er kommt oder nicht, das ist mir Wurst.", en: "Whether he comes or not, I don't care." },
              { de: "Das ist mir total Wurst.", en: "I really couldn't care less." },
              { de: "Mir ist es Wurst, wo wir hingehen.", en: "I don't care where we go." },
            ],
          },
          {
            word: "die Nase voll haben (lit. 'to have a full nose')",
            usage: "Means 'to be fed up / sick of something' — a common way to express frustration.",
            examples: [
              { de: "Ich habe die Nase voll von diesem Wetter!", en: "I'm sick of this weather!" },
              { de: "Sie hat die Nase voll von ihrem Job.", en: "She's fed up with her job." },
              { de: "Wir haben die Nase voll davon, immer zu warten.", en: "We're fed up with always having to wait." },
              { de: "Langsam habe ich echt die Nase voll!", en: "I'm really getting fed up now!" },
            ],
          },
        ],
      },
      {
        heading: "Quick reference — idiom, literal meaning, real meaning",
        table: {
          headers: ["Redewendung", "Literal meaning", "Actual meaning"],
          rows: [
            ["Wie geht's?", "How goes it?", "How are you?"],
            ["Kein Problem", "No problem", "No problem / don't worry about it"],
            ["Na klar!", "Naturally clear!", "Of course!"],
            ["Ich möchte gern...", "I would like gladly...", "I would like... (polite request)"],
            ["(jemandem) die Daumen drücken", "to press someone's thumbs", "to keep your fingers crossed / wish luck"],
            ["Schwein haben", "to have pig", "to be lucky"],
            ["Das ist mir Wurst", "That's sausage to me", "I don't care"],
            ["die Nase voll haben", "to have a full nose", "to be fed up"],
          ],
        },
      },
      {
        heading: "Tip: formal vs. informal",
        note: "Most of these phrases have a **du** (informal, friends/family/peers) and a **Sie** (formal, strangers/professional contexts) version. When unsure which to use, default to Sie with adults you don't know well — Germans generally appreciate the extra politeness.",
        examples: [
          { de: "Wie geht's dir? (informell) / Wie geht es Ihnen? (formell)", en: "How are you? (informal) / How are you? (formal)" },
          { de: "Kannst du mir helfen? (informell) / Können Sie mir helfen? (formell)", en: "Can you help me? (informal) / Could you help me? (formal)" },
        ],
      },
    ],
  },
  {
    id: "passive-voice",
    level: "a2",
    icon: "🔄",
    title: "Das Passiv — The Passive Voice",
    subtitle: "Shifting the focus from who does something to what happens — the werden-passive for actions in progress, and the sein-passive for the finished result.",
    sections: [
      {
        heading: "What is the Passiv, and why do we need it? (Lernziele)",
        note: "**Lernziele:** form the Partizip II confidently, and form and use the Passiv correctly. In many sentences, **who** is doing the action simply isn't important — only **what happens** matters. Compare: „Jemand reibt den Käse über die Nudeln“ (Someone grates the cheese over the pasta) sounds clumsy when we don't care who. German instead says „**Der Käse wird über die Nudeln gerieben**“ (The cheese is grated over the pasta) — the thing being acted on (Käse) becomes the subject, and the doer disappears or moves to the background.",
        examples: [
          { de: "Der Käse wird über die Nudeln gerieben.", en: "The cheese is grated over the pasta." },
          { de: "Alle Zutaten werden vermischt.", en: "All the ingredients are mixed." },
          { de: "Der Teig wird geknetet.", en: "The dough is kneaded." },
        ],
      },
      {
        heading: "Rule 1 — the Vorgangspassiv: werden + Partizip II",
        note: "The **Vorgangspassiv** (process passive) describes an action or process happening — the focus is on the action itself, not on who performs it. Bildung (formation): a conjugated form of **werden** + **Partizip II** (sent to the end of the clause).",
        table: {
          headers: ["Person", "werden"],
          rows: [
            ["ich", "werde"],
            ["du", "wirst"],
            ["er, sie, es", "wird"],
            ["wir", "werden"],
            ["ihr", "werdet"],
            ["sie, Sie", "werden"],
          ],
        },
      },
      {
        heading: "Wiederholung: forming the Partizip II",
        note: "The Partizip II is usually **ge- + Verbstamm + -t** (gemacht, gekauft) for weak verbs, but the Passiv constantly uses irregular ones too — so it's worth reviewing every pattern.",
        table: {
          headers: ["Verb type", "Formation", "Examples"],
          rows: [
            ["starke Verben (strong)", "ge- + Verbstamm + -en", "gegangen, gefahren, gegessen"],
            ["trennbare Verben (separable)", "Präfix + ge- + Stamm + -t/-en", "angefangen, aufgehört, aufgekocht"],
            ["untrennbare Verben (prefixes er-, ver-, be-, ent-, zer-, ge-)", "kein ge-", "erraten, verkauft, beendet, bezahlt"],
            ["Verben auf -ieren", "kein ge-, endet auf -t", "dekoriert, studiert, serviert"],
          ],
        },
      },
      {
        heading: "Word order — where does werden go?",
        note: "The Partizip II always goes to the very **end** of the clause. Only the position of the conjugated **werden** changes with sentence type.",
        table: {
          headers: ["Sentence type", "Where werden goes", "Example"],
          rows: [
            ["Hauptsatz (main clause) / W-Frage", "Position 2", "Die Vorspeise wird in fünf Minuten serviert."],
            ["Ja/Nein-Frage (yes/no question)", "Position 1", "Wirst du später abgeholt?"],
            ["Partizip II (in every sentence type)", "Satzende (end of clause)", "Warum werden die Nudeln nur fünf Minuten gekocht?"],
          ],
        },
      },
      {
        heading: "From Aktiv to Passiv — what happens to each part?",
        note: "Three moving parts, every time you convert a sentence:\n1. The **Akkusativ-Objekt** in the Aktivsatz becomes the **Subjekt** of the Passivsatz.\n2. The **Subjekt** of the Aktivsatz either disappears, or is optionally added back with **von + Dativ**.\n3. A **Dativobjekt** in the Aktivsatz stays a Dativobjekt in the Passivsatz — it never becomes the subject.",
        table: {
          headers: ["Aktivsatz", "Passivsatz"],
          rows: [
            ["Ich koche das Wasser.", "Das Wasser wird (von mir) gekocht."],
            ["Er bringt Getränke mit.", "Die Getränke werden (von ihm) mitgebracht."],
            ["Man rührt den Teig gut um.", "Der Teig wird gut umgerührt."],
            ["Hans hilft mir beim Backen.", "Mir wird (von Hans) beim Backen geholfen."],
          ],
        },
      },
      {
        heading: "Verbs that can't form a personal Passiv",
        note: "A **persönliches Passiv** needs an Akkusativobjekt to promote to subject (Er kocht die Suppe → Die Suppe wird gekocht). Three groups of verbs can't do this, because they never take an Akkusativobjekt in the first place:\n● Verben, die das **Perfekt mit sein** bilden (gehen, schlafen, schwimmen)\n● **reflexive Verben** (sich ärgern, sich entschuldigen, sich erholen)\n● Verben **ohne Akkusativobjekt** (regnen, sitzen, helfen + Dativ)\n\nException: **fahren** can form a personal passive when someone else drives you somewhere: „Ich werde (von Oma) ins Kino gefahren.“",
        connectors: [
          {
            word: "Perfekt mit sein (gehen, schlafen, schwimmen)",
            usage: "No Akkusativobjekt to promote — these verbs simply have no passive form.",
            examples: [
              { de: "Er geht nach Hause.", en: "He goes home. (no passive possible)" },
              { de: "Sie schläft acht Stunden.", en: "She sleeps eight hours. (no passive possible)" },
            ],
          },
          {
            word: "reflexive Verben (sich ärgern, sich entschuldigen)",
            usage: "The reflexive pronoun fills the object slot, so there's no separate Akkusativobjekt to turn into a subject.",
            examples: [
              { de: "Sie ärgert sich über das Wetter.", en: "She's annoyed about the weather. (no passive possible)" },
              { de: "Er entschuldigt sich bei ihr.", en: "He apologizes to her. (no passive possible)" },
            ],
          },
          {
            word: "Verben ohne Akkusativobjekt (regnen, sitzen, helfen)",
            usage: "helfen takes a Dativobjekt, not an Akkusativobjekt — it can only form an unpersönliches Passiv (Mir wird geholfen), never a personal one with a different subject.",
            examples: [
              { de: "Es regnet.", en: "It's raining. (no passive possible)" },
              { de: "Er hilft mir.", en: "He helps me. → Mir wird geholfen. (unpersönlich, not 'Ich werde geholfen')" },
            ],
          },
        ],
      },
      {
        heading: "Rule 2 — the Zustandspassiv: sein + Partizip II",
        note: "The **Zustandspassiv** (state passive) describes the **result** after an action is already finished — the action itself is over, and only the resulting state matters now. Bildung: a conjugated form of **sein** + **Partizip II**.",
        table: {
          headers: ["Vorgangspassiv (action happening)", "Zustandspassiv (result/state)"],
          rows: [
            ["Alle Zutaten werden vermischt.", "Alle Zutaten sind vermischt."],
            ["Der Teig wird geknetet.", "Der Teig ist geknetet."],
            ["Die Tür wird geöffnet.", "Die Tür ist geöffnet."],
            ["Das Gemüse wird geschnitten.", "Das Gemüse ist geschnitten."],
          ],
        },
      },
      {
        heading: "Quick decision guide — Vorgangspassiv, Zustandspassiv, or Aktiv?",
        table: {
          headers: ["You want to say…", "Use this"],
          rows: [
            ["Who does something matters a lot", "Aktiv (active voice)"],
            ["An action/process is happening, and the doer isn't important", "Vorgangspassiv — werden + Partizip II"],
            ["The action is already finished — only the end result matters now", "Zustandspassiv — sein + Partizip II"],
            ["The verb is reflexive, intransitive, or has no Akkusativobjekt", "No personal passive possible — rephrase in Aktiv"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Die Party ist vorbereitet",
        note: "Read this short A2-level text. Notice how the **Vorgangspassiv** (werden) describes things being done, while the **Zustandspassiv** (sein) describes things that are already finished.\n\nHeute Abend feiern wir eine Geburtstagsparty, und im Haus **wird** schon seit dem Morgen viel **gemacht**. Die Gäste **werden** per SMS **eingeladen**, und die Getränke **werden** im Kühlschrank **gekühlt**. Am Nachmittag **wird** der Tisch **gedeckt**, und die Servietten **werden** gefaltet.\n\nJetzt ist es 18 Uhr, und meine Schwester fragt: „Ist schon alles fertig?“ Ich antworte: „Ja, fast alles **ist** schon **erledigt**! Die Snacks **sind** schon **bestellt**, der Kuchen **ist** bereits **gebacken**, und die Musik **ist** auch schon **ausgesucht**. Nur der Tisch **wird** gerade noch **dekoriert** — das dauert noch zehn Minuten.“\n\nAls die ersten Gäste ankommen, **ist** wirklich alles **fertig**: Die Kerzen **sind angezündet**, die Teller **sind aufgestellt**, und die Musik läuft schon. Es wird eine tolle Party!",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["einladen", "to invite"],
            ["kühlen", "to chill / cool"],
            ["falten", "to fold"],
            ["erledigt", "taken care of / done"],
            ["anzünden", "to light (a candle)"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and try to answer using **werden** (Vorgangspassiv) or **sein** (Zustandspassiv), just like in the passage. Then check your answers below.",
        table: {
          headers: ["Frage", "Antwort (mit Passiv)"],
          rows: [
            ["Wie werden die Gäste eingeladen?", "Die Gäste werden per SMS eingeladen."],
            ["Ist der Kuchen schon gebacken?", "Ja, der Kuchen ist schon gebacken."],
            ["Was wird gerade noch gemacht, als die Schwester fragt?", "Der Tisch wird gerade noch dekoriert."],
            ["Sind die Kerzen angezündet, als die Gäste ankommen?", "Ja, die Kerzen sind angezündet."],
            ["Ist die Musik schon ausgesucht?", "Ja, die Musik ist bereits ausgesucht."],
          ],
        },
      },
      {
        heading: "Bonus idiom: Nichts wird so heiß gegessen, wie es gekocht wird",
        note: "**Nichts wird so heiß gegessen, wie es gekocht wird** (literally \"nothing is eaten as hot as it's cooked\") means things are usually not as bad as they seem at first — a reassuring, everyday way to say 'don't worry, it'll be fine'.",
        examples: [
          { de: "Ich habe Mamas Lieblingstasse kaputt gemacht, sie wird bestimmt sauer sein! — Ach was, nichts wird so heiß gegessen, wie es gekocht wird.", en: "I broke Mom's favorite mug, she's going to be so mad! — Nah, it's never as bad as it seems." },
        ],
      },
      {
        heading: "Sentence Pattern 1 — Present Passive (wird + Partizip II)",
        note: "The **Vorgangspassiv** transforms from active voice: **Aktiv:** Ich schreibe einen Brief. → **Passiv:** Ein Brief wird (von mir) geschrieben. (A letter is written by me.)\n\n**Common Patterns with Transformation:**\n• **werden (present): Person + wird + Partizip II** → Das Auto wird repariert. (The car is being repaired.)\n• **Past Passive (wurde + Partizip II)** → Das Auto wurde gestern repariert. (The car was repaired yesterday.)\n• **Passive with Modals (kann...werden, soll...werden)** → Das Problem kann gelöst werden. (The problem can be solved.)",
        examples: [
          { de: "Die Email wird geschrieben.", en: "The email is being written." },
          { de: "Der Brief wurde von meinem Chef unterzeichnet.", en: "The letter was signed by my boss." },
          { de: "Das Haus soll renoviert werden.", en: "The house is supposed to be renovated." },
          { de: "Die Präsentation wird gerade vorbereitet.", en: "The presentation is being prepared right now." },
          { de: "Die Probleme wurden schnell gelöst.", en: "The problems were solved quickly." },
        ],
      },
      {
        heading: "Common Mistakes with the Passiv",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Forgetting werden in past passive:**\n   ❌ Das Fenster war geöffnet. (This means the window WAS open — state, not action.)\n   ✅ Das Fenster wurde geöffnet. (The window was opened — action completed.)\n\n2. **Wrong auxiliary — using sein instead of werden:**\n   ❌ Das Haus ist gebaut. (Ambiguous — could mean the house IS built as a state.)\n   ✅ Das Haus wird gebaut. (The house IS BEING built — ongoing action.)\n\n3. **Incorrect agent preposition — von vs. durch:**\n   ❌ Das Lied wurde durch die Sängerin gesungen.\n   ✅ Das Lied wurde von der Sängerin gesungen. (The song was sung by the singer — use 'von' for the agent.)\n\n4. **Case agreement errors with von + agent:**\n   ❌ Das Buch wurde von dem Autoren geschrieben.\n   ✅ Das Buch wurde von dem Autor geschrieben. (The book was written by the author — 'Autor' stays in correct form.)\n\n5. **Confusion between Vorgangspassiv and Zustandspassiv:**\n   ❌ Die Tür ist geöffnet. (This describes the state — door is in open condition.)\n   ✅ Die Tür wird geöffnet. (Someone is opening it — action happening now.)",
      },
      {
        heading: "Übung — Transforming Active to Passive",
        note: "Fill in the blanks with the correct passive voice form (auxiliary + past participle). Write in the present tense unless otherwise indicated.\n\n**Im Büro:**\n\nJeden Tag _______ (1) viele Emails von den Mitarbeitern _______. Der Chef _______ (2) von seinen Assistenten beraten, bevor wichtige Entscheidungen _______ (3). Die Dokumente _______ (4) sorgfältig überprüft, bevor sie _______ (5) unterschrieben. Die Meetings _______ (6) von der Sekretärin organisiert. Die Projekte _______ (7) von verschiedenen Teams durchgeführt. Am Ende des Tages _______ (8) alle Aufgaben _______ (9). Die Ergebnisse _______ (10) von dem Management _______ (11).",
      },
      {
        heading: "Antworten & Erklärung — Das Passiv",
        table: {
          headers: ["Answer (with auxiliary)", "Verb Type", "Why (English explanation)", "Grammar Rule"],
          rows: [
            ["werden geschrieben", "regular verb (schreiben is strong)", "emails are being written — present passive action", "wird + Partizip II"],
            ["wird...beraten", "strong verb", "the boss IS BEING advised — present passive", "wird + Partizip II"],
            ["werden getroffen", "strong verb (treffen)", "important decisions ARE BEING made — passive action", "werden + Partizip II"],
            ["werden überprüft", "regular verb", "documents ARE BEING checked — passive action", "werden + Partizip II"],
            ["werden unterschrieben", "regular verb", "they ARE BEING signed — present passive", "werden + Partizip II"],
            ["werden organisiert", "regular verb (organizieren)", "meetings ARE BEING organized — present passive", "werden + Partizip II"],
            ["werden durchgeführt", "prefix verb (separable: durchführen)", "projects ARE BEING carried out — present passive", "werden + Partizip II"],
            ["werden erledigt", "regular verb", "all tasks ARE BEING completed/finished — present passive", "werden + Partizip II"],
            ["werden überprüft", "regular verb", "results ARE BEING checked — present passive", "werden + Partizip II"],
            ["werden von dem Management überprüft", "regular verb", "results ARE BEING checked BY management — passive with agent", "werden + von + Dativ + Partizip II"],
          ],
        },
      },
    ],
  },
  {
    id: "local-directional-adverbs",
    level: "a2",
    icon: "🧭",
    title: "Lokal- und Direktionaladverbien — Place & Direction Adverbs",
    subtitle: "Small words that locate things (hier, dort, vorne, hinten, links, rechts) or show movement (hin/her, rein/raus) — and answer Wo?, Wohin? and Woher?",
    sections: [
      {
        heading: "What are Lokal- und Direktionaladverbien? (Lernziele)",
        note: "**Lernziele:** build sentences with Lokal- and Direktionaladverbien, and answer Wo-, Wohin-, and Woher-Fragen confidently. **Lokaladverbien** describe a **position** — they answer **Wo?** (Where [is it]?). **Direktionaladverbien** describe a **direction** of movement — they answer **Wohin?** (Where to?) or **Woher?** (Where from?).",
        examples: [
          { de: "Ich bin hier.", en: "I'm here. (Lokaladverb — Wo?)" },
          { de: "Warum bist du dort?", en: "Why are you there? (Lokaladverb — Wo?)" },
          { de: "Komm schnell her!", en: "Come here quickly! (Direktionaladverb — Wohin?)" },
        ],
      },
      {
        heading: "Lokaladverbien — describing position (Wo?)",
        note: "These three pairs cover most everyday position descriptions. **hier/dort** are relative to the speaker; **vorne/hinten** and **links/rechts** describe layout.",
        connectors: [
          {
            word: "hier (here) / dort (there)",
            usage: "hier is used for things close to the speaker; dort (also dort hinten = 'back there') is used for things further away.",
            examples: [
              { de: "Hier ist meine Frau.", en: "Here is my wife." },
              { de: "Dort (hinten) sind die Felsen.", en: "Over there (in the back) are the rocks." },
              { de: "Hier stehen meine Flipflops im Sand.", en: "Here, my flip-flops are standing in the sand." },
              { de: "Hier ist Ihr Pass.", en: "Here is your passport. (abstract use — handing something over, not describing distance)" },
            ],
          },
          {
            word: "vorne (in front) / hinten (in the back)",
            usage: "Describes front-to-back position — very common for describing where something is in a room, vehicle, or line.",
            examples: [
              { de: "Mein Koffer steht vorne.", en: "My suitcase is at the front." },
              { de: "Hinten siehst du das Meer.", en: "In the back, you can see the sea." },
              { de: "Das Bett steht vorne links.", en: "The bed is at the front, on the left. (combined with links)" },
              { de: "Ein Stuhl steht hinten rechts.", en: "A chair is at the back, on the right. (combined with rechts)" },
            ],
          },
          {
            word: "links (left) / rechts (right)",
            usage: "Describes side-to-side position — essential for giving directions and describing layouts.",
            examples: [
              { de: "Der Sportplatz ist links, die Schule ist rechts.", en: "The sports field is on the left, the school is on the right." },
              { de: "Der Bahnhof ist links, neben dem Platz.", en: "The train station is on the left, next to the square." },
              { de: "Die Schule liegt rechts, kurz hinter der Ampel.", en: "The school is on the right, just past the traffic light." },
            ],
          },
        ],
      },
      {
        heading: "Combining Lokaladverbien",
        note: "Two Lokaladverbien can combine to pinpoint a location more precisely — **vorne/hinten** pairs naturally with **links/rechts**.",
        table: {
          headers: ["Combination", "Meaning"],
          rows: [
            ["vorne links", "front left"],
            ["vorne rechts", "front right"],
            ["hinten links", "back left"],
            ["hinten rechts", "back right"],
          ],
        },
      },
      {
        heading: "Direktionaladverbien — describing direction (Wohin? / Woher?)",
        note: "Unlike Lokaladverbien, Direktionaladverbien show **movement**. The same adverb pair can answer either Wohin? (destination) or Woher? (origin), depending on the sentence.",
        examples: [
          { de: "Ich muss zum Flughafen. Fahren Sie dorthin?", en: "I need to get to the airport. Are you driving there? (Wohin?)" },
          { de: "Sie waren am Strand spazieren. Sie kommen von dort.", en: "They were walking on the beach. They're coming from there. (Woher?)" },
        ],
      },
      {
        heading: "Woher? — von + Lokaladverb",
        note: "To answer **Woher?** (where from), German simply combines the preposition **von** with a Lokaladverb: von hier, von dort, von drinnen, von draußen.",
        table: {
          headers: ["Lokaladverb", "Woher? (von + Lokaladverb)"],
          rows: [
            ["hier", "Ich kenne Berlin gut, ich komme von hier."],
            ["dort", "Er war im Pool schwimmen. Er kommt von dort."],
            ["drinnen", "Ich war gerade noch im Haus. Ich komme von drinnen."],
            ["draußen", "Du bist so kalt. Kommst du von draußen?"],
          ],
        },
      },
      {
        heading: "Wohin? — (he-)rein and (he-)raus: in vs. out",
        note: "**(he-)rein** focuses on movement **into** something; **(he-)raus** focuses on movement **out of** something. The he- prefix is often dropped in casual speech (rein/raus instead of herein/heraus).",
        connectors: [
          {
            word: "(he-)rein (in)",
            usage: "Very common when inviting someone inside, or describing entering a space.",
            examples: [
              { de: "Schön, dass du da bist! Komm rein!", en: "Great that you're here! Come in!" },
              { de: "Kommen Sie (he)rein!", en: "Please come in! (more formal)" },
              { de: "Sie können hinein gehen.", en: "You may go inside." },
              { de: "Luisa kommt gerade ins Haus herein, weil sie eine Jacke holen will.", en: "Luisa is just coming into the house because she wants to get a jacket." },
            ],
          },
          {
            word: "(he-)raus (out)",
            usage: "Very common for describing exiting or stepping outside.",
            examples: [
              { de: "Kommst du raus zum Spazierengehen?", en: "Are you coming out for a walk?" },
              { de: "Er kommt (he)raus.", en: "He's coming out." },
              { de: "Sie gehen hinaus.", en: "They're going outside." },
              { de: "Guck mal, mein Freund kommt gerade aus dem Haus heraus.", en: "Look, my friend is just coming out of the house." },
            ],
          },
        ],
      },
      {
        heading: "Wohin? — (dort-)hin and her: away from me vs. toward me",
        note: "**hin** focuses on movement **away from** the speaker; **her** focuses on movement **toward** the speaker. hin often combines with dort- (dorthin = 'there, to that place').",
        connectors: [
          {
            word: "hin (there / away)",
            usage: "Describes going somewhere away from where the speaker currently is.",
            examples: [
              { de: "Das ist ein schönes Gebäude. Ich gehe hin und schaue es an.", en: "That's a beautiful building. I'll go there and take a look." },
              { de: "Ich muss zum Flughafen. Fahren Sie dorthin?", en: "I need to get to the airport. Are you driving there?" },
              { de: "Hast du die Jukebox gesehen? Ich glaube, ich gehe hin und spiele ein Lied.", en: "Did you see the jukebox? I think I'll go over and play a song." },
            ],
          },
          {
            word: "her (here / toward)",
            usage: "Describes coming toward the speaker, from wherever they are.",
            examples: [
              { de: "Kommst du mal her?", en: "Can you come here (to me) for a moment?" },
              { de: "Clara, komm her, das Essen ist fertig!", en: "Clara, come here, the food is ready!" },
              { de: "Dein Vater ist im Pool und ruft dich: Komm bitte her!", en: "Your father is in the pool and calls you: Please come here!" },
            ],
          },
        ],
      },
      {
        heading: "Wohin? — full overview table",
        table: {
          headers: ["Fokus", "in etwas (into)", "aus etwas (out of)"],
          rows: [
            ["zu mir (toward me)", "Kommen Sie (he)rein!", "Er kommt (he)raus."],
            ["weg von mir (away from me)", "Sie können hinein gehen.", "Sie gehen hinaus."],
            ["allgemein, ohne Fokus auf mich", "Mir ist kalt. Ich gehe nach drinnen.", "Willst du bei dem Wind nach draußen gehen?"],
          ],
        },
      },
      {
        heading: "Quick reference — forming Wo-, Wohin- and Woher-Fragen",
        table: {
          headers: ["Statement", "Question"],
          rows: [
            ["Mein Hotel ist vorne links.", "Wo ist dein Hotel?"],
            ["Ich liege hier.", "Wo liegst du?"],
            ["Mein Freund geht gerade nach drinnen.", "Wohin geht dein Freund?"],
            ["Ich komme von draußen.", "Woher kommst du?"],
            ["Die Schüler kommen aus der Schule heraus.", "Woher kommen die Schüler?"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Mein Zimmer im Hotel",
        note: "Read this short A2-level text. Notice the mix of Lokaladverbien (position) and Direktionaladverbien (movement).\n\nMein Hotelzimmer ist klein, aber gemütlich. Das Bett steht vorne links, und rechts davon steht ein kleiner Tisch. Hinten im Zimmer ist das Fenster, und wenn ich hinaussehe, sehe ich das Meer.\n\nHeute Morgen war es kalt, also bin ich erst nach drinnen gegangen, bevor ich geduscht habe. Später bin ich nach draußen gegangen, um am Strand spazieren zu gehen. Dort war es sehr windig.\n\nAls ich zurückkam, hat die Rezeptionistin gerufen: „Kommen Sie herein, Ihr Paket ist angekommen!“ Ich bin schnell hereingekommen und habe mich bedankt. Dann bin ich wieder hinausgegangen, weil meine Freunde am Pool auf mich gewartet haben. „Komm her!“, haben sie gerufen, als sie mich von weitem gesehen haben.",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["gemütlich", "cozy"],
            ["windig", "windy"],
            ["die Rezeptionistin, -nen", "the receptionist"],
            ["das Paket, -e", "the package"],
            ["sich bedanken", "to say thank you"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer using the correct Lokal- or Direktionaladverb, just like in the passage.",
        table: {
          headers: ["Frage", "Antwort (mit Adverb)"],
          rows: [
            ["Wo steht das Bett im Zimmer?", "Das Bett steht vorne links."],
            ["Wo ist das Fenster im Zimmer?", "Das Fenster ist hinten im Zimmer."],
            ["Wohin ist die Person gegangen, bevor sie geduscht hat?", "Sie ist nach drinnen gegangen."],
            ["Was hat die Rezeptionistin gerufen?", "Sie hat gerufen: 'Kommen Sie herein!'"],
            ["Was haben die Freunde am Pool gerufen?", "Sie haben gerufen: 'Komm her!'"],
          ],
        },
      },
      {
        heading: "Bonus idiom: hier und da",
        note: "**hier und da** (literally 'here and there') means **sometimes/occasionally** — it describes something that happens now and then, not regularly.",
        examples: [
          { de: "Hier und da liege ich im Urlaub auch mal am Pool, aber ich besichtige eigentlich lieber die Stadt.", en: "Here and there (now and then) I do lie by the pool on vacation too, but I actually prefer sightseeing in the city." },
        ],
      },
      {
        heading: "Sentence Patterns — Place & Direction Adverbs",
        note: "**Lokaladverbien (Answer Wo? — Where?)**\n• hier (here), dort (there), oben (above/upstairs), unten (below/downstairs), vorne (in front), hinten (in back), links (left), rechts (right)\n• Das Bett steht vorne links. (The bed is at the front on the left.)\n• Der Schreibtisch ist hinten rechts. (The desk is at the back on the right.)\n\n**Direktionaladverbien (Answer Wohin? / Woher? — Where to? / Where from?)**\n• hin/her with locations: herein (in), heraus (out), hinauf (up), hinab (down), weg (away)\n• Komm herein! (Come in!)\n• Geh nicht weg! (Don't go away!)\n\n**Combinations:**\n• vorne links, hinten rechts, oben vorne\n• Das Fenster ist oben auf der rechten Seite.\n\n**Key Distinction:**\n• Use Lokaladverbien with stationary verbs (sein, stehen, sitzen, liegen)\n• Use Direktionaladverbien with movement verbs (gehen, kommen, fahren, laufen)",
        examples: [
          { de: "Das Bett steht vorne links.", en: "The bed is in front on the left." },
          { de: "Der Schreibtisch ist hinten rechts.", en: "The desk is in the back on the right." },
          { de: "Komm herein!", en: "Come in!" },
          { de: "Sie geht weg.", en: "She's going away." },
          { de: "Der Hund läuft nach draußen.", en: "The dog runs outside." },
        ],
      },
      {
        heading: "Common Mistakes with Lokal-/Direktionaladverbien",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Confusing hier (here — stationary) with hier hin (here-direction):**\n   ❌ Ich gehe hier. (grammatically incomplete — missing direction)\n   ✅ Ich gehe hierhin. / Ich gehe hier hin. (correct — movement toward 'here')\n\n2. **Wrong case after adverbial expression:**\n   ❌ Das Bett stellt sich vorne. (wrong — 'stellen' needs accusative object)\n   ✅ Das Bett steht vorne. (correct — 'stehen' is stationary, no accusative)\n\n3. **Using direction adverb with stationary verb (sein instead of gehen):**\n   ❌ Das Buch ist hinein. (doesn't make sense — where is it going?)\n   ✅ Das Buch ist innen. (correct — 'inside' as a location, or 'Das Buch geht nicht hinein' for movement)\n\n4. **Incorrect dative/accusative:**\n   ❌ Das Fenster ist in der Wand. (using dative — sounds awkward for position)\n   ✅ Das Fenster ist vorne. / Das Fenster ist vorne links. (correct location description)\n\n5. **Mixing position and direction in same sentence:**\n   ❌ Das Bett steht vorne und es geht hinten. (mixing position with wrong direction)\n   ✅ Das Bett steht vorne und der Schreibtisch ist hinten. (consistent position descriptions)",
      },
      {
        heading: "Übung — Mein Zimmer beschreiben (Describing My Room)",
        note: "Fill in the blanks with the correct location or direction adverb from the list: hier, dort, oben, unten, vorne, hinten, links, rechts, herein, heraus, draußen.\n\n**Mein Zimmer:**\n\nMein Zimmer ist klein, aber gemütlich. Das Bett steht _______ (1) auf der rechten Seite. Der Schreibtisch ist _______ (2) links. Das Fenster ist _______ (3) an der Wand. Der Schrank steht _______ (4) in der Ecke. Wenn ich die Tür aufmache und _______ (5) gehe, sehe ich den Flur. Meine Freundin kommt oft _______ (6) und wir machen zusammen Hausaufgaben. Der Garten ist _______ (7) hinter dem Haus — sehr schön im Sommer. Mein Bruder lebt _______ (8) — in einem anderen Zimmer oben. Wenn das Wetter schlecht ist, bleiben wir _______ (9) und spielen Spiele.",
      },
      {
        heading: "Antworten & Erklärung — Lokal-/Direktionaladverbien",
        table: {
          headers: ["Adverb", "Type (Lokal/Direktional)", "Meaning", "Case Context", "Why (English explanation)"],
          rows: [
            ["vorne", "Lokal", "in front", "no case needed", "describes position of bed at front of room"],
            ["links", "Lokal", "left", "no case needed", "describes position on the left side"],
            ["oben", "Lokal", "above/upstairs", "no case needed", "describes position in an upper location"],
            ["hinten", "Lokal", "in back", "no case needed", "describes position at the back"],
            ["heraus", "Direktional", "out", "movement direction", "movement out of the room"],
            ["herein", "Direktional", "in", "movement direction", "movement into the room"],
            ["draußen", "Lokal", "outside", "stationary position", "describes outdoor area as a location"],
            ["oben", "Lokal", "above/upstairs", "no case needed", "describing where brother lives — another floor"],
            ["hier", "Lokal", "here", "no case needed", "staying in one place during bad weather"],
            ["dort", "Lokal", "there", "no case needed", "referring to a distant location"],
          ],
        },
      },
    ],
  },
  {
    id: "praeteritum",
    level: "a2",
    icon: "📰",
    title: "Das Präteritum — The Simple Past (Regular & Irregular Verbs)",
    subtitle: "Reading and recognizing the simple past tense in stories, news, and reports — the written-narration counterpart to everyday spoken Perfekt.",
    sections: [
      {
        heading: "What is the Präteritum, and when is it used? (Lernziele)",
        note: "**Lernziele:** form and use the Präteritum of regular and irregular verbs, and form and use the Präteritum of modal verbs. You already know from the **Tenses** topic that in everyday speech, German mostly uses **Perfekt** for the past — except for sein, haben, werden, geben, and the modal verbs, which stay in the Präteritum even when speaking. But the **Präteritum of every verb** appears constantly in **written narration**: storybooks, novels, and news reports. Learning to recognize and build it opens up all of that written German to you.",
        examples: [
          { de: "Er sah seine Freundin schon von Weitem.", en: "He saw his girlfriend already from a distance." },
          { de: "Sie lief auf ihn zu und sie umarmten sich.", en: "She ran up to him and they hugged." },
        ],
      },
      {
        heading: "Where you'll meet the Präteritum",
        table: {
          headers: ["Context", "Verbs affected"],
          rows: [
            ["Berichte und Erzählungen (stories, books)", "every verb"],
            ["Nachrichten (news reports)", "every verb"],
            ["Gesprochene Sprache (everyday speech)", "only sein, haben, werden, geben (es gab) + modal verbs (müssen, sollen, dürfen, können, wollen)"],
          ],
        },
      },
      {
        heading: "Regelmäßige Verben (regular/weak verbs)",
        note: "The stem stays the same — you just attach an ending: **-te, -test, -te, -ten, -tet, -ten**. If the stem already ends in **-t or -d** (like arbeiten), an extra **-e-** is inserted before the ending, so it stays pronounceable: arbeit**e**te, not arbeittete.",
        table: {
          headers: ["Pronoun", "spielen (to play)", "arbeiten (to work)"],
          rows: [
            ["ich", "spielte", "arbeitete"],
            ["du", "spieltest", "arbeitetest"],
            ["er, sie, es", "spielte", "arbeitete"],
            ["wir", "spielten", "arbeiteten"],
            ["ihr", "spieltet", "arbeitetet"],
            ["sie, Sie", "spielten", "arbeiteten"],
          ],
        },
      },
      {
        heading: "Practice: regular Präteritum endings",
        note: "Read these example sentences — they show the same regular-verb pattern in context.",
        examples: [
          { de: "Gestern reservierte ich ein Zimmer im Hotel.", en: "Yesterday I reserved a room in the hotel." },
          { de: "Sie fragte mich: Woher kommen Sie?", en: "She asked me: Where are you from?" },
          { de: "Die Kunden machten gestern Abend einen Termin aus.", en: "The customers arranged an appointment yesterday evening." },
          { de: "Sie bestellten fünf Torten zum Probieren.", en: "They ordered five cakes to try." },
          { de: "Arbeitet ihr noch sehr lange gestern Abend? → Arbeitetet ihr noch sehr lange gestern Abend?", en: "Did you (all) work very late yesterday evening?" },
        ],
      },
      {
        heading: "sein & haben — a quick recap",
        note: "You already met these in the **Tenses** topic — they're the two most important Präteritum forms, used constantly even in speech. Quick refresher:",
        table: {
          headers: ["Pronoun", "sein (to be)", "haben (to have)"],
          rows: [
            ["ich", "war", "hatte"],
            ["du", "warst", "hattest"],
            ["er, sie, es", "war", "hatte"],
            ["wir", "waren", "hatten"],
            ["ihr", "wart", "hattet"],
            ["sie, Sie", "waren", "hatten"],
          ],
        },
      },
      {
        heading: "Modalverben im Präteritum",
        note: "Like sein/haben, modal verbs almost always stay in the Präteritum — in writing **and** in speech. Note: **möchte** has no Präteritum of its own — use **wollte** instead.",
        table: {
          headers: ["Pronoun", "wollen", "müssen", "können", "sollen", "dürfen"],
          rows: [
            ["ich", "wollte", "musste", "konnte", "sollte", "durfte"],
            ["du", "wolltest", "musstest", "konntest", "solltest", "durftest"],
            ["er, sie, es", "wollte", "musste", "konnte", "sollte", "durfte"],
            ["wir", "wollten", "mussten", "konnten", "sollten", "durften"],
            ["ihr", "wolltet", "musstet", "konntet", "solltet", "durftet"],
            ["sie, Sie", "wollten", "mussten", "konnten", "sollten", "durften"],
          ],
        },
      },
      {
        heading: "Unregelmäßige Verben (irregular/strong verbs) — the stem changes",
        note: "Unlike regular verbs, these change their **stem vowel** (and sometimes more) in the Präteritum — there's no shortcut, they simply have to be memorized. Here are some of the most frequent ones.",
        table: {
          headers: ["Infinitiv", "Präteritum (ich-Form)", "Infinitiv", "Präteritum (ich-Form)"],
          rows: [
            ["gehen (to go)", "ging", "kommen (to come)", "kam"],
            ["laufen (to run/walk)", "lief", "fahren (to drive)", "fuhr"],
            ["sehen (to see)", "sah", "sprechen (to speak)", "sprach"],
            ["geben (to give)", "gab", "stehen (to stand)", "stand"],
            ["finden (to find)", "fand", "wissen (to know)", "wusste"],
            ["bringen (to bring)", "brachte", "denken (to think)", "dachte"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Eine ungewöhnliche Hochzeit",
        note: "Read this short A2-level story — written narration is exactly where the full Präteritum shows up. Notice the mix of regular, irregular, and modal-verb Präteritum forms.\n\nDaniel und Karin wollten ihre Hochzeit ungewöhnlich feiern. Sie suchten lange nach einem speziellen Hochzeitsort. Eine Hochzeit an der Nordsee war schließlich die Lösung. Im Sommer reiste das Paar auf die Insel Wangerooge.\n\nIhre Hochzeit fand auf einem alten Leuchtturm statt. Die Gäste kamen mit dem Boot an, und alle sahen den wunderschönen Sonnenuntergang über dem Meer. Nach der Zeremonie tanzten die Gäste bis spät in die Nacht, und alle hatten großen Spaß.\n\nDas Paar war sich sicher, dass ihm diese Hochzeit immer in Erinnerung bleiben wird.",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["die Hochzeit, -en", "the wedding"],
            ["der Leuchtturm, -̈e", "the lighthouse"],
            ["der Sonnenuntergang, -̈e", "the sunset"],
            ["die Zeremonie, -n", "the ceremony"],
            ["in Erinnerung bleiben", "to stay in one's memory"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer in the Präteritum, just like in the story.",
        table: {
          headers: ["Frage", "Antwort (im Präteritum)"],
          rows: [
            ["Wie wollten Daniel und Karin heiraten?", "Sie wollten ihre Hochzeit ungewöhnlich feiern."],
            ["Wohin reiste das Paar im Sommer?", "Das Paar reiste auf die Insel Wangerooge."],
            ["Wo fand die Hochzeit statt?", "Die Hochzeit fand auf einem alten Leuchtturm statt."],
            ["Was sahen die Gäste?", "Alle sahen den wunderschönen Sonnenuntergang."],
            ["Was machten die Gäste nach der Zeremonie?", "Die Gäste tanzten bis spät in die Nacht."],
          ],
        },
      },
      {
        heading: "Bonus idiom: die Vergangenheit ruhen lassen",
        note: "**Die Vergangenheit ruhen lassen** (literally 'let the past rest') means to let bygones be bygones — things that happened are no longer important, so stop bringing them up.",
        examples: [
          { de: "Früher musste ich immer deine Hausaufgaben machen. — Ach Schwesterherz, lassen wir die Vergangenheit ruhen.", en: "Back then I always had to do your homework. — Oh sis, let's let the past rest (let bygones be bygones)." },
        ],
      },
      {
        heading: "Sentence Patterns — Regular & Strong Verbs",
        note: "**Regular Verbs (schwache Verben):** add **-te** ending, stem stays same.\n• kaufen → kaufte (he/she bought)\n• lernen → lernte (he/she learned)\n• arbeiten → arbeitete (he/she worked) — extra -e- for pronunciation\n\n**Strong Verbs (starke Verben):** stem vowel CHANGES, no -te ending.\n• fahren (a → u) → fuhr (he/she drove)\n• geben (e → a) → gab (he/she gave)\n• singen (i → a) → sang (he/she sang)\n\n**Signal Words in Präteritum Narratives:**\n• damals (back then), gestern (yesterday), letzten Monat (last month), früher (formerly), einmal (once), vor einem Jahr (a year ago)",
        examples: [
          { de: "Gestern kaufte ich ein neues Buch.", en: "Yesterday I bought a new book." },
          { de: "Letzten Sommer fuhr er nach Italien.", en: "Last summer he drove to Italy." },
          { de: "Sie gab mir einen Kaffee und wir sprachen lange.", en: "She gave me a coffee and we talked for a long time." },
          { de: "Damals lebte die Familie auf dem Land.", en: "Back then the family lived in the countryside." },
        ],
      },
      {
        heading: "Common Mistakes with Präteritum",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Using Perfekt in a narrative when Präteritum is needed:**\n   ❌ Ich bin ins Wald gegangen und habe einen Freund getroffen. (sounds awkward in a written story)\n   ✅ Ich ging in den Wald und traf einen Freund. (correct — written narrative uses Präteritum)\n\n2. **Wrong stem vowel in strong verbs:**\n   ❌ Gestern sang ich im Chor. (using present tense)\n   ✅ Gestern sang ich im Chor. → Damals sang ich im Chor. (correct Präteritum form)\n\n3. **Wrong ending for regular verbs:**\n   ❌ Sie kaufen das Buch. (present tense)\n   ✅ Sie kaufte das Buch. (correct past tense with -te)\n\n4. **Mixing present and past tenses in a narrative:**\n   ❌ Er kam nach Hause und liest das Buch. (mixing Präteritum + Präsens)\n   ✅ Er kam nach Hause und las das Buch. (consistent — both Präteritum)\n\n5. **Incorrect weak verb formation:**\n   ❌ Ich gehe nach Hause. → Ich gegangen. (incomplete)\n   ✅ Ich ging nach Hause. (correct Präteritum of gehen)",
      },
      {
        heading: "Übung — Ein interessanter Tag (A Day in the Past)",
        note: "Fill in the blanks with the correct Präteritum form of the verb in parentheses. Mix of regular and irregular verbs.\n\n**Ein interessanter Tag:**\n\nGestern _______ (1) ich früh aufstehen. Ich _______ (2) Kaffee trinken und _______ (3) schnell das Frühstück essen. Dann _______ (4) ich zur Universität fahren. Mein Freund _______ (5) schon auf mich warten. Wir _______ (6) zusammen in den Vorlesungssaal gehen. Der Professor _______ (7) sehr interessant über Literatur sprechen. Die Vorlesung _______ (8) zwei Stunden dauern. Nach der Vorlesung _______ (9) ich ein Mittagessen in der Mensa essen. Am Nachmittag _______ (10) ich zur Bibliothek fahren und ein Buch über Kunstgeschichte finden.",
      },
      {
        heading: "Antworten & Erklärung — Das Präteritum",
        table: {
          headers: ["Answer", "Verb Type (regular/strong)", "Base Form", "Why (English explanation)", "Example"],
          rows: [
            ["musste", "regular (modal verb)", "müssen", "past tense of müssen — 'had to'", "musste aufstehen = had to get up"],
            ["trank", "strong", "trinken", "stem vowel changes i → a in past", "trank Kaffee = drank coffee"],
            ["aß", "strong", "essen", "stem vowel e → a, also complete stem change", "aß Frühstück = ate breakfast"],
            ["fuhr", "strong", "fahren", "stem vowel a → u in past", "fuhr zur Universität = drove to university"],
            ["wartete", "regular", "warten", "regular verb — adds -te ending", "wartete auf mich = waited for me"],
            ["gingen", "strong", "gehen", "stem vowel e → i in past", "gingen zusammen = went together"],
            ["sprach", "strong", "sprechen", "stem vowel e → a in past", "sprach über Literatur = spoke about literature"],
            ["dauerte", "regular", "dauern", "regular verb — adds -te ending", "dauerte zwei Stunden = lasted two hours"],
            ["aß", "strong", "essen", "stem vowel e → a, complete stem change", "aß Mittagessen = ate lunch"],
            ["fuhr", "strong", "fahren", "stem vowel a → u in past", "fuhr zur Bibliothek = drove to library"],
          ],
        },
      },
    ],
  },
  {
    id: "adjektivierung",
    level: "a2",
    icon: "🧵",
    title: "Adjektivierung — Building Adjectives with Suffixes",
    subtitle: "Turning nouns and verbs into adjectives with -lich, -ig, -isch, -bar, and -los — a huge vocabulary-building shortcut.",
    sections: [
      {
        heading: "What is Adjektivierung? (Lernziele)",
        note: "**Lernziele:** build adjectives using the suffixes -lich, -ig, -isch, -bar, and -los, and use these new adjectives correctly in a sentence. German lets you turn a noun or verb you already know into a brand-new adjective just by adding one of five suffixes. These new adjectives can also be used as adverbs, without changing their form.",
        examples: [
          { de: "Das Lied finde ich schrecklich.", en: "I find the song terrible. (die Schrecken → schrecklich)" },
          { de: "Es ist überhaupt nicht tanzbar.", en: "It's not danceable at all. (tanzen → tanzbar)" },
        ],
      },
      {
        heading: "-lich, -ig, -isch: how they're formed",
        note: "Sometimes the last part of the original word is dropped (die Akustik → akustisch; die Eile → eilig). Sometimes a vowel becomes an **Umlaut** (kaufen → käuflich; die Gefahr → gefährlich). There's no single universal rule — but recognizing the pattern helps you guess new words.",
        examples: [
          { de: "Sarah ist zu spät aufgestanden, deshalb hat sie es eilig.", en: "Sarah got up too late, that's why she's in a hurry. (die Eile → eilig)" },
          { de: "Das ist mal wieder typisch.", en: "That's typical again. (der Typ → typisch)" },
          { de: "Sie sollte nicht zu schnell fahren, das ist sehr gefährlich.", en: "She shouldn't drive too fast, that's very dangerous. (die Gefahr → gefährlich, with Umlaut)" },
        ],
      },
      {
        heading: "-lich, -ig, -isch: what they mean",
        note: "● **-lich** says the adjective has **something to do with** the original word.\n● **-ig** says something **is present/exists** (the quality is there).\n● **-isch** is often formed from nouns for **living beings**, meaning 'is like' that noun — it can also be formed from non-living nouns, meaning 'belongs to' that thing.",
        connectors: [
          {
            word: "-lich (related to)",
            usage: "One of the most productive suffixes — forms adjectives from nouns and verbs constantly.",
            examples: [
              { de: "der Beruf → beruflich", en: "the profession → professional" },
              { de: "der Freund → freundlich", en: "the friend → friendly" },
              { de: "das Haus → häuslich", en: "the house → domestic/homely" },
              { de: "die Absicht → absichtlich", en: "the intention → intentional" },
            ],
          },
          {
            word: "-ig (having/full of)",
            usage: "Expresses that a quality is present.",
            examples: [
              { de: "der Wahnsinn → wahnsinnig", en: "madness → insane/incredibly (very common intensifier)" },
              { de: "die Schuld → schuldig", en: "the guilt → guilty" },
              { de: "voll → völlig", en: "full → completely" },
              { de: "die Nerven → nervig", en: "the nerves → annoying" },
            ],
          },
          {
            word: "-isch (like / belonging to)",
            usage: "Common for nationalities, ideologies, and fields of study/interest.",
            examples: [
              { de: "Joshua ist künstlerisch, aber auch politisch interessiert.", en: "Joshua is artistically but also politically interested." },
              { de: "der Fantast → fantastisch", en: "the fantasist → fantastic" },
              { de: "die Philosophie → philosophisch", en: "philosophy → philosophical" },
              { de: "die Mode → modisch", en: "fashion → fashionable" },
            ],
          },
        ],
      },
      {
        heading: "Practice: -lich, -ig, -isch in context",
        note: "Match the sentence to the right adjective.",
        table: {
          headers: ["Sentence", "Adjective"],
          rows: [
            ["Markus macht viel Sport. Er ist sehr ___.", "sportlich"],
            ["Das Bild hat viele Farben. Es ist ___.", "farbig"],
            ["Ich fahre jeden Tag Fahrrad. Ich fahre ___ Fahrrad.", "täglich"],
            ["Ich kann den Schriftsteller kaum verstehen. Sein Buch ist nicht ___.", "verständlich"],
            ["Inga liebt Mode. Sie ist ___ gekleidet.", "modisch"],
          ],
        },
      },
      {
        heading: "Doppelbildungen with -ig/-lich — time expressions: duration vs. repetition",
        note: "When both -ig and -lich can attach to a time word, they split the meaning: a time word with **-ig** describes **duration** (how long something lasts); the same word with **-lich** describes **repetition** (how often something happens).",
        table: {
          headers: ["Example", "Meaning type"],
          rows: [
            ["Das elfminütige Lied ist ein echtes Meisterwerk.", "Dauer (duration) — -ig"],
            ["Die S-Bahn fährt abends viertelstündlich.", "Wiederholung (repetition) — -lich"],
            ["Das Magazin erscheint monatlich.", "Wiederholung (repetition) — -lich"],
            ["Sie schaut minütlich aufs Handy.", "Wiederholung (repetition) — -lich"],
            ["Die zwölfstündige Fahrt nach Konstanz war anstrengend.", "Dauer (duration) — -ig"],
            ["Das Paar trennte sich nach siebenjähriger Beziehung.", "Dauer (duration) — -ig"],
          ],
        },
      },
      {
        heading: "Doppelbildungen with -lich/-isch — neutral vs. negative",
        note: "When both -lich and -isch can attach to the same noun, **-lich** is **neutral** (just 'has something to do with X'), while **-isch** is **negative/belittling** (an insult, implying someone should know better). Exception: **heimlich** (secretly) and **heimisch** (native/local) are unrelated meanings, not a neutral/negative pair.",
        table: {
          headers: ["Noun", "Neutral (-lich)", "Negative (-isch)"],
          rows: [
            ["das Kind (child)", "kindlich — childlike (e.g. facial features)", "kindisch — childish (an adult acting immaturely)"],
            ["der Bauer (farmer)", "bäuerlich — rural/rustic", "bäurisch — boorish, unrefined"],
            ["das Dorf (village)", "dörflich — village-like, rural", "dörfisch — provincial, unsophisticated (insulting)"],
          ],
        },
      },
      {
        heading: "The suffix -bar: verb → adjective (possibility)",
        note: "**-bar** turns a **verb** into an adjective. The verb's **-en** ending is dropped, and -bar is attached to the stem. It expresses that something **can be done** — a possibility.",
        table: {
          headers: ["Verb", "Adjective (-bar)"],
          rows: [
            ["essen (to eat)", "essbar (edible)"],
            ["machen (to do/make)", "machbar (doable, feasible)"],
            ["trennen (to separate)", "trennbar (separable)"],
            ["verfügen (to have available)", "verfügbar (available)"],
            ["austauschen (to exchange)", "austauschbar (interchangeable)"],
            ["identifizieren (to identify)", "identifizierbar (identifiable)"],
          ],
        },
      },
      {
        heading: "The suffix -los: noun → adjective (absence)",
        note: "**-los** turns a **noun** into an adjective, expressing that something is **missing or not there**. For easier pronunciation, some words get a connecting **Fugen-s** or **Fugen-n** before -los.",
        table: {
          headers: ["Noun", "Adjective (-los)"],
          rows: [
            ["das Haar (hair)", "haarlos (hairless)"],
            ["die Farbe (color)", "farblos (colorless)"],
            ["die Wolke (cloud)", "wolkenlos (cloudless — Fugen-n)"],
            ["die Lücke (gap)", "lückenlos (gapless, complete — Fugen-n)"],
            ["die Grenze (border/limit)", "grenzenlos (boundless — Fugen-n)"],
            ["die Arbeit (work)", "arbeitslos (unemployed — Fugen-s)"],
          ],
        },
      },
      {
        heading: "More practice with -bar and -los",
        table: {
          headers: ["Base word", "Adjective"],
          rows: [
            ["reparieren (to repair)", "reparierbar (repairable)"],
            ["greifen (to grasp)", "greifbar (graspable, tangible)"],
            ["hören (to hear)", "hörbar (audible)"],
            ["lesen (to read)", "lesbar (readable)"],
            ["die Bedeutung (meaning)", "bedeutungslos (meaningless)"],
            ["die Freude (joy)", "freudlos (joyless)"],
            ["der Geschmack (taste)", "geschmacklos (tasteless)"],
            ["der Respekt (respect)", "respektlos (disrespectful)"],
            ["belasten (to burden)", "belastbar (resilient, able to handle stress)"],
          ],
        },
      },
      {
        heading: "Quick reference — which suffix, and what does it mean?",
        table: {
          headers: ["Suffix", "Built from", "Meaning"],
          rows: [
            ["-lich", "nouns, verbs", "has something to do with X (neutral)"],
            ["-ig", "nouns", "X is present/exists; also marks duration on time words"],
            ["-isch", "nouns (esp. living beings)", "is like X, or belongs to X — often negative when paired with -lich"],
            ["-bar", "verbs (drop -en)", "can be X-ed (possibility)"],
            ["-los", "nouns", "X is missing/absent"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Mein chaotischer Montag",
        note: "Read this short A2-level text. Underline every adjective formed with -lich, -ig, -isch, -bar, or -los.\n\nHeute war ein wirklich chaotischer Tag! Ich bin zu spät aufgestanden, deshalb hatte ich es furchtbar eilig. Mein Kaffee war geschmacklos, weil ich vergessen hatte, Zucker zu kaufen — wie typisch für einen Montag!\n\nIm Büro war mein Chef ziemlich unfreundlich, weil ich zu spät war. Das Problem war aber nicht lösbar, denn der Bus hatte einfach keine Verspätung — ich war einfach zu langsam. Zum Glück ist mein Kollege Jonas sehr hilfsbereit und geduldig. Er ist auch künstlerisch begabt und hat mir ein lustiges Bild gemalt, um mich aufzumuntern.\n\nAm Abend war ich total antriebslos und wollte nur noch schlafen. Aber dann rief meine Schwester an, und wir haben stundenlang gelacht. Am Ende war der Tag doch nicht ganz hoffnungslos!",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["chaotisch", "chaotic"],
            ["furchtbar", "terrible/terribly"],
            ["hilfsbereit", "helpful, willing to help"],
            ["begabt", "talented, gifted"],
            ["aufmuntern", "to cheer someone up"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer using an adjective formed with one of the five suffixes, just like in the passage.",
        table: {
          headers: ["Frage", "Antwort (mit Adjektiv)"],
          rows: [
            ["Wie war der Kaffee am Morgen?", "Der Kaffee war geschmacklos."],
            ["Wie war der Chef, weil die Person zu spät war?", "Der Chef war unfreundlich."],
            ["War das Problem mit dem Bus lösbar?", "Nein, das Problem war nicht lösbar."],
            ["Was für ein Kollege ist Jonas?", "Jonas ist hilfsbereit und künstlerisch begabt."],
            ["Wie fühlte sich die Person am Abend zuerst?", "Sie war antriebslos."],
          ],
        },
      },
      {
        heading: "Bonus idioms: sich diebisch freuen & ein zahnloser Tiger",
        note: "**sich diebisch freuen** (literally 'to be thievishly happy') means to be **secretly delighted** about something — especially mischievous or sly satisfaction. **Ein zahnloser Tiger sein** (literally 'to be a toothless tiger') describes someone who acts authoritative and demands respect, but has **no real power** to back it up.",
        examples: [
          { de: "Mari freut sich diebisch, dass sie so ein gutes Versteck gefunden hat.", en: "Mari is secretly delighted that she found such a good hiding spot." },
          { de: "Unser Vermieter ist nur ein zahnloser Tiger. Die Hausverwaltung entscheidet alles.", en: "Our landlord is just a toothless tiger. The property management decides everything." },
        ],
      },
      {
        heading: "Sentence Patterns — Adjective Suffixes & Formations",
        note: "German uses 5 main suffixes to build adjectives from nouns and verbs:\n\n**-bar** (like -able in English): adds 'capable of being'\n• trinken → trinkbar (drinkable)\n• essen → essbar (edible)\n• lesen → lesbar (readable)\n\n**-lich** (very common): adds 'having the quality of'\n• die Freundschaft → freundlich (friendly)\n• der Wissenschaft → wissenschaftlich (scientific)\n• die Höflichkeit → höflich (polite)\n\n**-isch** (adds 'characteristic of / like')\n• die Romantik → romantisch (romantic)\n• die Musik → musikalisch (musical)\n• Amerika → amerikanisch (American)\n\n**-ig** (adds 'full of / having')\n• der Fleiß → fleißig (hardworking/diligent)\n• die Lust → lustig (funny/cheerful)\n• die Trauer → traurig (sad)\n\n**-los** (means 'without')\n• die Hoffnung → hoffnungslos (hopeless)\n• die Zahl → zahllos (countless)\n• die Angst → angstlos (fearless)",
        examples: [
          { de: "Das Wasser ist nicht trinkbar.", en: "The water is not drinkable." },
          { de: "Mein Lehrer ist sehr freundlich.", en: "My teacher is very friendly." },
          { de: "Diese Musik ist romantisch.", en: "This music is romantic." },
          { de: "Mein Bruder ist sehr fleißig.", en: "My brother is very hardworking." },
          { de: "Ohne deine Hilfe bin ich hoffnungslos.", en: "Without your help, I'm hopeless." },
        ],
      },
      {
        heading: "Common Mistakes with Adjektivierung",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Wrong suffix for the base word:**\n   ❌ ein achtbar Moment (incorrect suffix for 'Acht' — respect)\n   ✅ ein achtungswert Moment / ein beachtlicher Moment (correct suffix)\n\n2. **Incorrect spelling when adding suffix:**\n   ❌ ein hoffnungbar Plan (mixing -bar with wrong stem)\n   ✅ ein hoffnungsvoll Plan (correct — using -voll suffix)\n\n3. **Wrong meaning/interpretation:**\n   ❌ ein zahlreicher Tag (should not use -reich here)\n   ✅ ein zahlloser Tag (meaning 'countless' — using -los correctly)\n\n4. **Not changing article/ending correctly:**\n   ❌ das freundliche Lehrer (adjective doesn't agree in gender/number)\n   ✅ der freundliche Lehrer (masculine singular — article + adjective agree)\n\n5. **Using non-adjective suffix:**\n   ❌ ein freundlichkeit Mensch (using noun suffix -keit)\n   ✅ ein freundlicher Mensch (using adjective suffix -lich)",
      },
      {
        heading: "Übung — Menschen und Eigenschaften (People and Characteristics)",
        note: "Fill in the blanks with derived adjectives using the correct suffix from the parentheses and correct article endings.\n\n**Menschen und Eigenschaften:**\n\nMein Lehrer ist sehr _______ (1, freundlich). Das war eine sehr _______ (2, Hoffnung) Idee. Das Problem ist leider _______ (3, Hoffnung). Dieser Roman ist sehr _______ (4, Romantik). Mein Mitschüler Jonas ist _______ (5, Fleiß) und _______ (6, Kunst). Das Wasser ist _______ (7, trinken). Die Musik war _______ (8, Musik) und sehr schön. Meine Schwester ist _______ (9, lustig) und _______ (10) fröhlich. Der Film war _______ (11, Langweile), aber auch _______ (12, Belehrung).",
      },
      {
        heading: "Antworten & Erklärung — Adjektivierung",
        table: {
          headers: ["Base Word", "Suffix", "Resulting Adjective", "Meaning", "Example"],
          rows: [
            ["die Freundschaft", "-lich", "freundlich", "friendly / kind", "Ein freundlicher Lehrer"],
            ["die Hoffnung", "-los", "hoffnungslos", "hopeless", "Eine hoffnungslose Situation"],
            ["die Hoffnung", "-voll", "hoffnungsvoll", "full of hope / promising", "Eine hoffnungsvolle Idee"],
            ["die Romantik", "-isch", "romantisch", "romantic", "Ein romantischer Roman"],
            ["der Fleiß", "-ig", "fleißig", "hardworking / diligent", "Ein fleißiger Schüler"],
            ["die Kunst", "-isch", "künstlerisch", "artistic", "Ein künstlerisches Talent"],
            ["trinken", "-bar", "trinkbar", "drinkable", "Trinkbares Wasser"],
            ["die Musik", "-alisch", "musikalisch", "musical", "Ein musikalisches Kind"],
            ["die Lust", "-ig", "lustig", "funny / cheerful", "Ein lustiger Film"],
            ["die Langeweile", "-ig", "langweilig", "boring", "Ein langweiliger Film"],
          ],
        },
      },
    ],
  },
  {
    id: "konjunktiv-ii",
    level: "a2",
    icon: "💭",
    title: "Konjunktiv II — Wishes, Conditions & Polite Requests",
    subtitle: "The 'unreal' mood: würde/hätte/wäre and company — for wishes that aren't true yet, hypothetical conditions, advice, and sounding politer.",
    sections: [
      {
        heading: "What is Konjunktiv II, and what is it for? (Lernziele)",
        note: "**Lernziele:** form the Konjunktiv II and use it to express wishes, conditions, and advice. The Konjunktiv II expresses wishes or ideas that **aren't possible right now** — things that are unreal, hypothetical, or just imagined. It's also used for **irreale Bedingungen** (unreal conditions, 'if... then...' situations that don't exist in reality) and to sound **very polite**.",
        examples: [
          { de: "Ich hätte gern ein teures Auto.", en: "I would like an expensive car. (but I don't have one)" },
          { de: "Maria wäre gern Ärztin, aber das ist nicht möglich.", en: "Maria would like to be a doctor, but that's not possible." },
          { de: "Wenn ich morgen frei hätte, würde ich ausschlafen.", en: "If I had tomorrow off, I'd sleep in. (unreal condition)" },
          { de: "Könnten Sie mir bitte helfen?", en: "Could you please help me? (polite request)" },
        ],
      },
      {
        heading: "Four everyday uses of Konjunktiv II",
        table: {
          headers: ["Indikativ", "Konjunktiv II", "Meaning/use"],
          rows: [
            ["Ich bin Bäcker.", "Wenn ich doch Astronaut wäre!", "irrealer Wunsch (unreal wish)"],
            ["Kannst du mir den Zucker geben?", "Könntest du mir den Zucker geben?", "Höflichkeit (politeness)"],
            ["Du sollst zum Arzt gehen.", "Du solltest zum Arzt gehen.", "Ratschlag (advice)"],
            ["Wir können uns morgen treffen.", "Wir könnten uns morgen treffen.", "Vorschlag (suggestion)"],
          ],
        },
      },
      {
        heading: "Bildung — the würde-Form (for most verbs)",
        note: "For **most verbs**, you don't conjugate the verb itself in the Konjunktiv II — instead you use a conjugated form of **werden** + the verb in the **Infinitiv**, pushed to the end. This is called the **würde-Form**. A handful of verbs — **sein, haben**, and the modal verbs — use their own direct Konjunktiv II form instead of würde + infinitive (see below).",
        table: {
          headers: ["Indikativ", "Konjunktiv II (würde-Form)"],
          rows: [
            ["Maria fährt ein altes Auto.", "Sie würde lieber ein neues Auto fahren."],
            ["Wir haben viel Arbeit.", "Wir hätten gern mehr Freizeit. (haben uses its own form, not würde)"],
            ["Du kannst Französisch sprechen.", "Ich könnte auch Französisch sprechen, wenn ich einen Sprachkurs machen würde."],
          ],
        },
      },
      {
        heading: "werden, sein, haben in the Konjunktiv II",
        note: "These three building blocks appear constantly — memorize them first.",
        table: {
          headers: ["Pronoun", "werden", "sein", "haben"],
          rows: [
            ["ich", "würde", "wäre", "hätte"],
            ["du", "würdest", "wärst", "hättest"],
            ["er, sie, es", "würde", "wäre", "hätte"],
            ["wir", "würden", "wären", "hätten"],
            ["ihr", "würdet", "wärt", "hättet"],
            ["sie, Sie", "würden", "wären", "hätten"],
          ],
        },
      },
      {
        heading: "How the present Konjunktiv II is built (for sein/haben/irregular verbs)",
        note: "Take the verb's **Präteritum** stem, and if the vowel is **a, o, or u**, add an **Umlaut** (a→ä, o→ö, u→ü). This is how sein (war → wäre), haben (hatte → hätte), and several irregular verbs form their Konjunktiv II.",
        table: {
          headers: ["Infinitiv", "Präteritum", "Konjunktiv II (ich-Form)"],
          rows: [
            ["gehen", "ging", "ginge"],
            ["kommen", "kam", "käme"],
            ["sehen", "sah", "sähe"],
            ["lassen", "ließ", "ließe"],
            ["geben", "gab", "gäbe"],
            ["bleiben", "blieb", "bliebe"],
            ["wissen", "wusste", "wüsste"],
            ["bringen", "brachte", "brächte"],
            ["brauchen", "brauchte", "bräuchte"],
          ],
        },
      },
      {
        heading: "Which Konjunktiv II forms do people actually say?",
        note: "Most of these irregular Konjunktiv II forms (ginge, käme, bliebe...) sound quite literary/formal in everyday speech — native speakers usually prefer the **würde-Form** instead (würde gehen, würde kommen, würde bleiben). The big exceptions that **are** used often, even in casual speech, are **wissen** (wüsste) and **brauchen** (bräuchte), plus of course sein, haben, and the modal verbs.",
        examples: [
          { de: "Ich wüsste gern mehr über das antike Griechenland.", en: "I'd like to know more about ancient Greece." },
          { de: "Ich bräuchte wirklich viel mehr Zeit für mich und meine Familie.", en: "I'd really need a lot more time for myself and my family." },
        ],
      },
      {
        heading: "Modalverben im Konjunktiv II",
        note: "Modal verbs have their own Konjunktiv II forms, used constantly in everyday German (much more common than the würde-Form). **dürfen, können, mögen, müssen** take an **Umlaut**; **sollen** and **wollen** do **not**.",
        table: {
          headers: ["Indikativ", "Konjunktiv II"],
          rows: [
            ["ich darf", "ich dürfte"],
            ["du kannst", "du könntest"],
            ["er/sie/es mag", "er/sie/es möchte"],
            ["wir müssen", "wir müssten"],
            ["ihr sollt", "ihr solltet"],
            ["sie wollen", "sie wollten"],
          ],
        },
      },
      {
        heading: "Irreale Konditionalsätze — unreal 'if' sentences",
        note: "An irreal conditional describes a situation that **doesn't exist in reality** — a hypothetical. The wenn-clause (Nebensatz, verb at the end) connects to the main clause, which uses Konjunktiv II too.",
        examples: [
          { de: "Das Hotel wäre perfekt, wenn es einen Pool hätte.", en: "The hotel would be perfect if it had a pool." },
          { de: "Ich wäre so glücklich, wenn weniger Leute am Strand wären.", en: "I would be so happy if there were fewer people on the beach." },
          { de: "Ich würde besser schlafen, wenn die Zimmernachbarn nicht so viel feiern würden.", en: "I would sleep better if the neighbors didn't party so much." },
          { de: "Es wäre mir lieber, wenn das Wetter nicht so heiß wäre.", en: "I would prefer it if the weather weren't so hot." },
        ],
      },
      {
        heading: "Konjunktiv II der Vergangenheit (past)",
        note: "To talk about an unreal wish or condition **in the past** ('if only I had...'), build it like the Perfekt: keep the **Partizip II**, but put the auxiliary (**sein** or **haben**) into the **Konjunktiv II** instead of the Präsens.",
        table: {
          headers: ["Indikativ", "Konjunktiv II der Vergangenheit"],
          rows: [
            ["Vivienne ist zu spät gekommen.", "Vivienne wäre nicht zu spät gekommen, wenn der Bus pünktlich gewesen wäre."],
            ["Silvio hat einen neuen Job bekommen.", "Silvio hätte den Job bekommen, wenn er sich beworben hätte."],
            ["Er hat das nicht gemacht.", "Er hätte das nicht gemacht, wenn du es ihm erklärt hättest."],
          ],
        },
      },
      {
        heading: "Quick reference — building every Konjunktiv II form",
        table: {
          headers: ["Situation", "How to build it"],
          rows: [
            ["Most verbs, present", "würde + Infinitiv (würde-Form)"],
            ["sein, haben, present", "wäre / hätte (own Konjunktiv II form)"],
            ["Modal verbs, present", "own form: dürfte/könnte/möchte/müsste/solltest/wollte"],
            ["Irregular verbs, literary present", "Präteritum stem + Umlaut (a/o/u → ä/ö/ü): ginge, käme, wüsste"],
            ["Any verb, past (unreal wish/condition about the past)", "hätte/wäre (Konjunktiv II) + Partizip II"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Mein Traumtag",
        note: "Read this short A2-level text, full of wishes and unreal conditions in the Konjunktiv II.\n\nWenn ich einen freien Tag hätte, würde ich lange ausschlafen. Ich hätte gern ein großes Frühstück mit frischem Brot und Kaffee. Danach würde ich einen langen Spaziergang im Park machen, wenn das Wetter schön wäre.\n\nIch wäre so glücklich, wenn ich mehr Zeit mit meinen Freunden verbringen könnte. Wir würden zusammen kochen und den ganzen Nachmittag reden. Abends könnten wir vielleicht ins Kino gehen, wenn es einen guten Film gäbe.\n\nWenn ich mutiger wäre, würde ich auch mal etwas Neues ausprobieren, zum Beispiel Tanzen lernen. Aber leider habe ich im Moment keine Zeit dafür — vielleicht nächstes Jahr!",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["ausschlafen", "to sleep in"],
            ["verbringen", "to spend (time)"],
            ["mutig", "brave, courageous"],
            ["ausprobieren", "to try out"],
            ["frisch", "fresh"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer using the Konjunktiv II, just like in the passage.",
        table: {
          headers: ["Frage", "Antwort (im Konjunktiv II)"],
          rows: [
            ["Was würde die Person an einem freien Tag machen?", "Sie würde lange ausschlafen."],
            ["Wann würde die Person einen Spaziergang machen?", "Wenn das Wetter schön wäre."],
            ["Wann wäre die Person glücklich?", "Wenn sie mehr Zeit mit ihren Freunden verbringen könnte."],
            ["Wann könnten sie ins Kino gehen?", "Wenn es einen guten Film gäbe."],
            ["Was würde die Person machen, wenn sie mutiger wäre?", "Sie würde etwas Neues ausprobieren, zum Beispiel Tanzen lernen."],
          ],
        },
      },
      {
        heading: "Bonus idioms: Hätte, hätte, Fahrradkette & zu wünschen übrig lassen",
        note: "**Hätte, hätte, Fahrradkette** (literally 'would have, would have, bicycle chain' — the rhyme is the whole point!) is a cheeky response to someone complaining 'if only I had...' after it's too late to change anything — roughly 'well, you didn't, so too bad now'. **Etwas lässt zu wünschen übrig** means something is **not as good as it should be** — it falls short of expectations.",
        examples: [
          { de: "Hätte ich doch die Flugtickets rechtzeitig gekauft! — Hätte, hätte, Fahrradkette. Jetzt ist es zu spät!", en: "If only I had bought the plane tickets in time! — Would have, would have... too late now!" },
          { de: "Der Schokokuchen lässt zu wünschen übrig. Ich dachte, er hätte mehr Schokolade.", en: "The chocolate cake leaves something to be desired. I thought it would have more chocolate." },
        ],
      },
      {
        heading: "Sentence Patterns — Wishes and Conditions",
        note: "**Pattern 1: würde + Infinitive Construction (most common for A2)**\n• Ich würde gerne reisen. (I would like to travel.)\n• Wenn ich Zeit hätte, würde ich reisen. (If I had time, I would travel.)\n\n**Pattern 2: Direct Konjunktiv II Forms (irregular/strong verbs — especially hätte, wäre)**\n• Ich hätte Lust. (I would have the urge / desire.)\n• Wenn ich Zeit hätte... (If I had time...)\n• Ich wäre glücklich. (I would be happy.)\n\n**Pattern 3: Polite Requests (Conditional + verbs)**\n• Könnte ich...? (Could I...?)\n• Würdest du...? (Would you...?)\n• Dürfte ich...? (Might I...?)\n\n**Pattern 4: Unreal/Hypothetical Situations**\n• Wenn das Wetter schön wäre, würde ich spazieren gehen.\n   (If the weather were nice, I would go for a walk.)\n• Wenn ich mehr Geld hätte, würde ich eine Reise machen.\n   (If I had more money, I would take a trip.)",
        examples: [
          { de: "Ich würde gerne ins Kino gehen.", en: "I would like to go to the cinema." },
          { de: "Wenn ich Zeit hätte, würde ich ein Buch lesen.", en: "If I had time, I would read a book." },
          { de: "Könntest du mir helfen?", en: "Could you help me?" },
          { de: "Wenn ich mutiger wäre, würde ich Tanzen lernen.", en: "If I were braver, I would learn to dance." },
          { de: "Wenn das möglich wäre, würden wir es sofort tun.", en: "If that were possible, we would do it right away." },
        ],
      },
      {
        heading: "Common Mistakes with Konjunktiv II",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Using Präteritum instead of Konjunktiv II:**\n   ❌ Wenn ich Zeit hatte, ging ich ins Kino. (sounds like a past habit, not hypothetical)\n   ✅ Wenn ich Zeit hätte, würde ich ins Kino gehen. (correct hypothetical)\n\n2. **Wrong auxiliary in würde + infinitive:**\n   ❌ Wenn ich Zeit bin, würde ich reisen. (incorrect auxiliary 'bin')\n   ✅ Wenn ich Zeit hätte, würde ich reisen. (correct — hätte in condition)\n\n3. **Missing infinitive after würde:**\n   ❌ Ich würde gerne. (incomplete — no verb!)\n   ✅ Ich würde gerne reisen. (complete — würde + infinitive)\n\n4. **Incorrect conditional structure — mixing tenses:**\n   ❌ Wenn ich Zeit habe, würde ich reisen. (mixing present 'habe' with Konjunktiv II)\n   ✅ Wenn ich Zeit hätte, würde ich reisen. (all in Konjunktiv II)\n\n5. **Confusion between strong verb forms and würde:**\n   ❌ Ich ginge ins Kino. (using archaic strong Konjunktiv II form — sounds very formal/old)\n   ✅ Ich würde ins Kino gehen. (modern standard — würde + infinitive)",
      },
      {
        heading: "Übung — Meine Träume und Pläne (My Dreams and Plans)",
        note: "Fill in the blanks with the correct Konjunktiv II form (würde + infinitive, hätte, or wäre).\n\n**Meine Träume und Pläne:**\n\nWenn ich mehr Zeit _______ (1), _______ (2) ich reisen. Ich _______ (3) gerne nach Spanien fahren. Wenn ich mehr Geld _______ (4), _______ (5) ich ein Auto kaufen. Mein Bruder _______ (6) gerne in einer großen Stadt wohnen. Wenn das Wetter schön _______ (7), _______ (8) wir einen Ausflug machen. Ich _______ (9) lieber schwimmen gehen statt Hausaufgaben zu machen. Wenn die Schule interessanter _______ (10), _______ (11) die Schüler mehr lernen. Könntest _______ (12) mir helfen? Dürfte _______ (13) ich dich etwas fragen?",
      },
      {
        heading: "Antworten & Erklärung — Konjunktiv II",
        table: {
          headers: ["Base Form", "Konjunktiv II Form", "Type (würde/hätte/wäre)", "Why (English explanation)", "Example"],
          rows: [
            ["haben (to have)", "hätte", "strong verb Konjunktiv II", "unreal condition — 'if I had time'", "Wenn ich Zeit hätte, würde ich reisen."],
            ["würde reisen", "würde reisen", "würde + infinitive", "hypothetical action — 'I would travel'", "Wenn ich Zeit hätte, würde ich reisen."],
            ["mögen/möchte (to like)", "würde...gerne machen", "würde + infinitive", "polite wish/desire — 'would like to do'", "Ich würde gerne nach Spanien fahren."],
            ["haben", "hätte", "strong verb Konjunktiv II", "unreal possession — 'if I had money'", "Wenn ich Geld hätte, würde ich ein Auto kaufen."],
            ["würde wohnen", "würde wohnen", "würde + infinitive", "hypothetical action — 'would live'", "Mein Bruder würde gerne in einer Stadt wohnen."],
            ["sein", "wäre", "strong verb Konjunktiv II", "unreal condition — 'if the weather were nice'", "Wenn das Wetter schön wäre, würden wir einen Ausflug machen."],
            ["würde machen", "würde machen", "würde + infinitive", "hypothetical action — 'we would go on a trip'", "Wenn das Wetter schön wäre, würden wir einen Ausflug machen."],
            ["mögen/möchte", "würde lieber", "würde + infinitive", "preference — 'would rather'", "Ich würde lieber schwimmen gehen."],
            ["können", "könnte", "strong verb Konjunktiv II", "polite request — 'could you'", "Könntest du mir helfen?"],
            ["dürfen", "dürfte", "strong verb Konjunktiv II", "polite request — 'might I / may I'", "Dürfte ich dich etwas fragen?"],
          ],
        },
      },
    ],
  },
  {
    id: "adjektivdeklination",
    level: "a2",
    icon: "🏷️",
    title: "Adjektivdeklination — Adjective Endings Before a Noun",
    subtitle: "Builds on Dativ & Akkusativ: once an adjective stands in front of a noun, it needs the right ending — plus more dative verbs and the be- + Akkusativ pattern.",
    sections: [
      {
        heading: "Why do adjectives need an ending? (Lernziele)",
        note: "**Lernziele:** explain and confidently use Dativ and Akkusativ, and explain and use the verbs and prepositions that go with them. When an adjective stands **directly in front of a noun**, it must be declined — it gets an ending (like -er, -en, -e) that depends on the noun's **Genus** (gender), **Kasus** (case), **Numerus** (singular/plural), and the **type of article** in front of it.",
        examples: [
          { de: "Der Bauleiter trägt einen blauen Helm.", en: "The site manager is wearing a blue helmet." },
          { de: "Ein freundlicher Mitarbeiter spricht mit ihm.", en: "A friendly employee is speaking with him." },
          { de: "Das neue Bauprojekt wird beschlossen.", en: "The new construction project is being decided on." },
        ],
      },
      {
        heading: "After a der-word (definite article, dieser, jeder...)",
        note: "When a der-word already shows the gender/case clearly, the adjective just needs a light ending: **-e** or **-en**.",
        table: {
          headers: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
          rows: [
            ["Nominativ", "der gute Mann", "die gute Frau", "das gute Kind", "die guten Leute"],
            ["Akkusativ", "den guten Mann", "die gute Frau", "das gute Kind", "die guten Leute"],
            ["Dativ", "dem guten Mann", "der guten Frau", "dem guten Kind", "den guten Leuten"],
          ],
        },
      },
      {
        heading: "After an ein-word (ein, kein, mein, dein, sein, ihr, unser, euer, Ihr)",
        note: "An ein-word doesn't always show the gender clearly by itself (ein could be masculine or neuter) — so the adjective has to work a bit harder here, picking up the ending the article is 'missing' in three spots (marked in **bold**).",
        table: {
          headers: ["Case", "Maskulin", "Feminin", "Neutrum", "Plural"],
          rows: [
            ["Nominativ", "ein gut**er** Mann", "eine gute Frau", "ein gut**es** Kind", "keine guten Leute"],
            ["Akkusativ", "einen guten Mann", "eine gute Frau", "ein gut**es** Kind", "keine guten Leute"],
            ["Dativ", "einem guten Mann", "einer guten Frau", "einem guten Kind", "keinen guten Leuten"],
          ],
        },
      },
      {
        heading: "Quick pattern to remember",
        note: "Most slots just take **-en** — the exceptions are Nominativ (all genders) and Akkusativ Feminin/Neutrum, which take **-e** after a der-word, or pick up the article's 'missing' ending after an ein-word. When unsure, **-en** is the safest guess outside of those exception slots.",
        table: {
          headers: ["Situation", "Typical ending"],
          rows: [
            ["Nominativ Maskulin/Feminin/Neutrum, and Akkusativ Feminin/Neutrum", "-e (der-word) / matches article's own ending (ein-word)"],
            ["Everywhere else (Akkusativ Maskulin, all of Dativ, all Plural)", "-en"],
          ],
        },
      },
      {
        heading: "Practice: adjective endings in context",
        note: "From the letter 'Ein Brief eines Au-pair-Mädchens' — fill in the missing endings.",
        table: {
          headers: ["Gap-fill sentence", "Correct form"],
          rows: [
            ["Sehr geehrt___ Frau Schneider,", "Sehr geehrte Frau Schneider,"],
            ["...von mein___ wunderbar___ Leben hier zu berichten.", "...von meinem wunderbaren Leben hier zu berichten."],
            ["Ich habe vor Kurzem mit mein___ Gasteltern gesprochen.", "Ich habe vor Kurzem mit meinen Gasteltern gesprochen."],
            ["...ganz so, wie Sie es m___ geraten haben.", "...ganz so, wie Sie es mir geraten haben."],
            ["...dass ich nicht jeden Abend auf d___ klein___ Kinder aufpassen kann.", "...dass ich nicht jeden Abend auf die kleinen Kinder aufpassen kann."],
            ["Ich habe kein___ groß___ Schwierigkeiten, dem Kurs zu folgen.", "Ich habe keine großen Schwierigkeiten, dem Kurs zu folgen."],
            ["Mit d___ nett___ Kindern läuft es weiterhin gut: sie sind tatsächlich sehr gut___ Kinder!", "Mit den netten Kindern läuft es weiterhin gut: sie sind tatsächlich sehr gute Kinder!"],
            ["Vielen Dank und herzlich___ Grüße", "Vielen Dank und herzliche Grüße"],
          ],
        },
      },
      {
        heading: "More verbs that always take the Dativ",
        note: "You already know helfen, danken, gefallen, gehören, folgen, antworten, glauben, gratulieren, schmecken, and passen from the **Dative & Accusative** topic. Here are more frequent dative-only verbs to add to that list.",
        connectors: [
          {
            word: "zuhören (to listen to)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Hör mir bitte zu!", en: "Please listen to me!" },
              { de: "Die Kinder hören der Lehrerin aufmerksam zu.", en: "The children listen attentively to the teacher." },
            ],
          },
          {
            word: "zustimmen (to agree with)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Ich stimme dir voll und ganz zu.", en: "I agree with you completely." },
              { de: "Sie stimmte dem Vorschlag zu.", en: "She agreed to the suggestion." },
            ],
          },
          {
            word: "gelingen (to succeed / turn out well)",
            usage: "Case: Dative — the person is dative, the thing that succeeds is the subject.",
            examples: [
              { de: "Der Kuchen ist mir gut gelungen.", en: "The cake turned out well for me." },
              { de: "Es gelang ihm, die Prüfung zu bestehen.", en: "He succeeded in passing the exam." },
            ],
          },
          {
            word: "widersprechen (to contradict)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Widersprich mir nicht ständig!", en: "Don't constantly contradict me!" },
              { de: "Er widersprach seinem Chef.", en: "He contradicted his boss." },
            ],
          },
          {
            word: "nützen (to be useful to)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Das nützt mir gar nichts.", en: "That's no use to me at all." },
              { de: "Diese Erfahrung nützt dir später sicher.", en: "This experience will surely be useful to you later." },
            ],
          },
          {
            word: "passieren (to happen to)",
            usage: "Case: Dative for the person something happens to.",
            examples: [
              { de: "Was ist dir passiert?", en: "What happened to you?" },
              { de: "Mir ist gestern etwas Komisches passiert.", en: "Something strange happened to me yesterday." },
            ],
          },
          {
            word: "vertrauen (to trust)",
            usage: "Case: Dative only.",
            examples: [
              { de: "Ich vertraue dir.", en: "I trust you." },
              { de: "Sie vertraut ihrer besten Freundin alles an.", en: "She trusts her best friend with everything." },
            ],
          },
          {
            word: "fehlen (to be missing / to be missed)",
            usage: "Case: Dative for the person who's missing something or being missed.",
            examples: [
              { de: "Du fehlst mir sehr.", en: "I miss you a lot. (lit. you are missing to me)" },
              { de: "Ihm fehlt das nötige Geld.", en: "He's missing the necessary money." },
            ],
          },
          {
            word: "raten (to advise)",
            usage: "Case: Dative for the person advised.",
            examples: [
              { de: "Ich rate dir, früh zu buchen.", en: "I advise you to book early." },
              { de: "Der Arzt riet ihr, mehr zu schlafen.", en: "The doctor advised her to sleep more." },
            ],
          },
          {
            word: "drohen (to threaten)",
            usage: "Case: Dative for the person threatened.",
            examples: [
              { de: "Er drohte mir mit Konsequenzen.", en: "He threatened me with consequences." },
              { de: "Dem Unternehmen droht die Insolvenz.", en: "The company is threatened by insolvency." },
            ],
          },
          {
            word: "einfallen (to occur to / come to mind)",
            usage: "Case: Dative for the person the idea occurs to.",
            examples: [
              { de: "Mir fällt gerade nichts ein.", en: "Nothing's coming to mind right now." },
              { de: "Ihr fiel sofort eine gute Lösung ein.", en: "A good solution immediately occurred to her." },
            ],
          },
        ],
      },
      {
        heading: "Verbs with be- usually take the Akkusativ",
        note: "Verbs built with the inseparable prefix **be-** almost always take a **direct Akkusativobjekt**, with no preposition needed — be- essentially 'attaches' the object directly to the verb.",
        table: {
          headers: ["be- Verb", "Example"],
          rows: [
            ["bearbeiten (to work on/process)", "Ich bearbeite den Text."],
            ["beachten (to pay attention to/observe)", "Beachten Sie die Verkehrsregeln!"],
            ["besitzen (to own/possess)", "Er besitzt einen neuen Laptop."],
            ["bezahlen (to pay for)", "Wir bezahlen die Miete und Nebenkosten."],
            ["befahren (to drive on)", "Sie sollten diesen Weg nicht befahren."],
            ["besprechen (to discuss)", "Wir können Ihre Fragen telefonisch besprechen."],
            ["bestellen (to order)", "Ich bestelle frisches Obst beim Bauern."],
            ["besuchen (to visit)", "Nina besucht ihre Freunde."],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Annas Brief als Au-pair",
        note: "Read this short letter — notice the adjective endings after der-words and ein-words, plus the dative verbs and be-verbs in context.\n\nSehr geehrte Frau Schneider,\n\nheute finde ich endlich die Zeit, Ihnen von meinem wunderbaren Leben hier zu berichten. Ich habe vor Kurzem mit meinen Gasteltern gesprochen, ganz so, wie Sie es mir geraten haben. Sie haben verstanden, dass ich nicht jeden Abend auf die kleinen Kinder aufpassen kann.\n\nMit den netten Kindern läuft es weiterhin gut — sie sind tatsächlich sehr gute Kinder! Ich habe endlich mit dem wöchentlichen Konversationskurs begonnen, den ich so gerne machen wollte. Ich habe keine großen Schwierigkeiten, dem Kurs zu folgen. Es macht auch viel Spaß!\n\nWeil ich den Kurs nun besuche, finde ich schneller die richtigen Wörter, wenn ich mit den Kindern rede. Ihr Rat hat mir also sehr geholfen!\n\nVielen Dank und herzliche Grüße\nAnna",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["sehr geehrte/r", "dear (formal letter opening)"],
            ["die Gasteltern (nur Pl.)", "the host parents"],
            ["aufpassen (auf + Akk)", "to look after, keep an eye on"],
            ["der Rat (nur Sg.)", "the advice"],
            ["herzliche Grüße", "warm regards (letter closing)"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer with the correct adjective ending or dative verb, just like in the letter.",
        table: {
          headers: ["Frage", "Antwort"],
          rows: [
            ["Mit wem hat Anna gesprochen?", "Anna hat mit ihren Gasteltern gesprochen."],
            ["Worauf kann Anna nicht jeden Abend aufpassen?", "Sie kann nicht jeden Abend auf die kleinen Kinder aufpassen."],
            ["Wie sind die Kinder laut Anna?", "Sie sind sehr gute Kinder."],
            ["Womit hat Anna endlich begonnen?", "Sie hat mit dem wöchentlichen Konversationskurs begonnen."],
            ["Wie hat Frau Schneiders Rat Anna geholfen?", "Ihr Rat hat Anna sehr geholfen, mit den Kindern zu reden."],
          ],
        },
      },
      {
        heading: "Bonus phrases: nicht mein Fall & der Dativ ist dem Genitiv sein Tod",
        note: "**Das ist nicht (so) mein Fall** means 'that's not really my thing' — playing on **der Fall** also meaning 'case' (Kasus) in grammar. **Der Dativ ist dem Genitiv sein Tod** (literally 'the dative is the death of the genitive') humorously points out that in casual speech, people increasingly use the Dativ in places that technically call for the Genitiv (e.g. 'wegen dem Wetter' instead of the more correct 'wegen des Wetters').",
        examples: [
          { de: "Was ist nicht so dein Fall? — Grammatik ist nicht so mein Fall. Aber mit euch macht sie Spaß!", en: "What's not really your thing? — Grammar isn't really my thing. But it's fun with you all!" },
          { de: "Wegen dem schlechten Wetter konnte ich nicht kommen. — Wegen DES schlechten Wetters. Oh Mann, der Dativ ist dem Genitiv sein Tod!", en: "Because of the bad weather I couldn't come. — Because OF the bad weather (genitive). Oh man, the dative is killing the genitive!" },
        ],
      },
      {
        heading: "Sentence Patterns — Weak, Strong, and Mixed Endings",
        note: "**Pattern 1: Weak Endings (after definite articles: der, die, das)**\n• Weak adjectives use **-e** or **-en** endings (not -er, -es)\n• Der gute Mann (the good man — nominative masculine)\n• Die gute Frau (the good woman — nominative feminine)\n• Das gute Kind (the good child — nominative neuter)\n• Den guten Mann (accusative masculine)\n\n**Pattern 2: Strong Endings (no article)**\n• Adjectives show case/gender/number themselves\n• guter Mann (nominative masculine — no article)\n• gute Frau (nominative feminine — no article)\n• gutes Kind (nominative neuter — no article)\n• guten Mann (accusative masculine — no article)\n\n**Pattern 3: Mixed Endings (after ein, eine, kein, etc.)**\n• Ein guter Mann (nominative — 'ein' provides gender marker)\n• Eine gute Frau (nominative — 'eine' provides gender marker)\n• Ein gutes Kind (nominative — 'ein' provides gender marker)\n• Einen guten Mann (accusative — 'einen' shows accusative)\n\n**Pattern 4: Multiple Adjectives Before a Noun**\n• Alle adjectives get the SAME ending\n• der große, schöne Garten (the big, beautiful garden — both adjectives get -e)\n• einen großen, schönen Garten (accusative — both get -en)",
        examples: [
          { de: "Ich kaufe einen grünen Apfel.", en: "I'm buying a green apple." },
          { de: "Der rote Wein ist teuer.", en: "The red wine is expensive." },
          { de: "Sie trägt ein schwarzes Kleid.", en: "She's wearing a black dress." },
          { de: "Ich sehe einen großen, braunen Hund.", en: "I see a big, brown dog." },
        ],
      },
      {
        heading: "Common Mistakes with Adjektivdeklination",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Using weak ending without article:**\n   ❌ Ich kaufe den grünen Apfel. → Ich kaufe grüner Apfel. (wrong — no article, so needs strong ending)\n   ✅ Ich kaufe grüne Äpfel. / Ich kaufe einen grünen Apfel. (correct with or without article)\n\n2. **Wrong ending for case/gender/number:**\n   ❌ Der guten Mann (using feminine ending -en after masculine article)\n   ✅ Der gute Mann (masculine nominative with -e)\n\n3. **Incorrect agreement with noun:**\n   ❌ Das schöner Kind (adjective doesn't agree with neuter noun)\n   ✅ Das schöne Kind (neuter nominative with -e)\n\n4. **Confusion between weak and strong forms:**\n   ❌ Ein großen Haus (using weak ending -en after indefinite article in nominative)\n   ✅ Ein großes Haus (nominative neuter after ein — mixed ending -es)\n\n5. **Wrong ending for multiple adjectives:**\n   ❌ Der großen, schöner Garten (adjectives have different endings)\n   ✅ Der große, schöne Garten (all adjectives agree with same case/gender)",
      },
      {
        heading: "Übung — Einkaufen im Supermarkt (Shopping at the Supermarket)",
        note: "Fill in the blanks with the correct adjective endings (weak after definite articles, strong/mixed after ein/kein, etc.).\n\n**Im Supermarkt:**\n\nIch kaufe den _______ (1, rot) Apfel und die _______ (2, gelb) Bananen. Der _______ (3, frisch) Fisch kostet viel Geld. Ich möchte ein _______ (4, grün) Gemüse und ein _______ (5, braun) Brot. Die _______ (6, heiß) Suppe ist fertig. Er nimmt keinen _______ (7, teuer) Wein. Sie kauft einen _______ (8, blau) Regenschirm. Der _______ (9, jung) Verkäufer hilft uns gerne. Wir brauchen die _______ (10, italienisch) Pasta und die _______ (11, spanisch) Oliven. Das _______ (12, klein) Kind möchte ein _______ (13, süß) Bonbon. Die _______ (14, groß, schön) Blumen kosten zehn Euro.",
      },
      {
        heading: "Antworten & Erklärung — Adjektivdeklination",
        table: {
          headers: ["Adjective", "Article", "Case", "Gender", "Number", "Ending", "Why"],
          rows: [
            ["rot", "den", "accusative", "masculine", "singular", "-en", "weak ending after definite article in accusative"],
            ["gelb", "die", "accusative", "feminine", "plural", "-en", "weak ending after definite article in accusative"],
            ["frisch", "der", "nominative", "masculine", "singular", "-e", "weak ending after definite article in nominative"],
            ["grün", "ein", "accusative", "neuter", "singular", "-es", "mixed ending after ein in accusative neuter"],
            ["braun", "ein", "accusative", "neuter", "singular", "-es", "mixed ending after ein in accusative neuter"],
            ["heiß", "die", "nominative", "feminine", "singular", "-e", "weak ending after definite article in nominative"],
            ["teuer", "keinen", "accusative", "masculine", "singular", "-en", "weak ending after kein in accusative"],
            ["blau", "einen", "accusative", "masculine", "singular", "-en", "mixed ending after ein in accusative"],
            ["jung", "der", "nominative", "masculine", "singular", "-e", "weak ending after definite article in nominative"],
            ["italienisch", "die", "accusative", "feminine", "plural", "-en", "weak ending after definite article in accusative plural"],
          ],
        },
      },
    ],
  },
  {
    id: "genitiv",
    level: "a2",
    icon: "🔑",
    title: "Genitiv — Showing Possession & Belonging",
    subtitle: "The fourth case: who something belongs to — plus the von + Dativ shortcut everyone actually uses in speech.",
    sections: [
      {
        heading: "What is the Genitiv, and what is it for? (Lernziele)",
        note: "**Lernziele:** recognize and form the Genitiv, and use it in everyday German. The Genitiv shows **possession or belonging** — it answers the question **Wessen?** (Whose?). It usually stands **after** the noun it belongs to, not before.",
        examples: [
          { de: "Die Arbeit der Ärztin ist wirklich interessant.", en: "The doctor's work is really interesting." },
          { de: "Der Assistent der Ärztin macht Notizen.", en: "The doctor's assistant is taking notes." },
        ],
      },
      {
        heading: "Genitiv-Deklination — the full picture",
        note: "Typical for the Genitiv: Maskulin and Neutrum nouns add the ending **-(e)s**. Feminin nouns and the Plural get **no noun ending at all** — only the article changes.",
        table: {
          headers: ["Case/Article type", "Maskulin", "Feminin", "Neutrum", "Plural"],
          rows: [
            ["der-Wörter", "des alten Mannes", "der jungen Frau", "des kleinen Kindes", "der alten Männer"],
            ["ein-Wörter", "meines alten Mannes", "meiner jungen Frau", "meines kleinen Kindes", "meiner alten Männer"],
            ["kein Artikel", "—", "—", "—", "alter Männer"],
          ],
        },
      },
      {
        heading: "-s or -es? Three simple rules",
        table: {
          headers: ["Word ending", "Genitiv ending", "Example"],
          rows: [
            ["Zischlaute: s, ss, z, tz", "always -es", "der Platz → des Platzes"],
            ["-en, -el, -er", "always just -s", "der Vogel → des Vogels; der Körper → des Körpers"],
            ["Short words (1–2 Silben)", "often either -s or -es", "der Baum → des Baums or des Baumes"],
          ],
        },
      },
      {
        heading: "Practice: forming the Genitiv",
        table: {
          headers: ["Nominativ + sentence", "Genitiv form"],
          rows: [
            ["Das Kleid (das Mädchen) ist sehr bunt.", "des Mädchens"],
            ["Die Farbe (der Himmel) ist blau.", "des Himmels"],
            ["Die Farbe (die Hose) gefällt mir nicht.", "der Hose"],
            ["Das neue Buch (der Autor) ist interessant.", "des Autors"],
            ["Die Hand (der Mann) ist gebrochen.", "des Mannes"],
            ["Die Mütter (die Kinder) sind alle gekommen.", "der Kinder"],
          ],
        },
      },
      {
        heading: "Genitiv bei Eigennamen (names)",
        note: "Names work differently, because there's no article to show the case. The name itself comes **first** and gets an **-s** ending (no apostrophe in standard cases) — this works for all genders. If the name already ends in **s, ß, x, or z**, it gets an **apostrophe** instead of an extra -s.",
        table: {
          headers: ["Name", "Genitiv construction"],
          rows: [
            ["Nick", "Nicks Augen sind blau."],
            ["Mama", "Mamas Bluse ist sehr schön."],
            ["Clara", "Claras Erklärungen sind super."],
            ["Hugo", "Hugos Feedback ist sehr hilfreich."],
            ["Lukas (ends in -s)", "Lukas' Stimme klingt immer fröhlich."],
            ["Franz (ends in z)", "Franz' Buch"],
          ],
        },
      },
      {
        heading: "Der Genitiv im Alltag — the von + Dativ shortcut",
        note: "In **spoken German**, the Genitiv is very often replaced with **von + Dativ** instead — this is extremely common and sounds natural in casual conversation. The real Genitiv is reserved for more **formal** contexts (work, writing, official settings).",
        table: {
          headers: ["Genitiv (formal)", "von + Dativ (informal, spoken)"],
          rows: [
            ["Das Gesicht des Mädchens ist schön.", "Das Gesicht von dem Mädchen ist schön."],
            ["Die Blumen der Frau riechen gut.", "Die Blumen von der Frau riechen gut."],
            ["Der Name des Mannes ist bekannt.", "Der Name von dem Mann ist bekannt."],
            ["Die Kita ist in der Nähe der Wohnung.", "Die Kita ist in der Nähe von der Wohnung."],
          ],
        },
      },
      {
        heading: "Präpositionen mit Genitiv",
        note: "You met **wegen, trotz, statt**, and **während** in the Prepositions topic as Genitiv prepositions (though trotz/wegen are often heard with the Dativ in casual speech). Here's one more to add: **außerhalb** (outside of). With these, the preposition — not a verb — decides the case.",
        connectors: [
          {
            word: "außerhalb (outside of)",
            usage: "Common for describing something physically or figuratively outside a boundary.",
            examples: [
              { de: "Mein Haus liegt außerhalb der Stadt.", en: "My house is outside the city." },
              { de: "Außerhalb meiner Wohnung trage ich immer Schuhe.", en: "Outside my apartment, I always wear shoes." },
              { de: "Außerhalb des Gartens steht ein Apfelbaum.", en: "Outside the garden stands an apple tree." },
            ],
          },
          {
            word: "wegen / trotz / statt — quick recap",
            usage: "wegen (because of), trotz (despite), statt (instead of) — all formally Genitiv, though wegen/trotz are commonly heard with Dativ in speech.",
            examples: [
              { de: "Ich kann wegen der Arbeit nicht kommen.", en: "I can't come because of work." },
              { de: "Trotz des schlechten Wetters trage ich ein Sommerkleid.", en: "Despite the bad weather, I'm wearing a summer dress." },
              { de: "Statt einer Hose trage ich heute ein Kleid.", en: "Instead of pants, I'm wearing a dress today." },
            ],
          },
        ],
      },
      {
        heading: "Genitiv oder Dativ? Quick distinguishing practice",
        note: "Both can follow 'von' in casual speech, but only Genitiv constructions use a bare possessive noun phrase (no von) in formal register. Compare:",
        table: {
          headers: ["Sentence", "Case"],
          rows: [
            ["Wegen des Wetters gehe ich nicht nach draußen.", "Genitiv"],
            ["Trotz deiner Argumente sehe ich das anders.", "Genitiv"],
            ["Die Zeugnisse der Absolventen liegen bereit.", "Genitiv"],
            ["Das ist der Stuhl von meinem Bruder.", "Dativ (von + Dativ, informal)"],
            ["Kannst du bitte die Brille von deinem Vater holen?", "Dativ (von + Dativ, informal)"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Der neue Job",
        note: "Read this short A2-level text. Underline every Genitiv construction you find.\n\nWegen meiner Arbeit lebe ich jetzt in einer anderen Stadt. Es ist schön hier. Die Gebäude der Altstadt sind alt, und die Fenster der Geschäfte sind bunt geschmückt. Trotz der hohen Preise gehe ich oft einkaufen.\n\nDer Kindergarten meines Sohnes liegt in der Nähe. Das ist gut. Der Arbeitsplatz meines Mannes ist aber weit weg — er muss lange fahren.\n\nUnsere Deutschstunden sind sehr interessant. Ich habe viele Lieblingslehrer: Claras Erklärungen sind super, Hugos Feedback ist sehr hilfreich, und Lukas' Stimme klingt immer fröhlich.",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["die Altstadt (nur Sg.)", "the old town"],
            ["geschmückt", "decorated"],
            ["der Kindergarten, -̈", "the kindergarten/daycare"],
            ["der Arbeitsplatz, -̈e", "the workplace"],
            ["der Lieblingslehrer, -", "the favorite teacher"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer using the Genitiv, just like in the passage.",
        table: {
          headers: ["Frage", "Antwort (mit Genitiv)"],
          rows: [
            ["Wie sind die Gebäude der Altstadt?", "Die Gebäude der Altstadt sind alt."],
            ["Wo liegt der Kindergarten des Sohnes?", "Der Kindergarten des Sohnes liegt in der Nähe."],
            ["Wie weit ist der Arbeitsplatz des Mannes?", "Der Arbeitsplatz des Mannes ist weit weg."],
            ["Wessen Erklärungen sind super?", "Claras Erklärungen sind super."],
            ["Wessen Stimme klingt immer fröhlich?", "Lukas' Stimme klingt immer fröhlich."],
          ],
        },
      },
      {
        heading: "Bonus idiom: des Pudels Kern",
        note: "**Des Pudels Kern** (literally 'the poodle's core', from Goethe's Faust) means the **real, underlying problem** at the heart of a situation — the actual issue, once you dig past the surface.",
        examples: [
          { de: "Den ganzen Tag spielst du am Computer und dann noch diese nervige Musik im Hintergrund. Ich habe schon Kopfschmerzen. — Ah, das ist des Pudels Kern. Du hast Kopfschmerzen und gibst mir die Schuld.", en: "You play computer games all day and then there's this annoying music in the background too. I already have a headache. — Ah, that's the real issue. You have a headache and you're blaming me." },
        ],
      },
      {
        heading: "Sentence Patterns — Genitive Use",
        note: "**Pattern 1: Possessive / Relationship (Whose? Von wem?)**\n• Das Auto des Vaters ist neu. (The father's car is new.)\n• Die Karriere meiner Mutter ist erfolgreich. (My mother's career is successful.)\n\n**Pattern 2: Descriptive Genitive (Adjective + noun + genitive noun)**\n• Das Buch eines interessanten Autors (The book of an interesting author)\n• Der Roman einer erfolgreichen Schriftstellerin (The novel of a successful writer)\n\n**Pattern 3: Genitive Prepositions (always require Genitive!)**\n• wegen (because of): Wegen des Regens blieben wir drinnen.\n• trotz (despite): Trotz der Kälte gingen wir spazieren.\n• während (during): Während der Party hörten wir Musik.\n• statt (instead of): Statt eines Autos kaufte er ein Motorrad.\n\n**Pattern 4: Proper Names (name + possessive 's = genitive)**\n• Peters Auto (Peter's car)\n• Marias Haus (Maria's house)",
        examples: [
          { de: "Das Auto des Vaters ist alt.", en: "Father's car is old." },
          { de: "Die Karriere meiner Mutter war erfolgreich.", en: "My mother's career was successful." },
          { de: "Wegen des Regens blieben wir drinnen.", en: "Because of the rain, we stayed inside." },
          { de: "Trotz der Kälte gingen wir spazieren.", en: "Despite the cold, we went for a walk." },
        ],
      },
      {
        heading: "Common Mistakes with Genitiv",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Using Dative instead of Genitive:**\n   ❌ Das Auto dem Vater (using dative — wrong case)\n   ✅ Das Auto des Vaters (genitive — correct)\n\n2. **Wrong article (den instead of des):**\n   ❌ Das Buch den Autors\n   ✅ Das Buch des Autors (correct genitive article)\n\n3. **Case disagreement in long noun phrases:**\n   ❌ Die Karriere meinen erfolgreichen Mutter\n   ✅ Die Karriere meiner erfolgreichen Mutter (all words must agree in genitive)\n\n4. **Incorrect preposition choice or case after preposition:**\n   ❌ Wegen den Regens (using dative article)\n   ✅ Wegen des Regens (genitive article after wegen)\n\n5. **Confusion between possessive and descriptive genitive:**\n   ❌ Das Buch meines Lesens (would mean 'the book of my reading — my act of reading')\n   ✅ Das Buch des Autors (the book of the author — genitive of possession)",
      },
      {
        heading: "Übung — Die Familie und ihre Besitztümer (Family and Possessions)",
        note: "Fill in the blanks with the correct genitive form (article + noun) in parentheses. Watch the gender, number, and adjective endings.\n\n**Die Familie und ihre Besitztümer:**\n\nDas Auto _______ (1, der Vater) ist alt. Die Karriere _______ (2, meine Mutter) ist sehr erfolgreich. Der Hund _______ (3, unser Bruder) ist braun. Das Zimmer _______ (4, die Schwester) ist sehr groß. Der Beruf _______ (5, mein Onkel) ist interessant. Trotz _______ (6, das schlechte Wetter) gingen wir spazieren. Wegen _______ (7, die Krankheit) konnte ich nicht zur Party kommen. Während _______ (8, das Fest) spielte eine Band Musik. Statt _______ (9, ein Auto) kaufte er ein Fahrrad. Der Garten _______ (10, die Nachbarin) ist sehr schön.",
      },
      {
        heading: "Antworten & Erklärung — Der Genitiv",
        table: {
          headers: ["Answer", "Preposition/Function", "Case Marking (Article)", "Why (English explanation)", "Grammar Rule"],
          rows: [
            ["des Vaters", "possessive", "des (masculine genitive)", "shows who owns the car — father's", "possessive genitive"],
            ["meiner Mutter", "possessive", "meiner (feminine genitive)", "shows whose career — mother's", "possessive genitive with possessive adjective"],
            ["unseres Bruders", "possessive", "unseres (masculine genitive)", "shows whose dog — brother's", "possessive genitive with plural possessive adjective"],
            ["der Schwester", "possessive", "der (feminine genitive)", "shows whose room — sister's", "feminine genitive article"],
            ["meines Onkels", "possessive", "meines (masculine genitive)", "shows whose profession — uncle's", "genitive with possessive adjective"],
            ["des schlechten Wetters", "genitive preposition (trotz)", "des (masculine genitive)", "trotz requires genitive — 'despite the bad weather'", "preposition always takes genitive"],
            ["der Krankheit", "genitive preposition (wegen)", "der (feminine genitive)", "wegen requires genitive — 'because of the illness'", "preposition always takes genitive"],
            ["des Fests", "genitive preposition (während)", "des (neuter genitive)", "während requires genitive — 'during the festival'", "preposition always takes genitive"],
            ["eines Autos", "genitive preposition (statt)", "eines (neuter genitive)", "statt requires genitive — 'instead of a car'", "preposition always takes genitive"],
            ["der Nachbarin", "possessive", "der (feminine genitive)", "shows whose garden — neighbor's", "feminine genitive article"],
          ],
        },
      },
    ],
  },
  {
    id: "praepositionalverben-a2",
    level: "a2",
    icon: "🧲",
    title: "Präpositionalverben — Verbs with Fixed Prepositions",
    subtitle: "Verbs glued to a preposition and a fixed case — plus how to ask questions about them (geschlossene & offene Fragen).",
    sections: [
      {
        heading: "What are Präpositionalverben? (Lernziele)",
        note: "**Lernziele:** build sentences with Präpositionalverben, and ask questions with Präpositionalverben. A Präpositionalverb has a preposition that **belongs fixed to it** — you have to learn the verb and its preposition together, like one unit. Each Präpositionalverb also comes with a **fixed case** (Akkusativ or Dativ) for its object — this case is decided by the verb, not by the preposition's usual rule.",
        examples: [
          { de: "Lisa träumt vom Urlaub.", en: "Lisa dreams of the vacation. (träumen von + Dativ)" },
          { de: "Sie erinnert sich an ihre letzten Ferien.", en: "She remembers her last vacation. (sich erinnern an + Akkusativ)" },
        ],
      },
      {
        heading: "Präpositionalverben mit Akkusativ",
        note: "The preposition sits directly after the verb, and the **Akkusativobjekt** comes immediately after the preposition.",
        connectors: [
          {
            word: "warten auf (+ Akk) — to wait for",
            usage: "Very common in everyday speech.",
            examples: [
              { de: "Wir warten auf ihn.", en: "We're waiting for him." },
              { de: "Ich warte schon die ganze Zeit auf dich!", en: "I've been waiting for you this whole time!" },
            ],
          },
          {
            word: "danken für (+ Akk) — to thank for",
            usage: "Common, especially in polite/formal contexts.",
            examples: [
              { de: "Danke für den Pullover.", en: "Thanks for the sweater." },
              { de: "Ich wollte dir für die Einladung danken.", en: "I wanted to thank you for the invitation." },
            ],
          },
          {
            word: "denken an (+ Akk) — to think of/about",
            usage: "Very common for expressing that someone/something is on your mind.",
            examples: [
              { de: "Ich denke an dich.", en: "I'm thinking of you." },
              { de: "Du denkst ganz schön oft an ihn.", en: "You think about him quite often." },
            ],
          },
          {
            word: "lachen über (+ Akk) — to laugh about",
            usage: "Common for reacting to something funny.",
            examples: [
              { de: "Ich lache über den Witz.", en: "I'm laughing about the joke." },
              { de: "Ständig lachen fremde Menschen über mich.", en: "Strangers are constantly laughing at me." },
            ],
          },
        ],
      },
      {
        heading: "Reflexive Präpositionalverben + Akkusativ",
        note: "Here the **Reflexivpronomen** sits between the verb and the preposition, and the Akkusativobjekt comes right after the preposition. For separable verbs (like sich vorbereiten), the **prefix moves to the end of the clause**, just like always.",
        connectors: [
          {
            word: "sich erinnern an (+ Akk) — to remember",
            usage: "Very common for talking about memories.",
            examples: [
              { de: "Ich erinnere mich an dich!", en: "I remember you!" },
              { de: "Ich erinnere mich gern an meinen letzten Urlaub.", en: "I like remembering my last vacation." },
            ],
          },
          {
            word: "sich freuen auf (+ Akk) — to look forward to",
            usage: "Very common for something good that hasn't happened yet.",
            examples: [
              { de: "Ich freue mich auf den Ausflug!", en: "I'm looking forward to the trip!" },
              { de: "Er freut sich auf die Ankunft seiner Freundin.", en: "He's looking forward to his girlfriend's arrival." },
            ],
          },
          {
            word: "sich vorbereiten auf (+ Akk) — to prepare for",
            usage: "Separable verb — notice the prefix vor- jumps to the end of the clause.",
            examples: [
              { de: "Ich bereite mich auf das Unwetter vor.", en: "I'm preparing for the storm." },
              { de: "Ich bereite mich auf meinen Geburtstag vor.", en: "I'm preparing for my birthday." },
            ],
          },
        ],
      },
      {
        heading: "Präpositionalergänzung mit Dativ",
        note: "Same structure as the Akkusativ group, but the object after the preposition is in the **Dativ**.",
        connectors: [
          {
            word: "träumen von (+ Dat) — to dream of",
            usage: "Common for wishes and daydreams.",
            examples: [
              { de: "Ich träume von einem leckeren Abendessen.", en: "I'm dreaming of a delicious dinner." },
              { de: "Ständig träume ich von gruseligen Gestalten.", en: "I constantly dream about scary figures." },
            ],
          },
          {
            word: "beginnen mit (+ Dat) — to begin with",
            usage: "Common for describing the start of something.",
            examples: [
              { de: "Wir beginnen mit der Reise.", en: "We're beginning the trip." },
              { de: "Er beginnt gleich mit seinen Hausaufgaben.", en: "He's about to start on his homework." },
            ],
          },
        ],
      },
      {
        heading: "Reflexive Verben mit Präpositionalergänzung + Dativ",
        note: "Same reflexive-pronoun position as before (between verb and preposition) — but note: if there's a more specific detail (like time or place), it goes **between the reflexive pronoun and the preposition**.",
        connectors: [
          {
            word: "sich treffen mit (+ Dat) — to meet up with",
            usage: "Very common for making plans to see someone.",
            examples: [
              { de: "Lisa trifft sich heute Abend mit Jack.", en: "Lisa is meeting up with Jack tonight. (heute Abend sits between sich and mit)" },
              { de: "Morgen trifft er sich mit seinem besten Freund.", en: "Tomorrow he's meeting up with his best friend." },
            ],
          },
        ],
      },
      {
        heading: "Geschlossene Fragen (yes/no questions) with Präpositionalverben",
        note: "Bildung: **Verb + Subjekt (+ Reflexivpronomen) + Präposition + Objekt**. The verb goes to position 1, and the preposition follows right after the subject (or the reflexive pronoun, if there is one — subject and reflexive pronoun can often be swapped).",
        table: {
          headers: ["Statement", "Geschlossene Frage"],
          rows: [
            ["Du achtest auf das Wetter.", "Achtest du auf das Wetter?"],
            ["Du denkst an Jack.", "Denkst du an Jack?"],
            ["Du erinnerst dich an mich.", "Erinnerst du dich an mich?"],
            ["Ich bereite mich darauf vor.", "Bereitest du dich darauf vor?"],
            ["Lisa trifft sich mit Jack.", "Trifft sich Lisa mit Jack? / Trifft Lisa sich mit Jack?"],
          ],
        },
      },
      {
        heading: "Offene Fragen — Fragewörter bei Präpositionalverben",
        note: "For a **person**, the preposition stays at position 1, followed by the question word **wen?** (Akkusativ) or **wem?** (Dativ). For a **thing/idea**, the question word fuses with the preposition into **wo(r)- + Präposition** (wor- before a vowel: worauf, woran, worüber).",
        table: {
          headers: ["Asking about...", "Akkusativ", "Dativ"],
          rows: [
            ["a person", "auf wen? / für wen? / an wen?", "von wem? / mit wem?"],
            ["a thing/idea", "worauf? / wofür? / woran? / worüber?", "wovon? / womit?"],
          ],
        },
      },
      {
        heading: "Offene Fragen in context",
        table: {
          headers: ["Statement", "Offene Frage"],
          rows: [
            ["Du achtest auf das Wetter.", "Worauf achtest du?"],
            ["Du denkst an Jack.", "An wen denkst du?"],
            ["Du erinnerst dich an mich.", "An wen erinnerst du dich?"],
            ["Ich bereite mich darauf vor.", "Worauf bereitest du dich vor?"],
            ["Lisa trifft sich mit Jack.", "Mit wem trifft sich Lisa? / Mit wem trifft Lisa sich?"],
          ],
        },
      },
      {
        heading: "Komplexe Satzstrukturen",
        note: "Zeit- oder Ortsangaben (time/place details) go **between the verb and the preposition** — not at the end. Some verbs can even take **more than one** Präpositionalergänzung, strung one after another.",
        examples: [
          { de: "Ich spreche mit meinem Vater über meine Schwester.", en: "I'm talking with my father about my sister. (two prepositional complements: mit + über)" },
          { de: "Ich warte seit heute Morgen auf Jack.", en: "I've been waiting for Jack since this morning. (time detail seit heute Morgen between verb and auf)" },
          { de: "Ich warte auf dem Berg auf Jack.", en: "I'm waiting for Jack on the mountain. (place detail auf dem Berg between verb and auf Jack)" },
        ],
      },
      {
        heading: "📖 Lesetext: Mein nächster Urlaub",
        note: "Read this short A2-level text. Underline every Präpositionalverb and its preposition.\n\nIch freue mich schon so sehr auf meinen nächsten Urlaub! Ich träume von einem Strand am Meer, von gutem Essen und von vielen entspannten Tagen. Ich muss mich aber noch auf die Reise vorbereiten — ich habe noch nicht gepackt.\n\nMein Freund erinnert sich immer an unseren letzten Urlaub und lacht über die lustigen Fotos. Ich warte schon sehnsüchtig auf den Flug! Wenn wir ankommen, werden wir uns sofort mit unseren Freunden treffen, die schon dort sind.\n\nIch danke meinem Chef schon jetzt für den freien Tag am Freitag — so beginnen wir mit dem Urlaub einen Tag früher!",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["entspannt", "relaxed"],
            ["packen", "to pack"],
            ["sehnsüchtig", "longingly, eagerly"],
            ["ankommen", "to arrive"],
            ["der freie Tag, -e", "the day off"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer using a Präpositionalverb, just like in the passage.",
        table: {
          headers: ["Frage", "Antwort (mit Präpositionalverb)"],
          rows: [
            ["Worauf freut sich die Person schon so sehr?", "Sie freut sich auf ihren nächsten Urlaub."],
            ["Wovon träumt die Person?", "Sie träumt von einem Strand am Meer, gutem Essen und entspannten Tagen."],
            ["Woran erinnert sich der Freund immer?", "Er erinnert sich immer an den letzten Urlaub."],
            ["Mit wem werden sie sich sofort treffen?", "Sie werden sich sofort mit ihren Freunden treffen."],
            ["Wofür dankt die Person ihrem Chef?", "Sie dankt ihrem Chef für den freien Tag am Freitag."],
          ],
        },
      },
      {
        heading: "Bonus idioms: auf die Pelle rücken & im Stich lassen",
        note: "**Jemandem auf die Pelle rücken** (literally 'to move onto someone's skin') means someone is getting **too close to you**, physically or figuratively — annoyingly invasive. **Jemanden im Stich lassen** means to **abandon** someone or fail to help them in a difficult situation.",
        examples: [
          { de: "Auf dem Zeltplatz sind uns unsere Nachbarn immer mehr auf die Pelle gerückt. Total nervig!", en: "At the campsite, our neighbors kept getting closer and closer to us. Totally annoying!" },
          { de: "Mein Team hat mich im Stich gelassen. Ich musste die ganze Präsentation alleine machen.", en: "My team left me in the lurch. I had to do the whole presentation alone." },
        ],
      },
      {
        heading: "Sentence Patterns — Common Prepositional Verbs (A2)",
        note: "**5 Essential Prepositional Verbs with Fixed Prepositions + Accusative:**\n\n1. **sich freuen auf + Accusative** (to look forward to)\n   • Ich freue mich auf den Urlaub. (I'm looking forward to the vacation.)\n   • Sie freut sich auf das Konzert. (She's looking forward to the concert.)\n\n2. **sich interessieren für + Accusative** (to be interested in)\n   • Mein Bruder interessiert sich für Sport. (My brother is interested in sports.)\n   • Sie interessiert sich für Musik. (She's interested in music.)\n\n3. **sich kümmern um + Accusative** (to take care of / to worry about)\n   • Der Vater kümmert sich um die Kinder. (The father takes care of the children.)\n   • Wer kümmert sich um den Hund? (Who's taking care of the dog?)\n\n4. **denken an + Accusative** (to think of / remember)\n   • Ich denke an meine Mutter. (I think of my mother.)\n   • Denk an die Hausaufgaben! (Remember to do your homework!)\n\n5. **warten auf + Accusative** (to wait for)\n   • Wir warten auf den Bus. (We're waiting for the bus.)\n   • Er wartet auf einen Anruf. (He's waiting for a call.)",
        examples: [
          { de: "Ich freue mich auf das Wochenende.", en: "I'm looking forward to the weekend." },
          { de: "Mein Bruder interessiert sich für Fußball.", en: "My brother is interested in soccer." },
          { de: "Meine Mutter kümmert sich um die Blumen.", en: "My mother takes care of the flowers." },
          { de: "Denkst du an deine Freundin?", en: "Are you thinking of your girlfriend?" },
          { de: "Ich warte auf einen Anruf.", en: "I'm waiting for a phone call." },
        ],
      },
      {
        heading: "Common Mistakes with Präpositionalverben",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Wrong preposition for the verb:**\n   ❌ Ich freue mich für das Wochenende. (using 'für' instead of 'auf')\n   ✅ Ich freue mich auf das Wochenende. (correct preposition 'auf')\n\n2. **Wrong case after preposition:**\n   ❌ Mein Bruder interessiert sich für den Sport. (using dative 'den')\n   ✅ Mein Bruder interessiert sich für Sport. (accusative — no article, or 'für den Sport' if article used)\n\n3. **Using wrong pronoun (mich vs mir):**\n   ❌ Ich interessiere mir für Musik. (wrong reflexive pronoun)\n   ✅ Ich interessiere mich für Musik. (accusative reflexive pronoun 'mich')\n\n4. **Confusion between cases:**\n   ❌ Ich warte auf dem Bus. (using dative 'dem')\n   ✅ Ich warte auf den Bus. (accusative 'den')\n\n5. **Missing the preposition entirely:**\n   ❌ Mein Bruder kümmert sich die Kinder. (no preposition 'um')\n   ✅ Mein Bruder kümmert sich um die Kinder. (correct with 'um')",
      },
      {
        heading: "Übung — Meine Hobbys und Interessen (My Hobbies and Interests)",
        note: "Fill in the blanks with the correct reflexive pronoun + preposition + case-marked noun/article from the parentheses.\n\n**Meine Hobbys und Interessen:**\n\nIch freue _______ (1) auf das Wochenende. Mein Bruder interessiert _______ (2) für Sport und Musik. Meine Schwester kümmert _______ (3) um ihre Freundinnen. Meine Eltern kümmern _______ (4) um den Haushalt. Denkst _______ (5) an deine Hausaufgaben? Wir warten _______ (6) auf den Bus. Ich freue _______ (7) auf den Urlaub im Sommer. Meine Freundin interessiert _______ (8) für Sprachen. Wer kümmert _______ (9) um die Katze? Du wartest _______ (10) auf einen Freund.",
      },
      {
        heading: "Antworten & Erklärung — Präpositionalverben",
        table: {
          headers: ["Verb + Preposition", "Case (Accusative/Dative)", "Example Sentence", "Explanation"],
          rows: [
            ["sich freuen auf", "Accusative", "Ich freue mich auf das Wochenende.", "looking forward to — accusative 'das Wochenende'"],
            ["sich interessieren für", "Accusative", "Mein Bruder interessiert sich für Sport.", "interested in — accusative 'Sport'"],
            ["sich kümmern um", "Accusative", "Sie kümmert sich um die Kinder.", "taking care of — accusative 'die Kinder'"],
            ["denken an", "Accusative", "Ich denke an meine Mutter.", "thinking of — accusative 'meine Mutter'"],
            ["warten auf", "Accusative", "Wir warten auf den Bus.", "waiting for — accusative 'den Bus'"],
            ["sich ärgern über", "Accusative", "Ich ärgere mich über das Wetter.", "annoyed about — accusative 'das Wetter'"],
            ["sich bedanken bei", "Dative", "Ich bedanke mich bei meinem Chef.", "thanking — dative 'meinem Chef'"],
            ["sich entschuldigen bei", "Dative", "Er entschuldigt sich bei mir.", "apologizing to — dative 'mir'"],
            ["sprechen mit", "Dative", "Ich spreche mit einem Freund.", "talking with — dative 'einem Freund'"],
            ["sich treffen mit", "Dative", "Wir treffen uns mit Freunden.", "meeting with — dative 'Freunden'"],
          ],
        },
      },
    ],
  },
  {
    id: "vier-kasus-adjektive",
    level: "a2",
    icon: "🧮",
    title: "Die vier Kasus & Adjektivendungen — Putting It All Together",
    subtitle: "Builds on Adjektivdeklination and Genitiv: all four cases side by side, how to spot them in a sentence, and the complete adjective-ending picture — including Genitiv and no-article.",
    sections: [
      {
        heading: "The four Kasus, side by side (Lernziele)",
        note: "**Lernziele:** distinguish and explain the four Kasus, and use the right Kasus and Genus. You've already met each case separately — now let's see all four together, so you can tell them apart instantly in any sentence.",
        table: {
          headers: ["Kasus", "Describes...", "Frage"],
          rows: [
            ["Nominativ", "ein Subjekt (the doer)", "Wer oder was?"],
            ["Akkusativ", "ein direktes Objekt", "Wen oder was?"],
            ["Dativ", "ein indirektes Objekt (receiver)", "Wem?"],
            ["Genitiv", "ein Besitzverhältnis (possession)", "Wessen?"],
          ],
        },
      },
      {
        heading: "What decides the case?",
        note: "Two things control which case a noun phrase takes: **Verbs** (e.g. helfen always triggers Dativ; most verbs trigger Akkusativ for their direct object) and **Präpositionen** (e.g. für always triggers Akkusativ; wegen always triggers Genitiv).",
        examples: [
          { de: "Tom schenkt seiner Freundin eine Blume.", en: "Tom gives his girlfriend a flower." },
          { de: "Tom erzählt seinen Freunden einen Witz.", en: "Tom tells his friends a joke." },
        ],
      },
      {
        heading: "Analyzing a sentence, piece by piece",
        note: "Take 'Tom schenkt seiner Freundin eine Blume' apart like this:",
        table: {
          headers: ["Part of sentence", "Role", "Kasus"],
          rows: [
            ["Tom", "handelndes Subjekt (the one acting)", "Nominativ"],
            ["seiner Freundin", "indirektes Objekt (receives the flower)", "Dativ"],
            ["eine Blume", "direktes Objekt", "Akkusativ"],
          ],
        },
      },
      {
        heading: "Practice: spotting Nominativ, Akkusativ, Dativ",
        table: {
          headers: ["Sentence", "Underlined phrase", "Kasus"],
          rows: [
            ["Meine Schwester erklärt die Situation.", "Meine Schwester", "Nominativ"],
            ["Der Kuchen schmeckt den Kindern.", "den Kindern", "Dativ"],
            ["Das Kind bringt seiner Mutter ein Buch.", "ein Buch", "Akkusativ"],
            ["Tom gibt seiner Freundin eine Blume.", "seiner Freundin", "Dativ"],
            ["Die Lehrerin erzählt den Schülern eine Geschichte.", "den Schülern", "Dativ"],
            ["Meinem Vater gehört das Haus.", "das Haus", "Nominativ (das Subjekt — the thing owned is actually grammatically the subject of gehören!)"],
          ],
        },
      },
      {
        heading: "Turning statements into questions about each Kasus",
        note: "Every noun phrase in a sentence can become its own question — a great way to double-check which case something is in.",
        table: {
          headers: ["Statement", "Questions you can ask"],
          rows: [
            ["Der Lehrer diktiert den Text.", "Wer diktiert den Text? / Was diktiert der Lehrer?"],
            ["Der Vater fragt den Sohn.", "Wer fragt den Sohn? / Wen fragt der Vater?"],
            ["Die Kunden bestellen das Essen.", "Wer bestellt das Essen? / Was bestellen die Kunden?"],
            ["Der Vater liebt seine Kinder.", "Wer liebt seine Kinder? / Wen liebt der Vater?"],
          ],
        },
      },
      {
        heading: "Noun declension across all four cases — quick recap",
        note: "You've met these pieces separately in **Dative & Accusative** and **Genitiv** — here they are together in one table.",
        table: {
          headers: ["Kasus", "Maskulinum", "Femininum", "Neutrum", "Plural"],
          rows: [
            ["Nominativ", "der/ein Mann", "die/eine Frau", "das/ein Kind", "die Kinder / Kinder"],
            ["Akkusativ", "den/einen Mann", "die/eine Frau", "das/ein Kind", "die Kinder / Kinder"],
            ["Dativ", "dem/einem Mann", "der/einer Frau", "dem/einem Kind", "den Kindern / Kindern"],
            ["Genitiv", "des/eines Mannes", "der/einer Frau", "des/eines Kindes", "der Kinder"],
          ],
        },
      },
      {
        heading: "Adjective declension across all four cases (with article)",
        note: "This extends the **Adjektivdeklination** topic (which covered Nom/Akk/Dat) with the missing **Genitiv** row.",
        table: {
          headers: ["Kasus", "Maskulinum", "Femininum", "Neutrum", "Plural"],
          rows: [
            ["Nominativ", "der junge Mann / ein junger Mann", "die junge Frau / eine junge Frau", "das junge Kind / ein junges Kind", "die jungen Kinder"],
            ["Akkusativ", "den jungen Mann / einen jungen Mann", "die junge Frau / eine junge Frau", "das junge Kind / ein junges Kind", "die jungen Kinder"],
            ["Dativ", "dem jungen Mann / einem jungen Mann", "der jungen Frau / einer jungen Frau", "dem jungen Kind / einem jungen Kind", "den jungen Kindern"],
            ["Genitiv", "des jungen Mannes / eines jungen Mannes", "der jungen Frau / einer jungen Frau", "des jungen Kindes / eines jungen Kindes", "der jungen Kinder"],
          ],
        },
      },
      {
        heading: "Practice: choosing the right adjective ending",
        table: {
          headers: ["Sentence", "Correct form"],
          rows: [
            ["Das ___ Regal muss repariert werden. (alte)", "alte"],
            ["Gestern habe ich mit der ___ Nachbarin gesprochen. (netten)", "netten"],
            ["Ich trinke den ___ Kaffee. (leckeren)", "leckeren"],
            ["Felix hat das ___ Fahrrad nicht gekauft. (neue)", "neue"],
            ["Die ___ Schuhe trage ich bei der Hochzeit. (guten)", "guten"],
            ["Meine ___ Freundinnen kommen mich besuchen. (besten)", "besten"],
            ["Mein ___ Kleid gefällt mir am besten. (grünes)", "grünes"],
            ["Der Lehrer gibt allen ___ Schülern eine gute Note. (fleißigen)", "fleißigen"],
          ],
        },
      },
      {
        heading: "Adjective declension WITHOUT an article",
        note: "When there's **no article at all**, the adjective has to carry the full grammatical signal by itself.",
        table: {
          headers: ["Kasus", "Maskulinum", "Femininum", "Neutrum", "Plural"],
          rows: [
            ["Nominativ", "alter Mann", "junge Frau", "kleines Kind", "alte Männer"],
            ["Akkusativ", "alten Mann", "junge Frau", "kleines Kind", "alte Männer"],
            ["Dativ", "altem Mann", "junger Frau", "kleinem Kind", "alten Männern"],
            ["Genitiv", "alten Mannes", "junger Frau", "kleinen Kindes", "alter Männer"],
          ],
        },
      },
      {
        heading: "Parallel declension — when several adjectives describe one noun",
        note: "If more than one adjective describes the same noun, they all get **the same ending** — they decline in parallel, together.",
        examples: [
          { de: "Tom gibt seiner schönen neuen Freundin einen Kuss.", en: "Tom gives his pretty new girlfriend a kiss. (schönen + neuen, both Dativ Feminin)" },
          { de: "Ich habe dir ein großes schweres Paket geschickt.", en: "I sent you a big, heavy package. (großes + schweres, both Akkusativ Neutrum)" },
        ],
      },
      {
        heading: "Practice: filling in multiple cases and endings",
        table: {
          headers: ["Gap-fill sentence", "Correct form"],
          rows: [
            ["Er hat ein___ ___ (neu) Hut gekauft.", "einen neuen Hut"],
            ["Zu Hause habe ich ___ (ruhig) Musik gehört.", "ruhige Musik"],
            ["Ich kann das ___ (ander-) Heft nicht finden.", "andere Heft"],
            ["Ich habe dem ___ (klein) Hund geholfen.", "kleinen Hund"],
            ["Bei ___ (schlecht) Wetter kann man nur fernsehen.", "schlechtem Wetter"],
            ["Ich habe ___ (nett) Mitbewohner.", "nette Mitbewohner"],
            ["Ich wohne am liebsten in ein___ ___ (klein) Wohnung.", "einer kleinen Wohnung"],
          ],
        },
      },
      {
        heading: "📖 Lesetext: Toms Geburtstag",
        note: "Read this short A2-level text. Try to identify the case of every underlined-style noun phrase as you read.\n\nTom hat heute Geburtstag. Seine schöne neue Freundin schenkt ihm ein großes schweres Paket. Tom öffnet das Geschenk und findet einen neuen Hut darin — genau den, den er sich gewünscht hatte!\n\nSeine besten Freunde kommen am Abend zu Besuch. Die Lehrerin aus seinem Deutschkurs erzählt den Gästen eine lustige Geschichte, und alle lachen. Der Kuchen schmeckt den Kindern besonders gut, und Toms kleiner Hund bekommt auch ein Stück.\n\nAm Ende des Abends sagt Tom: „Das war wirklich ein toller Tag — vielen Dank an alle!“",
      },
      {
        heading: "Neue Wörter aus dem Text",
        table: {
          headers: ["Wort", "Bedeutung"],
          rows: [
            ["das Geschenk, -e", "the gift"],
            ["sich etwas wünschen", "to wish for something"],
            ["zu Besuch kommen", "to come to visit"],
            ["das Stück, -e", "the piece"],
            ["toll", "great, wonderful"],
          ],
        },
      },
      {
        heading: "Leseverständnis — comprehension check",
        note: "Cover the text above and answer, identifying the case of your answer, just like in the lesson.",
        table: {
          headers: ["Frage", "Antwort (mit Kasus-Hinweis)"],
          rows: [
            ["Was schenkt Toms Freundin ihm? (Akkusativ)", "Sie schenkt ihm ein großes schweres Paket."],
            ["Wem erzählt die Lehrerin eine Geschichte? (Dativ)", "Sie erzählt den Gästen eine Geschichte."],
            ["Wem schmeckt der Kuchen besonders gut? (Dativ)", "Der Kuchen schmeckt den Kindern besonders gut."],
            ["Was bekommt Toms Hund? (Akkusativ)", "Er bekommt auch ein Stück."],
            ["Wer hat heute Geburtstag? (Nominativ)", "Tom hat heute Geburtstag."],
          ],
        },
      },
      {
        heading: "Bonus phrases: ganz großes Kino & ein kleiner Fisch sein",
        note: "**Ganz großes Kino** (literally 'really big cinema') can be used **sincerely** to praise something impressive, or **ironically** to sarcastically mock something disappointing — context tells you which. **Ein kleiner Fisch sein** means something is a **minor, unimportant matter** compared to a bigger issue.",
        examples: [
          { de: "Das neue Restaurant ist echt ganz großes Kino. Das musst du unbedingt ausprobieren!", en: "The new restaurant is really fantastic. You absolutely have to try it! (sincere praise)" },
          { de: "— Ich habe das Geschenk vergessen. — Ganz großes Kino … und jetzt?", en: "— I forgot the gift. — Oh, wonderful... now what? (ironic/sarcastic)" },
          { de: "Das Tempolimit ist beim Thema Klimaschutz nur ein kleiner Fisch. Viel wichtiger ist, mehr erneuerbare Energien zu nutzen.", en: "The speed limit is just a minor issue when it comes to climate protection. Much more important is using more renewable energy." },
        ],
      },
      {
        heading: "Sentence Patterns — All Four Cases Together",
        note: "**Nominative (Subject — Wer? Was?)**\n• Der Student sieht einen Freund. (The student [subject] sees a friend.)\n• Das Buch liegt auf dem Tisch. (The book [subject] is on the table.)\n\n**Accusative (Direct Object — Wen? Was?)**\n• Ich sehe einen Freund. (I see a friend [direct object].)\n• Sie liest das Buch. (She reads the book [direct object].)\n\n**Dative (Indirect Object — Wem?)**\n• Ich gebe dem Freund das Buch. (I give the book to the friend [indirect object].)\n• Sie hilft dem Lehrer. (She helps the teacher [dative].)\n\n**Genitive (Possession — Wessen?)**\n• Das Buch des Freundes ist interessant. (The friend's book [possessive] is interesting.)\n• Der Hund der Nachbarin ist groß. (The neighbor's dog is big.)\n\n**Complete Sentence Using All Four Cases:**\n• Der Student (NOM) hilft dem Mitschüler (DAT) mit den Hausaufgaben (DAT) des Lehrers (GEN).\n  (The student [NOM] helps the classmate [DAT] with the teacher's [GEN] homework.)",
        examples: [
          { de: "Der Student sieht einen Freund.", en: "The student sees a friend." },
          { de: "Sie geben dem Lehrer ein Buch.", en: "They give a book to the teacher." },
          { de: "Das ist das Auto meines Vaters.", en: "That is my father's car." },
          { de: "Ich zeige dem Kind die Bilder des Museums.", en: "I show the child the pictures of the museum." },
          { de: "Wir helfen unserer Freundin bei der Arbeit ihres Bruders.", en: "We help our friend with her brother's work." },
        ],
      },
      {
        heading: "Common Mistakes with Die vier Kasus",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Nominative/Accusative confusion:**\n   ❌ Ich sehe ein Lehrer. (using nominative 'ein' instead of accusative 'einen')\n   ✅ Ich sehe einen Lehrer. (accusative direct object — correct)\n\n2. **Wrong dative article:**\n   ❌ Ich gebe den Lehrer das Buch. (accusative article for dative)\n   ✅ Ich gebe dem Lehrer das Buch. (dative article — correct)\n\n3. **Genitive agreement errors:**\n   ❌ Das Buch dem Autors ist interessant. (mixing genitive with dative article)\n   ✅ Das Buch des Autors ist interessant. (all in genitive)\n\n4. **Missing case marker in complex phrases:**\n   ❌ Ich helfe meinen Freund bei Mathematik. (accusative 'meinen' — should be dative)\n   ✅ Ich helfe meinem Freund bei Mathematik. (dative 'meinem' — 'helfen' takes dative)\n\n5. **Case mismatches across sentences:**\n   ❌ Ich gebe den Freund das Buch. Der Mann sehe den Auto.\n   ✅ Ich gebe dem Freund das Buch. Der Mann sieht das Auto. (consistent case usage)",
      },
      {
        heading: "Übung — Ein Tag an der Universität (A Day at University)",
        note: "Fill in the blanks with the correct case of the given noun/article. The function in parentheses shows what case to use.\n\n**Ein Tag an der Universität:**\n\nDer Student (NOM) sieht _______ (1, sein Freund, AKK) in der Mensa. Er hilft _______ (2, sein Freund, DAT) mit den Hausaufgaben _______ (3, der Professor, GEN). Das Buch _______ (4, die Lehrerin, GEN) liegt auf dem Tisch. Die Studentin gibt _______ (5, ein Mitschüler, DAT) einen Stift. Der Chef _______ (6, die Universität, GEN) begrüßt die neuen Studenten. Sie sehen die Bilder _______ (7, die Universität, GEN) an der Wand. _______ (8, der Student, NOM) schreibt eine Email. Er schreibt zu _______ (9, sein Professor, DAT). Das Auto _______ (10, sein Vater, GEN) steht vor _______ (11, das Gebäude, DAT). Die Mutter bringt Kuchen für _______ (12, die Klasse, AKK). Das ist die Arbeit _______ (13, die Schüler, GEN).",
      },
      {
        heading: "Antworten & Erklärung — Die vier Kasus",
        table: {
          headers: ["Answer", "Case", "Function (subject/object/possession)", "Article/Form", "Why"],
          rows: [
            ["seinen Freund", "accusative", "direct object (what he sees)", "accusative masculine singular", "sehen takes accusative — 'whom does he see'"],
            ["seinem Freund", "dative", "indirect object (to whom he helps)", "dative masculine singular", "helfen takes dative — 'to whom does he help'"],
            ["des Professors", "genitive", "possession/belonging (whose homework)", "genitive masculine singular", "possessive relationship — 'the professor's homework'"],
            ["der Lehrerin", "genitive", "possession (whose book)", "genitive feminine singular", "genitive shows possession — 'the teacher's book'"],
            ["einem Mitschüler", "dative", "indirect object (to whom she gives)", "dative masculine singular", "give takes dative for recipient — 'to whom she gives'"],
            ["der Universität", "genitive", "possession (whose head/chief)", "genitive feminine singular", "genitive shows belonging"],
            ["der Universität", "genitive", "possession (whose pictures)", "genitive feminine singular", "genitive shows whose pictures"],
            ["Der Student", "nominative", "subject (who)", "nominative masculine singular", "subject of the sentence — nominative"],
            ["seinem Professor", "dative", "indirect object (to whom she writes)", "dative masculine singular", "write-to takes dative"],
            ["seines Vaters", "genitive", "possession (whose car)", "genitive masculine singular", "possessive — 'father's car'"],
            ["das Gebäude", "dative", "location (where)", "dative neuter singular", "in front of + location — dative"],
            ["die Klasse", "accusative", "direct object (for whom)", "accusative feminine singular", "bring-for takes accusative"],
            ["der Schüler", "genitive", "possession (whose work)", "genitive plural", "possessive — 'students' work'"],
          ],
        },
      },
    ],
  },
  {
    id: "connectors-b1",
    level: "b1",
    icon: "🔗",
    title: "Connectors II — Nuance & Contrast (B1)",
    subtitle: "Builds on the A2 Connectors topic: more subordinators, correlative pairs, and a more formal register.",
    sections: [
      {
        heading: "Before you start",
        note: "This topic assumes you're comfortable with **und, aber, weil, dass, wenn, ob**, and **deshalb/dann/also** from the A2 Connectors topic. Here you'll add the subordinators that express contrast, condition, sequence and purpose with more precision, plus the correlative (two-part) connector pairs often used in careful speech and writing.",
      },
      {
        heading: "Subordinating — more nuance & formal contrast",
        note: "**als, falls, obwohl, während, bevor, nachdem, damit, sodass, sobald, solange** push the conjugated verb to the very end of their own clause, exactly like weil/dass/wenn/ob did at A2. All of them can also open the sentence — the main clause then follows with the verb right after the comma.",
        connectors: [
          {
            word: "als (when — one single past event)",
            usage: "Very common, but often confused with wenn: use als only for a one-time event in the past (wenn is for repeated/habitual events, and for present or future).",
            examples: [
              { de: "Als ich klein war, wohnte ich in Berlin.", en: "When I was little, I lived in Berlin." },
              { de: "Ich war im Urlaub, als es passiert ist.", en: "I was on vacation when it happened." },
              { de: "Als sie ankam, regnete es schon.", en: "When she arrived, it was already raining." },
              { de: "Er rief mich an, als ich gerade kochte.", en: "He called me when I was just cooking." },
            ],
          },
          {
            word: "falls (in case / if)",
            usage: "Common, near-synonym of wenn for conditions — slightly more formal and often used for less likely or precautionary situations.",
            examples: [
              { de: "Falls es regnet, nehmen wir den Schirm mit.", en: "In case it rains, we'll take the umbrella along." },
              { de: "Ruf mich an, falls du Hilfe brauchst.", en: "Call me in case you need help." },
              { de: "Falls er nicht kommt, fangen wir ohne ihn an.", en: "If he doesn't come, we'll start without him." },
              { de: "Nimm einen Snack mit, falls du Hunger bekommst.", en: "Take a snack along in case you get hungry." },
            ],
          },
          {
            word: "obwohl (although)",
            usage: "Common in both speech and writing to show an unexpected contrast.",
            examples: [
              { de: "Obwohl es regnet, gehen wir spazieren.", en: "Although it's raining, we're going for a walk." },
              { de: "Er ist zur Arbeit gegangen, obwohl er krank war.", en: "He went to work, although he was sick." },
              { de: "Obwohl sie müde war, hat sie weitergearbeitet.", en: "Although she was tired, she kept working." },
              { de: "Ich mag ihn, obwohl er manchmal unhöflich ist.", en: "I like him, although he's sometimes rude." },
            ],
          },
          {
            word: "während (while / whereas)",
            usage: "Moderately common — for simultaneous actions in everyday speech, and formal contrast in writing.",
            examples: [
              { de: "Während ich koche, deckt er den Tisch.", en: "While I cook, he sets the table." },
              { de: "Er liest, während sie Musik hört.", en: "He reads while she listens to music." },
              { de: "Während der Norden Regen hat, scheint im Süden die Sonne.", en: "While the north has rain, the sun is shining in the south." },
              { de: "Sie hat studiert, während er gearbeitet hat.", en: "She studied while he worked." },
            ],
          },
          {
            word: "bevor (before)",
            usage: "A common, everyday connector for sequencing two actions.",
            examples: [
              { de: "Bevor ich schlafen gehe, lese ich ein Buch.", en: "Before I go to sleep, I read a book." },
              { de: "Wasch dir die Hände, bevor du isst.", en: "Wash your hands before you eat." },
              { de: "Bevor wir losfahren, tanken wir noch.", en: "Before we leave, we're getting gas." },
              { de: "Sie rief an, bevor sie ankam.", en: "She called before she arrived." },
            ],
          },
          {
            word: "nachdem (after)",
            usage: "Common, especially paired with the Perfekt/Plusquamperfekt to show one thing happened before another.",
            examples: [
              { de: "Nachdem wir gegessen hatten, sind wir spazieren gegangen.", en: "After we had eaten, we went for a walk." },
              { de: "Er duschte, nachdem er Sport gemacht hatte.", en: "He showered after he had exercised." },
              { de: "Nachdem sie die E-Mail gelesen hatte, rief sie sofort an.", en: "After she had read the email, she called right away." },
              { de: "Wir räumten auf, nachdem die Gäste gegangen waren.", en: "We cleaned up after the guests had left." },
            ],
          },
          {
            word: "damit (so that)",
            usage: "Common in both speech and writing to express a purpose or goal.",
            examples: [
              { de: "Ich lerne Deutsch, damit ich in Deutschland arbeiten kann.", en: "I'm learning German so that I can work in Germany." },
              { de: "Damit du nicht zu spät kommst, solltest du jetzt los.", en: "So that you're not late, you should leave now." },
              { de: "Sie flüstert, damit niemand sie hört.", en: "She whispers so that nobody hears her." },
              { de: "Er spart Geld, damit er sich ein Auto kaufen kann.", en: "He's saving money so that he can buy a car." },
            ],
          },
          {
            word: "sodass (so that — result)",
            usage: "Common in both speech and writing. Easy to mix up with damit: sodass states a result that happens, damit states a goal/intention.",
            examples: [
              { de: "Er war sehr müde, sodass er sofort einschlief.", en: "He was very tired, so that he fell asleep right away." },
              { de: "Sodass niemand sie störte, schloss sie die Tür.", en: "So that no one would disturb her, she closed the door." },
              { de: "Es regnete stark, sodass wir zu Hause blieben.", en: "It rained heavily, so that we stayed home." },
              { de: "Sie übte jeden Tag, sodass sie die Prüfung mühelos bestand.", en: "She practiced every day, so that she passed the exam effortlessly." },
            ],
          },
          {
            word: "sobald (as soon as)",
            usage: "Common in everyday speech and writing to sequence two events tightly together.",
            examples: [
              { de: "Ich rufe dich an, sobald ich ankomme.", en: "I'll call you as soon as I arrive." },
              { de: "Sobald der Regen aufhört, gehen wir raus.", en: "As soon as the rain stops, we'll go outside." },
              { de: "Sie beginnt zu arbeiten, sobald sie fertig gefrühstückt hat.", en: "She starts working as soon as she's finished breakfast." },
              { de: "Sobald du Bescheid weißt, sag mir Bescheid.", en: "As soon as you know, let me know." },
            ],
          },
          {
            word: "solange (as long as)",
            usage: "Common for stating a condition that lasts over a duration, in both speech and writing.",
            examples: [
              { de: "Ich bleibe hier, solange du mich brauchst.", en: "I'll stay here as long as you need me." },
              { de: "Solange es Sommer ist, arbeite ich im Garten.", en: "As long as it's summer, I work in the garden." },
              { de: "Er darf fernsehen, solange er seine Hausaufgaben gemacht hat.", en: "He may watch TV as long as he's done his homework." },
              { de: "Solange du ehrlich bist, habe ich kein Problem damit.", en: "As long as you're honest, I have no problem with it." },
            ],
          },
        ],
      },
      {
        heading: "Two-part connectors",
        note: "**zwar…aber, entweder…oder, sowohl…als auch, weder…noch, nicht nur…sondern auch, je…desto** come in matched pairs — the first half naturally opens the sentence every time. Je…desto has its own twist: both halves push their verb to the end/second-to-last position.",
        connectors: [
          {
            word: "zwar … aber (true, … but)",
            usage: "Common in both speech and writing for making a concession before contrasting it.",
            examples: [
              { de: "Er ist zwar müde, aber er arbeitet weiter.", en: "He's tired, true, but he keeps working." },
              { de: "Zwar regnet es, aber wir gehen trotzdem spazieren.", en: "It is raining, true, but we're going for a walk anyway." },
              { de: "Das Essen war zwar teuer, aber sehr lecker.", en: "The food was expensive, true, but very tasty." },
              { de: "Zwar habe ich wenig Zeit, aber ich helfe dir gern.", en: "I have little time, true, but I'm happy to help you." },
            ],
          },
          {
            word: "entweder … oder (either … or)",
            usage: "Common in everyday speech for presenting a clear, exclusive choice.",
            examples: [
              { de: "Wir können entweder ins Kino oder ins Theater gehen.", en: "We can either go to the cinema or to the theater." },
              { de: "Entweder du lernst jetzt, oder du fällst durch die Prüfung.", en: "Either you study now, or you fail the exam." },
              { de: "Sie trinkt entweder Kaffee oder gar nichts.", en: "She drinks either coffee or nothing at all." },
              { de: "Entweder wir fahren mit dem Auto, oder wir nehmen den Zug.", en: "Either we drive, or we take the train." },
            ],
          },
          {
            word: "sowohl … als auch (both … and)",
            usage: "More common in writing and careful speech than in casual chat.",
            examples: [
              { de: "Sie spricht sowohl Deutsch als auch Französisch.", en: "She speaks both German and French." },
              { de: "Sowohl meine Mutter als auch mein Vater kommen zur Feier.", en: "Both my mother and my father are coming to the party." },
              { de: "Er mag sowohl Fußball als auch Basketball.", en: "He likes both soccer and basketball." },
              { de: "Sowohl die Lehrer als auch die Schüler waren zufrieden.", en: "Both the teachers and the students were satisfied." },
            ],
          },
          {
            word: "weder … noch (neither … nor)",
            usage: "Less common in casual daily talk — many speakers just say \"nicht … und auch nicht\" instead; weder…noch shows up more in writing and careful speech.",
            examples: [
              { de: "Er trinkt weder Kaffee noch Tee.", en: "He drinks neither coffee nor tea." },
              { de: "Weder hat er angerufen, noch hat er geschrieben.", en: "He neither called nor wrote." },
              { de: "Sie mag weder Fisch noch Fleisch.", en: "She likes neither fish nor meat." },
              { de: "Weder das Wetter noch die Stimmung waren gut.", en: "Neither the weather nor the mood was good." },
            ],
          },
          {
            word: "nicht nur … sondern auch (not only … but also)",
            usage: "Common in both speech and writing to emphasize an extra point.",
            examples: [
              { de: "Sie ist nicht nur klug, sondern auch freundlich.", en: "She's not only smart, but also friendly." },
              { de: "Nicht nur war er müde, sondern auch krank.", en: "Not only was he tired, but also sick." },
              { de: "Er spricht nicht nur Deutsch, sondern auch Spanisch.", en: "He speaks not only German, but also Spanish." },
              { de: "Nicht nur die Kinder, sondern auch die Erwachsenen hatten Spaß.", en: "Not only the children, but also the adults had fun." },
            ],
          },
          {
            word: "je … desto (the … the)",
            usage: "Common in both speech and writing for comparing two things that change together. Both clauses use comparative adjectives (mehr, besser, schneller…).",
            examples: [
              { de: "Je mehr du übst, desto besser wirst du.", en: "The more you practice, the better you get." },
              { de: "Je älter er wird, desto ruhiger wird er.", en: "The older he gets, the calmer he becomes." },
              { de: "Je früher wir losfahren, desto schneller sind wir da.", en: "The earlier we leave, the faster we'll be there." },
              { de: "Je mehr Geld sie verdient, desto mehr spart sie.", en: "The more money she earns, the more she saves." },
            ],
          },
        ],
      },
      {
        heading: "Adverbial connectors — more formal register",
        note: "**allerdings** counts as position 1, just like deshalb/also/sonst did at A2, so the verb comes right after it and the subject follows.",
        connectors: [
          {
            word: "allerdings (however)",
            usage: "Common in both speech and writing to soften or qualify a previous statement — slightly more formal than aber.",
            examples: [
              { de: "Das Hotel ist schön, allerdings auch teuer.", en: "The hotel is nice, however also expensive." },
              { de: "Allerdings habe ich keine Zeit dafür.", en: "However, I don't have time for that." },
              { de: "Er ist nett, allerdings manchmal etwas laut.", en: "He's nice, however sometimes a bit loud." },
              { de: "Allerdings sollten wir vorsichtig sein.", en: "However, we should be careful." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "tenses-b1",
    level: "b1",
    icon: "⏳",
    title: "Tenses II — Narrative Past & Future (B1)",
    subtitle: "Builds on the A2 Tenses topic: the full Präteritum, the Plusquamperfekt, and Futur I.",
    sections: [
      {
        heading: "Before you start",
        note: "This topic assumes you're comfortable with Präsens, Perfekt, and the Präteritum of **sein/haben/modal verbs** from the A2 Tenses topic. Here you'll add the full Präteritum (used in written narration), the Plusquamperfekt (for 'had done'), and Futur I.",
      },
      {
        heading: "Präteritum — weak and strong verbs (written narration)",
        note: "The default past tense in writing and news for every verb, not just sein/haben/modals. Weak (regular) verbs add **-te**; strong (irregular) verbs change their stem vowel instead.",
        connectors: [
          {
            word: "Weak (regular) verbs",
            usage: "Add -te (+ person ending) to the stem; mainly seen in writing/narration.",
            examples: [
              { de: "Es regnete den ganzen Tag.", en: "It rained the whole day." },
              { de: "Sie machte die Tür zu.", en: "She closed the door." },
              { de: "Wir spielten im Garten.", en: "We played in the garden." },
              { de: "Er kaufte ein neues Auto.", en: "He bought a new car." },
            ],
          },
          {
            word: "Strong (irregular) verbs",
            usage: "Change their stem vowel instead of adding -te; these forms need to be memorized.",
            examples: [
              { de: "Er ging jeden Morgen spazieren.", en: "He went for a walk every morning." },
              { de: "Sie kam spät nach Hause.", en: "She came home late." },
              { de: "Wir fuhren ans Meer.", en: "We drove to the sea." },
              { de: "Ich sah ihn gestern im Park.", en: "I saw him in the park yesterday." },
            ],
          },
        ],
      },
      {
        heading: "Plusquamperfekt (Past Perfect) — \"had done\"",
        note: "**hatte/war** (the Präteritum of haben/sein) + Partizip II. It describes a past action that happened **before** another past action — the natural partner of the **nachdem** and **bevor** clauses from Connectors II.",
        connectors: [
          {
            word: "mit haben (hatte + Partizip II)",
            usage: "For the same verbs that use haben in the Perfekt.",
            examples: [
              { de: "Ich hatte das Buch schon gelesen, bevor der Film kam.", en: "I had already read the book before the movie came out." },
              { de: "Sie hatte die Prüfung bestanden, bevor sie heiratete.", en: "She had passed the exam before she got married." },
              { de: "Wir hatten schon gegessen, als er ankam.", en: "We had already eaten when he arrived." },
              { de: "Er hatte den Brief geschrieben, bevor er zur Arbeit ging.", en: "He had written the letter before he went to work." },
            ],
          },
          {
            word: "mit sein (war + Partizip II)",
            usage: "For motion/change-of-state verbs, just like in the Perfekt.",
            examples: [
              { de: "Nachdem wir angekommen waren, haben wir das Hotel gesucht.", en: "After we had arrived, we looked for the hotel." },
              { de: "Sie war schon gegangen, als ich anrief.", en: "She had already left when I called." },
              { de: "Er war eingeschlafen, bevor der Film zu Ende war.", en: "He had fallen asleep before the movie ended." },
              { de: "Wir waren noch nie in Berlin gewesen, bevor wir letztes Jahr dorthin reisten.", en: "We had never been to Berlin before we traveled there last year." },
            ],
          },
        ],
      },
      {
        heading: "Futur I (Future)",
        note: "**werden** + infinitive, with the infinitive at the end. Everyday German often just uses the present tense plus a time word instead — Futur I adds emphasis: a prediction, promise, or assumption.",
        connectors: [
          {
            word: "Predictions",
            usage: "Stating what you expect to happen.",
            examples: [
              { de: "Es wird bald regnen.", en: "It's going to rain soon." },
              { de: "Morgen wird es kälter.", en: "Tomorrow it will get colder." },
              { de: "Die Preise werden steigen.", en: "Prices will rise." },
              { de: "Er wird den Test bestehen.", en: "He will pass the test." },
            ],
          },
          {
            word: "Promises and intentions",
            usage: "Committing to do something — stronger than the simple present.",
            examples: [
              { de: "Ich werde dich morgen anrufen.", en: "I will call you tomorrow." },
              { de: "Wir werden nächstes Jahr heiraten.", en: "We will get married next year." },
              { de: "Ich werde pünktlich sein.", en: "I will be on time." },
              { de: "Sie wird dir helfen.", en: "She will help you." },
            ],
          },
          {
            word: "Assumptions about the present",
            usage: "werden + infinitive (often with wohl/schon) expresses a guess about right now, not the future.",
            examples: [
              { de: "Er wird jetzt wohl zu Hause sein.", en: "He's probably at home right now." },
              { de: "Sie wird schon angekommen sein.", en: "She has probably already arrived." },
              { de: "Das wird wohl stimmen.", en: "That's probably right." },
              { de: "Er wird es schon wissen.", en: "He probably already knows." },
            ],
          },
          {
            word: "Reassurance / encouragement",
            usage: "A very common conversational use of Futur I — telling someone it'll be fine.",
            examples: [
              { de: "Du wirst das schon schaffen.", en: "You'll manage that, don't worry." },
              { de: "Wir werden morgen früh aufstehen.", en: "We will get up early tomorrow." },
              { de: "Ich werde dir die Wahrheit sagen.", en: "I will tell you the truth." },
              { de: "Sie werden bald eine Antwort bekommen.", en: "They will get an answer soon." },
            ],
          },
        ],
      },
      {
        heading: "Signal words — Plusquamperfekt and Futur I",
        table: {
          headers: ["Tense", "Common signal words"],
          rows: [
            ["Plusquamperfekt", "nachdem, bevor, schon, bereits — always paired with a second past-tense clause"],
            ["Futur I", "morgen, übermorgen, nächste Woche, bald, in Zukunft"],
          ],
        },
      },
      {
        heading: "Quick decision guide — adding these tenses to your toolkit",
        note: "Combine this with the A2 Tenses quick-decision table: it covers the two remaining everyday situations.",
        table: {
          headers: ["You want to say…", "Use this tense"],
          rows: [
            ["A finished action, before another finished action, in a story", "Plusquamperfekt"],
            ["The same, but in everyday narration, as part of the main story", "Präteritum (weak/strong verbs)"],
            ["A prediction, promise, or assumption about right now", "Futur I"],
          ],
        },
      },
    ],
  },
  {
    id: "nomen-praeposition-b1",
    level: "b1",
    icon: "🔗",
    title: "Nomen + feste Präposition — Fixed Noun-Preposition Pairs",
    subtitle: "Why 'ein Kommentar zu dem Artikel' — not bei or auf. Nouns, just like verbs, come glued to one fixed preposition.",
    sections: [
      {
        heading: "What's going on here? (Lernziele)",
        note: "**Lernziele:** recognize that many German nouns — especially abstract nouns about opinions, reactions, and communication (der Kommentar, die Frage, die Antwort, die Meinung, die Reaktion...) — have **one fixed preposition** permanently attached to them, exactly like a Präpositionalverb has a fixed preposition attached to the verb. You cannot pick a preposition freely based on 'logic' or English translation — you have to learn noun + preposition as **one unit**, and the case that preposition takes is also fixed.\n\nThis is why **'Er schreibt einen Kommentar zu dem Artikel'** is correct, while *bei dem Artikel* and *auf dem Artikel* are both wrong here — not because bei/auf are 'bad' prepositions, but because **der Kommentar** simply isn't one of the nouns that pairs with them.",
        examples: [
          { de: "Er schreibt einen Kommentar (AKK) zu dem Artikel (DAT).", en: "He writes a comment on the article. (Kommentar zu + Dativ — fixed pair)" },
          { de: "Sie hat eine Frage (AKK) zu der Hausaufgabe (DAT).", en: "She has a question about the homework. (Frage zu + Dativ — same fixed pair)" },
        ],
      },
      {
        heading: "Why 'zu' and not 'bei' or 'auf'? — the actual reasoning",
        note: "Each preposition carries its own core meaning, and 'der Kommentar' only fits one of them:\n\n• **zu** = 'in relation to, regarding, with respect to' — exactly the relationship between a comment/question/opinion and its topic. This is why the whole family of 'reacting with an opinion about a topic' nouns uses **zu**: der Kommentar zu, die Frage zu, die Stellungnahme zu, die Meinung zu.\n\n• **bei** = 'in the context of, during, in the presence of' — it locates something in time, place, or an ongoing activity (bei der Arbeit = at/during work, beim Lesen = while reading). A Kommentar isn't a location or an ongoing activity, so bei has nothing to attach to here.\n\n• **auf** = 'as a direct reaction/response aimed back at a specific stimulus' — used when the first noun is itself a direct reply to an action pointed at you: die Antwort auf eine Frage (an answer TO a question), die Reaktion auf eine Nachricht (a reaction TO a message). A Kommentar is a standalone statement ABOUT a topic, not a reply TO an incoming question — so it takes zu/über, not auf.\n\n**English-speaker trap:** English 'a comment ON something' tempts you to reach for auf (since 'on' often = auf). That mapping doesn't transfer — German fixes the noun's preposition by its own internal logic, not by translating the English preposition.",
        examples: [
          { de: "Ich warte auf eine Antwort auf meine E-Mail.", en: "I'm waiting for a reply to my email. (Antwort auf — a direct reply to a specific message)" },
          { de: "Wir brauchen Hilfe bei den Hausaufgaben.", en: "We need help with the homework. (Hilfe bei — in the context of an ongoing task)" },
          { de: "Der Lehrer gibt einen Kommentar zu meinem Aufsatz.", en: "The teacher gives a comment on my essay. (Kommentar zu — regarding a topic, not a reply to a stimulus)" },
        ],
      },
      {
        heading: "Common Nomen + Präposition groups",
        connectors: [
          {
            word: "zu (+ Dativ) — regarding / about a topic you're reacting to",
            usage: "The 'giving an opinion/reaction about a specific topic' family.",
            examples: [
              { de: "Der Kommentar zu dem Artikel war sehr kritisch.", en: "The comment on the article was very critical." },
              { de: "Hast du eine Frage zu dem Thema?", en: "Do you have a question about the topic?" },
              { de: "Die Stellungnahme zu dem Vorfall kommt morgen.", en: "The statement on the incident comes out tomorrow." },
              { de: "Meine Meinung zu diesem Plan ist klar.", en: "My opinion on this plan is clear." },
            ],
          },
          {
            word: "auf (+ Akkusativ) — a direct reply/effect aimed at a stimulus",
            usage: "The 'answering or reacting directly to something that was aimed at you' family.",
            examples: [
              { de: "Ich warte auf eine Antwort auf meinen Brief.", en: "I'm waiting for a reply to my letter." },
              { de: "Die Reaktion auf die Ankündigung war positiv.", en: "The reaction to the announcement was positive." },
              { de: "Der Einfluss auf die Entscheidung war groß.", en: "The influence on the decision was big." },
            ],
          },
          {
            word: "über (+ Akkusativ) — the broad subject matter of something",
            usage: "The 'this text/talk is about a general topic' family — used for things that inform or report, not react.",
            examples: [
              { de: "Wir führen eine Diskussion über das Klima.", en: "We're having a discussion about the climate." },
              { de: "Sie schreibt einen Artikel über erneuerbare Energien.", en: "She's writing an article about renewable energy." },
              { de: "Der Bericht über den Unfall war sehr detailliert.", en: "The report about the accident was very detailed." },
            ],
          },
          {
            word: "bei (+ Dativ) — in the context of an ongoing activity",
            usage: "The 'located within a task, occasion, or circumstance' family — never used for 'about a topic'.",
            examples: [
              { de: "Ich brauche Hilfe bei dieser Aufgabe.", en: "I need help with this task." },
              { de: "Es gab ein Problem bei der Buchung.", en: "There was a problem with the booking." },
              { de: "Sie hat mich bei der Arbeit unterstützt.", en: "She supported me at/with work." },
            ],
          },
        ],
      },
      {
        heading: "Common Mistakes",
        note: "**❌ WRONG → ✅ CORRECT:**\n\n1. **Translating English 'on' as auf:**\n   ❌ Er schreibt einen Kommentar auf dem Artikel.\n   ✅ Er schreibt einen Kommentar zu dem Artikel. (Kommentar is in the zu-family, not the auf-family)\n\n2. **Using bei for 'about a topic':**\n   ❌ Ich habe eine Frage bei dem Thema.\n   ✅ Ich habe eine Frage zu dem Thema. (bei is for context/activity, not topic)\n\n3. **Mixing up Antwort/Kommentar:**\n   ❌ Die Antwort zu der Frage war kurz.\n   ✅ Die Antwort auf die Frage war kurz. (Antwort reacts directly to a question → auf, not zu)\n\n4. **Wrong case after the right preposition:**\n   ❌ Der Kommentar zu den Artikel (accusative article used after zu)\n   ✅ Der Kommentar zu dem Artikel (zu always takes Dativ)",
      },
      {
        heading: "Übung — Welche Präposition passt?",
        note: "Fill in the correct preposition (zu, auf, über, or bei) and adjust the case of the article.\n\n1. Er schreibt einen Kommentar _______ (der Artikel).\n2. Ich warte auf eine Antwort _______ (meine Nachricht).\n3. Wir brauchen Hilfe _______ (die Vorbereitung).\n4. Sie hält einen Vortrag _______ (die Digitalisierung).\n5. Hast du eine Frage _______ (die Prüfung)?\n6. Die Reaktion _______ (die Kündigung) war heftig.",
      },
      {
        heading: "Antworten & Erklärung",
        table: {
          headers: ["Answer", "Preposition family", "Why"],
          rows: [
            ["zu dem Artikel", "zu — regarding a topic", "Kommentar zu is a fixed pair; a comment is 'about' the article, not a reply to it"],
            ["auf meine Nachricht", "auf — direct reply to a stimulus", "Antwort auf is fixed; you're answering something sent to you"],
            ["bei der Vorbereitung", "bei — within an ongoing activity", "Hilfe bei is fixed; preparation is an activity you're helping with"],
            ["über die Digitalisierung", "über — broad subject matter", "Vortrag über is fixed; a talk informs about a general topic"],
            ["zu der Prüfung", "zu — regarding a topic", "Frage zu is fixed; the question concerns the exam as a topic"],
            ["auf die Kündigung", "auf — direct reply to a stimulus", "Reaktion auf is fixed; the reaction answers back to the termination"],
          ],
        },
      },
    ],
  },
];

// Grouping of grammar topics by CEFR level — the Grammar screen shows levels
// first, then the topics inside the chosen level. Each topic above declares
// its own `level` ("a2", "b1", ...); add a new level entry here when the first
// topic for it is ready, and new topics for an existing level need no change
// here at all — they're picked up automatically by the filter below.
const GRAMMAR_LEVELS = [
  {
    id: "a2",
    icon: "🎓",
    title: "A2 — Elementary",
    subtitle: "Prepositions, connectors, cases, tense-building, and the pronouns that stand in for people and things.",
    topics: GRAMMAR_TOPICS.filter((t) => t.level === "a2"),
  },
  {
    id: "b1",
    icon: "🚀",
    title: "B1 — Intermediate",
    subtitle: "Builds on A2 — more nuanced connectors, the remaining tenses, and more to come.",
    topics: GRAMMAR_TOPICS.filter((t) => t.level === "b1"),
  },
];

// Sentence translation data for "Write Sentence: English -> German" quiz mode
const SENTENCE_TRANSLATIONS = {
  a1: [
    { en: "I am a student.", de: "Ich bin Student." },
    { en: "She works in the office.", de: "Sie arbeitet im Büro." },
    { en: "My name is Maria.", de: "Mein Name ist Maria." },
    { en: "I live in Berlin.", de: "Ich lebe in Berlin." },
    { en: "He drinks coffee every day.", de: "Er trinkt jeden Tag Kaffee." },
    { en: "We speak German.", de: "Wir sprechen Deutsch." },
    { en: "They are my colleagues.", de: "Sie sind meine Kollegen." },
    { en: "The train is late.", de: "Der Zug hat Verspätung." },
    { en: "I like to read books.", de: "Ich lese gerne Bücher." },
    { en: "She goes to work by bus.", de: "Sie fährt mit dem Bus zur Arbeit." },
    { en: "What is your name?", de: "Wie heißt du?" },
    { en: "Where do you live?", de: "Wo wohnst du?" },
    { en: "I have a meeting at ten o'clock.", de: "Ich habe um zehn Uhr ein Meeting." },
    { en: "My brother is a doctor.", de: "Mein Bruder ist Arzt." },
    { en: "We eat breakfast at home.", de: "Wir frühstücken zu Hause." },
    { en: "The weather is nice today.", de: "Das Wetter ist heute schön." },
    { en: "I need a new computer.", de: "Ich brauche einen neuen Computer." },
    { en: "She calls her mother every evening.", de: "Sie ruft jeden Abend ihre Mutter an." },
    { en: "He works from Monday to Friday.", de: "Er arbeitet von Montag bis Freitag." },
    { en: "I am hungry.", de: "Ich habe Hunger." },
  ],
  a2: [
    { en: "I have been working here for two years.", de: "Ich arbeite schon seit zwei Jahren hier." },
    { en: "She was reading a book when I called.", de: "Sie las ein Buch, als ich anrief." },
    { en: "If I had time, I would travel to France.", de: "Wenn ich Zeit hätte, würde ich nach Frankreich reisen." },
    { en: "We need to finish this project by Friday.", de: "Wir müssen dieses Projekt bis Freitag fertigstellen." },
    { en: "He has never been to Germany before.", de: "Er ist noch nie nach Deutschland gefahren." },
    { en: "Could you help me with this task?", de: "Könntest du mir bei dieser Aufgabe helfen?" },
    { en: "The presentation was more interesting than the meeting.", de: "Die Präsentation war interessanter als das Treffen." },
    { en: "We are looking for someone with experience in marketing.", de: "Wir suchen jemanden mit Erfahrung im Marketing." },
    { en: "The office is located near the train station.", de: "Das Büro befindet sich in der Nähe des Bahnhofs." },
    { en: "I prefer tea to coffee.", de: "Ich bevorzuge Tee gegenüber Kaffee." },
    { en: "She complained about the quality of the service.", de: "Sie beschwerte sich über die Qualität des Service." },
    { en: "My colleague sent me the report this morning.", de: "Mein Kollege hat mir heute Morgen den Bericht geschickt." },
    { en: "I have to call the client before noon.", de: "Ich muss den Kunden vor Mittag anrufen." },
    { en: "We usually have lunch together at work.", de: "Wir essen normalerweise zusammen zu Mittag bei der Arbeit." },
    { en: "She wants to apply for a new job.", de: "Sie möchte sich auf eine neue Stelle bewerben." },
    { en: "I forgot my password again.", de: "Ich habe mein Passwort wieder vergessen." },
    { en: "He is responsible for the whole team.", de: "Er ist für das ganze Team verantwortlich." },
    { en: "Can you send me the invoice, please?", de: "Kannst du mir bitte die Rechnung schicken?" },
    { en: "We moved to a bigger apartment last month.", de: "Wir sind letzten Monat in eine größere Wohnung umgezogen." },
    { en: "Because it was raining, we stayed at home.", de: "Weil es geregnet hat, sind wir zu Hause geblieben." },
  ],
  b1: [
    { en: "Despite the challenging circumstances, the team managed to complete the project on schedule.", de: "Trotz der schwierigen Umstände schaffte es das Team, das Projekt pünktlich zu beenden." },
    { en: "The economic situation has improved significantly since the government implemented new policies.", de: "Die wirtschaftliche Situation hat sich erheblich verbessert, seit die Regierung neue Richtlinien umgesetzt hat." },
    { en: "In order to maintain a healthy work-life balance, it is essential to set clear boundaries.", de: "Um ein gesundes Gleichgewicht zwischen Beruf und Privatleben zu bewahren, ist es wichtig, klare Grenzen zu setzen." },
    { en: "Although she lacked formal qualifications, her practical experience made her an ideal candidate.", de: "Obwohl ihr formale Qualifikationen fehlten, machte ihre praktische Erfahrung sie zu einer idealen Kandidatin." },
    { en: "The conference provided valuable insights into the latest trends in technology.", de: "Die Konferenz bot wertvolle Einblicke in die neuesten Trends in der Technologie." },
    { en: "We should consider alternative approaches to solve this recurring problem.", de: "Wir sollten alternative Ansätze in Betracht ziehen, um dieses wiederkehrende Problem zu lösen." },
    { en: "The company's reputation depends on maintaining high standards of customer service.", de: "Der Ruf des Unternehmens hängt davon ab, hohe Standards im Kundenservice aufrechtzuerhalten." },
    { en: "She attributed her success to perseverance and a willingness to learn from mistakes.", de: "Sie führte ihren Erfolg auf Ausdauer und die Bereitschaft zurück, aus Fehlern zu lernen." },
    { en: "The market analysis reveals that consumer preferences have shifted considerably.", de: "Die Marktanalyse zeigt, dass sich die Verbraucherpräferenzen erheblich verschoben haben." },
    { en: "To ensure transparency, all financial transactions must be documented and regularly reviewed.", de: "Um Transparenz zu gewährleisten, müssen alle Finanztransaktionen dokumentiert und regelmäßig überprüft werden." },
    { en: "I would have called you earlier if I had had your number.", de: "Ich hätte dich früher angerufen, wenn ich deine Nummer gehabt hätte." },
    { en: "If the deadline is moved up, we will need additional staff to finish the project on time.", de: "Wenn die Frist vorgezogen wird, werden wir zusätzliches Personal brauchen, um das Projekt rechtzeitig fertigzustellen." },
    { en: "Since joining the company, he has taken on much more responsibility than before.", de: "Seitdem er in die Firma eingetreten ist, hat er viel mehr Verantwortung übernommen als zuvor." },
    { en: "The new policy was introduced in order to reduce unnecessary costs across departments.", de: "Die neue Richtlinie wurde eingeführt, um unnötige Kosten in allen Abteilungen zu senken." },
    { en: "Many employees feel that remote work has improved their overall productivity.", de: "Viele Mitarbeiter haben das Gefühl, dass Homeoffice ihre allgemeine Produktivität verbessert hat." },
    { en: "Before signing the contract, we should clarify a few points with the legal department.", de: "Bevor wir den Vertrag unterschreiben, sollten wir ein paar Punkte mit der Rechtsabteilung klären." },
    { en: "The manager explained that the delay was caused by a problem with the supplier.", de: "Der Manager erklärte, dass die Verzögerung durch ein Problem mit dem Lieferanten verursacht wurde." },
    { en: "Whoever is responsible for this mistake should correct it as soon as possible.", de: "Wer auch immer für diesen Fehler verantwortlich ist, sollte ihn so schnell wie möglich korrigieren." },
    { en: "It is important to adapt quickly to changes in the industry.", de: "Es ist wichtig, sich schnell an Veränderungen in der Branche anzupassen." },
    { en: "The project was postponed because several key team members were unavailable.", de: "Das Projekt wurde verschoben, weil mehrere wichtige Teammitglieder nicht verfügbar waren." },
  ],
};

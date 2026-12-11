/* Trennbare Verben (separable verbs) — a dedicated reference set, not part of
   the main quiz vocabulary. Each verb shows three contrasting forms so
   learners see exactly how/when the prefix detaches:
     - Present (separated): prefix jumps to the end of the main clause
     - Perfekt: "ge" is inserted BETWEEN the prefix and the participle
       (except when the verb stem itself has an inseparable prefix, e.g.
       "vorbereiten" -> "vorbereitet", no "ge-", because "bereiten" never
       takes "ge-" in the first place)
     - Modal + Infinitive: the verb stays joined and moves to the clause end */

const TRENNBARE_VERBEN = [
  { infinitive: "aufstehen", prefix: "auf", stem: "stehen", english: "to get up", level: "A1", auxiliary: "sein", partizip: "aufgestanden",
    examples: [
      { form: "Present", de: "Ich stehe jeden Morgen um sieben Uhr auf.", en: "I get up every morning at seven o'clock." },
      { form: "Perfekt", de: "Gestern bin ich spät aufgestanden.", en: "Yesterday I got up late." },
      { form: "Modal + Infinitive", de: "Ich muss morgen früh aufstehen.", en: "I have to get up early tomorrow." }
    ] },
  { infinitive: "einkaufen", prefix: "ein", stem: "kaufen", english: "to go shopping", level: "A1", auxiliary: "haben", partizip: "eingekauft",
    examples: [
      { form: "Present", de: "Ich kaufe am Samstag immer ein.", en: "I always go shopping on Saturday." },
      { form: "Perfekt", de: "Wir haben heute schon eingekauft.", en: "We already went shopping today." },
      { form: "Modal + Infinitive", de: "Ich möchte heute Nachmittag einkaufen.", en: "I would like to go shopping this afternoon." }
    ] },
  { infinitive: "anrufen", prefix: "an", stem: "rufen", english: "to call (phone)", level: "A1", auxiliary: "haben", partizip: "angerufen",
    examples: [
      { form: "Present", de: "Ich rufe dich heute Abend an.", en: "I'll call you this evening." },
      { form: "Perfekt", de: "Hast du deine Mutter schon angerufen?", en: "Have you already called your mother?" },
      { form: "Modal + Infinitive", de: "Ich muss meinen Chef anrufen.", en: "I have to call my boss." }
    ] },
  { infinitive: "mitkommen", prefix: "mit", stem: "kommen", english: "to come along", level: "A1", auxiliary: "sein", partizip: "mitgekommen",
    examples: [
      { form: "Present", de: "Kommst du heute Abend mit?", en: "Are you coming along tonight?" },
      { form: "Perfekt", de: "Sie ist leider nicht mitgekommen.", en: "Unfortunately she didn't come along." },
      { form: "Modal + Infinitive", de: "Willst du zur Party mitkommen?", en: "Do you want to come along to the party?" }
    ] },
  { infinitive: "ankommen", prefix: "an", stem: "kommen", english: "to arrive", level: "A1", auxiliary: "sein", partizip: "angekommen",
    examples: [
      { form: "Present", de: "Der Zug kommt um zehn Uhr an.", en: "The train arrives at ten o'clock." },
      { form: "Perfekt", de: "Wir sind spät am Flughafen angekommen.", en: "We arrived late at the airport." },
      { form: "Modal + Infinitive", de: "Wir sollten pünktlich ankommen.", en: "We should arrive on time." }
    ] },
  { infinitive: "abfahren", prefix: "ab", stem: "fahren", english: "to depart", level: "A2", auxiliary: "sein", partizip: "abgefahren",
    examples: [
      { form: "Present", de: "Der Bus fährt in fünf Minuten ab.", en: "The bus departs in five minutes." },
      { form: "Perfekt", de: "Der Zug ist schon abgefahren.", en: "The train has already departed." },
      { form: "Modal + Infinitive", de: "Wir müssen pünktlich abfahren.", en: "We have to depart on time." }
    ] },
  { infinitive: "aussteigen", prefix: "aus", stem: "steigen", english: "to get off / out", level: "A2", auxiliary: "sein", partizip: "ausgestiegen",
    examples: [
      { form: "Present", de: "Ich steige an der nächsten Haltestelle aus.", en: "I get off at the next stop." },
      { form: "Perfekt", de: "Er ist schon ausgestiegen.", en: "He has already gotten off." },
      { form: "Modal + Infinitive", de: "Du musst hier aussteigen.", en: "You have to get off here." }
    ] },
  { infinitive: "einsteigen", prefix: "ein", stem: "steigen", english: "to get on / in", level: "A2", auxiliary: "sein", partizip: "eingestiegen",
    examples: [
      { form: "Present", de: "Wir steigen am Hauptbahnhof ein.", en: "We get on at the main station." },
      { form: "Perfekt", de: "Sie sind schon eingestiegen.", en: "They have already gotten on." },
      { form: "Modal + Infinitive", de: "Bitte schnell einsteigen!", en: "Please get on quickly!" }
    ] },
  { infinitive: "umsteigen", prefix: "um", stem: "steigen", english: "to change / transfer", level: "A2", auxiliary: "sein", partizip: "umgestiegen",
    examples: [
      { form: "Present", de: "Wir steigen in München um.", en: "We change trains in Munich." },
      { form: "Perfekt", de: "Ich bin zweimal umgestiegen.", en: "I changed trains twice." },
      { form: "Modal + Infinitive", de: "Sie müssen in Frankfurt umsteigen.", en: "You have to change trains in Frankfurt." }
    ] },
  { infinitive: "zumachen", prefix: "zu", stem: "machen", english: "to close", level: "A1", auxiliary: "haben", partizip: "zugemacht",
    examples: [
      { form: "Present", de: "Mach bitte die Tür zu.", en: "Please close the door." },
      { form: "Perfekt", de: "Ich habe das Fenster zugemacht.", en: "I closed the window." },
      { form: "Modal + Infinitive", de: "Kannst du den Koffer zumachen?", en: "Can you close the suitcase?" }
    ] },
  { infinitive: "aufmachen", prefix: "auf", stem: "machen", english: "to open", level: "A1", auxiliary: "haben", partizip: "aufgemacht",
    examples: [
      { form: "Present", de: "Ich mache das Fenster auf.", en: "I'm opening the window." },
      { form: "Perfekt", de: "Sie hat die Tür aufgemacht.", en: "She opened the door." },
      { form: "Modal + Infinitive", de: "Kannst du bitte die Flasche aufmachen?", en: "Can you please open the bottle?" }
    ] },
  { infinitive: "anziehen", prefix: "an", stem: "ziehen", english: "to put on / get dressed", level: "A1", auxiliary: "haben", partizip: "angezogen",
    examples: [
      { form: "Present", de: "Ich ziehe eine warme Jacke an.", en: "I'm putting on a warm jacket." },
      { form: "Perfekt", de: "Er hat sich schnell angezogen.", en: "He got dressed quickly." },
      { form: "Modal + Infinitive", de: "Du solltest einen Mantel anziehen.", en: "You should put on a coat." }
    ] },
  { infinitive: "ausziehen", prefix: "aus", stem: "ziehen", english: "to take off / undress", level: "A1", auxiliary: "haben", partizip: "ausgezogen",
    examples: [
      { form: "Present", de: "Ich ziehe meine Schuhe aus.", en: "I'm taking off my shoes." },
      { form: "Perfekt", de: "Die Kinder haben die nassen Jacken ausgezogen.", en: "The children took off their wet jackets." },
      { form: "Modal + Infinitive", de: "Du musst die Schuhe ausziehen.", en: "You have to take off your shoes." }
    ] },
  { infinitive: "fernsehen", prefix: "fern", stem: "sehen", english: "to watch TV", level: "A1", auxiliary: "haben", partizip: "ferngesehen",
    examples: [
      { form: "Present", de: "Wir sehen abends oft fern.", en: "We often watch TV in the evening." },
      { form: "Perfekt", de: "Die Kinder haben zu lange ferngesehen.", en: "The children watched TV for too long." },
      { form: "Modal + Infinitive", de: "Ich möchte heute nicht fernsehen.", en: "I don't want to watch TV today." }
    ] },
  { infinitive: "aufräumen", prefix: "auf", stem: "räumen", english: "to tidy up", level: "A1", auxiliary: "haben", partizip: "aufgeräumt",
    examples: [
      { form: "Present", de: "Ich räume mein Zimmer auf.", en: "I'm tidying up my room." },
      { form: "Perfekt", de: "Er hat die Küche aufgeräumt.", en: "He tidied up the kitchen." },
      { form: "Modal + Infinitive", de: "Du musst dein Zimmer aufräumen.", en: "You have to tidy up your room." }
    ] },
  { infinitive: "anfangen", prefix: "an", stem: "fangen", english: "to begin / start", level: "A1", auxiliary: "haben", partizip: "angefangen",
    examples: [
      { form: "Present", de: "Der Film fängt um acht Uhr an.", en: "The movie starts at eight o'clock." },
      { form: "Perfekt", de: "Die Prüfung hat schon angefangen.", en: "The exam has already started." },
      { form: "Modal + Infinitive", de: "Wir können jetzt anfangen.", en: "We can start now." }
    ] },
  { infinitive: "aufhören", prefix: "auf", stem: "hören", english: "to stop", level: "A2", auxiliary: "haben", partizip: "aufgehört",
    examples: [
      { form: "Present", de: "Der Regen hört endlich auf.", en: "The rain is finally stopping." },
      { form: "Perfekt", de: "Sie hat mit dem Rauchen aufgehört.", en: "She stopped smoking." },
      { form: "Modal + Infinitive", de: "Du solltest damit aufhören.", en: "You should stop doing that." }
    ] },
  { infinitive: "mitbringen", prefix: "mit", stem: "bringen", english: "to bring along", level: "A2", auxiliary: "haben", partizip: "mitgebracht",
    examples: [
      { form: "Present", de: "Ich bringe einen Kuchen mit.", en: "I'm bringing a cake along." },
      { form: "Perfekt", de: "Hast du deinen Regenschirm mitgebracht?", en: "Did you bring your umbrella along?" },
      { form: "Modal + Infinitive", de: "Kannst du etwas zu essen mitbringen?", en: "Can you bring something to eat?" }
    ] },
  { infinitive: "mitnehmen", prefix: "mit", stem: "nehmen", english: "to take along", level: "A2", auxiliary: "haben", partizip: "mitgenommen",
    examples: [
      { form: "Present", de: "Ich nehme den Regenschirm mit.", en: "I'm taking the umbrella along." },
      { form: "Perfekt", de: "Wir haben unseren Hund mitgenommen.", en: "We took our dog along." },
      { form: "Modal + Infinitive", de: "Du kannst deine Freundin mitnehmen.", en: "You can take your girlfriend along." }
    ] },
  { infinitive: "vorbereiten", prefix: "vor", stem: "bereiten", english: "to prepare", level: "A2", auxiliary: "haben", partizip: "vorbereitet",
    examples: [
      { form: "Present", de: "Ich bereite das Abendessen vor.", en: "I'm preparing dinner." },
      { form: "Perfekt", de: "Sie hat die Präsentation gut vorbereitet.", en: "She prepared the presentation well." },
      { form: "Modal + Infinitive", de: "Wir müssen uns auf die Prüfung vorbereiten.", en: "We have to prepare for the exam." }
    ] },
  { infinitive: "zurückkommen", prefix: "zurück", stem: "kommen", english: "to come back", level: "A2", auxiliary: "sein", partizip: "zurückgekommen",
    examples: [
      { form: "Present", de: "Ich komme um sechs Uhr zurück.", en: "I'm coming back at six o'clock." },
      { form: "Perfekt", de: "Er ist spät in der Nacht zurückgekommen.", en: "He came back late at night." },
      { form: "Modal + Infinitive", de: "Wann willst du zurückkommen?", en: "When do you want to come back?" }
    ] },
  { infinitive: "weggehen", prefix: "weg", stem: "gehen", english: "to go away / leave", level: "A2", auxiliary: "sein", partizip: "weggegangen",
    examples: [
      { form: "Present", de: "Ich gehe jetzt weg.", en: "I'm leaving now." },
      { form: "Perfekt", de: "Sie ist schon weggegangen.", en: "She has already left." },
      { form: "Modal + Infinitive", de: "Ich muss leider weggehen.", en: "Unfortunately I have to leave." }
    ] },
  { infinitive: "einladen", prefix: "ein", stem: "laden", english: "to invite", level: "A2", auxiliary: "haben", partizip: "eingeladen",
    examples: [
      { form: "Present", de: "Ich lade dich zu meiner Party ein.", en: "I'm inviting you to my party." },
      { form: "Perfekt", de: "Wir haben alle Freunde eingeladen.", en: "We invited all our friends." },
      { form: "Modal + Infinitive", de: "Möchtest du ihn auch einladen?", en: "Would you like to invite him too?" }
    ] },
  { infinitive: "aufwachen", prefix: "auf", stem: "wachen", english: "to wake up", level: "A2", auxiliary: "sein", partizip: "aufgewacht",
    examples: [
      { form: "Present", de: "Ich wache immer früh auf.", en: "I always wake up early." },
      { form: "Perfekt", de: "Das Baby ist mitten in der Nacht aufgewacht.", en: "The baby woke up in the middle of the night." },
      { form: "Modal + Infinitive", de: "Ich möchte morgen früh aufwachen.", en: "I'd like to wake up early tomorrow." }
    ] },
  { infinitive: "vorschlagen", prefix: "vor", stem: "schlagen", english: "to suggest / propose", level: "B1", auxiliary: "haben", partizip: "vorgeschlagen",
    examples: [
      { form: "Present", de: "Ich schlage ein anderes Restaurant vor.", en: "I'm suggesting a different restaurant." },
      { form: "Perfekt", de: "Er hat eine gute Lösung vorgeschlagen.", en: "He suggested a good solution." },
      { form: "Modal + Infinitive", de: "Wir sollten einen neuen Termin vorschlagen.", en: "We should suggest a new date." }
    ] },
  { infinitive: "teilnehmen", prefix: "teil", stem: "nehmen", english: "to take part / participate", level: "B1", auxiliary: "haben", partizip: "teilgenommen",
    examples: [
      { form: "Present", de: "Ich nehme an dem Kurs teil.", en: "I'm taking part in the course." },
      { form: "Perfekt", de: "Sie hat an dem Wettbewerb teilgenommen.", en: "She took part in the competition." },
      { form: "Modal + Infinitive", de: "Möchtest du an der Besprechung teilnehmen?", en: "Would you like to take part in the meeting?" }
    ] },
  { infinitive: "zuhören", prefix: "zu", stem: "hören", english: "to listen (attentively)", level: "A2", auxiliary: "haben", partizip: "zugehört",
    examples: [
      { form: "Present", de: "Ich höre dir genau zu.", en: "I'm listening to you carefully." },
      { form: "Perfekt", de: "Die Schüler haben dem Lehrer gut zugehört.", en: "The students listened well to the teacher." },
      { form: "Modal + Infinitive", de: "Du solltest besser zuhören.", en: "You should listen better." }
    ] },
  { infinitive: "aussehen", prefix: "aus", stem: "sehen", english: "to look / appear", level: "A2", auxiliary: "haben", partizip: "ausgesehen",
    examples: [
      { form: "Present", de: "Du siehst heute müde aus.", en: "You look tired today." },
      { form: "Perfekt", de: "Das Essen hat sehr lecker ausgesehen.", en: "The food looked very delicious." },
      { form: "Modal + Infinitive", de: "Sie will modern aussehen.", en: "She wants to look modern." }
    ] },
  { infinitive: "einschlafen", prefix: "ein", stem: "schlafen", english: "to fall asleep", level: "A2", auxiliary: "sein", partizip: "eingeschlafen",
    examples: [
      { form: "Present", de: "Ich schlafe schnell ein.", en: "I fall asleep quickly." },
      { form: "Perfekt", de: "Das Kind ist sofort eingeschlafen.", en: "The child fell asleep immediately." },
      { form: "Modal + Infinitive", de: "Ich kann heute nicht einschlafen.", en: "I can't fall asleep today." }
    ] },
  { infinitive: "abholen", prefix: "ab", stem: "holen", english: "to pick up / collect", level: "A2", auxiliary: "haben", partizip: "abgeholt",
    examples: [
      { form: "Present", de: "Ich hole dich um sieben Uhr ab.", en: "I'll pick you up at seven o'clock." },
      { form: "Perfekt", de: "Er hat das Paket schon abgeholt.", en: "He has already picked up the package." },
      { form: "Modal + Infinitive", de: "Kannst du mich vom Bahnhof abholen?", en: "Can you pick me up from the train station?" }
    ] },
  { infinitive: "anmachen", prefix: "an", stem: "machen", english: "to turn on", level: "A2", auxiliary: "haben", partizip: "angemacht",
    examples: [
      { form: "Present", de: "Ich mache das Licht an.", en: "I'm turning on the light." },
      { form: "Perfekt", de: "Sie hat den Fernseher angemacht.", en: "She turned on the TV." },
      { form: "Modal + Infinitive", de: "Kannst du die Heizung anmachen?", en: "Can you turn on the heating?" }
    ] },
  { infinitive: "ausmachen", prefix: "aus", stem: "machen", english: "to turn off", level: "A2", auxiliary: "haben", partizip: "ausgemacht",
    examples: [
      { form: "Present", de: "Ich mache das Licht aus.", en: "I'm turning off the light." },
      { form: "Perfekt", de: "Hast du den Herd ausgemacht?", en: "Did you turn off the stove?" },
      { form: "Modal + Infinitive", de: "Bitte das Radio ausmachen.", en: "Please turn off the radio." }
    ] },
  { infinitive: "durchfallen", prefix: "durch", stem: "fallen", english: "to fail (an exam)", level: "B1", auxiliary: "sein", partizip: "durchgefallen",
    examples: [
      { form: "Present", de: "Ich falle bei der Prüfung hoffentlich nicht durch.", en: "I hopefully won't fail the exam." },
      { form: "Perfekt", de: "Er ist leider durch die Prüfung gefallen.", en: "He unfortunately failed the exam." },
      { form: "Modal + Infinitive", de: "Niemand möchte durchfallen.", en: "Nobody wants to fail." }
    ] },
  { infinitive: "hingehen", prefix: "hin", stem: "gehen", english: "to go (there)", level: "B1", auxiliary: "sein", partizip: "hingegangen",
    examples: [
      { form: "Present", de: "Ich gehe heute Abend hin.", en: "I'm going there tonight." },
      { form: "Perfekt", de: "Wir sind trotz des Regens hingegangen.", en: "We went there despite the rain." },
      { form: "Modal + Infinitive", de: "Willst du wirklich hingehen?", en: "Do you really want to go there?" }
    ] },
  { infinitive: "herkommen", prefix: "her", stem: "kommen", english: "to come (here)", level: "B1", auxiliary: "sein", partizip: "hergekommen",
    examples: [
      { form: "Present", de: "Komm bitte sofort her!", en: "Please come here right away!" },
      { form: "Perfekt", de: "Sie ist zu Fuß hergekommen.", en: "She came here on foot." },
      { form: "Modal + Infinitive", de: "Kannst du kurz herkommen?", en: "Can you come here for a moment?" }
    ] },
  { infinitive: "wegwerfen", prefix: "weg", stem: "werfen", english: "to throw away", level: "B1", auxiliary: "haben", partizip: "weggeworfen",
    examples: [
      { form: "Present", de: "Ich werfe den alten Brief weg.", en: "I'm throwing away the old letter." },
      { form: "Perfekt", de: "Er hat seine alten Schuhe weggeworfen.", en: "He threw away his old shoes." },
      { form: "Modal + Infinitive", de: "Du solltest das nicht wegwerfen.", en: "You shouldn't throw that away." }
    ] },
  { infinitive: "zurückgeben", prefix: "zurück", stem: "geben", english: "to give back / return", level: "B1", auxiliary: "haben", partizip: "zurückgegeben",
    examples: [
      { form: "Present", de: "Ich gebe dir das Buch morgen zurück.", en: "I'll give you back the book tomorrow." },
      { form: "Perfekt", de: "Sie hat mir das Geld zurückgegeben.", en: "She gave me back the money." },
      { form: "Modal + Infinitive", de: "Du musst die DVD zurückgeben.", en: "You have to give back the DVD." }
    ] },
  { infinitive: "festhalten", prefix: "fest", stem: "halten", english: "to hold onto", level: "B1", auxiliary: "haben", partizip: "festgehalten",
    examples: [
      { form: "Present", de: "Halt dich bitte fest!", en: "Please hold on tight!" },
      { form: "Perfekt", de: "Das Kind hat die Hand der Mutter festgehalten.", en: "The child held onto its mother's hand." },
      { form: "Modal + Infinitive", de: "Du musst dich gut festhalten.", en: "You have to hold on tightly." }
    ] },
  { infinitive: "ausfüllen", prefix: "aus", stem: "füllen", english: "to fill out (a form)", level: "A2", auxiliary: "haben", partizip: "ausgefüllt",
    examples: [
      { form: "Present", de: "Ich fülle das Formular aus.", en: "I'm filling out the form." },
      { form: "Perfekt", de: "Haben Sie den Antrag schon ausgefüllt?", en: "Have you already filled out the application?" },
      { form: "Modal + Infinitive", de: "Sie müssen dieses Formular ausfüllen.", en: "You have to fill out this form." }
    ] }
];

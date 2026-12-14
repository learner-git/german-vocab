const VOCAB_DATA = [
  {
    "german": "Hallo",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "hello",
    "level": "A1",
    "related": [
      "Guten Tag (good day)",
      "Tschüss (bye)",
      "Hi (hi)"
    ],
    "exampleSentences": [
      {
        "de": "Hallo, wie heißt du?",
        "en": "Hello, what is your name?"
      },
      {
        "de": "Hallo Peter, wie geht es dir (DAT)?",
        "en": "Hello Peter, how are you?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie sagt man 'Hallo' (AKK) auf Englisch?",
      "en": "How do you say 'Hallo' in English?"
    }
  },
  {
    "german": "Guten Morgen",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "good morning",
    "level": "A1",
    "related": [
      "Guten Tag (good day)",
      "Guten Abend (good evening)",
      "Gute Nacht (good night)"
    ],
    "exampleSentences": [
      {
        "de": "Guten Morgen (AKK), hast du gut geschlafen?",
        "en": "Good morning, did you sleep well?"
      },
      {
        "de": "Sie sagt jeden Tag (AKK) Guten Morgen (AKK).",
        "en": "She says good morning every day."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du am Morgen (DAT) zu deiner Familie (DAT)?",
      "en": "What do you say to your family in the morning?"
    }
  },
  {
    "german": "Guten Tag",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "good day / hello",
    "level": "A1",
    "related": [
      "Hallo (hello)",
      "Guten Morgen (good morning)",
      "Guten Abend (good evening)"
    ],
    "exampleSentences": [
      {
        "de": "Guten Tag (AKK), mein Name ist Anna.",
        "en": "Good day, my name is Anna."
      },
      {
        "de": "Der Verkäufer sagt Guten Tag (AKK) zu den Kunden (DAT).",
        "en": "The salesman says good day to the customers."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du, wenn du ins Büro (AKK) kommst?",
      "en": "What do you say when you arrive at the office?"
    }
  },
  {
    "german": "Guten Abend",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "good evening",
    "level": "A1",
    "related": [
      "Gute Nacht (good night)",
      "Guten Tag (good day)",
      "Abend (evening)"
    ],
    "exampleSentences": [
      {
        "de": "Guten Abend, darf ich Ihre Jacke (AKK) nehmen?",
        "en": "Good evening, may I take your jacket?"
      },
      {
        "de": "Wir sagen Guten Abend (AKK) und setzen uns (AKK) an den Tisch (AKK).",
        "en": "We say good evening and sit down at the table."
      }
    ],
    "practiceQuestion": {
      "de": "Wann sagt man Guten Abend (AKK)?",
      "en": "When do you say good evening?"
    }
  },
  {
    "german": "Gute Nacht",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "good night",
    "level": "A1",
    "related": [
      "Guten Abend (good evening)",
      "schlafen (to sleep)",
      "Nacht (night)"
    ],
    "exampleSentences": [
      {
        "de": "Gute Nacht (AKK), schlaf gut!",
        "en": "Good night, sleep well!"
      },
      {
        "de": "Die Mutter sagt dem Kind (DAT) Gute Nacht (AKK).",
        "en": "The mother says good night to the child."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du vor dem Schlafen (DAT)?",
      "en": "What do you say before sleeping?"
    }
  },
  {
    "german": "Auf Wiedersehen",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "goodbye",
    "level": "A1",
    "related": [
      "Tschüss (bye)",
      "Bis bald (see you soon)",
      "Hallo (hello)"
    ],
    "exampleSentences": [
      {
        "de": "Auf Wiedersehen, bis nächste Woche (AKK)!",
        "en": "Goodbye, see you next week!"
      },
      {
        "de": "Er sagt Auf Wiedersehen (AKK) und geht nach Hause (DAT).",
        "en": "He says goodbye and goes home."
      }
    ],
    "practiceQuestion": {
      "de": "Wie verabschiedest du dich (AKK) höflich?",
      "en": "How do you say goodbye politely?"
    }
  },
  {
    "german": "Tschüss",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "bye",
    "level": "A1",
    "related": [
      "Auf Wiedersehen (goodbye)",
      "Bis morgen (see you tomorrow)",
      "Hallo (hello)"
    ],
    "exampleSentences": [
      {
        "de": "Tschüss, bis morgen!",
        "en": "Bye, see you tomorrow!"
      },
      {
        "de": "Die Kinder rufen Tschüss (AKK) und laufen weg.",
        "en": "The children shout bye and run away."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagen Freunde zum Abschied (DAT)?",
      "en": "What do friends say when parting?"
    }
  },
  {
    "german": "Bitte",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "please / you're welcome",
    "level": "A1",
    "related": [
      "Danke (thank you)",
      "Entschuldigung (sorry)",
      "bitte schön (you're welcome)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du mir (DAT) bitte helfen?",
        "en": "Can you please help me?"
      },
      {
        "de": "Danke! - Bitte!",
        "en": "Thank you! - You're welcome!"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) antwortest du auf 'Danke' (AKK)?",
      "en": "What do you answer to 'thank you'?"
    }
  },
  {
    "german": "Danke",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "thank you",
    "level": "A1",
    "related": [
      "Bitte (please)",
      "Danke schön (thank you very much)",
      "Vielen Dank (many thanks)"
    ],
    "exampleSentences": [
      {
        "de": "Danke für deine Hilfe (AKK).",
        "en": "Thank you for your help."
      },
      {
        "de": "Danke, das Essen war sehr gut.",
        "en": "Thanks, the food was very good."
      }
    ],
    "practiceQuestion": {
      "de": "Wie bedankst du dich (AKK) bei einem Freund (DAT)?",
      "en": "How do you thank a friend?"
    }
  },
  {
    "german": "Entschuldigung",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "sorry / excuse me",
    "level": "A1",
    "related": [
      "Es tut mir leid (I'm sorry)",
      "Bitte (please)",
      "Verzeihung (pardon)"
    ],
    "exampleSentences": [
      {
        "de": "Entschuldigung, wo ist der Bahnhof?",
        "en": "Excuse me, where is the train station?"
      },
      {
        "de": "Entschuldigung, ich habe das nicht gewusst.",
        "en": "Sorry, I didn't know that."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du, wenn du einen Fremden (AKK) ansprichst?",
      "en": "What do you say when you address a stranger?"
    }
  },
  {
    "german": "Wie geht es dir?",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "how are you?",
    "level": "A1",
    "related": [
      "gut (good)",
      "schlecht (bad)",
      "Mir geht es gut (I'm fine)"
    ],
    "exampleSentences": [
      {
        "de": "Hallo, wie geht es dir (DAT) heute?",
        "en": "Hello, how are you today?"
      },
      {
        "de": "Wie geht es dir (DAT)? - Mir (DAT) geht es sehr gut, danke.",
        "en": "How are you? - I'm doing very well, thanks."
      }
    ],
    "practiceQuestion": {
      "de": "Wie antwortest du auf 'Wie geht es dir (DAT)?'?",
      "en": "How do you answer 'How are you?'?"
    }
  },
  {
    "german": "Es tut mir leid",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "I'm sorry",
    "level": "A2",
    "related": [
      "Entschuldigung (sorry)",
      "traurig (sad)",
      "verzeihen (to forgive)"
    ],
    "exampleSentences": [
      {
        "de": "Es tut mir (DAT) leid, dass ich zu spät bin.",
        "en": "I'm sorry that I am late."
      },
      {
        "de": "Es tut mir (DAT) sehr leid für dich (AKK).",
        "en": "I'm very sorry for you."
      }
    ],
    "practiceQuestion": {
      "de": "Wann sagst du 'Es tut mir (DAT) leid'?",
      "en": "When do you say 'I'm sorry'?"
    }
  },
  {
    "german": "Bis bald",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "see you soon",
    "level": "A2",
    "related": [
      "Bis morgen (see you tomorrow)",
      "Tschüss (bye)",
      "Auf Wiedersehen (goodbye)"
    ],
    "exampleSentences": [
      {
        "de": "Bis bald, ich freue mich (AKK) auf dich (AKK)!",
        "en": "See you soon, I'm looking forward to seeing you!"
      },
      {
        "de": "Wir sehen uns (AKK) bald wieder, bis bald!",
        "en": "We'll see each other again soon, see you soon!"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du, wenn du dich (AKK) bald wiedersiehst?",
      "en": "What do you say when you'll see each other again soon?"
    }
  },
  {
    "german": "Bis morgen",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "see you tomorrow",
    "level": "A2",
    "related": [
      "Bis bald (see you soon)",
      "morgen (tomorrow)",
      "Tschüss (bye)"
    ],
    "exampleSentences": [
      {
        "de": "Bis morgen in der Schule (DAT)!",
        "en": "See you tomorrow at school!"
      },
      {
        "de": "Gute Nacht (AKK) und bis morgen.",
        "en": "Good night and see you tomorrow."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du am Ende eines Schultages (DAT)?",
      "en": "What do you say at the end of a school day?"
    }
  },
  {
    "german": "Herzlich willkommen",
    "wordType": "phrase",
    "article": null,
    "plural": null,
    "english": "welcome",
    "level": "A2",
    "related": [
      "Willkommen (welcome)",
      "Hallo (hello)",
      "Gast (guest)"
    ],
    "exampleSentences": [
      {
        "de": "Herzlich willkommen in Deutschland (DAT)!",
        "en": "Welcome to Germany!"
      },
      {
        "de": "Herzlich willkommen zu unserer Feier (DAT).",
        "en": "Welcome to our celebration."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du zu einem neuen Gast (DAT)?",
      "en": "What do you say to a new guest?"
    }
  },
  {
    "german": "ich",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "I",
    "level": "A1",
    "related": [
      "du (you)",
      "mein (my)",
      "wir (we)"
    ],
    "exampleSentences": [
      {
        "de": "Ich komme aus Deutschland (DAT).",
        "en": "I come from Germany."
      },
      {
        "de": "Ich bin müde.",
        "en": "I am tired."
      }
    ],
    "practiceQuestion": {
      "de": "Woher kommst du?",
      "en": "Where do you come from?"
    }
  },
  {
    "german": "du",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "you (informal)",
    "level": "A1",
    "related": [
      "ich (I)",
      "dein (your)",
      "ihr (you plural)"
    ],
    "exampleSentences": [
      {
        "de": "Wie heißt du?",
        "en": "What is your name?"
      },
      {
        "de": "Kommst du mit?",
        "en": "Are you coming along?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißt du?",
      "en": "What is your name?"
    }
  },
  {
    "german": "er",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "he",
    "level": "A1",
    "related": [
      "sie (she)",
      "es (it)",
      "sein (his)"
    ],
    "exampleSentences": [
      {
        "de": "Er wohnt in Berlin (DAT).",
        "en": "He lives in Berlin."
      },
      {
        "de": "Er ist mein Bruder.",
        "en": "He is my brother."
      }
    ],
    "practiceQuestion": {
      "de": "Wo wohnt er?",
      "en": "Where does he live?"
    }
  },
  {
    "german": "sie",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "she / they",
    "level": "A1",
    "related": [
      "er (he)",
      "es (it)",
      "ihr (her)"
    ],
    "exampleSentences": [
      {
        "de": "Sie arbeitet im Büro (DAT).",
        "en": "She works in the office."
      },
      {
        "de": "Sie kommen aus Spanien (DAT).",
        "en": "They come from Spain."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht sie beruflich?",
      "en": "What does she do for a living?"
    }
  },
  {
    "german": "es",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "it",
    "level": "A1",
    "related": [
      "er (he)",
      "sie (she)",
      "das (that)"
    ],
    "exampleSentences": [
      {
        "de": "Es regnet heute.",
        "en": "It is raining today."
      },
      {
        "de": "Das Kind spielt, es ist glücklich.",
        "en": "The child is playing, it is happy."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist das Wetter? Regnet es?",
      "en": "How is the weather? Is it raining?"
    }
  },
  {
    "german": "wir",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "we",
    "level": "A1",
    "related": [
      "ich (I)",
      "ihr (you plural)",
      "unser (our)"
    ],
    "exampleSentences": [
      {
        "de": "Wir gehen heute ins Kino (AKK).",
        "en": "We are going to the cinema today."
      },
      {
        "de": "Wir wohnen zusammen.",
        "en": "We live together."
      }
    ],
    "practiceQuestion": {
      "de": "Wohin geht ihr heute? Wir gehen ins Kino (AKK).",
      "en": "Where are you going today? We're going to the cinema."
    }
  },
  {
    "german": "ihr",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "you (plural)",
    "level": "A1",
    "related": [
      "du (you)",
      "wir (we)",
      "euer (your plural)"
    ],
    "exampleSentences": [
      {
        "de": "Woher kommt ihr?",
        "en": "Where do you (plural) come from?"
      },
      {
        "de": "Seid ihr fertig?",
        "en": "Are you (plural) ready?"
      }
    ],
    "practiceQuestion": {
      "de": "Seid ihr fertig?",
      "en": "Are you (plural) ready?"
    }
  },
  {
    "german": "Sie",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "you (formal)",
    "level": "A1",
    "related": [
      "du (you informal)",
      "Ihr Name (your name)",
      "bitte (please)"
    ],
    "exampleSentences": [
      {
        "de": "Wie heißen Sie?",
        "en": "What is your name? (formal)"
      },
      {
        "de": "Woher kommen Sie?",
        "en": "Where do you come from? (formal)"
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißen Sie, bitte?",
      "en": "What is your name, please? (formal)"
    }
  },
  {
    "german": "mein",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "my",
    "level": "A1",
    "related": [
      "dein (your)",
      "sein (his)",
      "ihr (her)"
    ],
    "exampleSentences": [
      {
        "de": "Das ist mein Haus.",
        "en": "That is my house."
      },
      {
        "de": "Mein Bruder heißt Tom.",
        "en": "My brother is called Tom."
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißt dein Bruder?",
      "en": "What is your brother's name?"
    }
  },
  {
    "german": "dein",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "your",
    "level": "A1",
    "related": [
      "mein (my)",
      "sein (his)",
      "Ihr (your formal)"
    ],
    "exampleSentences": [
      {
        "de": "Wie geht es deiner Familie (DAT)?",
        "en": "How is your family doing?"
      },
      {
        "de": "Ist das dein Auto?",
        "en": "Is that your car?"
      }
    ],
    "practiceQuestion": {
      "de": "Ist das dein Buch?",
      "en": "Is that your book?"
    }
  },
  {
    "german": "seine",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "his",
    "level": "A1",
    "related": [
      "ihre (her)",
      "meine (my)",
      "deine (your)"
    ],
    "exampleSentences": [
      {
        "de": "Das ist seine Tasche.",
        "en": "That is his bag."
      },
      {
        "de": "Seine Mutter wohnt in Berlin (DAT).",
        "en": "His mother lives in Berlin."
      }
    ],
    "practiceQuestion": {
      "de": "Wo wohnt seine Mutter?",
      "en": "Where does his mother live?"
    }
  },
  {
    "german": "ihr (Possessivpronomen)",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "her",
    "level": "A1",
    "related": [
      "sein (his)",
      "mein (my)",
      "dein (your)"
    ],
    "exampleSentences": [
      {
        "de": "Das ist ihr Haus.",
        "en": "That is her house."
      },
      {
        "de": "Ihre Schwester wohnt in München (DAT).",
        "en": "Her sister lives in Munich."
      }
    ],
    "practiceQuestion": {
      "de": "Wo wohnt ihre Schwester?",
      "en": "Where does her sister live?"
    }
  },
  {
    "german": "unser",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "our",
    "level": "A1",
    "related": [
      "mein (my)",
      "euer (your plural)",
      "ihr (their)"
    ],
    "exampleSentences": [
      {
        "de": "Das ist unser Haus.",
        "en": "That is our house."
      },
      {
        "de": "Unsere Kinder spielen im Garten (DAT).",
        "en": "Our children are playing in the garden."
      }
    ],
    "practiceQuestion": {
      "de": "Wo spielen eure Kinder?",
      "en": "Where are your (plural) children playing?"
    }
  },
  {
    "german": "euer",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "your (plural)",
    "level": "A1",
    "related": [
      "unser (our)",
      "dein (your)",
      "ihr (you plural)"
    ],
    "exampleSentences": [
      {
        "de": "Ist das euer Auto?",
        "en": "Is that your (plural) car?"
      },
      {
        "de": "Wie heißt euer Lehrer?",
        "en": "What is your (plural) teacher's name?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißt euer Lehrer?",
      "en": "What is your (plural) teacher's name?"
    }
  },
  {
    "german": "dieser",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "this",
    "level": "A2",
    "related": [
      "jener (that)",
      "diese (this, feminine)",
      "dieses (this, neuter)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Mann ist mein Nachbar.",
        "en": "This man is my neighbor."
      },
      {
        "de": "Ich mag dieses Buch (AKK) sehr.",
        "en": "I like this book a lot."
      }
    ],
    "practiceQuestion": {
      "de": "Gefällt dir (DAT) dieses Buch?",
      "en": "Do you like this book?"
    }
  },
  {
    "german": "wer",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "who",
    "level": "A1",
    "related": [
      "was (what)",
      "wie (how)",
      "wo (where)"
    ],
    "exampleSentences": [
      {
        "de": "Wer ist das?",
        "en": "Who is that?"
      },
      {
        "de": "Wer kommt heute Abend?",
        "en": "Who is coming tonight?"
      }
    ],
    "practiceQuestion": {
      "de": "Wer ist dein bester Freund?",
      "en": "Who is your best friend?"
    }
  },
  {
    "german": "was",
    "wordType": "pronoun",
    "article": null,
    "plural": null,
    "english": "what",
    "level": "A1",
    "related": [
      "wer (who)",
      "wo (where)",
      "wie (how)"
    ],
    "exampleSentences": [
      {
        "de": "Was (AKK) machst du gerade?",
        "en": "What are you doing right now?"
      },
      {
        "de": "Was ist das?",
        "en": "What is that?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du am Wochenende (DAT)?",
      "en": "What are you doing on the weekend?"
    }
  },
  {
    "german": "wo",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "where",
    "level": "A1",
    "related": [
      "wohin (where to)",
      "woher (where from)",
      "wann (when)"
    ],
    "exampleSentences": [
      {
        "de": "Wo wohnst du?",
        "en": "Where do you live?"
      },
      {
        "de": "Wo ist der Bahnhof?",
        "en": "Where is the train station?"
      }
    ],
    "practiceQuestion": {
      "de": "Wo wohnst du?",
      "en": "Where do you live?"
    }
  },
  {
    "german": "wann",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "when",
    "level": "A1",
    "related": [
      "wo (where)",
      "warum (why)",
      "wie (how)"
    ],
    "exampleSentences": [
      {
        "de": "Wann beginnt der Film?",
        "en": "When does the movie start?"
      },
      {
        "de": "Wann kommst du nach Hause (DAT)?",
        "en": "When are you coming home?"
      }
    ],
    "practiceQuestion": {
      "de": "Wann beginnt der Unterricht?",
      "en": "When does class start?"
    }
  },
  {
    "german": "warum",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "why",
    "level": "A1",
    "related": [
      "weil (because)",
      "wie (how)",
      "wann (when)"
    ],
    "exampleSentences": [
      {
        "de": "Warum bist du traurig?",
        "en": "Why are you sad?"
      },
      {
        "de": "Warum lernst du Deutsch (AKK)?",
        "en": "Why are you learning German?"
      }
    ],
    "practiceQuestion": {
      "de": "Warum lernst du Deutsch (AKK)?",
      "en": "Why are you learning German?"
    }
  },
  {
    "german": "wie",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "how",
    "level": "A1",
    "related": [
      "was (what)",
      "wer (who)",
      "wo (where)"
    ],
    "exampleSentences": [
      {
        "de": "Wie geht es dir (DAT)?",
        "en": "How are you?"
      },
      {
        "de": "Wie heißt du?",
        "en": "What is your name?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißt du?",
      "en": "What is your name?"
    }
  },
  {
    "german": "welche",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "which",
    "level": "A2",
    "related": [
      "was (what)",
      "wer (who)",
      "welcher (which, masc.)"
    ],
    "exampleSentences": [
      {
        "de": "Welche Farbe (AKK) magst du?",
        "en": "Which color do you like?"
      },
      {
        "de": "Welche Sprache (AKK) sprichst du?",
        "en": "Which language do you speak?"
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) magst du am liebsten?",
      "en": "Which color do you like best?"
    }
  },
  {
    "german": "wie viel",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "how much",
    "level": "A1",
    "related": [
      "wie viele (how many)",
      "Preis (price)",
      "kosten (to cost)"
    ],
    "exampleSentences": [
      {
        "de": "Wie viel kostet das?",
        "en": "How much does that cost?"
      },
      {
        "de": "Wie viel Uhr ist es?",
        "en": "What time is it?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel kostet dieses Buch?",
      "en": "How much does this book cost?"
    }
  },
  {
    "german": "woher",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "from where",
    "level": "A2",
    "related": [
      "wo (where)",
      "wohin (to where)",
      "Herkunft (origin)"
    ],
    "exampleSentences": [
      {
        "de": "Woher kommst du?",
        "en": "Where are you from?"
      },
      {
        "de": "Woher weißt du das?",
        "en": "How do you know that?"
      }
    ],
    "practiceQuestion": {
      "de": "Woher kommst du?",
      "en": "Where are you from?"
    }
  },
  {
    "german": "wohin",
    "wordType": "other",
    "article": null,
    "plural": null,
    "english": "to where",
    "level": "A2",
    "related": [
      "woher (from where)",
      "wo (where)",
      "Richtung (direction)"
    ],
    "exampleSentences": [
      {
        "de": "Wohin gehst du?",
        "en": "Where are you going?"
      },
      {
        "de": "Wohin fährt dieser Bus?",
        "en": "Where does this bus go?"
      }
    ],
    "practiceQuestion": {
      "de": "Wohin fährst du im Urlaub (DAT)?",
      "en": "Where are you going on vacation?"
    }
  },
  {
    "german": "eins",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "one",
    "level": "A1",
    "related": [
      "zwei (two)",
      "erste (first)",
      "einmal (once)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe nur eins (AKK).",
        "en": "I only have one."
      },
      {
        "de": "Er zählt: eins, zwei, drei.",
        "en": "He counts: one, two, three."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Brüder (AKK) hast du? - Ich habe eins (AKK).",
      "en": "How many brothers do you have? - I have one."
    }
  },
  {
    "german": "zwei",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "two",
    "level": "A1",
    "related": [
      "eins (one)",
      "drei (three)",
      "zweite (second)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe zwei Schwestern (AKK).",
        "en": "I have two sisters."
      },
      {
        "de": "Wir brauchen zwei Tickets (AKK).",
        "en": "We need two tickets."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Geschwister (AKK) hast du?",
      "en": "How many siblings do you have?"
    }
  },
  {
    "german": "drei",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "three",
    "level": "A1",
    "related": [
      "zwei (two)",
      "vier (four)",
      "dritte (third)"
    ],
    "exampleSentences": [
      {
        "de": "Das Kind ist drei Jahre (AKK) alt.",
        "en": "The child is three years old."
      },
      {
        "de": "Wir warten drei Minuten (AKK).",
        "en": "We wait three minutes."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt ist das Kind?",
      "en": "How old is the child?"
    }
  },
  {
    "german": "vier",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "four",
    "level": "A1",
    "related": [
      "drei (three)",
      "fünf (five)",
      "vierte (fourth)"
    ],
    "exampleSentences": [
      {
        "de": "Der Tisch hat vier Stühle (AKK).",
        "en": "The table has four chairs."
      },
      {
        "de": "Wir sind zu viert.",
        "en": "There are four of us."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Stühle (AKK) hat der Tisch?",
      "en": "How many chairs does the table have?"
    }
  },
  {
    "german": "fünf",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "five",
    "level": "A1",
    "related": [
      "vier (four)",
      "sechs (six)",
      "fünfte (fifth)"
    ],
    "exampleSentences": [
      {
        "de": "Ich arbeite fünf Tage (AKK) pro Woche.",
        "en": "I work five days a week."
      },
      {
        "de": "Es ist fünf Uhr.",
        "en": "It is five o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Tage (AKK) arbeitest du pro Woche?",
      "en": "How many days a week do you work?"
    }
  },
  {
    "german": "sechs",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "six",
    "level": "A1",
    "related": [
      "fünf (five)",
      "sieben (seven)",
      "sechste (sixth)"
    ],
    "exampleSentences": [
      {
        "de": "Der Film beginnt um sechs Uhr (AKK).",
        "en": "The movie starts at six o'clock."
      },
      {
        "de": "Wir haben sechs Zimmer (AKK) im Haus (DAT).",
        "en": "We have six rooms in the house."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) beginnt der Film?",
      "en": "What time does the movie start?"
    }
  },
  {
    "german": "sieben",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "seven",
    "level": "A1",
    "related": [
      "sechs (six)",
      "acht (eight)",
      "Woche (week)"
    ],
    "exampleSentences": [
      {
        "de": "Eine Woche hat sieben Tage (AKK).",
        "en": "A week has seven days."
      },
      {
        "de": "Sie steht um sieben Uhr (AKK) auf.",
        "en": "She gets up at seven o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Tage (AKK) hat eine Woche?",
      "en": "How many days does a week have?"
    }
  },
  {
    "german": "acht",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "eight",
    "level": "A1",
    "related": [
      "sieben (seven)",
      "neun (nine)",
      "achte (eighth)"
    ],
    "exampleSentences": [
      {
        "de": "Ich arbeite acht Stunden (AKK) am Tag (DAT).",
        "en": "I work eight hours a day."
      },
      {
        "de": "Der Laden öffnet um acht Uhr (AKK).",
        "en": "The shop opens at eight o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Stunden (AKK) arbeitest du am Tag (DAT)?",
      "en": "How many hours do you work a day?"
    }
  },
  {
    "german": "neun",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "nine",
    "level": "A1",
    "related": [
      "acht (eight)",
      "zehn (ten)",
      "neunte (ninth)"
    ],
    "exampleSentences": [
      {
        "de": "Die Schule beginnt um neun Uhr (AKK).",
        "en": "School starts at nine o'clock."
      },
      {
        "de": "Er hat neun Bücher (AKK) gekauft.",
        "en": "He bought nine books."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) beginnt die Schule?",
      "en": "What time does school start?"
    }
  },
  {
    "german": "zehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "ten",
    "level": "A1",
    "related": [
      "neun (nine)",
      "elf (eleven)",
      "zehnte (tenth)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe zehn Euro (AKK) dabei.",
        "en": "I have ten euros with me."
      },
      {
        "de": "Wir warten zehn Minuten (AKK) auf den Bus (AKK).",
        "en": "We wait ten minutes for the bus."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Geld (AKK) hast du dabei?",
      "en": "How much money do you have with you?"
    }
  },
  {
    "german": "elf",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "eleven",
    "level": "A1",
    "related": [
      "zehn (ten)",
      "zwölf (twelve)",
      "elfte (eleventh)"
    ],
    "exampleSentences": [
      {
        "de": "Das Spiel beginnt um elf Uhr (AKK).",
        "en": "The game starts at eleven o'clock."
      },
      {
        "de": "Sie hat elf Kollegen (AKK).",
        "en": "She has eleven colleagues."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) beginnt das Spiel?",
      "en": "What time does the game start?"
    }
  },
  {
    "german": "zwölf",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "twelve",
    "level": "A1",
    "related": [
      "elf (eleven)",
      "dreizehn (thirteen)",
      "Mittag (noon)"
    ],
    "exampleSentences": [
      {
        "de": "Es ist zwölf Uhr mittags.",
        "en": "It is twelve o'clock noon."
      },
      {
        "de": "Ein Jahr hat zwölf Monate (AKK).",
        "en": "A year has twelve months."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Monate (AKK) hat ein Jahr?",
      "en": "How many months does a year have?"
    }
  },
  {
    "german": "dreizehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "thirteen",
    "level": "A1",
    "related": [
      "zwölf (twelve)",
      "vierzehn (fourteen)",
      "dreizehnte (thirteenth)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Schwester ist dreizehn Jahre (AKK) alt.",
        "en": "My sister is thirteen years old."
      },
      {
        "de": "Wir treffen uns (AKK) um dreizehn Uhr (AKK).",
        "en": "We meet at thirteen o'clock (1pm)."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt ist deine Schwester?",
      "en": "How old is your sister?"
    }
  },
  {
    "german": "vierzehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "fourteen",
    "level": "A1",
    "related": [
      "dreizehn (thirteen)",
      "fünfzehn (fifteen)",
      "Tage (days)"
    ],
    "exampleSentences": [
      {
        "de": "Der Urlaub dauert vierzehn Tage (AKK).",
        "en": "The vacation lasts fourteen days."
      },
      {
        "de": "Er ist vierzehn Jahre (AKK) alt.",
        "en": "He is fourteen years old."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert dein Urlaub?",
      "en": "How long does your vacation last?"
    }
  },
  {
    "german": "fünfzehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "fifteen",
    "level": "A1",
    "related": [
      "vierzehn (fourteen)",
      "sechzehn (sixteen)",
      "Minuten (minutes)"
    ],
    "exampleSentences": [
      {
        "de": "Wir warten noch fünfzehn Minuten (AKK).",
        "en": "We still wait fifteen minutes."
      },
      {
        "de": "Die Pause dauert fünfzehn Minuten (AKK).",
        "en": "The break lasts fifteen minutes."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert die Pause?",
      "en": "How long does the break last?"
    }
  },
  {
    "german": "sechzehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "sixteen",
    "level": "A1",
    "related": [
      "fünfzehn (fifteen)",
      "siebzehn (seventeen)",
      "Jahre (years)"
    ],
    "exampleSentences": [
      {
        "de": "Mit sechzehn Jahren (DAT) darf man Moped (AKK) fahren.",
        "en": "At sixteen years old you are allowed to ride a moped."
      },
      {
        "de": "Er wird bald sechzehn.",
        "en": "He will soon turn sixteen."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt bist du?",
      "en": "How old are you?"
    }
  },
  {
    "german": "siebzehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "seventeen",
    "level": "A1",
    "related": [
      "sechzehn (sixteen)",
      "achtzehn (eighteen)",
      "Jahre (years)"
    ],
    "exampleSentences": [
      {
        "de": "Sie ist siebzehn Jahre (AKK) alt.",
        "en": "She is seventeen years old."
      },
      {
        "de": "Der Laden ist bis siebzehn Uhr (AKK) geöffnet.",
        "en": "The shop is open until five pm."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt ist deine Freundin?",
      "en": "How old is your friend?"
    }
  },
  {
    "german": "achtzehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "eighteen",
    "level": "A1",
    "related": [
      "siebzehn (seventeen)",
      "neunzehn (nineteen)",
      "volljährig (of age)"
    ],
    "exampleSentences": [
      {
        "de": "Mit achtzehn (DAT) darf man Auto (AKK) fahren.",
        "en": "At eighteen you are allowed to drive a car."
      },
      {
        "de": "Er feiert heute seinen achtzehnten Geburtstag (AKK).",
        "en": "He is celebrating his eighteenth birthday today."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) darf man mit achtzehn Jahren (DAT)?",
      "en": "What are you allowed to do at eighteen?"
    }
  },
  {
    "german": "neunzehn",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "nineteen",
    "level": "A1",
    "related": [
      "achtzehn (eighteen)",
      "zwanzig (twenty)",
      "Jahre (years)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Cousin ist neunzehn Jahre (AKK) alt.",
        "en": "My cousin is nineteen years old."
      },
      {
        "de": "Es sind noch neunzehn Tage bis zum Urlaub (DAT).",
        "en": "There are still nineteen days until vacation."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt ist dein Cousin?",
      "en": "How old is your cousin?"
    }
  },
  {
    "german": "zwanzig",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "twenty",
    "level": "A1",
    "related": [
      "neunzehn (nineteen)",
      "dreißig (thirty)",
      "zwanzigste (twentieth)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin zwanzig Jahre (AKK) alt.",
        "en": "I am twenty years old."
      },
      {
        "de": "Das kostet zwanzig Euro (AKK).",
        "en": "That costs twenty euros."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel kostet das T-Shirt?",
      "en": "How much does the T-shirt cost?"
    }
  },
  {
    "german": "dreißig",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "thirty",
    "level": "A1",
    "related": [
      "zwanzig (twenty)",
      "vierzig (forty)",
      "dreißigste (thirtieth)"
    ],
    "exampleSentences": [
      {
        "de": "Er ist dreißig Jahre (AKK) alt.",
        "en": "He is thirty years old."
      },
      {
        "de": "Der Film dauert dreißig Minuten (AKK).",
        "en": "The movie lasts thirty minutes."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert der Film?",
      "en": "How long does the movie last?"
    }
  },
  {
    "german": "vierzig",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "forty",
    "level": "A1",
    "related": [
      "dreißig (thirty)",
      "fünfzig (fifty)",
      "vierzigste (fortieth)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Mutter ist vierzig Jahre (AKK) alt.",
        "en": "My mother is forty years old."
      },
      {
        "de": "Wir fahren vierzig Kilometer (AKK) pro Stunde (AKK).",
        "en": "We drive forty kilometers per hour."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt ist deine Mutter?",
      "en": "How old is your mother?"
    }
  },
  {
    "german": "fünfzig",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "fifty",
    "level": "A1",
    "related": [
      "vierzig (forty)",
      "sechzig (sixty)",
      "fünfzigste (fiftieth)"
    ],
    "exampleSentences": [
      {
        "de": "Das Kleid kostet fünfzig Euro (AKK).",
        "en": "The dress costs fifty euros."
      },
      {
        "de": "Mein Opa ist fünfzig Jahre (AKK) älter als ich.",
        "en": "My grandpa is fifty years older than me."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel kostet das Kleid?",
      "en": "How much does the dress cost?"
    }
  },
  {
    "german": "sechzig",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "sixty",
    "level": "A1",
    "related": [
      "fünfzig (fifty)",
      "siebzig (seventy)",
      "Minute (minute)"
    ],
    "exampleSentences": [
      {
        "de": "Eine Stunde hat sechzig Minuten (AKK).",
        "en": "An hour has sixty minutes."
      },
      {
        "de": "Er fährt sechzig Kilometer (AKK) pro Stunde (AKK).",
        "en": "He drives sixty kilometers per hour."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Minuten (AKK) hat eine Stunde?",
      "en": "How many minutes does an hour have?"
    }
  },
  {
    "german": "hundert",
    "wordType": "numeral",
    "article": null,
    "plural": null,
    "english": "hundred",
    "level": "A1",
    "related": [
      "tausend (thousand)",
      "Prozent (percent)",
      "zwanzig (twenty)"
    ],
    "exampleSentences": [
      {
        "de": "Das Buch hat hundert Seiten (AKK).",
        "en": "The book has a hundred pages."
      },
      {
        "de": "Ich habe hundert Euro (AKK) gespart.",
        "en": "I have saved a hundred euros."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Seiten (AKK) hat das Buch?",
      "en": "How many pages does the book have?"
    }
  },
  {
    "german": "der Montag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Montage",
    "english": "Monday",
    "level": "A1",
    "related": [
      "Dienstag (Tuesday)",
      "Woche (week)",
      "heute (today)"
    ],
    "exampleSentences": [
      {
        "de": "Am Montag (DAT) beginnt die Arbeitswoche.",
        "en": "The work week starts on Monday."
      },
      {
        "de": "Ich habe am Montag (DAT) keine Zeit (AKK).",
        "en": "I have no time on Monday."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du am Montag (DAT)?",
      "en": "What are you doing on Monday?"
    }
  },
  {
    "german": "der Dienstag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Dienstage",
    "english": "Tuesday",
    "level": "A1",
    "related": [
      "Montag (Monday)",
      "Mittwoch (Wednesday)",
      "Woche (week)"
    ],
    "exampleSentences": [
      {
        "de": "Am Dienstag (DAT) habe ich einen Termin (AKK).",
        "en": "I have an appointment on Tuesday."
      },
      {
        "de": "Dienstags gehe ich schwimmen.",
        "en": "On Tuesdays I go swimming."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du dienstags?",
      "en": "What do you do on Tuesdays?"
    }
  },
  {
    "german": "der Mittwoch",
    "wordType": "noun",
    "article": "der",
    "plural": "die Mittwoche",
    "english": "Wednesday",
    "level": "A1",
    "related": [
      "Dienstag (Tuesday)",
      "Donnerstag (Thursday)",
      "Woche (week)"
    ],
    "exampleSentences": [
      {
        "de": "Mittwoch ist der Tag in der Mitte (DAT) der Woche.",
        "en": "Wednesday is the day in the middle of the week."
      },
      {
        "de": "Am Mittwoch (DAT) regnet es.",
        "en": "It is raining on Wednesday."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist das Wetter am Mittwoch (DAT)?",
      "en": "How is the weather on Wednesday?"
    }
  },
  {
    "german": "der Donnerstag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Donnerstage",
    "english": "Thursday",
    "level": "A1",
    "related": [
      "Mittwoch (Wednesday)",
      "Freitag (Friday)",
      "Woche (week)"
    ],
    "exampleSentences": [
      {
        "de": "Am Donnerstag (DAT) gehe ich einkaufen.",
        "en": "On Thursday I go shopping."
      },
      {
        "de": "Donnerstags habe ich frei.",
        "en": "On Thursdays I have time off."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du donnerstags frei?",
      "en": "Do you have Thursdays off?"
    }
  },
  {
    "german": "der Freitag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Freitage",
    "english": "Friday",
    "level": "A1",
    "related": [
      "Donnerstag (Thursday)",
      "Samstag (Saturday)",
      "Wochenende (weekend)"
    ],
    "exampleSentences": [
      {
        "de": "Am Freitag (DAT) beginnt das Wochenende.",
        "en": "The weekend starts on Friday."
      },
      {
        "de": "Freitags treffe ich meine Freunde (AKK).",
        "en": "On Fridays I meet my friends."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du am Freitagabend (DAT)?",
      "en": "What are you doing Friday evening?"
    }
  },
  {
    "german": "der Samstag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Samstage",
    "english": "Saturday",
    "level": "A1",
    "related": [
      "Freitag (Friday)",
      "Sonntag (Sunday)",
      "Wochenende (weekend)"
    ],
    "exampleSentences": [
      {
        "de": "Am Samstag (DAT) schlafe ich lange.",
        "en": "I sleep in on Saturday."
      },
      {
        "de": "Samstags gehen wir auf den Markt (AKK).",
        "en": "On Saturdays we go to the market."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du samstags?",
      "en": "What do you do on Saturdays?"
    }
  },
  {
    "german": "der Sonntag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Sonntage",
    "english": "Sunday",
    "level": "A1",
    "related": [
      "Samstag (Saturday)",
      "Woche (week)",
      "Ruhetag (day of rest)"
    ],
    "exampleSentences": [
      {
        "de": "Am Sonntag (DAT) besuchen wir die Großeltern (AKK).",
        "en": "On Sunday we visit the grandparents."
      },
      {
        "de": "Sonntags sind die Geschäfte geschlossen.",
        "en": "On Sundays the shops are closed."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht ihr sonntags?",
      "en": "What do you (plural) do on Sundays?"
    }
  },
  {
    "german": "der Januar",
    "wordType": "noun",
    "article": "der",
    "plural": "die Januare",
    "english": "January",
    "level": "A1",
    "related": [
      "Februar (February)",
      "Monat (month)",
      "Winter (winter)"
    ],
    "exampleSentences": [
      {
        "de": "Im Januar (DAT) ist es oft kalt.",
        "en": "In January it is often cold."
      },
      {
        "de": "Mein Geburtstag ist im Januar (DAT).",
        "en": "My birthday is in January."
      }
    ],
    "practiceQuestion": {
      "de": "Wann ist dein Geburtstag?",
      "en": "When is your birthday?"
    }
  },
  {
    "german": "der Februar",
    "wordType": "noun",
    "article": "der",
    "plural": "die Februare",
    "english": "February",
    "level": "A1",
    "related": [
      "Januar (January)",
      "März (March)",
      "Winter (winter)"
    ],
    "exampleSentences": [
      {
        "de": "Der Februar ist der kürzeste Monat.",
        "en": "February is the shortest month."
      },
      {
        "de": "Im Februar (DAT) schneit es manchmal.",
        "en": "In February it sometimes snows."
      }
    ],
    "practiceQuestion": {
      "de": "Welcher Monat ist der kürzeste?",
      "en": "Which month is the shortest?"
    }
  },
  {
    "german": "der März",
    "wordType": "noun",
    "article": "der",
    "plural": "die Märze",
    "english": "March",
    "level": "A1",
    "related": [
      "Februar (February)",
      "April (April)",
      "Frühling (spring)"
    ],
    "exampleSentences": [
      {
        "de": "Im März (DAT) beginnt der Frühling.",
        "en": "Spring begins in March."
      },
      {
        "de": "Es wird im März (DAT) langsam wärmer.",
        "en": "It slowly gets warmer in March."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Jahreszeit beginnt im März (DAT)?",
      "en": "Which season begins in March?"
    }
  },
  {
    "german": "der April",
    "wordType": "noun",
    "article": "der",
    "plural": "die Aprile",
    "english": "April",
    "level": "A1",
    "related": [
      "März (March)",
      "Mai (May)",
      "Frühling (spring)"
    ],
    "exampleSentences": [
      {
        "de": "Im April (DAT) regnet es häufig.",
        "en": "It rains often in April."
      },
      {
        "de": "Mein Urlaub beginnt im April (DAT).",
        "en": "My vacation starts in April."
      }
    ],
    "practiceQuestion": {
      "de": "Wann beginnt dein Urlaub?",
      "en": "When does your vacation start?"
    }
  },
  {
    "german": "der Mai",
    "wordType": "noun",
    "article": "der",
    "plural": "die Maie",
    "english": "May",
    "level": "A1",
    "related": [
      "April (April)",
      "Juni (June)",
      "Frühling (spring)"
    ],
    "exampleSentences": [
      {
        "de": "Im Mai (DAT) blühen viele Blumen.",
        "en": "Many flowers bloom in May."
      },
      {
        "de": "Wir heiraten im Mai (DAT).",
        "en": "We are getting married in May."
      }
    ],
    "practiceQuestion": {
      "de": "Was blüht im Mai (DAT)?",
      "en": "What blooms in May?"
    }
  },
  {
    "german": "der Juni",
    "wordType": "noun",
    "article": "der",
    "plural": "die Junis",
    "english": "June",
    "level": "A1",
    "related": [
      "Mai (May)",
      "Juli (July)",
      "Sommer (summer)"
    ],
    "exampleSentences": [
      {
        "de": "Im Juni (DAT) beginnt der Sommer.",
        "en": "Summer begins in June."
      },
      {
        "de": "Die Schule endet im Juni (DAT).",
        "en": "School ends in June."
      }
    ],
    "practiceQuestion": {
      "de": "Wann endet die Schule?",
      "en": "When does school end?"
    }
  },
  {
    "german": "der Juli",
    "wordType": "noun",
    "article": "der",
    "plural": "die Julis",
    "english": "July",
    "level": "A1",
    "related": [
      "Juni (June)",
      "August (August)",
      "Ferien (holidays)"
    ],
    "exampleSentences": [
      {
        "de": "Im Juli (DAT) ist es sehr heiß.",
        "en": "It is very hot in July."
      },
      {
        "de": "Wir fahren im Juli (DAT) ans Meer (AKK).",
        "en": "We go to the sea in July."
      }
    ],
    "practiceQuestion": {
      "de": "Wohin fährst du im Sommer (DAT)?",
      "en": "Where are you going in summer?"
    }
  },
  {
    "german": "der August",
    "wordType": "noun",
    "article": "der",
    "plural": "die Auguste",
    "english": "August",
    "level": "A1",
    "related": [
      "Juli (July)",
      "September (September)",
      "Sommer (summer)"
    ],
    "exampleSentences": [
      {
        "de": "Im August (DAT) haben viele Leute Urlaub (AKK).",
        "en": "Many people are on vacation in August."
      },
      {
        "de": "Der August ist der letzte Sommermonat.",
        "en": "August is the last summer month."
      }
    ],
    "practiceQuestion": {
      "de": "Wann hast du Urlaub (AKK)?",
      "en": "When do you have vacation?"
    }
  },
  {
    "german": "der September",
    "wordType": "noun",
    "article": "der",
    "plural": "die September",
    "english": "September",
    "level": "A1",
    "related": [
      "August (August)",
      "Oktober (October)",
      "Herbst (autumn)"
    ],
    "exampleSentences": [
      {
        "de": "Im September (DAT) beginnt die Schule wieder.",
        "en": "School starts again in September."
      },
      {
        "de": "Im September (DAT) wird es kühler.",
        "en": "It gets cooler in September."
      }
    ],
    "practiceQuestion": {
      "de": "Wann beginnt die Schule wieder?",
      "en": "When does school start again?"
    }
  },
  {
    "german": "der Oktober",
    "wordType": "noun",
    "article": "der",
    "plural": "die Oktober",
    "english": "October",
    "level": "A1",
    "related": [
      "September (September)",
      "November (November)",
      "Herbst (autumn)"
    ],
    "exampleSentences": [
      {
        "de": "Im Oktober (DAT) fallen die Blätter.",
        "en": "The leaves fall in October."
      },
      {
        "de": "Das Oktoberfest findet im Oktober (DAT) statt.",
        "en": "The Oktoberfest takes place in October."
      }
    ],
    "practiceQuestion": {
      "de": "Was passiert mit den Blättern (DAT) im Herbst (DAT)?",
      "en": "What happens to the leaves in autumn?"
    }
  },
  {
    "german": "der November",
    "wordType": "noun",
    "article": "der",
    "plural": "die November",
    "english": "November",
    "level": "A1",
    "related": [
      "Oktober (October)",
      "Dezember (December)",
      "Herbst (autumn)"
    ],
    "exampleSentences": [
      {
        "de": "Im November (DAT) ist es oft neblig.",
        "en": "It is often foggy in November."
      },
      {
        "de": "Die Tage werden im November (DAT) kürzer.",
        "en": "The days get shorter in November."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist das Wetter im November (DAT)?",
      "en": "How is the weather in November?"
    }
  },
  {
    "german": "der Dezember",
    "wordType": "noun",
    "article": "der",
    "plural": "die Dezember",
    "english": "December",
    "level": "A1",
    "related": [
      "November (November)",
      "Januar (January)",
      "Winter (winter)"
    ],
    "exampleSentences": [
      {
        "de": "Im Dezember (DAT) feiern wir Weihnachten (AKK).",
        "en": "We celebrate Christmas in December."
      },
      {
        "de": "Im Dezember (DAT) ist es kalt und dunkel.",
        "en": "In December it is cold and dark."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) feiert man im Dezember (DAT)?",
      "en": "What do you celebrate in December?"
    }
  },
  {
    "german": "heute",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "today",
    "level": "A1",
    "related": [
      "gestern (yesterday)",
      "morgen (tomorrow)",
      "jetzt (now)"
    ],
    "exampleSentences": [
      {
        "de": "Heute ist ein schöner Tag.",
        "en": "Today is a beautiful day."
      },
      {
        "de": "Was (AKK) machst du heute?",
        "en": "What are you doing today?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du heute Abend?",
      "en": "What are you doing this evening?"
    }
  },
  {
    "german": "gestern",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "yesterday",
    "level": "A1",
    "related": [
      "heute (today)",
      "morgen (tomorrow)",
      "vorgestern (the day before yesterday)"
    ],
    "exampleSentences": [
      {
        "de": "Gestern war ich im Kino (DAT).",
        "en": "Yesterday I was at the cinema."
      },
      {
        "de": "Gestern hat es geregnet.",
        "en": "It rained yesterday."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) hast du gestern gemacht?",
      "en": "What did you do yesterday?"
    }
  },
  {
    "german": "morgen",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "tomorrow",
    "level": "A1",
    "related": [
      "heute (today)",
      "gestern (yesterday)",
      "übermorgen (the day after tomorrow)"
    ],
    "exampleSentences": [
      {
        "de": "Morgen fahre ich nach Berlin (DAT).",
        "en": "Tomorrow I am going to Berlin."
      },
      {
        "de": "Bis morgen!",
        "en": "See you tomorrow!"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du morgen?",
      "en": "What are you doing tomorrow?"
    }
  },
  {
    "german": "jetzt",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "now",
    "level": "A1",
    "related": [
      "später (later)",
      "sofort (immediately)",
      "gerade (right now)"
    ],
    "exampleSentences": [
      {
        "de": "Ich muss jetzt gehen.",
        "en": "I have to go now."
      },
      {
        "de": "Was (AKK) machst du jetzt?",
        "en": "What are you doing now?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du gerade jetzt?",
      "en": "What are you doing right now?"
    }
  },
  {
    "german": "später",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "later",
    "level": "A1",
    "related": [
      "jetzt (now)",
      "bald (soon)",
      "danach (afterwards)"
    ],
    "exampleSentences": [
      {
        "de": "Ich rufe dich (AKK) später an.",
        "en": "I will call you later."
      },
      {
        "de": "Wir reden später darüber.",
        "en": "We'll talk about it later."
      }
    ],
    "practiceQuestion": {
      "de": "Wann rufst du mich (AKK) an?",
      "en": "When will you call me?"
    }
  },
  {
    "german": "früh",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "early",
    "level": "A1",
    "related": [
      "spät (late)",
      "morgens (in the morning)",
      "Morgen (morning)"
    ],
    "exampleSentences": [
      {
        "de": "Ich stehe jeden Tag (AKK) früh auf.",
        "en": "I get up early every day."
      },
      {
        "de": "Er kommt immer früh zur Arbeit (DAT).",
        "en": "He always comes to work early."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) stehst du auf?",
      "en": "What time do you get up?"
    }
  },
  {
    "german": "spät",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "late",
    "level": "A1",
    "related": [
      "früh (early)",
      "Zeit (time)",
      "verspätet (delayed)"
    ],
    "exampleSentences": [
      {
        "de": "Es ist schon spät, ich muss schlafen.",
        "en": "It's already late, I have to sleep."
      },
      {
        "de": "Entschuldigung, ich bin zu spät.",
        "en": "Sorry, I am too late."
      }
    ],
    "practiceQuestion": {
      "de": "Warum bist du so spät?",
      "en": "Why are you so late?"
    }
  },
  {
    "german": "die Woche",
    "wordType": "noun",
    "article": "die",
    "plural": "die Wochen",
    "english": "week",
    "level": "A1",
    "related": [
      "Monat (month)",
      "Tag (day)",
      "Wochenende (weekend)"
    ],
    "exampleSentences": [
      {
        "de": "Die Woche hat sieben Tage (AKK).",
        "en": "The week has seven days."
      },
      {
        "de": "Nächste Woche (AKK) habe ich Urlaub (AKK).",
        "en": "Next week I have vacation."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du nächste Woche (AKK)?",
      "en": "What are you doing next week?"
    }
  },
  {
    "german": "der Monat",
    "wordType": "noun",
    "article": "der",
    "plural": "die Monate",
    "english": "month",
    "level": "A1",
    "related": [
      "Woche (week)",
      "Jahr (year)",
      "Januar (January)"
    ],
    "exampleSentences": [
      {
        "de": "Ein Jahr hat zwölf Monate (AKK).",
        "en": "A year has twelve months."
      },
      {
        "de": "Dieser Monat ist sehr warm.",
        "en": "This month is very warm."
      }
    ],
    "practiceQuestion": {
      "de": "Welcher Monat ist dein Lieblingsmonat?",
      "en": "Which month is your favorite month?"
    }
  },
  {
    "german": "das Jahr",
    "wordType": "noun",
    "article": "das",
    "plural": "die Jahre",
    "english": "year",
    "level": "A1",
    "related": [
      "Monat (month)",
      "Woche (week)",
      "Jahrzehnt (decade)"
    ],
    "exampleSentences": [
      {
        "de": "Dieses Jahr (AKK) fahren wir nach Italien (DAT).",
        "en": "This year we are going to Italy."
      },
      {
        "de": "Er ist dreißig Jahre (AKK) alt.",
        "en": "He is thirty years old."
      }
    ],
    "practiceQuestion": {
      "de": "Wohin fährst du dieses Jahr (AKK) in den Urlaub (AKK)?",
      "en": "Where are you going on vacation this year?"
    }
  },
  {
    "german": "die Stunde",
    "wordType": "noun",
    "article": "die",
    "plural": "die Stunden",
    "english": "hour",
    "level": "A1",
    "related": [
      "Minute (minute)",
      "Tag (day)",
      "Uhr (clock)"
    ],
    "exampleSentences": [
      {
        "de": "Ich warte schon eine Stunde (AKK).",
        "en": "I have already been waiting an hour."
      },
      {
        "de": "Die Reise dauert drei Stunden (AKK).",
        "en": "The trip takes three hours."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert die Reise?",
      "en": "How long does the trip take?"
    }
  },
  {
    "german": "die Minute",
    "wordType": "noun",
    "article": "die",
    "plural": "die Minuten",
    "english": "minute",
    "level": "A1",
    "related": [
      "Stunde (hour)",
      "Sekunde (second)",
      "Zeit (time)"
    ],
    "exampleSentences": [
      {
        "de": "Warte eine Minute (AKK), bitte.",
        "en": "Wait a minute, please."
      },
      {
        "de": "Der Bus kommt in fünf Minuten (DAT).",
        "en": "The bus arrives in five minutes."
      }
    ],
    "practiceQuestion": {
      "de": "Wann kommt der Bus?",
      "en": "When does the bus arrive?"
    }
  },
  {
    "german": "die Uhr",
    "wordType": "noun",
    "article": "die",
    "plural": "die Uhren",
    "english": "clock / o'clock",
    "level": "A1",
    "related": [
      "Zeit (time)",
      "Stunde (hour)",
      "Minute (minute)"
    ],
    "exampleSentences": [
      {
        "de": "Wie spät ist es? Es ist drei Uhr.",
        "en": "What time is it? It is three o'clock."
      },
      {
        "de": "Die Uhr hängt an der Wand (DAT).",
        "en": "The clock hangs on the wall."
      }
    ],
    "practiceQuestion": {
      "de": "Wie spät ist es jetzt?",
      "en": "What time is it now?"
    }
  },
  {
    "german": "der Tag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Tage",
    "english": "day",
    "level": "A1",
    "related": [
      "Nacht (night)",
      "Woche (week)",
      "heute (today)"
    ],
    "exampleSentences": [
      {
        "de": "Heute ist ein schöner Tag.",
        "en": "Today is a beautiful day."
      },
      {
        "de": "Guten Tag (AKK)!",
        "en": "Good day! / Hello!"
      }
    ],
    "practiceQuestion": {
      "de": "Wie war dein Tag?",
      "en": "How was your day?"
    }
  },
  {
    "german": "die Nacht",
    "wordType": "noun",
    "article": "die",
    "plural": "die Nächte",
    "english": "night",
    "level": "A1",
    "related": [
      "Tag (day)",
      "Abend (evening)",
      "schlafen (to sleep)"
    ],
    "exampleSentences": [
      {
        "de": "Gute Nacht (AKK), schlaf gut!",
        "en": "Good night, sleep well!"
      },
      {
        "de": "Letzte Nacht (AKK) habe ich schlecht geschlafen.",
        "en": "Last night I slept badly."
      }
    ],
    "practiceQuestion": {
      "de": "Wie hast du letzte Nacht (AKK) geschlafen?",
      "en": "How did you sleep last night?"
    }
  },
  {
    "german": "der Abend",
    "wordType": "noun",
    "article": "der",
    "plural": "die Abende",
    "english": "evening",
    "level": "A1",
    "related": [
      "Morgen (morning)",
      "Nacht (night)",
      "Mittag (noon)"
    ],
    "exampleSentences": [
      {
        "de": "Am Abend (DAT) lese ich gerne ein Buch (AKK).",
        "en": "In the evening I like to read a book."
      },
      {
        "de": "Was (AKK) machst du heute Abend?",
        "en": "What are you doing this evening?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du heute Abend?",
      "en": "What are you doing this evening?"
    }
  },
  {
    "german": "der Mittag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Mittage",
    "english": "noon",
    "level": "A2",
    "related": [
      "Morgen (morning)",
      "Abend (evening)",
      "Mittagessen (lunch)"
    ],
    "exampleSentences": [
      {
        "de": "Am Mittag (DAT) essen wir zusammen.",
        "en": "At noon we eat together."
      },
      {
        "de": "Um zwölf Uhr (AKK) ist Mittag.",
        "en": "At twelve o'clock it is noon."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) isst du zu Mittag (DAT)?",
      "en": "What do you eat for lunch?"
    }
  },
  {
    "german": "die Mutter",
    "wordType": "noun",
    "article": "die",
    "plural": "die Mütter",
    "english": "mother",
    "level": "A1",
    "related": [
      "Vater (father)",
      "Eltern (parents)",
      "Mama (mom)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Mutter kocht sehr gut.",
        "en": "My mother cooks very well."
      },
      {
        "de": "Ich rufe meine Mutter (AKK) jeden Tag (AKK) an.",
        "en": "I call my mother every day."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht deine Mutter beruflich?",
      "en": "What does your mother do for a living?"
    }
  },
  {
    "german": "der Vater",
    "wordType": "noun",
    "article": "der",
    "plural": "die Väter",
    "english": "father",
    "level": "A1",
    "related": [
      "Mutter (mother)",
      "Eltern (parents)",
      "Papa (dad)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Vater arbeitet in einer Fabrik (DAT).",
        "en": "My father works in a factory."
      },
      {
        "de": "Der Vater spielt mit seinem Sohn (DAT).",
        "en": "The father is playing with his son."
      }
    ],
    "practiceQuestion": {
      "de": "Wo arbeitet dein Vater?",
      "en": "Where does your father work?"
    }
  },
  {
    "german": "die Eltern",
    "wordType": "noun",
    "article": "die",
    "plural": "die Eltern",
    "english": "parents",
    "level": "A1",
    "related": [
      "Mutter (mother)",
      "Vater (father)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Eltern wohnen in München (DAT).",
        "en": "My parents live in Munich."
      },
      {
        "de": "Wir besuchen unsere Eltern (AKK) am Wochenende (DAT).",
        "en": "We visit our parents on the weekend."
      }
    ],
    "practiceQuestion": {
      "de": "Wo wohnen deine Eltern?",
      "en": "Where do your parents live?"
    }
  },
  {
    "german": "der Bruder",
    "wordType": "noun",
    "article": "der",
    "plural": "die Brüder",
    "english": "brother",
    "level": "A1",
    "related": [
      "Schwester (sister)",
      "Geschwister (siblings)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Bruder ist älter als ich.",
        "en": "My brother is older than me."
      },
      {
        "de": "Ich habe zwei Brüder (AKK).",
        "en": "I have two brothers."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du einen Bruder (AKK)?",
      "en": "Do you have a brother?"
    }
  },
  {
    "german": "die Schwester",
    "wordType": "noun",
    "article": "die",
    "plural": "die Schwestern",
    "english": "sister",
    "level": "A1",
    "related": [
      "Bruder (brother)",
      "Geschwister (siblings)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Schwester studiert Medizin (AKK).",
        "en": "My sister is studying medicine."
      },
      {
        "de": "Ich habe keine Schwester (AKK).",
        "en": "I don't have a sister."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du Geschwister (AKK)?",
      "en": "Do you have siblings?"
    }
  },
  {
    "german": "der Sohn",
    "wordType": "noun",
    "article": "der",
    "plural": "die Söhne",
    "english": "son",
    "level": "A1",
    "related": [
      "Tochter (daughter)",
      "Kind (child)",
      "Eltern (parents)"
    ],
    "exampleSentences": [
      {
        "de": "Ihr Sohn geht noch zur Schule (DAT).",
        "en": "Her son still goes to school."
      },
      {
        "de": "Sie haben zwei Söhne (AKK).",
        "en": "They have two sons."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Kinder (AKK) hast du?",
      "en": "How many children do you have?"
    }
  },
  {
    "german": "die Tochter",
    "wordType": "noun",
    "article": "die",
    "plural": "die Töchter",
    "english": "daughter",
    "level": "A1",
    "related": [
      "Sohn (son)",
      "Kind (child)",
      "Eltern (parents)"
    ],
    "exampleSentences": [
      {
        "de": "Unsere Tochter lernt gerade Klavier (AKK).",
        "en": "Our daughter is currently learning piano."
      },
      {
        "de": "Die Tochter hilft ihrer Mutter (DAT) in der Küche (DAT).",
        "en": "The daughter helps her mother in the kitchen."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) lernt deine Tochter?",
      "en": "What is your daughter learning?"
    }
  },
  {
    "german": "das Kind",
    "wordType": "noun",
    "article": "das",
    "plural": "die Kinder",
    "english": "child",
    "level": "A1",
    "related": [
      "Sohn (son)",
      "Tochter (daughter)",
      "Baby (baby)"
    ],
    "exampleSentences": [
      {
        "de": "Das Kind spielt im Garten (DAT).",
        "en": "The child is playing in the garden."
      },
      {
        "de": "Wir haben drei Kinder (AKK).",
        "en": "We have three children."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Kinder (AKK) habt ihr?",
      "en": "How many children do you (plural) have?"
    }
  },
  {
    "german": "die Großmutter",
    "wordType": "noun",
    "article": "die",
    "plural": "die Großmütter",
    "english": "grandmother",
    "level": "A1",
    "related": [
      "Großvater (grandfather)",
      "Oma (grandma)",
      "Enkel (grandchild)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Großmutter backt leckeren Kuchen (AKK).",
        "en": "My grandmother bakes delicious cake."
      },
      {
        "de": "Die Großmutter erzählt gerne Geschichten (AKK).",
        "en": "The grandmother likes to tell stories."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) backt deine Großmutter?",
      "en": "What does your grandmother bake?"
    }
  },
  {
    "german": "der Großvater",
    "wordType": "noun",
    "article": "der",
    "plural": "die Großväter",
    "english": "grandfather",
    "level": "A1",
    "related": [
      "Großmutter (grandmother)",
      "Opa (grandpa)",
      "Enkel (grandchild)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Großvater liest jeden Tag (AKK) die Zeitung (AKK).",
        "en": "My grandfather reads the newspaper every day."
      },
      {
        "de": "Der Großvater arbeitet im Garten (DAT).",
        "en": "The grandfather works in the garden."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht dein Großvater gerne?",
      "en": "What does your grandfather like to do?"
    }
  },
  {
    "german": "die Oma",
    "wordType": "noun",
    "article": "die",
    "plural": "die Omas",
    "english": "grandma",
    "level": "A1",
    "related": [
      "Opa (grandpa)",
      "Großmutter (grandmother)",
      "Enkelkind (grandchild)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Oma wohnt bei uns (DAT).",
        "en": "My grandma lives with us."
      },
      {
        "de": "Wir besuchen oft unsere Oma (AKK).",
        "en": "We often visit our grandma."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft besuchst du deine Oma (AKK)?",
      "en": "How often do you visit your grandma?"
    }
  },
  {
    "german": "der Opa",
    "wordType": "noun",
    "article": "der",
    "plural": "die Opas",
    "english": "grandpa",
    "level": "A1",
    "related": [
      "Oma (grandma)",
      "Großvater (grandfather)",
      "Enkelkind (grandchild)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Opa erzählt lustige Witze (AKK).",
        "en": "My grandpa tells funny jokes."
      },
      {
        "de": "Der Opa spielt mit den Enkeln (DAT).",
        "en": "The grandpa plays with the grandchildren."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht dein Opa am liebsten?",
      "en": "What does your grandpa like to do most?"
    }
  },
  {
    "german": "der Onkel",
    "wordType": "noun",
    "article": "der",
    "plural": "die Onkel",
    "english": "uncle",
    "level": "A1",
    "related": [
      "Tante (aunt)",
      "Cousin (cousin)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Onkel wohnt in Hamburg (DAT).",
        "en": "My uncle lives in Hamburg."
      },
      {
        "de": "Der Onkel bringt immer Geschenke (AKK) mit.",
        "en": "The uncle always brings gifts."
      }
    ],
    "practiceQuestion": {
      "de": "Wo wohnt dein Onkel?",
      "en": "Where does your uncle live?"
    }
  },
  {
    "german": "die Tante",
    "wordType": "noun",
    "article": "die",
    "plural": "die Tanten",
    "english": "aunt",
    "level": "A1",
    "related": [
      "Onkel (uncle)",
      "Cousine (cousin)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Tante arbeitet als Ärztin.",
        "en": "My aunt works as a doctor."
      },
      {
        "de": "Wir fahren zu unserer Tante (DAT).",
        "en": "We are driving to our aunt's."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht deine Tante beruflich?",
      "en": "What does your aunt do for a living?"
    }
  },
  {
    "german": "der Cousin",
    "wordType": "noun",
    "article": "der",
    "plural": "die Cousins",
    "english": "cousin (male)",
    "level": "A2",
    "related": [
      "Cousine (cousin female)",
      "Onkel (uncle)",
      "Tante (aunt)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Cousin wohnt in der Schweiz (DAT).",
        "en": "My cousin lives in Switzerland."
      },
      {
        "de": "Ich spiele gern mit meinem Cousin (DAT) Fußball (AKK).",
        "en": "I like to play soccer with my cousin."
      }
    ],
    "practiceQuestion": {
      "de": "Wo wohnt dein Cousin?",
      "en": "Where does your cousin live?"
    }
  },
  {
    "german": "die Cousine",
    "wordType": "noun",
    "article": "die",
    "plural": "die Cousinen",
    "english": "cousin (female)",
    "level": "A2",
    "related": [
      "Cousin (cousin male)",
      "Tante (aunt)",
      "Onkel (uncle)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Cousine studiert in Berlin (DAT).",
        "en": "My cousin studies in Berlin."
      },
      {
        "de": "Wir telefonieren oft mit unserer Cousine (DAT).",
        "en": "We often call our cousin."
      }
    ],
    "practiceQuestion": {
      "de": "Studiert deine Cousine?",
      "en": "Does your cousin study?"
    }
  },
  {
    "german": "die Familie",
    "wordType": "noun",
    "article": "die",
    "plural": "die Familien",
    "english": "family",
    "level": "A1",
    "related": [
      "Eltern (parents)",
      "Kinder (children)",
      "Verwandte (relatives)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Familie ist sehr groß.",
        "en": "My family is very big."
      },
      {
        "de": "Wir essen jeden Sonntag (AKK) mit der Familie (DAT).",
        "en": "We eat with the family every Sunday."
      }
    ],
    "practiceQuestion": {
      "de": "Wie groß ist deine Familie?",
      "en": "How big is your family?"
    }
  },
  {
    "german": "der Ehemann",
    "wordType": "noun",
    "article": "der",
    "plural": "die Ehemänner",
    "english": "husband",
    "level": "A2",
    "related": [
      "Ehefrau (wife)",
      "heiraten (to marry)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Ihr Ehemann ist Lehrer.",
        "en": "Her husband is a teacher."
      },
      {
        "de": "Sie stellt uns (DAT) ihren Ehemann (AKK) vor.",
        "en": "She introduces her husband to us."
      }
    ],
    "practiceQuestion": {
      "de": "Was ist dein Ehemann von Beruf (DAT)?",
      "en": "What is your husband's profession?"
    }
  },
  {
    "german": "die Ehefrau",
    "wordType": "noun",
    "article": "die",
    "plural": "die Ehefrauen",
    "english": "wife",
    "level": "A2",
    "related": [
      "Ehemann (husband)",
      "heiraten (to marry)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Seine Ehefrau arbeitet im Krankenhaus (DAT).",
        "en": "His wife works in the hospital."
      },
      {
        "de": "Er liebt seine Ehefrau (AKK) sehr.",
        "en": "He loves his wife very much."
      }
    ],
    "practiceQuestion": {
      "de": "Wo arbeitet seine Ehefrau?",
      "en": "Where does his wife work?"
    }
  },
  {
    "german": "das Baby",
    "wordType": "noun",
    "article": "das",
    "plural": "die Babys",
    "english": "baby",
    "level": "A1",
    "related": [
      "Kind (child)",
      "Eltern (parents)",
      "schlafen (to sleep)"
    ],
    "exampleSentences": [
      {
        "de": "Das Baby schläft im Kinderwagen (DAT).",
        "en": "The baby is sleeping in the stroller."
      },
      {
        "de": "Unser Baby lacht viel.",
        "en": "Our baby laughs a lot."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt ist das Baby?",
      "en": "How old is the baby?"
    }
  },
  {
    "german": "das Brot",
    "wordType": "noun",
    "article": "das",
    "plural": "die Brote",
    "english": "bread",
    "level": "A1",
    "related": [
      "Brötchen (roll)",
      "Butter (butter)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Ich kaufe frisches Brot (AKK) beim Bäcker (DAT).",
        "en": "I buy fresh bread at the bakery."
      },
      {
        "de": "Zum Frühstück (DAT) esse ich Brot (AKK) mit Marmelade (DAT).",
        "en": "For breakfast I eat bread with jam."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) isst du zum Frühstück (DAT)?",
      "en": "What do you eat for breakfast?"
    }
  },
  {
    "german": "das Wasser",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "water",
    "level": "A1",
    "related": [
      "trinken (to drink)",
      "Saft (juice)",
      "Milch (milk)"
    ],
    "exampleSentences": [
      {
        "de": "Ich trinke viel Wasser (AKK) am Tag (DAT).",
        "en": "I drink a lot of water a day."
      },
      {
        "de": "Das Wasser ist sehr kalt.",
        "en": "The water is very cold."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Wasser (AKK) trinkst du am Tag (DAT)?",
      "en": "How much water do you drink a day?"
    }
  },
  {
    "german": "die Milch",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "milk",
    "level": "A1",
    "related": [
      "Wasser (water)",
      "Kaffee (coffee)",
      "Käse (cheese)"
    ],
    "exampleSentences": [
      {
        "de": "Trinkst du Kaffee (AKK) mit Milch (DAT)?",
        "en": "Do you drink coffee with milk?"
      },
      {
        "de": "Die Milch ist im Kühlschrank (DAT).",
        "en": "The milk is in the fridge."
      }
    ],
    "practiceQuestion": {
      "de": "Trinkst du deinen Kaffee (AKK) mit Milch (DAT)?",
      "en": "Do you drink your coffee with milk?"
    }
  },
  {
    "german": "der Kaffee",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "coffee",
    "level": "A1",
    "related": [
      "Tee (tea)",
      "Milch (milk)",
      "Zucker (sugar)"
    ],
    "exampleSentences": [
      {
        "de": "Ich trinke jeden Morgen (AKK) einen Kaffee (AKK).",
        "en": "I drink a coffee every morning."
      },
      {
        "de": "Möchtest du einen Kaffee (AKK)?",
        "en": "Would you like a coffee?"
      }
    ],
    "practiceQuestion": {
      "de": "Trinkst du gern Kaffee (AKK)?",
      "en": "Do you like to drink coffee?"
    }
  },
  {
    "german": "der Tee",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "tea",
    "level": "A1",
    "related": [
      "Kaffee (coffee)",
      "heiß (hot)",
      "Tasse (cup)"
    ],
    "exampleSentences": [
      {
        "de": "Am Abend (DAT) trinke ich gerne Tee (AKK).",
        "en": "In the evening I like to drink tea."
      },
      {
        "de": "Der Tee ist noch zu heiß.",
        "en": "The tea is still too hot."
      }
    ],
    "practiceQuestion": {
      "de": "Trinkst du lieber Tee (AKK) oder Kaffee (AKK)?",
      "en": "Do you prefer tea or coffee?"
    }
  },
  {
    "german": "der Saft",
    "wordType": "noun",
    "article": "der",
    "plural": "die Säfte",
    "english": "juice",
    "level": "A1",
    "related": [
      "Wasser (water)",
      "Apfel (apple)",
      "trinken (to drink)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder trinken gerne Orangensaft (AKK).",
        "en": "The children like to drink orange juice."
      },
      {
        "de": "Ich kaufe einen Saft (AKK) im Supermarkt (DAT).",
        "en": "I buy a juice at the supermarket."
      }
    ],
    "practiceQuestion": {
      "de": "Welchen Saft (AKK) trinkst du am liebsten?",
      "en": "Which juice do you like to drink the most?"
    }
  },
  {
    "german": "das Bier",
    "wordType": "noun",
    "article": "das",
    "plural": "die Biere",
    "english": "beer",
    "level": "A2",
    "related": [
      "Wein (wine)",
      "trinken (to drink)",
      "Glas (glass)"
    ],
    "exampleSentences": [
      {
        "de": "Er trinkt ein Bier (AKK) nach der Arbeit (DAT).",
        "en": "He drinks a beer after work."
      },
      {
        "de": "In Deutschland (DAT) gibt es viele Biersorten (AKK).",
        "en": "In Germany there are many kinds of beer."
      }
    ],
    "practiceQuestion": {
      "de": "Trinkst du gerne Bier (AKK)?",
      "en": "Do you like to drink beer?"
    }
  },
  {
    "german": "der Wein",
    "wordType": "noun",
    "article": "der",
    "plural": "die Weine",
    "english": "wine",
    "level": "A2",
    "related": [
      "Bier (beer)",
      "Glas (glass)",
      "trinken (to drink)"
    ],
    "exampleSentences": [
      {
        "de": "Zum Essen (DAT) trinken wir einen Wein (AKK).",
        "en": "We drink a wine with the meal."
      },
      {
        "de": "Dieser Wein ist aus Italien (DAT).",
        "en": "This wine is from Italy."
      }
    ],
    "practiceQuestion": {
      "de": "Woher kommt dieser Wein?",
      "en": "Where does this wine come from?"
    }
  },
  {
    "german": "der Apfel",
    "wordType": "noun",
    "article": "der",
    "plural": "die Äpfel",
    "english": "apple",
    "level": "A1",
    "related": [
      "Banane (banana)",
      "Obst (fruit)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Ich esse jeden Tag (AKK) einen Apfel (AKK).",
        "en": "I eat an apple every day."
      },
      {
        "de": "Der Apfel ist süß und saftig.",
        "en": "The apple is sweet and juicy."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du gerne Äpfel (AKK)?",
      "en": "Do you like to eat apples?"
    }
  },
  {
    "german": "die Banane",
    "wordType": "noun",
    "article": "die",
    "plural": "die Bananen",
    "english": "banana",
    "level": "A1",
    "related": [
      "Apfel (apple)",
      "Obst (fruit)",
      "gelb (yellow)"
    ],
    "exampleSentences": [
      {
        "de": "Die Banane ist noch grün.",
        "en": "The banana is still green."
      },
      {
        "de": "Meine Tochter mag Bananen (AKK) sehr.",
        "en": "My daughter likes bananas a lot."
      }
    ],
    "practiceQuestion": {
      "de": "Welches Obst (AKK) magst du am liebsten?",
      "en": "Which fruit do you like the most?"
    }
  },
  {
    "german": "die Orange",
    "wordType": "noun",
    "article": "die",
    "plural": "die Orangen",
    "english": "orange",
    "level": "A1",
    "related": [
      "Apfel (apple)",
      "Saft (juice)",
      "Obst (fruit)"
    ],
    "exampleSentences": [
      {
        "de": "Ich presse eine Orange (AKK) für Saft (AKK).",
        "en": "I squeeze an orange for juice."
      },
      {
        "de": "Orangen sind reich an Vitaminen (DAT).",
        "en": "Oranges are rich in vitamins."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du mit einer Orange (DAT)?",
      "en": "What do you do with an orange?"
    }
  },
  {
    "german": "die Kartoffel",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kartoffeln",
    "english": "potato",
    "level": "A1",
    "related": [
      "Gemüse (vegetable)",
      "kochen (to cook)",
      "Salat (salad)"
    ],
    "exampleSentences": [
      {
        "de": "Wir kochen Kartoffeln (AKK) zum Abendessen (DAT).",
        "en": "We are cooking potatoes for dinner."
      },
      {
        "de": "Kartoffeln schmecken gut mit Butter (DAT).",
        "en": "Potatoes taste good with butter."
      }
    ],
    "practiceQuestion": {
      "de": "Wie kochst du Kartoffeln (AKK)?",
      "en": "How do you cook potatoes?"
    }
  },
  {
    "german": "die Tomate",
    "wordType": "noun",
    "article": "die",
    "plural": "die Tomaten",
    "english": "tomato",
    "level": "A1",
    "related": [
      "Gemüse (vegetable)",
      "Salat (salad)",
      "rot (red)"
    ],
    "exampleSentences": [
      {
        "de": "Der Salat hat frische Tomaten (AKK).",
        "en": "The salad has fresh tomatoes."
      },
      {
        "de": "Die Tomate ist rot und rund.",
        "en": "The tomato is red and round."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du gerne Tomaten (AKK)?",
      "en": "Do you like to eat tomatoes?"
    }
  },
  {
    "german": "das Gemüse",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "vegetable(s)",
    "level": "A1",
    "related": [
      "Obst (fruit)",
      "Kartoffel (potato)",
      "Salat (salad)"
    ],
    "exampleSentences": [
      {
        "de": "Ich esse jeden Tag (AKK) Gemüse (AKK).",
        "en": "I eat vegetables every day."
      },
      {
        "de": "Das Gemüse ist sehr gesund.",
        "en": "Vegetables are very healthy."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du genug Gemüse (AKK)?",
      "en": "Do you eat enough vegetables?"
    }
  },
  {
    "german": "das Obst",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "fruit",
    "level": "A1",
    "related": [
      "Gemüse (vegetable)",
      "Apfel (apple)",
      "Banane (banana)"
    ],
    "exampleSentences": [
      {
        "de": "Frisches Obst ist sehr lecker.",
        "en": "Fresh fruit is very tasty."
      },
      {
        "de": "Zum Frühstück (DAT) esse ich Obst (AKK).",
        "en": "For breakfast I eat fruit."
      }
    ],
    "practiceQuestion": {
      "de": "Welches Obst (AKK) isst du am liebsten?",
      "en": "Which fruit do you like to eat the most?"
    }
  },
  {
    "german": "das Fleisch",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "meat",
    "level": "A1",
    "related": [
      "Fisch (fish)",
      "Huhn (chicken)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Er isst kein Fleisch (AKK) mehr.",
        "en": "He doesn't eat meat anymore."
      },
      {
        "de": "Das Fleisch ist im Ofen (DAT).",
        "en": "The meat is in the oven."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du Fleisch (AKK) oder bist du Vegetarier?",
      "en": "Do you eat meat or are you a vegetarian?"
    }
  },
  {
    "german": "der Fisch",
    "wordType": "noun",
    "article": "der",
    "plural": "die Fische",
    "english": "fish",
    "level": "A1",
    "related": [
      "Fleisch (meat)",
      "Meer (sea)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Am Freitag (DAT) essen wir oft Fisch (AKK).",
        "en": "On Fridays we often eat fish."
      },
      {
        "de": "Der Fisch schwimmt im Wasser (DAT).",
        "en": "The fish swims in the water."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du gerne Fisch (AKK)?",
      "en": "Do you like to eat fish?"
    }
  },
  {
    "german": "das Huhn",
    "wordType": "noun",
    "article": "das",
    "plural": "die Hühner",
    "english": "chicken",
    "level": "A1",
    "related": [
      "Ei (egg)",
      "Fleisch (meat)",
      "Fisch (fish)"
    ],
    "exampleSentences": [
      {
        "de": "Wir essen heute Huhn (AKK) mit Reis (DAT).",
        "en": "Today we are eating chicken with rice."
      },
      {
        "de": "Das Huhn legt jeden Tag (AKK) ein Ei (AKK).",
        "en": "The chicken lays an egg every day."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) isst du lieber, Huhn (AKK) oder Fisch (AKK)?",
      "en": "What do you prefer, chicken or fish?"
    }
  },
  {
    "german": "das Ei",
    "wordType": "noun",
    "article": "das",
    "plural": "die Eier",
    "english": "egg",
    "level": "A1",
    "related": [
      "Huhn (chicken)",
      "Frühstück (breakfast)",
      "kochen (to cook)"
    ],
    "exampleSentences": [
      {
        "de": "Zum Frühstück (DAT) esse ich ein Ei (AKK).",
        "en": "For breakfast I eat an egg."
      },
      {
        "de": "Kannst du mir (DAT) zwei Eier (AKK) kaufen?",
        "en": "Can you buy me two eggs?"
      }
    ],
    "practiceQuestion": {
      "de": "Isst du Eier (AKK) zum Frühstück (DAT)?",
      "en": "Do you eat eggs for breakfast?"
    }
  },
  {
    "german": "der Käse",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "cheese",
    "level": "A1",
    "related": [
      "Milch (milk)",
      "Brot (bread)",
      "Butter (butter)"
    ],
    "exampleSentences": [
      {
        "de": "Ich esse Brot (AKK) mit Käse (DAT).",
        "en": "I eat bread with cheese."
      },
      {
        "de": "Der Käse kommt aus der Schweiz (DAT).",
        "en": "The cheese comes from Switzerland."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du gerne Käse (AKK)?",
      "en": "Do you like to eat cheese?"
    }
  },
  {
    "german": "die Butter",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "butter",
    "level": "A1",
    "related": [
      "Brot (bread)",
      "Käse (cheese)",
      "Milch (milk)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du mir (DAT) die Butter (AKK) geben?",
        "en": "Can you pass me the butter?"
      },
      {
        "de": "Die Butter ist im Kühlschrank (DAT).",
        "en": "The butter is in the fridge."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du dein Brot (AKK) mit Butter (DAT)?",
      "en": "Do you eat your bread with butter?"
    }
  },
  {
    "german": "der Zucker",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "sugar",
    "level": "A1",
    "related": [
      "Salz (salt)",
      "Kaffee (coffee)",
      "süß (sweet)"
    ],
    "exampleSentences": [
      {
        "de": "Ich trinke meinen Kaffee (AKK) ohne Zucker (AKK).",
        "en": "I drink my coffee without sugar."
      },
      {
        "de": "Zu viel Zucker ist nicht gesund.",
        "en": "Too much sugar is not healthy."
      }
    ],
    "practiceQuestion": {
      "de": "Trinkst du deinen Kaffee (AKK) mit Zucker (DAT)?",
      "en": "Do you drink your coffee with sugar?"
    }
  },
  {
    "german": "das Salz",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "salt",
    "level": "A1",
    "related": [
      "Zucker (sugar)",
      "Pfeffer (pepper)",
      "Suppe (soup)"
    ],
    "exampleSentences": [
      {
        "de": "Die Suppe braucht mehr Salz (AKK).",
        "en": "The soup needs more salt."
      },
      {
        "de": "Bitte reich mir (DAT) das Salz (AKK).",
        "en": "Please pass me the salt."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du gern salzige Speisen (AKK)?",
      "en": "Do you like to eat salty foods?"
    }
  },
  {
    "german": "der Pfeffer",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "pepper",
    "level": "A2",
    "related": [
      "Salz (salt)",
      "würzen (to season)",
      "Suppe (soup)"
    ],
    "exampleSentences": [
      {
        "de": "Ich gebe Pfeffer (AKK) auf das Fleisch (AKK).",
        "en": "I put pepper on the meat."
      },
      {
        "de": "Das Essen schmeckt nach Pfeffer (DAT).",
        "en": "The food tastes of pepper."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du scharfes Essen (AKK) mit viel Pfeffer (DAT)?",
      "en": "Do you eat spicy food with lots of pepper?"
    }
  },
  {
    "german": "der Reis",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "rice",
    "level": "A1",
    "related": [
      "Nudeln (noodles)",
      "Huhn (chicken)",
      "Gemüse (vegetable)"
    ],
    "exampleSentences": [
      {
        "de": "Wir essen Reis (AKK) mit Gemüse (DAT).",
        "en": "We eat rice with vegetables."
      },
      {
        "de": "Der Reis kocht noch.",
        "en": "The rice is still cooking."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du lieber Reis (AKK) oder Nudeln (AKK)?",
      "en": "Do you prefer rice or noodles?"
    }
  },
  {
    "german": "die Nudeln",
    "wordType": "noun",
    "article": "die",
    "plural": "die Nudeln",
    "english": "noodles / pasta",
    "level": "A1",
    "related": [
      "Reis (rice)",
      "Soße (sauce)",
      "kochen (to cook)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder lieben Nudeln (AKK) mit Tomatensoße (DAT).",
        "en": "The children love noodles with tomato sauce."
      },
      {
        "de": "Ich koche heute Nudeln (AKK).",
        "en": "I am cooking noodles today."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) kochst du heute zum Abendessen (DAT)?",
      "en": "What are you cooking for dinner today?"
    }
  },
  {
    "german": "die Suppe",
    "wordType": "noun",
    "article": "die",
    "plural": "die Suppen",
    "english": "soup",
    "level": "A1",
    "related": [
      "Salz (salt)",
      "essen (to eat)",
      "warm (warm)"
    ],
    "exampleSentences": [
      {
        "de": "Die Suppe ist heute sehr lecker.",
        "en": "The soup is very tasty today."
      },
      {
        "de": "Im Winter (DAT) esse ich gerne Suppe (AKK).",
        "en": "In winter I like to eat soup."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Suppe (AKK) magst du am liebsten?",
      "en": "Which soup do you like the most?"
    }
  },
  {
    "german": "der Salat",
    "wordType": "noun",
    "article": "der",
    "plural": "die Salate",
    "english": "salad",
    "level": "A1",
    "related": [
      "Tomate (tomato)",
      "Gemüse (vegetable)",
      "gesund (healthy)"
    ],
    "exampleSentences": [
      {
        "de": "Ich esse zum Mittagessen (DAT) einen Salat (AKK).",
        "en": "I eat a salad for lunch."
      },
      {
        "de": "Der Salat schmeckt frisch.",
        "en": "The salad tastes fresh."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du oft Salat (AKK)?",
      "en": "Do you often eat salad?"
    }
  },
  {
    "german": "der Kuchen",
    "wordType": "noun",
    "article": "der",
    "plural": "die Kuchen",
    "english": "cake",
    "level": "A1",
    "related": [
      "Schokolade (chocolate)",
      "backen (to bake)",
      "süß (sweet)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Oma backt einen Kuchen (AKK).",
        "en": "My grandma bakes a cake."
      },
      {
        "de": "Der Kuchen schmeckt sehr süß.",
        "en": "The cake tastes very sweet."
      }
    ],
    "practiceQuestion": {
      "de": "Welchen Kuchen (AKK) magst du am liebsten?",
      "en": "Which cake do you like the most?"
    }
  },
  {
    "german": "die Schokolade",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "chocolate",
    "level": "A1",
    "related": [
      "Kuchen (cake)",
      "süß (sweet)",
      "Bonbon (candy)"
    ],
    "exampleSentences": [
      {
        "de": "Ich esse gerne dunkle Schokolade (AKK).",
        "en": "I like to eat dark chocolate."
      },
      {
        "de": "Die Schokolade ist aus der Schweiz (DAT).",
        "en": "The chocolate is from Switzerland."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du gerne Schokolade (AKK)?",
      "en": "Do you like to eat chocolate?"
    }
  },
  {
    "german": "das Frühstück",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "breakfast",
    "level": "A1",
    "related": [
      "Mittagessen (lunch)",
      "Abendessen (dinner)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Zum Frühstück (DAT) esse ich Brot (AKK) und Ei (AKK).",
        "en": "For breakfast I eat bread and egg."
      },
      {
        "de": "Wir frühstücken zusammen um acht Uhr (AKK).",
        "en": "We have breakfast together at eight o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) isst du zum Frühstück (DAT)?",
      "en": "What do you eat for breakfast?"
    }
  },
  {
    "german": "das Mittagessen",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "lunch",
    "level": "A1",
    "related": [
      "Frühstück (breakfast)",
      "Abendessen (dinner)",
      "Mittag (noon)"
    ],
    "exampleSentences": [
      {
        "de": "Das Mittagessen ist um ein Uhr (AKK) fertig.",
        "en": "Lunch is ready at one o'clock."
      },
      {
        "de": "Wir essen Mittagessen (AKK) in der Kantine (DAT).",
        "en": "We eat lunch in the cafeteria."
      }
    ],
    "practiceQuestion": {
      "de": "Wo isst du dein Mittagessen (AKK)?",
      "en": "Where do you eat your lunch?"
    }
  },
  {
    "german": "das Abendessen",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "dinner",
    "level": "A1",
    "related": [
      "Mittagessen (lunch)",
      "Frühstück (breakfast)",
      "Abend (evening)"
    ],
    "exampleSentences": [
      {
        "de": "Was (AKK) gibt es heute zum Abendessen (DAT)?",
        "en": "What's for dinner today?"
      },
      {
        "de": "Wir essen das Abendessen (AKK) zusammen.",
        "en": "We eat dinner together."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) gibt es bei euch (DAT) heute zum Abendessen (DAT)?",
      "en": "What's for dinner at your place today?"
    }
  },
  {
    "german": "essen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to eat",
    "level": "A1",
    "related": [
      "trinken (to drink)",
      "Essen (food)",
      "Hunger (hunger)"
    ],
    "exampleSentences": [
      {
        "de": "Wir essen gemeinsam zu Abend (DAT).",
        "en": "We eat dinner together."
      },
      {
        "de": "Was (AKK) isst du zum Frühstück (DAT)?",
        "en": "What do you eat for breakfast?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) isst du gerne?",
      "en": "What do you like to eat?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gegessen"
    }
  },
  {
    "german": "trinken",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to drink",
    "level": "A1",
    "related": [
      "essen (to eat)",
      "Wasser (water)",
      "Durst (thirst)"
    ],
    "exampleSentences": [
      {
        "de": "Ich trinke jeden Tag (AKK) viel Wasser (AKK).",
        "en": "I drink a lot of water every day."
      },
      {
        "de": "Was (AKK) möchtest du trinken?",
        "en": "What would you like to drink?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) trinkst du am liebsten?",
      "en": "What do you like to drink the most?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "getrunken"
    }
  },
  {
    "german": "das Haus",
    "wordType": "noun",
    "article": "das",
    "plural": "die Häuser",
    "english": "house",
    "level": "A1",
    "related": [
      "Wohnung (apartment)",
      "Garten (garden)",
      "wohnen (to live)"
    ],
    "exampleSentences": [
      {
        "de": "Wir haben ein großes Haus (AKK).",
        "en": "We have a big house."
      },
      {
        "de": "Das Haus meiner Eltern ist alt.",
        "en": "My parents' house is old."
      }
    ],
    "practiceQuestion": {
      "de": "Wo ist dein Haus?",
      "en": "Where is your house?"
    }
  },
  {
    "german": "die Wohnung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Wohnungen",
    "english": "apartment",
    "level": "A1",
    "related": [
      "Haus (house)",
      "Zimmer (room)",
      "Miete (rent)"
    ],
    "exampleSentences": [
      {
        "de": "Ich wohne in einer kleinen Wohnung (DAT).",
        "en": "I live in a small apartment."
      },
      {
        "de": "Die Wohnung hat drei Zimmer (AKK).",
        "en": "The apartment has three rooms."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Zimmer (AKK) hat deine Wohnung?",
      "en": "How many rooms does your apartment have?"
    }
  },
  {
    "german": "das Zimmer",
    "wordType": "noun",
    "article": "das",
    "plural": "die Zimmer",
    "english": "room",
    "level": "A1",
    "related": [
      "Wohnung (apartment)",
      "Schlafzimmer (bedroom)",
      "Tür (door)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Zimmer ist sehr hell.",
        "en": "My room is very bright."
      },
      {
        "de": "Das Zimmer hat ein großes Fenster (AKK).",
        "en": "The room has a big window."
      }
    ],
    "practiceQuestion": {
      "de": "Wie sieht dein Zimmer aus?",
      "en": "What does your room look like?"
    }
  },
  {
    "german": "die Küche",
    "wordType": "noun",
    "article": "die",
    "plural": "die Küchen",
    "english": "kitchen",
    "level": "A1",
    "related": [
      "Zimmer (room)",
      "kochen (to cook)",
      "Tisch (table)"
    ],
    "exampleSentences": [
      {
        "de": "Die Küche ist klein, aber praktisch.",
        "en": "The kitchen is small but practical."
      },
      {
        "de": "Ich koche gerne in der Küche (DAT).",
        "en": "I like to cook in the kitchen."
      }
    ],
    "practiceQuestion": {
      "de": "Kochst du gerne in der Küche (DAT)?",
      "en": "Do you like to cook in the kitchen?"
    }
  },
  {
    "german": "das Badezimmer",
    "wordType": "noun",
    "article": "das",
    "plural": "die Badezimmer",
    "english": "bathroom",
    "level": "A1",
    "related": [
      "Dusche (shower)",
      "Toilette (toilet)",
      "Zimmer (room)"
    ],
    "exampleSentences": [
      {
        "de": "Das Badezimmer hat eine neue Dusche (AKK).",
        "en": "The bathroom has a new shower."
      },
      {
        "de": "Im Badezimmer (DAT) gibt es einen Spiegel (AKK).",
        "en": "In the bathroom there is a mirror."
      }
    ],
    "practiceQuestion": {
      "de": "Wie groß ist dein Badezimmer?",
      "en": "How big is your bathroom?"
    }
  },
  {
    "german": "das Schlafzimmer",
    "wordType": "noun",
    "article": "das",
    "plural": "die Schlafzimmer",
    "english": "bedroom",
    "level": "A1",
    "related": [
      "Bett (bed)",
      "Zimmer (room)",
      "schlafen (to sleep)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Schlafzimmer ist im ersten Stock (DAT).",
        "en": "My bedroom is on the first floor."
      },
      {
        "de": "Das Schlafzimmer hat ein großes Bett (AKK).",
        "en": "The bedroom has a big bed."
      }
    ],
    "practiceQuestion": {
      "de": "Wo ist dein Schlafzimmer?",
      "en": "Where is your bedroom?"
    }
  },
  {
    "german": "das Wohnzimmer",
    "wordType": "noun",
    "article": "das",
    "plural": "die Wohnzimmer",
    "english": "living room",
    "level": "A1",
    "related": [
      "Zimmer (room)",
      "Sofa (sofa)",
      "Fernseher (TV)"
    ],
    "exampleSentences": [
      {
        "de": "Wir sitzen abends im Wohnzimmer (DAT).",
        "en": "We sit in the living room in the evening."
      },
      {
        "de": "Das Wohnzimmer ist sehr gemütlich.",
        "en": "The living room is very cozy."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht ihr im Wohnzimmer (DAT)?",
      "en": "What do you (plural) do in the living room?"
    }
  },
  {
    "german": "die Tür",
    "wordType": "noun",
    "article": "die",
    "plural": "die Türen",
    "english": "door",
    "level": "A1",
    "related": [
      "Fenster (window)",
      "Haus (house)",
      "öffnen (to open)"
    ],
    "exampleSentences": [
      {
        "de": "Bitte mach die Tür (AKK) zu.",
        "en": "Please close the door."
      },
      {
        "de": "Die Tür ist abgeschlossen.",
        "en": "The door is locked."
      }
    ],
    "practiceQuestion": {
      "de": "Ist die Tür offen oder geschlossen?",
      "en": "Is the door open or closed?"
    }
  },
  {
    "german": "das Fenster",
    "wordType": "noun",
    "article": "das",
    "plural": "die Fenster",
    "english": "window",
    "level": "A1",
    "related": [
      "Tür (door)",
      "Zimmer (room)",
      "öffnen (to open)"
    ],
    "exampleSentences": [
      {
        "de": "Mach bitte das Fenster (AKK) auf.",
        "en": "Please open the window."
      },
      {
        "de": "Das Fenster ist sehr groß.",
        "en": "The window is very big."
      }
    ],
    "practiceQuestion": {
      "de": "Ist das Fenster offen?",
      "en": "Is the window open?"
    }
  },
  {
    "german": "der Tisch",
    "wordType": "noun",
    "article": "der",
    "plural": "die Tische",
    "english": "table",
    "level": "A1",
    "related": [
      "Stuhl (chair)",
      "Küche (kitchen)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Das Essen steht auf dem Tisch (DAT).",
        "en": "The food is on the table."
      },
      {
        "de": "Der Tisch hat vier Stühle (AKK).",
        "en": "The table has four chairs."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Stühle stehen am Tisch (DAT)?",
      "en": "How many chairs are at the table?"
    }
  },
  {
    "german": "der Stuhl",
    "wordType": "noun",
    "article": "der",
    "plural": "die Stühle",
    "english": "chair",
    "level": "A1",
    "related": [
      "Tisch (table)",
      "sitzen (to sit)",
      "Sofa (sofa)"
    ],
    "exampleSentences": [
      {
        "de": "Setz dich (AKK) bitte auf den Stuhl (AKK).",
        "en": "Please sit down on the chair."
      },
      {
        "de": "Der Stuhl ist bequem.",
        "en": "The chair is comfortable."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dein Stuhl bequem?",
      "en": "Is your chair comfortable?"
    }
  },
  {
    "german": "das Bett",
    "wordType": "noun",
    "article": "das",
    "plural": "die Betten",
    "english": "bed",
    "level": "A1",
    "related": [
      "Schlafzimmer (bedroom)",
      "schlafen (to sleep)",
      "Kissen (pillow)"
    ],
    "exampleSentences": [
      {
        "de": "Ich gehe früh ins Bett (AKK).",
        "en": "I go to bed early."
      },
      {
        "de": "Das Bett ist sehr weich.",
        "en": "The bed is very soft."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) gehst du ins Bett (AKK)?",
      "en": "What time do you go to bed?"
    }
  },
  {
    "german": "der Schrank",
    "wordType": "noun",
    "article": "der",
    "plural": "die Schränke",
    "english": "wardrobe / cupboard",
    "level": "A1",
    "related": [
      "Kleidung (clothing)",
      "Zimmer (room)",
      "Küche (kitchen)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kleidung ist im Schrank (DAT).",
        "en": "The clothes are in the wardrobe."
      },
      {
        "de": "Der Schrank ist voll.",
        "en": "The wardrobe is full."
      }
    ],
    "practiceQuestion": {
      "de": "Was ist in deinem Schrank (DAT)?",
      "en": "What is in your wardrobe?"
    }
  },
  {
    "german": "die Lampe",
    "wordType": "noun",
    "article": "die",
    "plural": "die Lampen",
    "english": "lamp",
    "level": "A1",
    "related": [
      "Licht (light)",
      "Zimmer (room)",
      "dunkel (dark)"
    ],
    "exampleSentences": [
      {
        "de": "Mach bitte die Lampe (AKK) an.",
        "en": "Please turn on the lamp."
      },
      {
        "de": "Die Lampe steht auf dem Tisch (DAT).",
        "en": "The lamp is on the table."
      }
    ],
    "practiceQuestion": {
      "de": "Wo steht die Lampe in deinem Zimmer (DAT)?",
      "en": "Where is the lamp in your room?"
    }
  },
  {
    "german": "der Garten",
    "wordType": "noun",
    "article": "der",
    "plural": "die Gärten",
    "english": "garden",
    "level": "A1",
    "related": [
      "Haus (house)",
      "Blume (flower)",
      "Baum (tree)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder spielen im Garten (DAT).",
        "en": "The children play in the garden."
      },
      {
        "de": "Im Garten (DAT) wachsen viele Blumen.",
        "en": "Many flowers grow in the garden."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du einen Garten (AKK)?",
      "en": "Do you have a garden?"
    }
  },
  {
    "german": "der Keller",
    "wordType": "noun",
    "article": "der",
    "plural": "die Keller",
    "english": "basement / cellar",
    "level": "A2",
    "related": [
      "Haus (house)",
      "Dach (roof)",
      "Wein (wine)"
    ],
    "exampleSentences": [
      {
        "de": "Wir lagern den Wein (AKK) im Keller (DAT).",
        "en": "We store the wine in the basement."
      },
      {
        "de": "Der Keller ist dunkel und kalt.",
        "en": "The basement is dark and cold."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) lagert ihr im Keller (DAT)?",
      "en": "What do you (plural) store in the basement?"
    }
  },
  {
    "german": "der Spiegel",
    "wordType": "noun",
    "article": "der",
    "plural": "die Spiegel",
    "english": "mirror",
    "level": "A2",
    "related": [
      "Badezimmer (bathroom)",
      "sehen (to see)",
      "Haar (hair)"
    ],
    "exampleSentences": [
      {
        "de": "Sie schaut in den Spiegel (AKK).",
        "en": "She looks in the mirror."
      },
      {
        "de": "Der Spiegel hängt im Badezimmer (DAT).",
        "en": "The mirror hangs in the bathroom."
      }
    ],
    "practiceQuestion": {
      "de": "Wo hängt der Spiegel bei dir (DAT) zu Hause (DAT)?",
      "en": "Where does the mirror hang at your place?"
    }
  },
  {
    "german": "die Dusche",
    "wordType": "noun",
    "article": "die",
    "plural": "die Duschen",
    "english": "shower",
    "level": "A1",
    "related": [
      "Badezimmer (bathroom)",
      "Wasser (water)",
      "waschen (to wash)"
    ],
    "exampleSentences": [
      {
        "de": "Ich nehme jeden Morgen (AKK) eine Dusche (AKK).",
        "en": "I take a shower every morning."
      },
      {
        "de": "Die Dusche ist im Badezimmer (DAT).",
        "en": "The shower is in the bathroom."
      }
    ],
    "practiceQuestion": {
      "de": "Duschst du morgens oder abends?",
      "en": "Do you shower in the morning or evening?"
    }
  },
  {
    "german": "die Toilette",
    "wordType": "noun",
    "article": "die",
    "plural": "die Toiletten",
    "english": "toilet",
    "level": "A1",
    "related": [
      "Badezimmer (bathroom)",
      "Dusche (shower)",
      "Wasser (water)"
    ],
    "exampleSentences": [
      {
        "de": "Wo ist die Toilette, bitte?",
        "en": "Where is the toilet, please?"
      },
      {
        "de": "Die Toilette ist neben dem Badezimmer (DAT).",
        "en": "The toilet is next to the bathroom."
      }
    ],
    "practiceQuestion": {
      "de": "Entschuldigung, wo ist die Toilette?",
      "en": "Excuse me, where is the toilet?"
    }
  },
  {
    "german": "die Miete",
    "wordType": "noun",
    "article": "die",
    "plural": "die Mieten",
    "english": "rent",
    "level": "A2",
    "related": [
      "Wohnung (apartment)",
      "bezahlen (to pay)",
      "Geld (money)"
    ],
    "exampleSentences": [
      {
        "de": "Die Miete ist jeden Monat (AKK) fällig.",
        "en": "The rent is due every month."
      },
      {
        "de": "Die Miete für die Wohnung (AKK) ist hoch.",
        "en": "The rent for the apartment is high."
      }
    ],
    "practiceQuestion": {
      "de": "Wie hoch ist deine Miete?",
      "en": "How high is your rent?"
    }
  },
  {
    "german": "der Schlüssel",
    "wordType": "noun",
    "article": "der",
    "plural": "die Schlüssel",
    "english": "key",
    "level": "A1",
    "related": [
      "Tür (door)",
      "öffnen (to open)",
      "Haus (house)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe meinen Schlüssel (AKK) verloren.",
        "en": "I lost my key."
      },
      {
        "de": "Der Schlüssel liegt auf dem Tisch (DAT).",
        "en": "The key is on the table."
      }
    ],
    "practiceQuestion": {
      "de": "Wo liegt dein Schlüssel?",
      "en": "Where is your key?"
    }
  },
  {
    "german": "das Dach",
    "wordType": "noun",
    "article": "das",
    "plural": "die Dächer",
    "english": "roof",
    "level": "A2",
    "related": [
      "Haus (house)",
      "Keller (basement)",
      "Wand (wall)"
    ],
    "exampleSentences": [
      {
        "de": "Das Dach ist aus roten Ziegeln (DAT).",
        "en": "The roof is made of red tiles."
      },
      {
        "de": "Es regnet auf das Dach (AKK).",
        "en": "It rains on the roof."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat das Dach deines Hauses?",
      "en": "What color is the roof of your house?"
    }
  },
  {
    "german": "die Kleidung",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "clothing / clothes",
    "level": "A1",
    "related": [
      "Hemd (shirt)",
      "Hose (pants)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Ich kaufe neue Kleidung (AKK) für den Winter (AKK).",
        "en": "I am buying new clothing for winter."
      },
      {
        "de": "Die Kleidung ist im Schrank (DAT).",
        "en": "The clothes are in the wardrobe."
      }
    ],
    "practiceQuestion": {
      "de": "Was für Kleidung (AKK) trägst du heute?",
      "en": "What kind of clothes are you wearing today?"
    }
  },
  {
    "german": "das Hemd",
    "wordType": "noun",
    "article": "das",
    "plural": "die Hemden",
    "english": "shirt",
    "level": "A1",
    "related": [
      "Hose (pants)",
      "Jacke (jacket)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Er trägt ein weißes Hemd (AKK).",
        "en": "He is wearing a white shirt."
      },
      {
        "de": "Das Hemd ist zu groß.",
        "en": "The shirt is too big."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat dein Hemd?",
      "en": "What color is your shirt?"
    }
  },
  {
    "german": "die Hose",
    "wordType": "noun",
    "article": "die",
    "plural": "die Hosen",
    "english": "pants / trousers",
    "level": "A1",
    "related": [
      "Hemd (shirt)",
      "Rock (skirt)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Die Hose passt mir (DAT) sehr gut.",
        "en": "The pants fit me very well."
      },
      {
        "de": "Ich brauche eine neue Hose (AKK).",
        "en": "I need new pants."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Hose (AKK) trägst du gerne?",
      "en": "Which pants do you like to wear?"
    }
  },
  {
    "german": "das Kleid",
    "wordType": "noun",
    "article": "das",
    "plural": "die Kleider",
    "english": "dress",
    "level": "A1",
    "related": [
      "Rock (skirt)",
      "Hose (pants)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Sie trägt ein schönes Kleid (AKK).",
        "en": "She is wearing a beautiful dress."
      },
      {
        "de": "Das Kleid ist blau.",
        "en": "The dress is blue."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat ihr Kleid?",
      "en": "What color is her dress?"
    }
  },
  {
    "german": "der Rock",
    "wordType": "noun",
    "article": "der",
    "plural": "die Röcke",
    "english": "skirt",
    "level": "A2",
    "related": [
      "Kleid (dress)",
      "Hose (pants)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Der Rock ist sehr kurz.",
        "en": "The skirt is very short."
      },
      {
        "de": "Sie kauft einen neuen Rock (AKK).",
        "en": "She is buying a new skirt."
      }
    ],
    "practiceQuestion": {
      "de": "Magst du lange oder kurze Röcke (AKK)?",
      "en": "Do you like long or short skirts?"
    }
  },
  {
    "german": "die Jacke",
    "wordType": "noun",
    "article": "die",
    "plural": "die Jacken",
    "english": "jacket",
    "level": "A1",
    "related": [
      "Mantel (coat)",
      "Hemd (shirt)",
      "kalt (cold)"
    ],
    "exampleSentences": [
      {
        "de": "Zieh deine Jacke (AKK) an, es ist kalt.",
        "en": "Put on your jacket, it's cold."
      },
      {
        "de": "Die Jacke ist sehr warm.",
        "en": "The jacket is very warm."
      }
    ],
    "practiceQuestion": {
      "de": "Brauchst du heute eine Jacke (AKK)?",
      "en": "Do you need a jacket today?"
    }
  },
  {
    "german": "der Mantel",
    "wordType": "noun",
    "article": "der",
    "plural": "die Mäntel",
    "english": "coat",
    "level": "A2",
    "related": [
      "Jacke (jacket)",
      "Winter (winter)",
      "kalt (cold)"
    ],
    "exampleSentences": [
      {
        "de": "Im Winter (DAT) trage ich einen dicken Mantel (AKK).",
        "en": "In winter I wear a thick coat."
      },
      {
        "de": "Der Mantel hängt an der Tür (DAT).",
        "en": "The coat hangs on the door."
      }
    ],
    "practiceQuestion": {
      "de": "Welchen Mantel (AKK) trägst du im Winter (DAT)?",
      "en": "Which coat do you wear in winter?"
    }
  },
  {
    "german": "der Schuh",
    "wordType": "noun",
    "article": "der",
    "plural": "die Schuhe",
    "english": "shoe",
    "level": "A1",
    "related": [
      "Socke (sock)",
      "Kleidung (clothing)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Schuhe sind schmutzig.",
        "en": "My shoes are dirty."
      },
      {
        "de": "Ich brauche neue Schuhe (AKK) für den Sport (AKK).",
        "en": "I need new shoes for sport."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Schuhgröße (AKK) hast du?",
      "en": "What shoe size do you have?"
    }
  },
  {
    "german": "die Socke",
    "wordType": "noun",
    "article": "die",
    "plural": "die Socken",
    "english": "sock",
    "level": "A1",
    "related": [
      "Schuh (shoe)",
      "Kleidung (clothing)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Ich trage warme Socken (AKK) im Winter (DAT).",
        "en": "I wear warm socks in winter."
      },
      {
        "de": "Wo sind meine Socken?",
        "en": "Where are my socks?"
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) haben deine Socken heute?",
      "en": "What color are your socks today?"
    }
  },
  {
    "german": "die Mütze",
    "wordType": "noun",
    "article": "die",
    "plural": "die Mützen",
    "english": "cap / hat",
    "level": "A2",
    "related": [
      "Schal (scarf)",
      "Handschuh (glove)",
      "kalt (cold)"
    ],
    "exampleSentences": [
      {
        "de": "Er trägt eine Mütze (AKK) gegen die Kälte (AKK).",
        "en": "He wears a cap against the cold."
      },
      {
        "de": "Die Mütze ist aus Wolle (DAT).",
        "en": "The cap is made of wool."
      }
    ],
    "practiceQuestion": {
      "de": "Trägst du im Winter (DAT) eine Mütze (AKK)?",
      "en": "Do you wear a cap in winter?"
    }
  },
  {
    "german": "der Handschuh",
    "wordType": "noun",
    "article": "der",
    "plural": "die Handschuhe",
    "english": "glove",
    "level": "A2",
    "related": [
      "Mütze (cap)",
      "Schal (scarf)",
      "Hand (hand)"
    ],
    "exampleSentences": [
      {
        "de": "Im Winter (DAT) trage ich Handschuhe (AKK).",
        "en": "In winter I wear gloves."
      },
      {
        "de": "Meine Handschuhe sind warm.",
        "en": "My gloves are warm."
      }
    ],
    "practiceQuestion": {
      "de": "Brauchst du heute Handschuhe (AKK)?",
      "en": "Do you need gloves today?"
    }
  },
  {
    "german": "der Schal",
    "wordType": "noun",
    "article": "der",
    "plural": "die Schals",
    "english": "scarf",
    "level": "A2",
    "related": [
      "Mütze (cap)",
      "Handschuh (glove)",
      "Hals (neck)"
    ],
    "exampleSentences": [
      {
        "de": "Sie trägt einen bunten Schal (AKK).",
        "en": "She is wearing a colorful scarf."
      },
      {
        "de": "Der Schal wärmt den Hals (AKK).",
        "en": "The scarf warms the neck."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat dein Schal?",
      "en": "What color is your scarf?"
    }
  },
  {
    "german": "das T-Shirt",
    "wordType": "noun",
    "article": "das",
    "plural": "die T-Shirts",
    "english": "T-shirt",
    "level": "A1",
    "related": [
      "Hemd (shirt)",
      "Pullover (sweater)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Im Sommer (DAT) trage ich oft ein T-Shirt (AKK).",
        "en": "In summer I often wear a T-shirt."
      },
      {
        "de": "Das T-Shirt ist rot.",
        "en": "The T-shirt is red."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat dein T-Shirt?",
      "en": "What color is your T-shirt?"
    }
  },
  {
    "german": "der Pullover",
    "wordType": "noun",
    "article": "der",
    "plural": "die Pullover",
    "english": "sweater",
    "level": "A2",
    "related": [
      "T-Shirt (T-shirt)",
      "Jacke (jacket)",
      "warm (warm)"
    ],
    "exampleSentences": [
      {
        "de": "Der Pullover ist sehr warm.",
        "en": "The sweater is very warm."
      },
      {
        "de": "Ich ziehe einen Pullover (AKK) an, wenn es kalt ist.",
        "en": "I put on a sweater when it's cold."
      }
    ],
    "practiceQuestion": {
      "de": "Trägst du heute einen Pullover (AKK)?",
      "en": "Are you wearing a sweater today?"
    }
  },
  {
    "german": "der Gürtel",
    "wordType": "noun",
    "article": "der",
    "plural": "die Gürtel",
    "english": "belt",
    "level": "B1",
    "related": [
      "Hose (pants)",
      "tragen (to wear)",
      "Leder (leather)"
    ],
    "exampleSentences": [
      {
        "de": "Der Gürtel passt nicht zu der Hose (DAT).",
        "en": "The belt doesn't match the pants."
      },
      {
        "de": "Er trägt einen schwarzen Gürtel (AKK).",
        "en": "He wears a black belt."
      }
    ],
    "practiceQuestion": {
      "de": "Trägst du oft einen Gürtel (AKK)?",
      "en": "Do you often wear a belt?"
    }
  },
  {
    "german": "der Anzug",
    "wordType": "noun",
    "article": "der",
    "plural": "die Anzüge",
    "english": "suit",
    "level": "A2",
    "related": [
      "Hemd (shirt)",
      "Kleid (dress)",
      "tragen (to wear)"
    ],
    "exampleSentences": [
      {
        "de": "Er trägt einen Anzug (AKK) zur Arbeit (DAT).",
        "en": "He wears a suit to work."
      },
      {
        "de": "Der Anzug ist dunkelblau.",
        "en": "The suit is dark blue."
      }
    ],
    "practiceQuestion": {
      "de": "Trägst du einen Anzug (AKK) bei der Arbeit (DAT)?",
      "en": "Do you wear a suit at work?"
    }
  },
  {
    "german": "der Kopf",
    "wordType": "noun",
    "article": "der",
    "plural": "die Köpfe",
    "english": "head",
    "level": "A1",
    "related": [
      "Haar (hair)",
      "Gesicht (face)",
      "Körper (body)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Kopf tut weh.",
        "en": "My head hurts."
      },
      {
        "de": "Er nickt mit dem Kopf (DAT).",
        "en": "He nods his head."
      }
    ],
    "practiceQuestion": {
      "de": "Tut dir (DAT) der Kopf weh?",
      "en": "Does your head hurt?"
    }
  },
  {
    "german": "das Haar",
    "wordType": "noun",
    "article": "das",
    "plural": "die Haare",
    "english": "hair",
    "level": "A1",
    "related": [
      "Kopf (head)",
      "blond (blond)",
      "kämmen (to comb)"
    ],
    "exampleSentences": [
      {
        "de": "Sie hat lange, braune Haare (AKK).",
        "en": "She has long, brown hair."
      },
      {
        "de": "Ich wasche meine Haare (AKK) jeden Tag (AKK).",
        "en": "I wash my hair every day."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Haarfarbe (AKK) hast du?",
      "en": "What hair color do you have?"
    }
  },
  {
    "german": "das Auge",
    "wordType": "noun",
    "article": "das",
    "plural": "die Augen",
    "english": "eye",
    "level": "A1",
    "related": [
      "sehen (to see)",
      "Nase (nose)",
      "Gesicht (face)"
    ],
    "exampleSentences": [
      {
        "de": "Er hat blaue Augen (AKK).",
        "en": "He has blue eyes."
      },
      {
        "de": "Mach deine Augen (AKK) zu.",
        "en": "Close your eyes."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Augenfarbe (AKK) hast du?",
      "en": "What eye color do you have?"
    }
  },
  {
    "german": "das Ohr",
    "wordType": "noun",
    "article": "das",
    "plural": "die Ohren",
    "english": "ear",
    "level": "A1",
    "related": [
      "hören (to hear)",
      "Kopf (head)",
      "Auge (eye)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Ohren tun weh.",
        "en": "My ears hurt."
      },
      {
        "de": "Das Kind hält sich (DAT) die Ohren (AKK) zu.",
        "en": "The child covers its ears."
      }
    ],
    "practiceQuestion": {
      "de": "Hörst du gut mit deinen Ohren (DAT)?",
      "en": "Do you hear well with your ears?"
    }
  },
  {
    "german": "die Nase",
    "wordType": "noun",
    "article": "die",
    "plural": "die Nasen",
    "english": "nose",
    "level": "A1",
    "related": [
      "Mund (mouth)",
      "Auge (eye)",
      "Gesicht (face)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Nase ist kalt.",
        "en": "My nose is cold."
      },
      {
        "de": "Er hat eine lange Nase (AKK).",
        "en": "He has a long nose."
      }
    ],
    "practiceQuestion": {
      "de": "Warum ist deine Nase so rot?",
      "en": "Why is your nose so red?"
    }
  },
  {
    "german": "der Mund",
    "wordType": "noun",
    "article": "der",
    "plural": "die Münder",
    "english": "mouth",
    "level": "A1",
    "related": [
      "Zahn (tooth)",
      "Nase (nose)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Mach deinen Mund (AKK) auf.",
        "en": "Open your mouth."
      },
      {
        "de": "Sie lächelt mit dem Mund (DAT).",
        "en": "She smiles with her mouth."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) isst du gerade mit dem Mund (DAT)?",
      "en": "What are you eating right now?"
    }
  },
  {
    "german": "der Zahn",
    "wordType": "noun",
    "article": "der",
    "plural": "die Zähne",
    "english": "tooth",
    "level": "A1",
    "related": [
      "Mund (mouth)",
      "Zahnarzt (dentist)",
      "putzen (to brush)"
    ],
    "exampleSentences": [
      {
        "de": "Ich putze meine Zähne (AKK) zweimal am Tag (DAT).",
        "en": "I brush my teeth twice a day."
      },
      {
        "de": "Mein Zahn tut weh.",
        "en": "My tooth hurts."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft putzt du deine Zähne (AKK)?",
      "en": "How often do you brush your teeth?"
    }
  },
  {
    "german": "der Hals",
    "wordType": "noun",
    "article": "der",
    "plural": "die Hälse",
    "english": "neck / throat",
    "level": "A2",
    "related": [
      "Kopf (head)",
      "Schal (scarf)",
      "schlucken (to swallow)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Hals tut weh.",
        "en": "My throat hurts."
      },
      {
        "de": "Sie trägt eine Kette (AKK) um den Hals (AKK).",
        "en": "She wears a necklace around her neck."
      }
    ],
    "practiceQuestion": {
      "de": "Tut dein Hals weh, wenn du erkältet bist?",
      "en": "Does your throat hurt when you have a cold?"
    }
  },
  {
    "german": "der Arm",
    "wordType": "noun",
    "article": "der",
    "plural": "die Arme",
    "english": "arm",
    "level": "A1",
    "related": [
      "Hand (hand)",
      "Bein (leg)",
      "Körper (body)"
    ],
    "exampleSentences": [
      {
        "de": "Er hebt den Arm (AKK).",
        "en": "He raises his arm."
      },
      {
        "de": "Mein Arm tut weh.",
        "en": "My arm hurts."
      }
    ],
    "practiceQuestion": {
      "de": "Tut dir (DAT) der Arm weh?",
      "en": "Does your arm hurt?"
    }
  },
  {
    "german": "die Hand",
    "wordType": "noun",
    "article": "die",
    "plural": "die Hände",
    "english": "hand",
    "level": "A1",
    "related": [
      "Arm (arm)",
      "Finger (finger)",
      "waschen (to wash)"
    ],
    "exampleSentences": [
      {
        "de": "Wasch dir (DAT) die Hände (AKK) vor dem Essen (DAT).",
        "en": "Wash your hands before eating."
      },
      {
        "de": "Sie hält seine Hand (AKK).",
        "en": "She is holding his hand."
      }
    ],
    "practiceQuestion": {
      "de": "Wäschst du dir (DAT) die Hände (AKK) vor dem Essen (DAT)?",
      "en": "Do you wash your hands before eating?"
    }
  },
  {
    "german": "der Finger",
    "wordType": "noun",
    "article": "der",
    "plural": "die Finger",
    "english": "finger",
    "level": "A1",
    "related": [
      "Hand (hand)",
      "Nagel (nail)",
      "zeigen (to point)"
    ],
    "exampleSentences": [
      {
        "de": "Sie zeigt mit dem Finger (DAT) auf das Bild (AKK).",
        "en": "She points with her finger at the picture."
      },
      {
        "de": "Ich habe mir (DAT) den Finger (AKK) verletzt.",
        "en": "I injured my finger."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Finger (AKK) hat eine Hand?",
      "en": "How many fingers does a hand have?"
    }
  },
  {
    "german": "das Bein",
    "wordType": "noun",
    "article": "das",
    "plural": "die Beine",
    "english": "leg",
    "level": "A1",
    "related": [
      "Fuß (foot)",
      "Arm (arm)",
      "Körper (body)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Bein tut nach dem Laufen (DAT) weh.",
        "en": "My leg hurts after running."
      },
      {
        "de": "Der Hund hat vier Beine (AKK).",
        "en": "The dog has four legs."
      }
    ],
    "practiceQuestion": {
      "de": "Tut dir (DAT) das Bein weh?",
      "en": "Does your leg hurt?"
    }
  },
  {
    "german": "der Fuß",
    "wordType": "noun",
    "article": "der",
    "plural": "die Füße",
    "english": "foot",
    "level": "A1",
    "related": [
      "Bein (leg)",
      "Schuh (shoe)",
      "gehen (to walk)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Füße sind kalt.",
        "en": "My feet are cold."
      },
      {
        "de": "Er geht zu Fuß (DAT) zur Arbeit (DAT).",
        "en": "He walks to work."
      }
    ],
    "practiceQuestion": {
      "de": "Gehst du oft zu Fuß (DAT)?",
      "en": "Do you often walk?"
    }
  },
  {
    "german": "der Bauch",
    "wordType": "noun",
    "article": "der",
    "plural": "die Bäuche",
    "english": "stomach / belly",
    "level": "A2",
    "related": [
      "Rücken (back)",
      "Hunger (hunger)",
      "essen (to eat)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Bauch tut weh.",
        "en": "My stomach hurts."
      },
      {
        "de": "Nach dem Essen (DAT) ist mein Bauch voll.",
        "en": "After eating my stomach is full."
      }
    ],
    "practiceQuestion": {
      "de": "Tut dein Bauch weh?",
      "en": "Does your stomach hurt?"
    }
  },
  {
    "german": "der Rücken",
    "wordType": "noun",
    "article": "der",
    "plural": "die Rücken",
    "english": "back",
    "level": "A2",
    "related": [
      "Bauch (stomach)",
      "Körper (body)",
      "Schmerz (pain)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Rücken tut vom langen Sitzen (DAT) weh.",
        "en": "My back hurts from sitting too long."
      },
      {
        "de": "Er trägt den Rucksack (AKK) auf dem Rücken (DAT).",
        "en": "He carries the backpack on his back."
      }
    ],
    "practiceQuestion": {
      "de": "Tut dein Rücken weh?",
      "en": "Does your back hurt?"
    }
  },
  {
    "german": "das Herz",
    "wordType": "noun",
    "article": "das",
    "plural": "die Herzen",
    "english": "heart",
    "level": "A2",
    "related": [
      "Körper (body)",
      "Liebe (love)",
      "Gesundheit (health)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Herz schlägt schnell.",
        "en": "My heart beats fast."
      },
      {
        "de": "Er hat ein gutes Herz (AKK).",
        "en": "He has a good heart."
      }
    ],
    "practiceQuestion": {
      "de": "Warum schlägt dein Herz so schnell?",
      "en": "Why is your heart beating so fast?"
    }
  },
  {
    "german": "der Körper",
    "wordType": "noun",
    "article": "der",
    "plural": "die Körper",
    "english": "body",
    "level": "A2",
    "related": [
      "Kopf (head)",
      "Arm (arm)",
      "gesund (healthy)"
    ],
    "exampleSentences": [
      {
        "de": "Sport ist gut für den Körper (AKK).",
        "en": "Sport is good for the body."
      },
      {
        "de": "Der Körper braucht Wasser (AKK).",
        "en": "The body needs water."
      }
    ],
    "practiceQuestion": {
      "de": "Was ist gut für deinen Körper (AKK)?",
      "en": "What is good for your body?"
    }
  },
  {
    "german": "krank",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "sick / ill",
    "level": "A1",
    "related": [
      "gesund (healthy)",
      "Arzt (doctor)",
      "Krankenhaus (hospital)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin heute krank und bleibe im Bett (DAT).",
        "en": "I am sick today and staying in bed."
      },
      {
        "de": "Mein Kollege ist krank und kommt nicht zur Arbeit (DAT).",
        "en": "My colleague is sick and isn't coming to work."
      }
    ],
    "practiceQuestion": {
      "de": "Warst du letzte Woche (AKK) krank?",
      "en": "Were you sick last week?"
    }
  },
  {
    "german": "gesund",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "healthy",
    "level": "A1",
    "related": [
      "krank (sick)",
      "Gesundheit (health)",
      "Gemüse (vegetable)"
    ],
    "exampleSentences": [
      {
        "de": "Gemüse ist sehr gesund.",
        "en": "Vegetables are very healthy."
      },
      {
        "de": "Ich fühle mich (AKK) heute gesund und fit.",
        "en": "I feel healthy and fit today."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du gesund?",
      "en": "Do you eat healthily?"
    }
  },
  {
    "german": "der Arzt",
    "wordType": "noun",
    "article": "der",
    "plural": "die Ärzte",
    "english": "doctor (male)",
    "level": "A1",
    "related": [
      "Ärztin (doctor female)",
      "Krankenhaus (hospital)",
      "krank (sick)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe morgen einen Termin (AKK) beim Arzt (DAT).",
        "en": "I have an appointment with the doctor tomorrow."
      },
      {
        "de": "Der Arzt untersucht den Patienten (AKK).",
        "en": "The doctor examines the patient."
      }
    ],
    "practiceQuestion": {
      "de": "Wann warst du zuletzt beim Arzt (DAT)?",
      "en": "When were you last at the doctor's?"
    }
  },
  {
    "german": "die Ärztin",
    "wordType": "noun",
    "article": "die",
    "plural": "die Ärztinnen",
    "english": "doctor (female)",
    "level": "A1",
    "related": [
      "Arzt (doctor male)",
      "Krankenhaus (hospital)",
      "Patient (patient)"
    ],
    "exampleSentences": [
      {
        "de": "Die Ärztin arbeitet im Krankenhaus (DAT).",
        "en": "The doctor works in the hospital."
      },
      {
        "de": "Meine Tante ist Ärztin.",
        "en": "My aunt is a doctor."
      }
    ],
    "practiceQuestion": {
      "de": "Ist jemand in deiner Familie (DAT) Ärztin oder Arzt?",
      "en": "Is anyone in your family a doctor?"
    }
  },
  {
    "german": "das Krankenhaus",
    "wordType": "noun",
    "article": "das",
    "plural": "die Krankenhäuser",
    "english": "hospital",
    "level": "A1",
    "related": [
      "Arzt (doctor)",
      "krank (sick)",
      "Apotheke (pharmacy)"
    ],
    "exampleSentences": [
      {
        "de": "Er liegt im Krankenhaus (DAT).",
        "en": "He is in the hospital."
      },
      {
        "de": "Das Krankenhaus ist in der Nähe (DAT).",
        "en": "The hospital is nearby."
      }
    ],
    "practiceQuestion": {
      "de": "Wo ist das nächste Krankenhaus?",
      "en": "Where is the nearest hospital?"
    }
  },
  {
    "german": "die Apotheke",
    "wordType": "noun",
    "article": "die",
    "plural": "die Apotheken",
    "english": "pharmacy",
    "level": "A1",
    "related": [
      "Medizin (medicine)",
      "Arzt (doctor)",
      "Krankenhaus (hospital)"
    ],
    "exampleSentences": [
      {
        "de": "Ich kaufe Medizin (AKK) in der Apotheke (DAT).",
        "en": "I buy medicine at the pharmacy."
      },
      {
        "de": "Die Apotheke öffnet um acht Uhr (AKK).",
        "en": "The pharmacy opens at eight o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Wann öffnet die Apotheke in deiner Nähe (DAT)?",
      "en": "When does the pharmacy near you open?"
    }
  },
  {
    "german": "die Medizin",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "medicine",
    "level": "A2",
    "related": [
      "Apotheke (pharmacy)",
      "Arzt (doctor)",
      "Schmerz (pain)"
    ],
    "exampleSentences": [
      {
        "de": "Nimm die Medizin (AKK) dreimal am Tag (DAT).",
        "en": "Take the medicine three times a day."
      },
      {
        "de": "Die Medizin hilft gegen Kopfschmerzen (AKK).",
        "en": "The medicine helps against headaches."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft musst du die Medizin (AKK) nehmen?",
      "en": "How often do you have to take the medicine?"
    }
  },
  {
    "german": "der Schmerz",
    "wordType": "noun",
    "article": "der",
    "plural": "die Schmerzen",
    "english": "pain",
    "level": "A2",
    "related": [
      "Kopfschmerzen (headache)",
      "krank (sick)",
      "Medizin (medicine)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe starke Schmerzen (AKK) im Bein (DAT).",
        "en": "I have strong pain in my leg."
      },
      {
        "de": "Der Schmerz ist nach der Medizin (DAT) weg.",
        "en": "The pain is gone after the medicine."
      }
    ],
    "practiceQuestion": {
      "de": "Wo hast du Schmerzen (AKK)?",
      "en": "Where do you have pain?"
    }
  },
  {
    "german": "das Fieber",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "fever",
    "level": "A2",
    "related": [
      "krank (sick)",
      "Erkältung (cold)",
      "Arzt (doctor)"
    ],
    "exampleSentences": [
      {
        "de": "Das Kind hat hohes Fieber (AKK).",
        "en": "The child has a high fever."
      },
      {
        "de": "Bei Fieber (DAT) sollte man im Bett (DAT) bleiben.",
        "en": "With a fever you should stay in bed."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du Fieber (AKK)?",
      "en": "Do you have a fever?"
    }
  },
  {
    "german": "die Erkältung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Erkältungen",
    "english": "cold (illness)",
    "level": "A2",
    "related": [
      "Fieber (fever)",
      "krank (sick)",
      "Medizin (medicine)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe eine schlimme Erkältung (AKK).",
        "en": "I have a bad cold."
      },
      {
        "de": "Im Winter (DAT) bekommen viele Leute eine Erkältung (AKK).",
        "en": "In winter many people get a cold."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft hast du im Winter (DAT) eine Erkältung (AKK)?",
      "en": "How often do you get a cold in winter?"
    }
  },
  {
    "german": "die Kopfschmerzen",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kopfschmerzen",
    "english": "headache",
    "level": "A2",
    "related": [
      "Schmerz (pain)",
      "Kopf (head)",
      "Medizin (medicine)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe starke Kopfschmerzen (AKK).",
        "en": "I have a strong headache."
      },
      {
        "de": "Gegen Kopfschmerzen (AKK) hilft diese Tablette.",
        "en": "This pill helps against headaches."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du gegen Kopfschmerzen (AKK)?",
      "en": "What do you do against headaches?"
    }
  },
  {
    "german": "der Termin",
    "wordType": "noun",
    "article": "der",
    "plural": "die Termine",
    "english": "appointment",
    "level": "A2",
    "related": [
      "Arzt (doctor)",
      "Zeit (time)",
      "Kalender (calendar)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe einen Termin (AKK) beim Zahnarzt (DAT).",
        "en": "I have an appointment at the dentist's."
      },
      {
        "de": "Der Termin ist um zehn Uhr (AKK).",
        "en": "The appointment is at ten o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Wann ist dein nächster Termin?",
      "en": "When is your next appointment?"
    }
  },
  {
    "german": "die Gesundheit",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "health",
    "level": "A2",
    "related": [
      "gesund (healthy)",
      "krank (sick)",
      "Arzt (doctor)"
    ],
    "exampleSentences": [
      {
        "de": "Die Gesundheit ist sehr wichtig.",
        "en": "Health is very important."
      },
      {
        "de": "Sport ist gut für die Gesundheit (AKK).",
        "en": "Sport is good for your health."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du für deine Gesundheit (AKK)?",
      "en": "What do you do for your health?"
    }
  },
  {
    "german": "die Arbeit",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "work",
    "level": "A1",
    "related": [
      "Beruf (profession)",
      "arbeiten (to work)",
      "Job (job)"
    ],
    "exampleSentences": [
      {
        "de": "Ich gehe jeden Tag (AKK) zur Arbeit (DAT).",
        "en": "I go to work every day."
      },
      {
        "de": "Die Arbeit macht mir (DAT) Spaß (AKK).",
        "en": "I enjoy the work."
      }
    ],
    "practiceQuestion": {
      "de": "Macht dir (DAT) deine Arbeit Spaß (AKK)?",
      "en": "Do you enjoy your work?"
    }
  },
  {
    "german": "der Beruf",
    "wordType": "noun",
    "article": "der",
    "plural": "die Berufe",
    "english": "profession",
    "level": "A1",
    "related": [
      "Arbeit (work)",
      "Job (job)",
      "arbeiten (to work)"
    ],
    "exampleSentences": [
      {
        "de": "Was ist dein Beruf?",
        "en": "What is your profession?"
      },
      {
        "de": "Er hat einen interessanten Beruf (AKK).",
        "en": "He has an interesting profession."
      }
    ],
    "practiceQuestion": {
      "de": "Was ist dein Beruf?",
      "en": "What is your profession?"
    }
  },
  {
    "german": "der Job",
    "wordType": "noun",
    "article": "der",
    "plural": "die Jobs",
    "english": "job",
    "level": "A1",
    "related": [
      "Arbeit (work)",
      "Beruf (profession)",
      "Firma (company)"
    ],
    "exampleSentences": [
      {
        "de": "Sie hat einen neuen Job (AKK) gefunden.",
        "en": "She has found a new job."
      },
      {
        "de": "Mein Job ist manchmal stressig.",
        "en": "My job is sometimes stressful."
      }
    ],
    "practiceQuestion": {
      "de": "Gefällt dir (DAT) dein Job?",
      "en": "Do you like your job?"
    }
  },
  {
    "german": "das Büro",
    "wordType": "noun",
    "article": "das",
    "plural": "die Büros",
    "english": "office",
    "level": "A1",
    "related": [
      "Firma (company)",
      "arbeiten (to work)",
      "Chef (boss)"
    ],
    "exampleSentences": [
      {
        "de": "Ich arbeite in einem großen Büro (DAT).",
        "en": "I work in a big office."
      },
      {
        "de": "Das Büro ist im zweiten Stock (DAT).",
        "en": "The office is on the second floor."
      }
    ],
    "practiceQuestion": {
      "de": "Wo ist dein Büro?",
      "en": "Where is your office?"
    }
  },
  {
    "german": "die Firma",
    "wordType": "noun",
    "article": "die",
    "plural": "die Firmen",
    "english": "company",
    "level": "A1",
    "related": [
      "Büro (office)",
      "Chef (boss)",
      "arbeiten (to work)"
    ],
    "exampleSentences": [
      {
        "de": "Die Firma hat viele Mitarbeiter (AKK).",
        "en": "The company has many employees."
      },
      {
        "de": "Ich arbeite seit drei Jahren (DAT) für diese Firma (AKK).",
        "en": "I have worked for this company for three years."
      }
    ],
    "practiceQuestion": {
      "de": "Seit wann arbeitest du für deine Firma (AKK)?",
      "en": "Since when have you worked for your company?"
    }
  },
  {
    "german": "der Chef",
    "wordType": "noun",
    "article": "der",
    "plural": "die Chefs",
    "english": "boss (male)",
    "level": "A1",
    "related": [
      "Chefin (boss female)",
      "Kollege (colleague)",
      "Firma (company)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Chef ist sehr freundlich.",
        "en": "My boss is very friendly."
      },
      {
        "de": "Der Chef hat heute ein Meeting (AKK).",
        "en": "The boss has a meeting today."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist dein Chef?",
      "en": "What is your boss like?"
    }
  },
  {
    "german": "die Chefin",
    "wordType": "noun",
    "article": "die",
    "plural": "die Chefinnen",
    "english": "boss (female)",
    "level": "A1",
    "related": [
      "Chef (boss male)",
      "Kollegin (colleague female)",
      "Firma (company)"
    ],
    "exampleSentences": [
      {
        "de": "Die Chefin lobt ihre Mitarbeiter (AKK).",
        "en": "The boss praises her employees."
      },
      {
        "de": "Meine Chefin arbeitet viel.",
        "en": "My boss works a lot."
      }
    ],
    "practiceQuestion": {
      "de": "Arbeitet deine Chefin viel?",
      "en": "Does your boss work a lot?"
    }
  },
  {
    "german": "der Kollege",
    "wordType": "noun",
    "article": "der",
    "plural": "die Kollegen",
    "english": "colleague (male)",
    "level": "A1",
    "related": [
      "Kollegin (colleague female)",
      "Chef (boss)",
      "Arbeit (work)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Kollege hilft mir (DAT) oft.",
        "en": "My colleague often helps me."
      },
      {
        "de": "Wir essen mit den Kollegen (DAT) zu Mittag (DAT).",
        "en": "We eat lunch with the colleagues."
      }
    ],
    "practiceQuestion": {
      "de": "Verstehst du dich (AKK) gut mit deinen Kollegen (DAT)?",
      "en": "Do you get along well with your colleagues?"
    }
  },
  {
    "german": "die Kollegin",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kolleginnen",
    "english": "colleague (female)",
    "level": "A1",
    "related": [
      "Kollege (colleague male)",
      "Chefin (boss female)",
      "Arbeit (work)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Kollegin ist sehr nett.",
        "en": "My colleague is very nice."
      },
      {
        "de": "Ich arbeite gern mit meiner Kollegin (DAT).",
        "en": "I like working with my colleague."
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißt deine Kollegin?",
      "en": "What is your colleague's name?"
    }
  },
  {
    "german": "das Gehalt",
    "wordType": "noun",
    "article": "das",
    "plural": "die Gehälter",
    "english": "salary",
    "level": "A2",
    "related": [
      "Arbeit (work)",
      "Geld (money)",
      "bezahlen (to pay)"
    ],
    "exampleSentences": [
      {
        "de": "Das Gehalt wird am Monatsende (DAT) bezahlt.",
        "en": "The salary is paid at the end of the month."
      },
      {
        "de": "Sie bekommt ein gutes Gehalt (AKK).",
        "en": "She gets a good salary."
      }
    ],
    "practiceQuestion": {
      "de": "Wann bekommst du dein Gehalt (AKK)?",
      "en": "When do you get your salary?"
    }
  },
  {
    "german": "arbeiten",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to work",
    "level": "A1",
    "related": [
      "Arbeit (work)",
      "Beruf (profession)",
      "Firma (company)"
    ],
    "exampleSentences": [
      {
        "de": "Ich arbeite von Montag (DAT) bis Freitag.",
        "en": "I work from Monday to Friday."
      },
      {
        "de": "Wo arbeitest du?",
        "en": "Where do you work?"
      }
    ],
    "practiceQuestion": {
      "de": "Wo arbeitest du?",
      "en": "Where do you work?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gearbeitet"
    }
  },
  {
    "german": "der Lehrer",
    "wordType": "noun",
    "article": "der",
    "plural": "die Lehrer",
    "english": "teacher (male)",
    "level": "A1",
    "related": [
      "Lehrerin (teacher female)",
      "Schule (school)",
      "Schüler (student)"
    ],
    "exampleSentences": [
      {
        "de": "Der Lehrer erklärt die Aufgabe (AKK).",
        "en": "The teacher explains the exercise."
      },
      {
        "de": "Mein Lehrer ist sehr geduldig.",
        "en": "My teacher is very patient."
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißt dein Lehrer?",
      "en": "What is your teacher's name?"
    }
  },
  {
    "german": "die Lehrerin",
    "wordType": "noun",
    "article": "die",
    "plural": "die Lehrerinnen",
    "english": "teacher (female)",
    "level": "A1",
    "related": [
      "Lehrer (teacher male)",
      "Schule (school)",
      "Schülerin (student female)"
    ],
    "exampleSentences": [
      {
        "de": "Die Lehrerin korrigiert die Hausaufgaben (AKK).",
        "en": "The teacher corrects the homework."
      },
      {
        "de": "Meine Lehrerin unterrichtet Deutsch (AKK).",
        "en": "My teacher teaches German."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) unterrichtet deine Lehrerin?",
      "en": "What does your teacher teach?"
    }
  },
  {
    "german": "der Ingenieur",
    "wordType": "noun",
    "article": "der",
    "plural": "die Ingenieure",
    "english": "engineer",
    "level": "A2",
    "related": [
      "Beruf (profession)",
      "Firma (company)",
      "arbeiten (to work)"
    ],
    "exampleSentences": [
      {
        "de": "Er arbeitet als Ingenieur bei einer großen Firma (DAT).",
        "en": "He works as an engineer at a big company."
      },
      {
        "de": "Der Ingenieur baut neue Maschinen (AKK).",
        "en": "The engineer builds new machines."
      }
    ],
    "practiceQuestion": {
      "de": "Möchtest du Ingenieur werden?",
      "en": "Would you like to become an engineer?"
    }
  },
  {
    "german": "der Verkäufer",
    "wordType": "noun",
    "article": "der",
    "plural": "die Verkäufer",
    "english": "salesperson",
    "level": "A2",
    "related": [
      "verkaufen (to sell)",
      "Geschäft (store)",
      "Kunde (customer)"
    ],
    "exampleSentences": [
      {
        "de": "Der Verkäufer hilft den Kunden (DAT).",
        "en": "The salesperson helps the customers."
      },
      {
        "de": "Sie arbeitet als Verkäuferin im Supermarkt (DAT).",
        "en": "She works as a salesperson in the supermarket."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) macht ein Verkäufer?",
      "en": "What does a salesperson do?"
    }
  },
  {
    "german": "der Student",
    "wordType": "noun",
    "article": "der",
    "plural": "die Studenten",
    "english": "student (male, university)",
    "level": "A1",
    "related": [
      "Studentin (student female)",
      "Universität (university)",
      "studieren (to study)"
    ],
    "exampleSentences": [
      {
        "de": "Der Student lernt für die Prüfung (AKK).",
        "en": "The student studies for the exam."
      },
      {
        "de": "Ich bin Student an der Universität Berlin (DAT).",
        "en": "I am a student at the University of Berlin."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) studierst du?",
      "en": "What are you studying?"
    }
  },
  {
    "german": "die Studentin",
    "wordType": "noun",
    "article": "die",
    "plural": "die Studentinnen",
    "english": "student (female, university)",
    "level": "A1",
    "related": [
      "Student (student male)",
      "Universität (university)",
      "studieren (to study)"
    ],
    "exampleSentences": [
      {
        "de": "Die Studentin schreibt eine Hausarbeit (AKK).",
        "en": "The student is writing a term paper."
      },
      {
        "de": "Sie ist Studentin im zweiten Semester (DAT).",
        "en": "She is a student in her second semester."
      }
    ],
    "practiceQuestion": {
      "de": "In welchem Semester (DAT) bist du?",
      "en": "Which semester are you in?"
    }
  },
  {
    "german": "die Schule",
    "wordType": "noun",
    "article": "die",
    "plural": "die Schulen",
    "english": "school",
    "level": "A1",
    "related": [
      "Lehrer (teacher)",
      "Schüler (student)",
      "lernen (to learn)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder gehen jeden Tag (AKK) zur Schule (DAT).",
        "en": "The children go to school every day."
      },
      {
        "de": "Die Schule beginnt um acht Uhr (AKK).",
        "en": "School starts at eight o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) beginnt deine Schule?",
      "en": "What time does your school start?"
    }
  },
  {
    "german": "die Universität",
    "wordType": "noun",
    "article": "die",
    "plural": "die Universitäten",
    "english": "university",
    "level": "A2",
    "related": [
      "Student (student)",
      "studieren (to study)",
      "Schule (school)"
    ],
    "exampleSentences": [
      {
        "de": "Er studiert an der Universität München (DAT).",
        "en": "He studies at the University of Munich."
      },
      {
        "de": "Die Universität hat viele Studenten (AKK).",
        "en": "The university has many students."
      }
    ],
    "practiceQuestion": {
      "de": "An welcher Universität (DAT) studierst du?",
      "en": "At which university do you study?"
    }
  },
  {
    "german": "die Klasse",
    "wordType": "noun",
    "article": "die",
    "plural": "die Klassen",
    "english": "class / grade",
    "level": "A1",
    "related": [
      "Schule (school)",
      "Schüler (student)",
      "Lehrer (teacher)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Klasse hat zwanzig Schüler (AKK).",
        "en": "My class has twenty students."
      },
      {
        "de": "Er ist in der siebten Klasse (DAT).",
        "en": "He is in seventh grade."
      }
    ],
    "practiceQuestion": {
      "de": "In welcher Klasse (DAT) bist du?",
      "en": "Which grade are you in?"
    }
  },
  {
    "german": "der Unterricht",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "lesson / class",
    "level": "A2",
    "related": [
      "Schule (school)",
      "Lehrer (teacher)",
      "lernen (to learn)"
    ],
    "exampleSentences": [
      {
        "de": "Der Unterricht beginnt um neun Uhr (AKK).",
        "en": "Class starts at nine o'clock."
      },
      {
        "de": "Der Unterricht war heute sehr interessant.",
        "en": "The lesson was very interesting today."
      }
    ],
    "practiceQuestion": {
      "de": "Wie war der Unterricht heute?",
      "en": "How was class today?"
    }
  },
  {
    "german": "die Hausaufgabe",
    "wordType": "noun",
    "article": "die",
    "plural": "die Hausaufgaben",
    "english": "homework",
    "level": "A1",
    "related": [
      "Schule (school)",
      "lernen (to learn)",
      "Prüfung (exam)"
    ],
    "exampleSentences": [
      {
        "de": "Ich mache jeden Abend (AKK) meine Hausaufgaben (AKK).",
        "en": "I do my homework every evening."
      },
      {
        "de": "Die Hausaufgaben waren heute schwer.",
        "en": "The homework was hard today."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du schon deine Hausaufgaben (AKK) gemacht?",
      "en": "Have you already done your homework?"
    }
  },
  {
    "german": "die Prüfung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Prüfungen",
    "english": "exam / test",
    "level": "A2",
    "related": [
      "Schule (school)",
      "lernen (to learn)",
      "Note (grade)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe morgen eine wichtige Prüfung (AKK).",
        "en": "I have an important exam tomorrow."
      },
      {
        "de": "Sie lernt viel für die Prüfung (AKK).",
        "en": "She studies a lot for the exam."
      }
    ],
    "practiceQuestion": {
      "de": "Wann ist deine nächste Prüfung?",
      "en": "When is your next exam?"
    }
  },
  {
    "german": "das Buch",
    "wordType": "noun",
    "article": "das",
    "plural": "die Bücher",
    "english": "book",
    "level": "A1",
    "related": [
      "lesen (to read)",
      "Heft (notebook)",
      "Schule (school)"
    ],
    "exampleSentences": [
      {
        "de": "Ich lese ein spannendes Buch (AKK).",
        "en": "I am reading an exciting book."
      },
      {
        "de": "Das Buch liegt auf dem Tisch (DAT).",
        "en": "The book is on the table."
      }
    ],
    "practiceQuestion": {
      "de": "Welches Buch (AKK) liest du gerade?",
      "en": "Which book are you reading right now?"
    }
  },
  {
    "german": "das Heft",
    "wordType": "noun",
    "article": "das",
    "plural": "die Hefte",
    "english": "notebook",
    "level": "A1",
    "related": [
      "Buch (book)",
      "Stift (pen)",
      "Schule (school)"
    ],
    "exampleSentences": [
      {
        "de": "Ich schreibe die Vokabeln (AKK) in mein Heft (AKK).",
        "en": "I write the vocabulary in my notebook."
      },
      {
        "de": "Das Heft ist fast voll.",
        "en": "The notebook is almost full."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Hefte (AKK) brauchst du für die Schule (AKK)?",
      "en": "How many notebooks do you need for school?"
    }
  },
  {
    "german": "der Stift",
    "wordType": "noun",
    "article": "der",
    "plural": "die Stifte",
    "english": "pen",
    "level": "A1",
    "related": [
      "Bleistift (pencil)",
      "Heft (notebook)",
      "schreiben (to write)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du mir (DAT) einen Stift (AKK) geben?",
        "en": "Can you give me a pen?"
      },
      {
        "de": "Der Stift schreibt nicht mehr.",
        "en": "The pen doesn't write anymore."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du einen Stift (AKK) dabei?",
      "en": "Do you have a pen with you?"
    }
  },
  {
    "german": "der Bleistift",
    "wordType": "noun",
    "article": "der",
    "plural": "die Bleistifte",
    "english": "pencil",
    "level": "A1",
    "related": [
      "Stift (pen)",
      "Heft (notebook)",
      "schreiben (to write)"
    ],
    "exampleSentences": [
      {
        "de": "Ich male mit einem Bleistift (DAT).",
        "en": "I draw with a pencil."
      },
      {
        "de": "Der Bleistift ist kaputt.",
        "en": "The pencil is broken."
      }
    ],
    "practiceQuestion": {
      "de": "Malst du lieber mit Bleistift (DAT) oder Stift (DAT)?",
      "en": "Do you prefer to draw with pencil or pen?"
    }
  },
  {
    "german": "lernen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to learn",
    "level": "A1",
    "related": [
      "studieren (to study)",
      "Schule (school)",
      "Prüfung (exam)"
    ],
    "exampleSentences": [
      {
        "de": "Ich lerne jeden Tag (AKK) Deutsch (AKK).",
        "en": "I learn German every day."
      },
      {
        "de": "Sie lernt für die Prüfung (AKK).",
        "en": "She is studying for the exam."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) lernst du gerade?",
      "en": "What are you currently learning?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gelernt"
    }
  },
  {
    "german": "studieren",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to study (at university)",
    "level": "A2",
    "related": [
      "lernen (to learn)",
      "Universität (university)",
      "Student (student)"
    ],
    "exampleSentences": [
      {
        "de": "Ich studiere Medizin (AKK) in Berlin (DAT).",
        "en": "I study medicine in Berlin."
      },
      {
        "de": "Was (AKK) studierst du?",
        "en": "What are you studying?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) möchtest du studieren?",
      "en": "What would you like to study?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "studiert"
    }
  },
  {
    "german": "die Note",
    "wordType": "noun",
    "article": "die",
    "plural": "die Noten",
    "english": "grade / mark",
    "level": "A2",
    "related": [
      "Prüfung (exam)",
      "Schule (school)",
      "gut (good)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe eine gute Note (AKK) bekommen.",
        "en": "I got a good grade."
      },
      {
        "de": "Seine Noten sind sehr gut.",
        "en": "His grades are very good."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Note (AKK) hast du in der letzten Prüfung (DAT) bekommen?",
      "en": "Which grade did you get in the last exam?"
    }
  },
  {
    "german": "der Rucksack",
    "wordType": "noun",
    "article": "der",
    "plural": "die Rucksäcke",
    "english": "backpack",
    "level": "A1",
    "related": [
      "Schule (school)",
      "Buch (book)",
      "tragen (to carry)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Rucksack ist sehr schwer.",
        "en": "My backpack is very heavy."
      },
      {
        "de": "Er trägt den Rucksack (AKK) auf dem Rücken (DAT).",
        "en": "He carries the backpack on his back."
      }
    ],
    "practiceQuestion": {
      "de": "Was ist in deinem Rucksack (DAT)?",
      "en": "What is in your backpack?"
    }
  },
  {
    "german": "die Tafel",
    "wordType": "noun",
    "article": "die",
    "plural": "die Tafeln",
    "english": "blackboard",
    "level": "A2",
    "related": [
      "Schule (school)",
      "Lehrer (teacher)",
      "schreiben (to write)"
    ],
    "exampleSentences": [
      {
        "de": "Der Lehrer schreibt an die Tafel (AKK).",
        "en": "The teacher writes on the blackboard."
      },
      {
        "de": "Schau auf die Tafel (AKK), bitte.",
        "en": "Look at the blackboard, please."
      }
    ],
    "practiceQuestion": {
      "de": "Was steht an der Tafel (DAT)?",
      "en": "What is written on the blackboard?"
    }
  },
  {
    "german": "die Reise",
    "wordType": "noun",
    "article": "die",
    "plural": "die Reisen",
    "english": "trip / journey",
    "level": "A1",
    "related": [
      "reisen (to travel)",
      "Urlaub (vacation)",
      "Koffer (suitcase)"
    ],
    "exampleSentences": [
      {
        "de": "Die Reise nach Italien (DAT) war wunderbar.",
        "en": "The trip to Italy was wonderful."
      },
      {
        "de": "Wir planen eine lange Reise (AKK).",
        "en": "We are planning a long trip."
      }
    ],
    "practiceQuestion": {
      "de": "Wohin war deine letzte Reise?",
      "en": "Where did your last trip go?"
    }
  },
  {
    "german": "das Flugzeug",
    "wordType": "noun",
    "article": "das",
    "plural": "die Flugzeuge",
    "english": "airplane",
    "level": "A1",
    "related": [
      "Flughafen (airport)",
      "fliegen (to fly)",
      "Zug (train)"
    ],
    "exampleSentences": [
      {
        "de": "Das Flugzeug fliegt nach Berlin (DAT).",
        "en": "The airplane flies to Berlin."
      },
      {
        "de": "Wir steigen in das Flugzeug (AKK) ein.",
        "en": "We board the airplane."
      }
    ],
    "practiceQuestion": {
      "de": "Fliegst du gerne mit dem Flugzeug (DAT)?",
      "en": "Do you like to fly by airplane?"
    }
  },
  {
    "german": "der Zug",
    "wordType": "noun",
    "article": "der",
    "plural": "die Züge",
    "english": "train",
    "level": "A1",
    "related": [
      "Bahnhof (train station)",
      "fahren (to drive/ride)",
      "Fahrkarte (ticket)"
    ],
    "exampleSentences": [
      {
        "de": "Der Zug fährt um neun Uhr (AKK) ab.",
        "en": "The train departs at nine o'clock."
      },
      {
        "de": "Ich fahre mit dem Zug (DAT) zur Arbeit (DAT).",
        "en": "I take the train to work."
      }
    ],
    "practiceQuestion": {
      "de": "Fährst du mit dem Zug (DAT) zur Arbeit (DAT)?",
      "en": "Do you take the train to work?"
    }
  },
  {
    "german": "das Auto",
    "wordType": "noun",
    "article": "das",
    "plural": "die Autos",
    "english": "car",
    "level": "A1",
    "related": [
      "fahren (to drive)",
      "Straße (street)",
      "Verkehr (traffic)"
    ],
    "exampleSentences": [
      {
        "de": "Er fährt jeden Tag (AKK) mit dem Auto (DAT).",
        "en": "He drives by car every day."
      },
      {
        "de": "Unser Auto ist blau.",
        "en": "Our car is blue."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du ein Auto (AKK)?",
      "en": "Do you have a car?"
    }
  },
  {
    "german": "der Bus",
    "wordType": "noun",
    "article": "der",
    "plural": "die Busse",
    "english": "bus",
    "level": "A1",
    "related": [
      "Zug (train)",
      "fahren (to ride)",
      "Haltestelle (bus stop)"
    ],
    "exampleSentences": [
      {
        "de": "Der Bus kommt in zehn Minuten (DAT).",
        "en": "The bus arrives in ten minutes."
      },
      {
        "de": "Ich fahre mit dem Bus (DAT) zur Schule (DAT).",
        "en": "I take the bus to school."
      }
    ],
    "practiceQuestion": {
      "de": "Wie kommst du zur Schule (DAT)?",
      "en": "How do you get to school?"
    }
  },
  {
    "german": "das Fahrrad",
    "wordType": "noun",
    "article": "das",
    "plural": "die Fahrräder",
    "english": "bicycle",
    "level": "A1",
    "related": [
      "fahren (to ride)",
      "Auto (car)",
      "Straße (street)"
    ],
    "exampleSentences": [
      {
        "de": "Ich fahre jeden Morgen (AKK) mit dem Fahrrad (DAT).",
        "en": "I ride my bicycle every morning."
      },
      {
        "de": "Das Fahrrad steht vor dem Haus (DAT).",
        "en": "The bicycle is in front of the house."
      }
    ],
    "practiceQuestion": {
      "de": "Fährst du gerne Fahrrad (AKK)?",
      "en": "Do you like to ride a bicycle?"
    }
  },
  {
    "german": "das Schiff",
    "wordType": "noun",
    "article": "das",
    "plural": "die Schiffe",
    "english": "ship",
    "level": "A2",
    "related": [
      "Meer (sea)",
      "fahren (to sail)",
      "Hafen (harbor)"
    ],
    "exampleSentences": [
      {
        "de": "Das Schiff fährt über das Meer (AKK).",
        "en": "The ship sails across the sea."
      },
      {
        "de": "Wir machen eine Reise (AKK) mit dem Schiff (DAT).",
        "en": "We are taking a trip by ship."
      }
    ],
    "practiceQuestion": {
      "de": "Warst du schon einmal auf einem Schiff (DAT)?",
      "en": "Have you ever been on a ship?"
    }
  },
  {
    "german": "das Taxi",
    "wordType": "noun",
    "article": "das",
    "plural": "die Taxis",
    "english": "taxi",
    "level": "A1",
    "related": [
      "Auto (car)",
      "fahren (to ride)",
      "Flughafen (airport)"
    ],
    "exampleSentences": [
      {
        "de": "Wir nehmen ein Taxi (AKK) zum Flughafen (DAT).",
        "en": "We take a taxi to the airport."
      },
      {
        "de": "Das Taxi wartet vor dem Hotel (DAT).",
        "en": "The taxi waits in front of the hotel."
      }
    ],
    "practiceQuestion": {
      "de": "Nimmst du oft ein Taxi (AKK)?",
      "en": "Do you often take a taxi?"
    }
  },
  {
    "german": "der Flughafen",
    "wordType": "noun",
    "article": "der",
    "plural": "die Flughäfen",
    "english": "airport",
    "level": "A1",
    "related": [
      "Flugzeug (airplane)",
      "Gepäck (luggage)",
      "Pass (passport)"
    ],
    "exampleSentences": [
      {
        "de": "Wir sind spät am Flughafen (DAT) angekommen.",
        "en": "We arrived at the airport late."
      },
      {
        "de": "Der Flughafen ist weit von der Stadt (DAT) entfernt.",
        "en": "The airport is far from the city."
      }
    ],
    "practiceQuestion": {
      "de": "Wie weit ist der Flughafen von deinem Zuhause (DAT)?",
      "en": "How far is the airport from your home?"
    }
  },
  {
    "german": "der Bahnhof",
    "wordType": "noun",
    "article": "der",
    "plural": "die Bahnhöfe",
    "english": "train station",
    "level": "A1",
    "related": [
      "Zug (train)",
      "Fahrkarte (ticket)",
      "fahren (to travel)"
    ],
    "exampleSentences": [
      {
        "de": "Der Bahnhof ist im Stadtzentrum (DAT).",
        "en": "The train station is in the city center."
      },
      {
        "de": "Ich treffe dich (AKK) am Bahnhof (DAT).",
        "en": "I'll meet you at the train station."
      }
    ],
    "practiceQuestion": {
      "de": "Wo ist der nächste Bahnhof?",
      "en": "Where is the nearest train station?"
    }
  },
  {
    "german": "die Fahrkarte",
    "wordType": "noun",
    "article": "die",
    "plural": "die Fahrkarten",
    "english": "ticket (for travel)",
    "level": "A1",
    "related": [
      "Zug (train)",
      "Bus (bus)",
      "kaufen (to buy)"
    ],
    "exampleSentences": [
      {
        "de": "Ich kaufe eine Fahrkarte (AKK) nach Berlin (DAT).",
        "en": "I buy a ticket to Berlin."
      },
      {
        "de": "Die Fahrkarte kostet zwanzig Euro (AKK).",
        "en": "The ticket costs twenty euros."
      }
    ],
    "practiceQuestion": {
      "de": "Wo kaufst du deine Fahrkarte (AKK)?",
      "en": "Where do you buy your ticket?"
    }
  },
  {
    "german": "der Koffer",
    "wordType": "noun",
    "article": "der",
    "plural": "die Koffer",
    "english": "suitcase",
    "level": "A1",
    "related": [
      "Reise (trip)",
      "Gepäck (luggage)",
      "packen (to pack)"
    ],
    "exampleSentences": [
      {
        "de": "Ich packe meinen Koffer (AKK) für die Reise (AKK).",
        "en": "I pack my suitcase for the trip."
      },
      {
        "de": "Der Koffer ist sehr schwer.",
        "en": "The suitcase is very heavy."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) packst du in deinen Koffer (AKK)?",
      "en": "What do you pack in your suitcase?"
    }
  },
  {
    "german": "der Pass",
    "wordType": "noun",
    "article": "der",
    "plural": "die Pässe",
    "english": "passport",
    "level": "A2",
    "related": [
      "Reise (trip)",
      "Flughafen (airport)",
      "Ausweis (ID)"
    ],
    "exampleSentences": [
      {
        "de": "Vergiss deinen Pass (AKK) nicht.",
        "en": "Don't forget your passport."
      },
      {
        "de": "Mein Pass ist noch gültig.",
        "en": "My passport is still valid."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dein Pass noch gültig?",
      "en": "Is your passport still valid?"
    }
  },
  {
    "german": "fahren",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to drive / to ride",
    "level": "A1",
    "related": [
      "Auto (car)",
      "fliegen (to fly)",
      "Straße (street)"
    ],
    "exampleSentences": [
      {
        "de": "Wir fahren morgen nach München (DAT).",
        "en": "We are driving to Munich tomorrow."
      },
      {
        "de": "Er fährt sehr schnell.",
        "en": "He drives very fast."
      }
    ],
    "practiceQuestion": {
      "de": "Wohin fährst du am Wochenende (DAT)?",
      "en": "Where are you driving to on the weekend?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "gefahren"
    }
  },
  {
    "german": "fliegen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to fly",
    "level": "A1",
    "related": [
      "Flugzeug (airplane)",
      "Flughafen (airport)",
      "Reise (trip)"
    ],
    "exampleSentences": [
      {
        "de": "Wir fliegen nächste Woche (AKK) nach Spanien (DAT).",
        "en": "We are flying to Spain next week."
      },
      {
        "de": "Er fliegt zum ersten Mal (DAT).",
        "en": "He is flying for the first time."
      }
    ],
    "practiceQuestion": {
      "de": "Fliegst du gerne?",
      "en": "Do you like to fly?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "geflogen"
    }
  },
  {
    "german": "ankommen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to arrive",
    "level": "A2",
    "related": [
      "abfahren (to depart)",
      "Reise (trip)",
      "Bahnhof (train station)"
    ],
    "exampleSentences": [
      {
        "de": "Der Zug kommt um sechs Uhr (AKK) an.",
        "en": "The train arrives at six o'clock."
      },
      {
        "de": "Wir sind gut angekommen.",
        "en": "We arrived well."
      }
    ],
    "practiceQuestion": {
      "de": "Wann kommst du zu Hause (DAT) an?",
      "en": "When do you arrive home?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "angekommen"
    }
  },
  {
    "german": "das Gepäck",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "luggage",
    "level": "A2",
    "related": [
      "Koffer (suitcase)",
      "Reise (trip)",
      "Flughafen (airport)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Gepäck ist noch nicht angekommen.",
        "en": "My luggage hasn't arrived yet."
      },
      {
        "de": "Wir haben viel Gepäck (AKK) dabei.",
        "en": "We have a lot of luggage with us."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Gepäck (AKK) hast du dabei?",
      "en": "How much luggage do you have with you?"
    }
  },
  {
    "german": "die Straße",
    "wordType": "noun",
    "article": "die",
    "plural": "die Straßen",
    "english": "street / road",
    "level": "A1",
    "related": [
      "Verkehr (traffic)",
      "Auto (car)",
      "Stadt (city)"
    ],
    "exampleSentences": [
      {
        "de": "Die Straße ist sehr lang.",
        "en": "The street is very long."
      },
      {
        "de": "Pass auf, wenn du die Straße (AKK) überquerst.",
        "en": "Be careful when you cross the street."
      }
    ],
    "practiceQuestion": {
      "de": "In welcher Straße (DAT) wohnst du?",
      "en": "On which street do you live?"
    }
  },
  {
    "german": "der Verkehr",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "traffic",
    "level": "A2",
    "related": [
      "Straße (street)",
      "Auto (car)",
      "Stau (traffic jam)"
    ],
    "exampleSentences": [
      {
        "de": "Der Verkehr ist heute sehr stark.",
        "en": "The traffic is very heavy today."
      },
      {
        "de": "Wegen des Verkehrs komme ich zu spät.",
        "en": "Because of the traffic I will be late."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist der Verkehr auf deinem Weg (DAT) zur Arbeit (DAT)?",
      "en": "How is the traffic on your way to work?"
    }
  },
  {
    "german": "das Wetter",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "weather",
    "level": "A1",
    "related": [
      "Sonne (sun)",
      "Regen (rain)",
      "warm (warm)"
    ],
    "exampleSentences": [
      {
        "de": "Wie ist das Wetter heute?",
        "en": "How is the weather today?"
      },
      {
        "de": "Das Wetter ist sehr schön.",
        "en": "The weather is very nice."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist das Wetter heute bei dir (DAT)?",
      "en": "How is the weather at your place today?"
    }
  },
  {
    "german": "die Sonne",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "sun",
    "level": "A1",
    "related": [
      "Wetter (weather)",
      "warm (warm)",
      "Himmel (sky)"
    ],
    "exampleSentences": [
      {
        "de": "Die Sonne scheint heute hell.",
        "en": "The sun is shining brightly today."
      },
      {
        "de": "Ich sitze gerne in der Sonne (DAT).",
        "en": "I like to sit in the sun."
      }
    ],
    "practiceQuestion": {
      "de": "Scheint die Sonne heute bei dir (DAT)?",
      "en": "Is the sun shining at your place today?"
    }
  },
  {
    "german": "der Regen",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "rain",
    "level": "A1",
    "related": [
      "Wetter (weather)",
      "Wolke (cloud)",
      "nass (wet)"
    ],
    "exampleSentences": [
      {
        "de": "Der Regen fällt den ganzen Tag (AKK).",
        "en": "The rain is falling all day."
      },
      {
        "de": "Ich mag den Regen (AKK) nicht so gern.",
        "en": "I don't like the rain so much."
      }
    ],
    "practiceQuestion": {
      "de": "Magst du Regen (AKK)?",
      "en": "Do you like rain?"
    }
  },
  {
    "german": "der Schnee",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "snow",
    "level": "A1",
    "related": [
      "Winter (winter)",
      "kalt (cold)",
      "Regen (rain)"
    ],
    "exampleSentences": [
      {
        "de": "Im Winter (DAT) liegt viel Schnee.",
        "en": "There is a lot of snow in winter."
      },
      {
        "de": "Die Kinder spielen im Schnee (DAT).",
        "en": "The children play in the snow."
      }
    ],
    "practiceQuestion": {
      "de": "Spielst du gerne im Schnee (DAT)?",
      "en": "Do you like to play in the snow?"
    }
  },
  {
    "german": "der Wind",
    "wordType": "noun",
    "article": "der",
    "plural": "die Winde",
    "english": "wind",
    "level": "A1",
    "related": [
      "Wetter (weather)",
      "Sturm (storm)",
      "kalt (cold)"
    ],
    "exampleSentences": [
      {
        "de": "Der Wind ist heute sehr stark.",
        "en": "The wind is very strong today."
      },
      {
        "de": "Bei starkem Wind (DAT) bleiben wir zu Hause (DAT).",
        "en": "In strong wind we stay home."
      }
    ],
    "practiceQuestion": {
      "de": "Ist es heute windig?",
      "en": "Is it windy today?"
    }
  },
  {
    "german": "die Wolke",
    "wordType": "noun",
    "article": "die",
    "plural": "die Wolken",
    "english": "cloud",
    "level": "A2",
    "related": [
      "Himmel (sky)",
      "Regen (rain)",
      "Sonne (sun)"
    ],
    "exampleSentences": [
      {
        "de": "Der Himmel ist voller Wolken.",
        "en": "The sky is full of clouds."
      },
      {
        "de": "Eine dunkle Wolke zieht heran.",
        "en": "A dark cloud is approaching."
      }
    ],
    "practiceQuestion": {
      "de": "Wie sieht der Himmel heute aus?",
      "en": "What does the sky look like today?"
    }
  },
  {
    "german": "der Himmel",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "sky",
    "level": "A2",
    "related": [
      "Wolke (cloud)",
      "Sonne (sun)",
      "blau (blue)"
    ],
    "exampleSentences": [
      {
        "de": "Der Himmel ist heute blau und klar.",
        "en": "The sky is blue and clear today."
      },
      {
        "de": "Die Sterne leuchten am Himmel (DAT).",
        "en": "The stars shine in the sky."
      }
    ],
    "practiceQuestion": {
      "de": "Wie sieht der Himmel heute Nacht aus?",
      "en": "What does the sky look like tonight?"
    }
  },
  {
    "german": "warm",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "warm",
    "level": "A1",
    "related": [
      "kalt (cold)",
      "heiß (hot)",
      "Wetter (weather)"
    ],
    "exampleSentences": [
      {
        "de": "Heute ist es warm draußen.",
        "en": "It is warm outside today."
      },
      {
        "de": "Ich trinke gerne warme Milch (AKK).",
        "en": "I like to drink warm milk."
      }
    ],
    "practiceQuestion": {
      "de": "Ist es heute warm oder kalt?",
      "en": "Is it warm or cold today?"
    }
  },
  {
    "german": "kalt",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "cold",
    "level": "A1",
    "related": [
      "warm (warm)",
      "Schnee (snow)",
      "Winter (winter)"
    ],
    "exampleSentences": [
      {
        "de": "Im Winter (DAT) ist es sehr kalt.",
        "en": "It is very cold in winter."
      },
      {
        "de": "Mir (DAT) ist kalt, gib mir (DAT) bitte eine Jacke (AKK).",
        "en": "I am cold, please give me a jacket."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dir (DAT) kalt?",
      "en": "Are you cold?"
    }
  },
  {
    "german": "heiß",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "hot",
    "level": "A1",
    "related": [
      "warm (warm)",
      "kalt (cold)",
      "Sommer (summer)"
    ],
    "exampleSentences": [
      {
        "de": "Im Sommer (DAT) ist es oft sehr heiß.",
        "en": "It is often very hot in summer."
      },
      {
        "de": "Der Kaffee ist noch zu heiß.",
        "en": "The coffee is still too hot."
      }
    ],
    "practiceQuestion": {
      "de": "Wie heiß ist es heute?",
      "en": "How hot is it today?"
    }
  },
  {
    "german": "der Baum",
    "wordType": "noun",
    "article": "der",
    "plural": "die Bäume",
    "english": "tree",
    "level": "A1",
    "related": [
      "Wald (forest)",
      "Blume (flower)",
      "Gras (grass)"
    ],
    "exampleSentences": [
      {
        "de": "Der Baum ist sehr hoch.",
        "en": "The tree is very tall."
      },
      {
        "de": "Im Garten (DAT) stehen zwei Bäume.",
        "en": "There are two trees in the garden."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Bäume stehen in deinem Garten (DAT)?",
      "en": "How many trees are in your garden?"
    }
  },
  {
    "german": "die Blume",
    "wordType": "noun",
    "article": "die",
    "plural": "die Blumen",
    "english": "flower",
    "level": "A1",
    "related": [
      "Garten (garden)",
      "Baum (tree)",
      "schön (beautiful)"
    ],
    "exampleSentences": [
      {
        "de": "Er kauft seiner Frau (DAT) Blumen (AKK).",
        "en": "He buys flowers for his wife."
      },
      {
        "de": "Die Blumen im Garten (DAT) sind bunt.",
        "en": "The flowers in the garden are colorful."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Blumen (AKK) magst du am liebsten?",
      "en": "Which flowers do you like the most?"
    }
  },
  {
    "german": "der Wald",
    "wordType": "noun",
    "article": "der",
    "plural": "die Wälder",
    "english": "forest",
    "level": "A1",
    "related": [
      "Baum (tree)",
      "Natur (nature)",
      "Tier (animal)"
    ],
    "exampleSentences": [
      {
        "de": "Wir wandern durch den Wald (AKK).",
        "en": "We hike through the forest."
      },
      {
        "de": "Im Wald (DAT) leben viele Tiere.",
        "en": "Many animals live in the forest."
      }
    ],
    "practiceQuestion": {
      "de": "Gehst du gerne im Wald (DAT) spazieren?",
      "en": "Do you like to walk in the forest?"
    }
  },
  {
    "german": "der Berg",
    "wordType": "noun",
    "article": "der",
    "plural": "die Berge",
    "english": "mountain",
    "level": "A1",
    "related": [
      "Wald (forest)",
      "wandern (to hike)",
      "hoch (high)"
    ],
    "exampleSentences": [
      {
        "de": "Der Berg ist sehr hoch.",
        "en": "The mountain is very high."
      },
      {
        "de": "Im Urlaub (DAT) wandern wir in den Bergen (DAT).",
        "en": "On vacation we hike in the mountains."
      }
    ],
    "practiceQuestion": {
      "de": "Wanderst du gerne in den Bergen (DAT)?",
      "en": "Do you like to hike in the mountains?"
    }
  },
  {
    "german": "der See",
    "wordType": "noun",
    "article": "der",
    "plural": "die Seen",
    "english": "lake",
    "level": "A2",
    "related": [
      "Meer (sea)",
      "Fluss (river)",
      "Wasser (water)"
    ],
    "exampleSentences": [
      {
        "de": "Wir schwimmen im See (DAT).",
        "en": "We swim in the lake."
      },
      {
        "de": "Der See ist sehr klar.",
        "en": "The lake is very clear."
      }
    ],
    "practiceQuestion": {
      "de": "Gibt es einen See (AKK) in deiner Nähe (DAT)?",
      "en": "Is there a lake near you?"
    }
  },
  {
    "german": "das Meer",
    "wordType": "noun",
    "article": "das",
    "plural": "die Meere",
    "english": "sea",
    "level": "A1",
    "related": [
      "See (lake)",
      "Strand (beach)",
      "Fisch (fish)"
    ],
    "exampleSentences": [
      {
        "de": "Im Urlaub (DAT) fahren wir ans Meer (AKK).",
        "en": "On vacation we go to the sea."
      },
      {
        "de": "Das Meer ist heute ruhig.",
        "en": "The sea is calm today."
      }
    ],
    "practiceQuestion": {
      "de": "Fährst du gerne ans Meer (AKK)?",
      "en": "Do you like going to the sea?"
    }
  },
  {
    "german": "der Fluss",
    "wordType": "noun",
    "article": "der",
    "plural": "die Flüsse",
    "english": "river",
    "level": "A2",
    "related": [
      "See (lake)",
      "Meer (sea)",
      "Wasser (water)"
    ],
    "exampleSentences": [
      {
        "de": "Der Fluss fließt durch die Stadt (AKK).",
        "en": "The river flows through the city."
      },
      {
        "de": "Wir sitzen am Ufer (DAT) des Flusses.",
        "en": "We sit on the bank of the river."
      }
    ],
    "practiceQuestion": {
      "de": "Gibt es einen Fluss (AKK) in deiner Stadt (DAT)?",
      "en": "Is there a river in your city?"
    }
  },
  {
    "german": "das Gras",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "grass",
    "level": "A2",
    "related": [
      "Baum (tree)",
      "Garten (garden)",
      "grün (green)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder spielen auf dem Gras (DAT).",
        "en": "The children play on the grass."
      },
      {
        "de": "Das Gras ist noch nass vom Regen (DAT).",
        "en": "The grass is still wet from the rain."
      }
    ],
    "practiceQuestion": {
      "de": "Ist das Gras im Garten (DAT) grün?",
      "en": "Is the grass in the garden green?"
    }
  },
  {
    "german": "der Stein",
    "wordType": "noun",
    "article": "der",
    "plural": "die Steine",
    "english": "stone",
    "level": "A2",
    "related": [
      "Berg (mountain)",
      "Wand (wall)",
      "schwer (heavy)"
    ],
    "exampleSentences": [
      {
        "de": "Das Haus ist aus Stein (DAT) gebaut.",
        "en": "The house is built of stone."
      },
      {
        "de": "Er wirft einen Stein (AKK) ins Wasser (AKK).",
        "en": "He throws a stone into the water."
      }
    ],
    "practiceQuestion": {
      "de": "Woraus ist dein Haus gebaut?",
      "en": "What is your house built of?"
    }
  },
  {
    "german": "die Luft",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "air",
    "level": "A2",
    "related": [
      "atmen (to breathe)",
      "Wind (wind)",
      "Himmel (sky)"
    ],
    "exampleSentences": [
      {
        "de": "Die Luft hier ist frisch und sauber.",
        "en": "The air here is fresh and clean."
      },
      {
        "de": "Wir brauchen frische Luft (AKK).",
        "en": "We need fresh air."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist die Luft in deiner Stadt (DAT)?",
      "en": "How is the air in your city?"
    }
  },
  {
    "german": "der Hund",
    "wordType": "noun",
    "article": "der",
    "plural": "die Hunde",
    "english": "dog",
    "level": "A1",
    "related": [
      "Katze (cat)",
      "Tier (animal)",
      "bellen (to bark)"
    ],
    "exampleSentences": [
      {
        "de": "Unser Hund heißt Bello.",
        "en": "Our dog is called Bello."
      },
      {
        "de": "Der Hund bellt laut.",
        "en": "The dog barks loudly."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du einen Hund (AKK)?",
      "en": "Do you have a dog?"
    }
  },
  {
    "german": "die Katze",
    "wordType": "noun",
    "article": "die",
    "plural": "die Katzen",
    "english": "cat",
    "level": "A1",
    "related": [
      "Hund (dog)",
      "Tier (animal)",
      "Maus (mouse)"
    ],
    "exampleSentences": [
      {
        "de": "Die Katze schläft auf dem Sofa (DAT).",
        "en": "The cat sleeps on the sofa."
      },
      {
        "de": "Meine Katze mag Milch (AKK).",
        "en": "My cat likes milk."
      }
    ],
    "practiceQuestion": {
      "de": "Magst du Katzen (AKK)?",
      "en": "Do you like cats?"
    }
  },
  {
    "german": "der Vogel",
    "wordType": "noun",
    "article": "der",
    "plural": "die Vögel",
    "english": "bird",
    "level": "A1",
    "related": [
      "fliegen (to fly)",
      "Baum (tree)",
      "Tier (animal)"
    ],
    "exampleSentences": [
      {
        "de": "Der Vogel singt im Baum (DAT).",
        "en": "The bird sings in the tree."
      },
      {
        "de": "Viele Vögel fliegen im Herbst (DAT) weg.",
        "en": "Many birds fly away in autumn."
      }
    ],
    "practiceQuestion": {
      "de": "Hörst du die Vögel (AKK) singen?",
      "en": "Do you hear the birds singing?"
    }
  },
  {
    "german": "das Pferd",
    "wordType": "noun",
    "article": "das",
    "plural": "die Pferde",
    "english": "horse",
    "level": "A1",
    "related": [
      "reiten (to ride)",
      "Bauernhof (farm)",
      "Tier (animal)"
    ],
    "exampleSentences": [
      {
        "de": "Sie reitet jeden Tag (AKK) auf ihrem Pferd (DAT).",
        "en": "She rides her horse every day."
      },
      {
        "de": "Das Pferd läuft schnell.",
        "en": "The horse runs fast."
      }
    ],
    "practiceQuestion": {
      "de": "Kannst du reiten?",
      "en": "Can you ride a horse?"
    }
  },
  {
    "german": "die Kuh",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kühe",
    "english": "cow",
    "level": "A1",
    "related": [
      "Milch (milk)",
      "Bauernhof (farm)",
      "Tier (animal)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kuh gibt frische Milch (AKK).",
        "en": "The cow gives fresh milk."
      },
      {
        "de": "Auf dem Bauernhof (DAT) gibt es viele Kühe (AKK).",
        "en": "There are many cows on the farm."
      }
    ],
    "practiceQuestion": {
      "de": "Warst du schon einmal auf einem Bauernhof (DAT)?",
      "en": "Have you ever been to a farm?"
    }
  },
  {
    "german": "das Schwein",
    "wordType": "noun",
    "article": "das",
    "plural": "die Schweine",
    "english": "pig",
    "level": "A1",
    "related": [
      "Bauernhof (farm)",
      "Fleisch (meat)",
      "Tier (animal)"
    ],
    "exampleSentences": [
      {
        "de": "Das Schwein liegt im Schlamm (DAT).",
        "en": "The pig lies in the mud."
      },
      {
        "de": "Auf dem Bauernhof (DAT) gibt es Schweine (AKK).",
        "en": "There are pigs on the farm."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Tiere (AKK) gibt es auf einem Bauernhof (DAT)?",
      "en": "Which animals are there on a farm?"
    }
  },
  {
    "german": "die Maus",
    "wordType": "noun",
    "article": "die",
    "plural": "die Mäuse",
    "english": "mouse (animal / computer)",
    "level": "A1",
    "related": [
      "Katze (cat)",
      "klein (small)",
      "Tier (animal)"
    ],
    "exampleSentences": [
      {
        "de": "Die Katze jagt die Maus (AKK).",
        "en": "The cat chases the mouse."
      },
      {
        "de": "Eine kleine Maus läuft über den Boden (AKK).",
        "en": "A small mouse runs across the floor."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du Angst (AKK) vor Mäusen (DAT)?",
      "en": "Are you afraid of mice?"
    }
  },
  {
    "german": "der Löwe",
    "wordType": "noun",
    "article": "der",
    "plural": "die Löwen",
    "english": "lion",
    "level": "A2",
    "related": [
      "Elefant (elephant)",
      "Zoo (zoo)",
      "Tier (animal)"
    ],
    "exampleSentences": [
      {
        "de": "Der Löwe ist der König der Tiere.",
        "en": "The lion is the king of animals."
      },
      {
        "de": "Im Zoo (DAT) sehen wir einen Löwen (AKK).",
        "en": "At the zoo we see a lion."
      }
    ],
    "practiceQuestion": {
      "de": "Welches Tier (AKK) siehst du am liebsten im Zoo (DAT)?",
      "en": "Which animal do you like to see most at the zoo?"
    }
  },
  {
    "german": "der Elefant",
    "wordType": "noun",
    "article": "der",
    "plural": "die Elefanten",
    "english": "elephant",
    "level": "A2",
    "related": [
      "Löwe (lion)",
      "groß (big)",
      "Zoo (zoo)"
    ],
    "exampleSentences": [
      {
        "de": "Der Elefant ist sehr groß.",
        "en": "The elephant is very big."
      },
      {
        "de": "Die Kinder lieben den Elefanten (AKK) im Zoo (DAT).",
        "en": "The children love the elephant at the zoo."
      }
    ],
    "practiceQuestion": {
      "de": "Warst du schon einmal in der Nähe von einem Elefanten (DAT)?",
      "en": "Have you ever been near an elephant?"
    }
  },
  {
    "german": "der Bär",
    "wordType": "noun",
    "article": "der",
    "plural": "die Bären",
    "english": "bear",
    "level": "A2",
    "related": [
      "Wald (forest)",
      "Tier (animal)",
      "groß (big)"
    ],
    "exampleSentences": [
      {
        "de": "Der Bär lebt im Wald (DAT).",
        "en": "The bear lives in the forest."
      },
      {
        "de": "Im Zoo (DAT) gibt es einen braunen Bären (AKK).",
        "en": "At the zoo there is a brown bear."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du schon einmal einen Bären (AKK) gesehen?",
      "en": "Have you ever seen a bear?"
    }
  },
  {
    "german": "der Hase",
    "wordType": "noun",
    "article": "der",
    "plural": "die Hasen",
    "english": "rabbit / hare",
    "level": "A2",
    "related": [
      "Tier (animal)",
      "Garten (garden)",
      "schnell (fast)"
    ],
    "exampleSentences": [
      {
        "de": "Der Hase läuft schnell über die Wiese (AKK).",
        "en": "The rabbit runs fast across the meadow."
      },
      {
        "de": "Im Garten (DAT) lebt ein kleiner Hase.",
        "en": "A small rabbit lives in the garden."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du schon einmal einen Hasen (AKK) gesehen?",
      "en": "Have you ever seen a rabbit?"
    }
  },
  {
    "german": "das Schaf",
    "wordType": "noun",
    "article": "das",
    "plural": "die Schafe",
    "english": "sheep",
    "level": "A2",
    "related": [
      "Bauernhof (farm)",
      "Tier (animal)",
      "Wolle (wool)"
    ],
    "exampleSentences": [
      {
        "de": "Die Schafe fressen Gras (AKK) auf der Wiese (DAT).",
        "en": "The sheep eat grass in the meadow."
      },
      {
        "de": "Wir sehen viele Schafe (AKK) auf dem Berg (DAT).",
        "en": "We see many sheep on the mountain."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) fressen Schafe?",
      "en": "What do sheep eat?"
    }
  },
  {
    "german": "rot",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "red",
    "level": "A1",
    "related": [
      "blau (blue)",
      "grün (green)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Der Apfel ist rot.",
        "en": "The apple is red."
      },
      {
        "de": "Sie trägt ein rotes Kleid (AKK).",
        "en": "She is wearing a red dress."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat der Apfel?",
      "en": "What color is the apple?"
    }
  },
  {
    "german": "blau",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "blue",
    "level": "A1",
    "related": [
      "rot (red)",
      "Himmel (sky)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Der Himmel ist blau.",
        "en": "The sky is blue."
      },
      {
        "de": "Er hat blaue Augen (AKK).",
        "en": "He has blue eyes."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat der Himmel heute?",
      "en": "What color is the sky today?"
    }
  },
  {
    "german": "grün",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "green",
    "level": "A1",
    "related": [
      "Gras (grass)",
      "Baum (tree)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Das Gras ist grün.",
        "en": "The grass is green."
      },
      {
        "de": "Ich mag die grüne Jacke (AKK).",
        "en": "I like the green jacket."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat das Gras?",
      "en": "What color is the grass?"
    }
  },
  {
    "german": "gelb",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "yellow",
    "level": "A1",
    "related": [
      "Banane (banana)",
      "Sonne (sun)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Die Banane ist gelb.",
        "en": "The banana is yellow."
      },
      {
        "de": "Sie trägt ein gelbes T-Shirt (AKK).",
        "en": "She is wearing a yellow T-shirt."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat die Banane?",
      "en": "What color is the banana?"
    }
  },
  {
    "german": "schwarz",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "black",
    "level": "A1",
    "related": [
      "weiß (white)",
      "Nacht (night)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Die Katze ist schwarz.",
        "en": "The cat is black."
      },
      {
        "de": "Er trägt einen schwarzen Anzug (AKK).",
        "en": "He is wearing a black suit."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat deine Katze?",
      "en": "What color is your cat?"
    }
  },
  {
    "german": "weiß",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "white",
    "level": "A1",
    "related": [
      "schwarz (black)",
      "Schnee (snow)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Der Schnee ist weiß.",
        "en": "The snow is white."
      },
      {
        "de": "Sie trägt ein weißes Hemd (AKK).",
        "en": "She is wearing a white shirt."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat der Schnee?",
      "en": "What color is the snow?"
    }
  },
  {
    "german": "braun",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "brown",
    "level": "A1",
    "related": [
      "Haar (hair)",
      "Bär (bear)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Sie hat braune Haare (AKK).",
        "en": "She has brown hair."
      },
      {
        "de": "Der Tisch ist braun.",
        "en": "The table is brown."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat dein Haar?",
      "en": "What color is your hair?"
    }
  },
  {
    "german": "grau",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "gray",
    "level": "A1",
    "related": [
      "schwarz (black)",
      "weiß (white)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Der Himmel ist heute grau.",
        "en": "The sky is gray today."
      },
      {
        "de": "Er trägt eine graue Hose (AKK).",
        "en": "He is wearing gray pants."
      }
    ],
    "practiceQuestion": {
      "de": "Wie sieht der Himmel heute aus?",
      "en": "What does the sky look like today?"
    }
  },
  {
    "german": "orange",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "orange (color)",
    "level": "A1",
    "related": [
      "Orange (orange fruit)",
      "gelb (yellow)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Die Blätter sind im Herbst (DAT) orange.",
        "en": "The leaves are orange in autumn."
      },
      {
        "de": "Sein Auto ist orange.",
        "en": "His car is orange."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) haben die Blätter im Herbst (DAT)?",
      "en": "What color are the leaves in autumn?"
    }
  },
  {
    "german": "rosa",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "pink",
    "level": "A1",
    "related": [
      "rot (red)",
      "weiß (white)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Das Kleid ist rosa.",
        "en": "The dress is pink."
      },
      {
        "de": "Meine Tochter mag die Farbe rosa (AKK).",
        "en": "My daughter likes the color pink."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) magst du, rosa oder blau?",
      "en": "Which color do you like, pink or blue?"
    }
  },
  {
    "german": "lila",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "purple",
    "level": "A2",
    "related": [
      "blau (blue)",
      "rot (red)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Die Blume ist lila.",
        "en": "The flower is purple."
      },
      {
        "de": "Sie trägt einen lila Schal (AKK).",
        "en": "She is wearing a purple scarf."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Farbe (AKK) hat diese Blume?",
      "en": "What color is this flower?"
    }
  },
  {
    "german": "bunt",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "colorful",
    "level": "A2",
    "related": [
      "Farbe (color)",
      "schön (beautiful)",
      "Blume (flower)"
    ],
    "exampleSentences": [
      {
        "de": "Der Garten ist sehr bunt im Frühling (DAT).",
        "en": "The garden is very colorful in spring."
      },
      {
        "de": "Sie trägt ein buntes Kleid (AKK).",
        "en": "She is wearing a colorful dress."
      }
    ],
    "practiceQuestion": {
      "de": "Magst du bunte Kleidung (AKK)?",
      "en": "Do you like colorful clothing?"
    }
  },
  {
    "german": "glücklich",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "happy",
    "level": "A1",
    "related": [
      "traurig (sad)",
      "froh (glad)",
      "Freude (joy)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin heute sehr glücklich.",
        "en": "I am very happy today."
      },
      {
        "de": "Die Kinder sind glücklich im Garten (DAT).",
        "en": "The children are happy in the garden."
      }
    ],
    "practiceQuestion": {
      "de": "Was macht dich (AKK) glücklich?",
      "en": "What makes you happy?"
    }
  },
  {
    "german": "traurig",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "sad",
    "level": "A1",
    "related": [
      "glücklich (happy)",
      "weinen (to cry)",
      "Trauer (sadness)"
    ],
    "exampleSentences": [
      {
        "de": "Sie ist traurig, weil ihr Freund weggezogen ist.",
        "en": "She is sad because her friend moved away."
      },
      {
        "de": "Warum bist du so traurig?",
        "en": "Why are you so sad?"
      }
    ],
    "practiceQuestion": {
      "de": "Warum bist du manchmal traurig?",
      "en": "Why are you sometimes sad?"
    }
  },
  {
    "german": "wütend",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "angry",
    "level": "A2",
    "related": [
      "ärgerlich (annoyed)",
      "traurig (sad)",
      "Ärger (anger)"
    ],
    "exampleSentences": [
      {
        "de": "Er ist wütend, weil der Bus zu spät kommt.",
        "en": "He is angry because the bus is late."
      },
      {
        "de": "Sei nicht wütend auf mich (AKK).",
        "en": "Don't be angry at me."
      }
    ],
    "practiceQuestion": {
      "de": "Wann bist du zuletzt wütend gewesen?",
      "en": "When were you last angry?"
    }
  },
  {
    "german": "müde",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "tired",
    "level": "A1",
    "related": [
      "schlafen (to sleep)",
      "wach (awake)",
      "Nacht (night)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin heute sehr müde.",
        "en": "I am very tired today."
      },
      {
        "de": "Nach der Arbeit (DAT) sind wir immer müde.",
        "en": "After work we are always tired."
      }
    ],
    "practiceQuestion": {
      "de": "Bist du oft müde nach der Arbeit (DAT)?",
      "en": "Are you often tired after work?"
    }
  },
  {
    "german": "froh",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "glad",
    "level": "A2",
    "related": [
      "glücklich (happy)",
      "dankbar (grateful)",
      "zufrieden (content)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin froh, dass du gekommen bist.",
        "en": "I am glad that you came."
      },
      {
        "de": "Wir sind froh über das gute Wetter (AKK).",
        "en": "We are glad about the good weather."
      }
    ],
    "practiceQuestion": {
      "de": "Worüber bist du froh?",
      "en": "What are you glad about?"
    }
  },
  {
    "german": "ängstlich",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "anxious / fearful",
    "level": "B1",
    "related": [
      "Angst (fear)",
      "nervös (nervous)",
      "mutig (brave)"
    ],
    "exampleSentences": [
      {
        "de": "Das Kind ist ängstlich im Dunkeln (DAT).",
        "en": "The child is anxious in the dark."
      },
      {
        "de": "Sie schaut ängstlich aus dem Fenster (DAT).",
        "en": "She looks out the window anxiously."
      }
    ],
    "practiceQuestion": {
      "de": "Wovor hast du manchmal Angst (AKK)?",
      "en": "What are you sometimes afraid of?"
    }
  },
  {
    "german": "überrascht",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "surprised",
    "level": "A2",
    "related": [
      "Überraschung (surprise)",
      "erstaunt (amazed)",
      "glücklich (happy)"
    ],
    "exampleSentences": [
      {
        "de": "Ich war sehr überrascht über das Geschenk (AKK).",
        "en": "I was very surprised by the gift."
      },
      {
        "de": "Sie schaut überrascht auf die Uhr (AKK).",
        "en": "She looks at the clock, surprised."
      }
    ],
    "practiceQuestion": {
      "de": "Wann warst du zuletzt überrascht?",
      "en": "When were you last surprised?"
    }
  },
  {
    "german": "nervös",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "nervous",
    "level": "A2",
    "related": [
      "ängstlich (anxious)",
      "Prüfung (exam)",
      "ruhig (calm)"
    ],
    "exampleSentences": [
      {
        "de": "Vor der Prüfung (DAT) bin ich immer nervös.",
        "en": "Before the exam I am always nervous."
      },
      {
        "de": "Er wird nervös, wenn er vor Leuten (DAT) spricht.",
        "en": "He gets nervous when he speaks in front of people."
      }
    ],
    "practiceQuestion": {
      "de": "Bist du vor Prüfungen (DAT) nervös?",
      "en": "Are you nervous before exams?"
    }
  },
  {
    "german": "verliebt",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "in love",
    "level": "B1",
    "related": [
      "Liebe (love)",
      "lieben (to love)",
      "glücklich (happy)"
    ],
    "exampleSentences": [
      {
        "de": "Er ist total verliebt in sie (AKK).",
        "en": "He is totally in love with her."
      },
      {
        "de": "Seit einem Monat (DAT) sind sie verliebt.",
        "en": "They have been in love for a month."
      }
    ],
    "practiceQuestion": {
      "de": "Warst du schon einmal verliebt?",
      "en": "Have you ever been in love?"
    }
  },
  {
    "german": "zufrieden",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "content / satisfied",
    "level": "A2",
    "related": [
      "glücklich (happy)",
      "froh (glad)",
      "Zufriedenheit (contentment)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin mit meiner Arbeit (DAT) zufrieden.",
        "en": "I am content with my work."
      },
      {
        "de": "Der Chef ist zufrieden mit dem Ergebnis (DAT).",
        "en": "The boss is satisfied with the result."
      }
    ],
    "practiceQuestion": {
      "de": "Bist du mit deinem Leben (DAT) zufrieden?",
      "en": "Are you content with your life?"
    }
  },
  {
    "german": "gelangweilt",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "bored",
    "level": "B1",
    "related": [
      "langweilig (boring)",
      "müde (tired)",
      "interessant (interesting)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder sind gelangweilt im Auto (DAT).",
        "en": "The children are bored in the car."
      },
      {
        "de": "Ich bin gelangweilt, weil nichts passiert.",
        "en": "I am bored because nothing is happening."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du, wenn du gelangweilt bist?",
      "en": "What do you do when you are bored?"
    }
  },
  {
    "german": "aufgeregt",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "excited",
    "level": "A2",
    "related": [
      "nervös (nervous)",
      "glücklich (happy)",
      "Aufregung (excitement)"
    ],
    "exampleSentences": [
      {
        "de": "Vor dem Urlaub (DAT) bin ich immer aufgeregt.",
        "en": "Before vacation I am always excited."
      },
      {
        "de": "Die Kinder sind aufgeregt wegen des Festes.",
        "en": "The children are excited about the celebration."
      }
    ],
    "practiceQuestion": {
      "de": "Worauf freust du dich (AKK) und bist aufgeregt?",
      "en": "What are you looking forward to and excited about?"
    }
  },
  {
    "german": "lesen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to read",
    "level": "A1",
    "related": [
      "Buch (book)",
      "schreiben (to write)",
      "Zeitung (newspaper)"
    ],
    "exampleSentences": [
      {
        "de": "Ich lese jeden Abend (AKK) ein Buch (AKK).",
        "en": "I read a book every evening."
      },
      {
        "de": "Liest du gerne Zeitung (AKK)?",
        "en": "Do you like to read the newspaper?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) liest du gerade?",
      "en": "What are you reading right now?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gelesen"
    }
  },
  {
    "german": "schreiben",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to write",
    "level": "A1",
    "related": [
      "lesen (to read)",
      "Brief (letter)",
      "Stift (pen)"
    ],
    "exampleSentences": [
      {
        "de": "Ich schreibe einen Brief (AKK) an meine Freundin (AKK).",
        "en": "I am writing a letter to my friend."
      },
      {
        "de": "Er schreibt jeden Tag (AKK) in sein Tagebuch (AKK).",
        "en": "He writes in his diary every day."
      }
    ],
    "practiceQuestion": {
      "de": "Schreibst du gerne Briefe (AKK) oder E-Mails (AKK)?",
      "en": "Do you like to write letters or emails?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geschrieben"
    }
  },
  {
    "german": "singen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to sing",
    "level": "A1",
    "related": [
      "Musik (music)",
      "Lied (song)",
      "tanzen (to dance)"
    ],
    "exampleSentences": [
      {
        "de": "Sie singt sehr schön.",
        "en": "She sings very beautifully."
      },
      {
        "de": "Wir singen zusammen ein Lied (AKK).",
        "en": "We sing a song together."
      }
    ],
    "practiceQuestion": {
      "de": "Singst du gerne?",
      "en": "Do you like to sing?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gesungen"
    }
  },
  {
    "german": "tanzen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to dance",
    "level": "A1",
    "related": [
      "singen (to sing)",
      "Musik (music)",
      "Party (party)"
    ],
    "exampleSentences": [
      {
        "de": "Wir tanzen auf der Hochzeit (DAT).",
        "en": "We dance at the wedding."
      },
      {
        "de": "Sie tanzt sehr gut.",
        "en": "She dances very well."
      }
    ],
    "practiceQuestion": {
      "de": "Tanzt du gerne?",
      "en": "Do you like to dance?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "getanzt"
    }
  },
  {
    "german": "malen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to paint / to draw",
    "level": "A1",
    "related": [
      "zeichnen (to draw)",
      "Bild (picture)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Das Kind malt ein Bild (AKK) von der Familie (DAT).",
        "en": "The child is painting a picture of the family."
      },
      {
        "de": "Ich male gern in meiner Freizeit (DAT).",
        "en": "I like to paint in my free time."
      }
    ],
    "practiceQuestion": {
      "de": "Malst du gerne in deiner Freizeit (DAT)?",
      "en": "Do you like to paint in your free time?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gemalt"
    }
  },
  {
    "german": "spielen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to play",
    "level": "A1",
    "related": [
      "Spiel (game)",
      "Hobby (hobby)",
      "Fußball (soccer)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder spielen im Park (DAT).",
        "en": "The children play in the park."
      },
      {
        "de": "Spielst du ein Instrument (AKK)?",
        "en": "Do you play an instrument?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) spielst du gerne in deiner Freizeit (DAT)?",
      "en": "What do you like to play in your free time?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gespielt"
    }
  },
  {
    "german": "schwimmen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to swim",
    "level": "A1",
    "related": [
      "Wasser (water)",
      "Meer (sea)",
      "Sport (sport)"
    ],
    "exampleSentences": [
      {
        "de": "Im Sommer (DAT) schwimme ich gerne im See (DAT).",
        "en": "In summer I like to swim in the lake."
      },
      {
        "de": "Kannst du gut schwimmen?",
        "en": "Can you swim well?"
      }
    ],
    "practiceQuestion": {
      "de": "Schwimmst du gerne?",
      "en": "Do you like to swim?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geschwommen"
    }
  },
  {
    "german": "wandern",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to hike",
    "level": "A2",
    "related": [
      "Berg (mountain)",
      "Wald (forest)",
      "Natur (nature)"
    ],
    "exampleSentences": [
      {
        "de": "Am Wochenende (DAT) wandern wir in den Bergen (DAT).",
        "en": "On the weekend we hike in the mountains."
      },
      {
        "de": "Wandern ist gut für die Gesundheit (AKK).",
        "en": "Hiking is good for your health."
      }
    ],
    "practiceQuestion": {
      "de": "Wanderst du gerne in der Natur (DAT)?",
      "en": "Do you like to hike in nature?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "gewandert"
    }
  },
  {
    "german": "fotografieren",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to photograph",
    "level": "A2",
    "related": [
      "Foto (photo)",
      "Kamera (camera)",
      "Hobby (hobby)"
    ],
    "exampleSentences": [
      {
        "de": "Sie fotografiert gerne die Natur (AKK).",
        "en": "She likes to photograph nature."
      },
      {
        "de": "Wir fotografieren die Berge (AKK).",
        "en": "We photograph the mountains."
      }
    ],
    "practiceQuestion": {
      "de": "Fotografierst du gerne im Urlaub (DAT)?",
      "en": "Do you like to take photos on vacation?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "fotografiert"
    }
  },
  {
    "german": "die Musik",
    "wordType": "noun",
    "article": "die",
    "plural": null,
    "english": "music",
    "level": "A1",
    "related": [
      "singen (to sing)",
      "Lied (song)",
      "hören (to listen)"
    ],
    "exampleSentences": [
      {
        "de": "Ich höre gerne Musik (AKK) beim Kochen (DAT).",
        "en": "I like to listen to music while cooking."
      },
      {
        "de": "Welche Musik (AKK) hörst du am liebsten?",
        "en": "Which music do you like to listen to the most?"
      }
    ],
    "practiceQuestion": {
      "de": "Welche Musik (AKK) hörst du gerne?",
      "en": "Which music do you like to listen to?"
    }
  },
  {
    "german": "der Film",
    "wordType": "noun",
    "article": "der",
    "plural": "die Filme",
    "english": "movie",
    "level": "A1",
    "related": [
      "Kino (cinema)",
      "sehen (to watch)",
      "Musik (music)"
    ],
    "exampleSentences": [
      {
        "de": "Wir schauen heute Abend einen Film (AKK).",
        "en": "We are watching a movie tonight."
      },
      {
        "de": "Der Film war sehr spannend.",
        "en": "The movie was very exciting."
      }
    ],
    "practiceQuestion": {
      "de": "Welchen Film (AKK) hast du zuletzt gesehen?",
      "en": "Which movie did you watch last?"
    }
  },
  {
    "german": "der Sport",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "sport",
    "level": "A1",
    "related": [
      "Fußball (soccer)",
      "schwimmen (to swim)",
      "Gesundheit (health)"
    ],
    "exampleSentences": [
      {
        "de": "Ich mache dreimal pro Woche Sport (AKK).",
        "en": "I do sports three times a week."
      },
      {
        "de": "Sport ist gut für den Körper (AKK).",
        "en": "Sport is good for the body."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft machst du Sport (AKK)?",
      "en": "How often do you exercise?"
    }
  },
  {
    "german": "der Fußball",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "soccer / football",
    "level": "A1",
    "related": [
      "Sport (sport)",
      "spielen (to play)",
      "Mannschaft (team)"
    ],
    "exampleSentences": [
      {
        "de": "Die Jungen spielen Fußball (AKK) im Park (DAT).",
        "en": "The boys play soccer in the park."
      },
      {
        "de": "Ich schaue gerne Fußball (AKK) im Fernsehen (DAT).",
        "en": "I like to watch soccer on TV."
      }
    ],
    "practiceQuestion": {
      "de": "Spielst du gerne Fußball (AKK)?",
      "en": "Do you like to play soccer?"
    }
  },
  {
    "german": "das Hobby",
    "wordType": "noun",
    "article": "das",
    "plural": "die Hobbys",
    "english": "hobby",
    "level": "A1",
    "related": [
      "Freizeit (free time)",
      "Sport (sport)",
      "lesen (to read)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Hobby ist Fotografieren.",
        "en": "My hobby is photography."
      },
      {
        "de": "Was ist dein Hobby?",
        "en": "What is your hobby?"
      }
    ],
    "practiceQuestion": {
      "de": "Was ist dein Hobby?",
      "en": "What is your hobby?"
    }
  },
  {
    "german": "reisen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to travel",
    "level": "A2",
    "related": [
      "Reise (trip)",
      "fliegen (to fly)",
      "Urlaub (vacation)"
    ],
    "exampleSentences": [
      {
        "de": "Ich reise gerne in andere Länder (AKK).",
        "en": "I like to travel to other countries."
      },
      {
        "de": "Wir reisen jedes Jahr (AKK) nach Italien (DAT).",
        "en": "We travel to Italy every year."
      }
    ],
    "practiceQuestion": {
      "de": "Reist du gerne?",
      "en": "Do you like to travel?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "gereist"
    }
  },
  {
    "german": "kaufen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to buy",
    "level": "A1",
    "related": [
      "verkaufen (to sell)",
      "Geschäft (store)",
      "Geld (money)"
    ],
    "exampleSentences": [
      {
        "de": "Ich kaufe Brot (AKK) beim Bäcker (DAT).",
        "en": "I buy bread at the bakery."
      },
      {
        "de": "Was (AKK) möchtest du kaufen?",
        "en": "What would you like to buy?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) kaufst du am Wochenende (DAT)?",
      "en": "What do you buy on the weekend?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gekauft"
    }
  },
  {
    "german": "verkaufen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to sell",
    "level": "A2",
    "related": [
      "kaufen (to buy)",
      "Geschäft (store)",
      "Preis (price)"
    ],
    "exampleSentences": [
      {
        "de": "Er verkauft sein altes Auto (AKK).",
        "en": "He is selling his old car."
      },
      {
        "de": "Der Laden verkauft frisches Obst (AKK).",
        "en": "The shop sells fresh fruit."
      }
    ],
    "practiceQuestion": {
      "de": "Möchtest du etwas (AKK) verkaufen?",
      "en": "Would you like to sell something?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "verkauft"
    }
  },
  {
    "german": "das Geld",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "money",
    "level": "A1",
    "related": [
      "bezahlen (to pay)",
      "Preis (price)",
      "Bank (bank)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe nicht genug Geld (AKK) dabei.",
        "en": "I don't have enough money with me."
      },
      {
        "de": "Sie spart Geld (AKK) für den Urlaub (AKK).",
        "en": "She saves money for the vacation."
      }
    ],
    "practiceQuestion": {
      "de": "Wofür sparst du dein Geld (AKK)?",
      "en": "What are you saving your money for?"
    }
  },
  {
    "german": "der Preis",
    "wordType": "noun",
    "article": "der",
    "plural": "die Preise",
    "english": "price",
    "level": "A1",
    "related": [
      "Geld (money)",
      "teuer (expensive)",
      "billig (cheap)"
    ],
    "exampleSentences": [
      {
        "de": "Der Preis für das Kleid (AKK) ist hoch.",
        "en": "The price for the dress is high."
      },
      {
        "de": "Wie ist der Preis für dieses Buch (AKK)?",
        "en": "What is the price for this book?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie hoch ist der Preis für die Fahrkarte (AKK)?",
      "en": "How high is the price for the ticket?"
    }
  },
  {
    "german": "teuer",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "expensive",
    "level": "A1",
    "related": [
      "billig (cheap)",
      "Preis (price)",
      "Geld (money)"
    ],
    "exampleSentences": [
      {
        "de": "Dieses Auto ist sehr teuer.",
        "en": "This car is very expensive."
      },
      {
        "de": "Das Restaurant ist mir (DAT) zu teuer.",
        "en": "The restaurant is too expensive for me."
      }
    ],
    "practiceQuestion": {
      "de": "Ist das Restaurant teuer?",
      "en": "Is the restaurant expensive?"
    }
  },
  {
    "german": "billig",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "cheap",
    "level": "A1",
    "related": [
      "teuer (expensive)",
      "Preis (price)",
      "günstig (affordable)"
    ],
    "exampleSentences": [
      {
        "de": "Die Schuhe waren sehr billig.",
        "en": "The shoes were very cheap."
      },
      {
        "de": "Ich suche ein billiges Hotel (AKK).",
        "en": "I am looking for a cheap hotel."
      }
    ],
    "practiceQuestion": {
      "de": "Suchst du ein billiges oder teures Hotel (AKK)?",
      "en": "Are you looking for a cheap or an expensive hotel?"
    }
  },
  {
    "german": "das Geschäft",
    "wordType": "noun",
    "article": "das",
    "plural": "die Geschäfte",
    "english": "store / shop",
    "level": "A1",
    "related": [
      "Markt (market)",
      "kaufen (to buy)",
      "Verkäufer (salesperson)"
    ],
    "exampleSentences": [
      {
        "de": "Das Geschäft öffnet um neun Uhr (AKK).",
        "en": "The store opens at nine o'clock."
      },
      {
        "de": "Ich gehe ins Geschäft (AKK), um Brot (AKK) zu kaufen.",
        "en": "I am going to the store to buy bread."
      }
    ],
    "practiceQuestion": {
      "de": "Wann öffnet das Geschäft in deiner Nähe (DAT)?",
      "en": "When does the store near you open?"
    }
  },
  {
    "german": "der Markt",
    "wordType": "noun",
    "article": "der",
    "plural": "die Märkte",
    "english": "market",
    "level": "A1",
    "related": [
      "Geschäft (store)",
      "Gemüse (vegetable)",
      "kaufen (to buy)"
    ],
    "exampleSentences": [
      {
        "de": "Samstags gehe ich auf den Markt (AKK).",
        "en": "On Saturdays I go to the market."
      },
      {
        "de": "Auf dem Markt (DAT) gibt es frisches Gemüse (AKK).",
        "en": "There are fresh vegetables at the market."
      }
    ],
    "practiceQuestion": {
      "de": "Gehst du gerne auf den Markt (AKK)?",
      "en": "Do you like to go to the market?"
    }
  },
  {
    "german": "die Kasse",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kassen",
    "english": "checkout / cash register",
    "level": "A2",
    "related": [
      "bezahlen (to pay)",
      "Geschäft (store)",
      "Geld (money)"
    ],
    "exampleSentences": [
      {
        "de": "An der Kasse (DAT) ist eine lange Schlange.",
        "en": "There is a long line at the checkout."
      },
      {
        "de": "Bitte bezahlen Sie an der Kasse (DAT).",
        "en": "Please pay at the checkout."
      }
    ],
    "practiceQuestion": {
      "de": "Wartest du oft lange an der Kasse (DAT)?",
      "en": "Do you often wait long at the checkout?"
    }
  },
  {
    "german": "bezahlen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to pay",
    "level": "A1",
    "related": [
      "Geld (money)",
      "Kasse (checkout)",
      "Preis (price)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bezahle mit Kreditkarte (DAT).",
        "en": "I pay with a credit card."
      },
      {
        "de": "Kann ich bar bezahlen?",
        "en": "Can I pay in cash?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie bezahlst du meistens, bar oder mit Karte (DAT)?",
      "en": "How do you usually pay, cash or by card?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "bezahlt"
    }
  },
  {
    "german": "die Kreditkarte",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kreditkarten",
    "english": "credit card",
    "level": "A2",
    "related": [
      "Geld (money)",
      "bezahlen (to pay)",
      "Bank (bank)"
    ],
    "exampleSentences": [
      {
        "de": "Ich zahle mit meiner Kreditkarte (DAT).",
        "en": "I pay with my credit card."
      },
      {
        "de": "Akzeptieren Sie Kreditkarten (AKK)?",
        "en": "Do you accept credit cards?"
      }
    ],
    "practiceQuestion": {
      "de": "Benutzt du oft deine Kreditkarte (AKK)?",
      "en": "Do you often use your credit card?"
    }
  },
  {
    "german": "das Einkaufen",
    "wordType": "noun",
    "article": "das",
    "plural": null,
    "english": "shopping",
    "level": "A2",
    "related": [
      "kaufen (to buy)",
      "Geschäft (store)",
      "Markt (market)"
    ],
    "exampleSentences": [
      {
        "de": "Das Einkaufen macht ihr (DAT) Spaß (AKK).",
        "en": "Shopping is fun for her."
      },
      {
        "de": "Nach dem Einkaufen (DAT) trinken wir einen Kaffee (AKK).",
        "en": "After shopping we drink a coffee."
      }
    ],
    "practiceQuestion": {
      "de": "Magst du Einkaufen (AKK)?",
      "en": "Do you like shopping?"
    }
  },
  {
    "german": "die Stadt",
    "wordType": "noun",
    "article": "die",
    "plural": "die Städte",
    "english": "city",
    "level": "A1",
    "related": [
      "Dorf (village)",
      "Straße (street)",
      "wohnen (to live)"
    ],
    "exampleSentences": [
      {
        "de": "Berlin ist eine große Stadt.",
        "en": "Berlin is a big city."
      },
      {
        "de": "Ich wohne gerne in der Stadt (DAT).",
        "en": "I like living in the city."
      }
    ],
    "practiceQuestion": {
      "de": "In welcher Stadt (DAT) wohnst du?",
      "en": "Which city do you live in?"
    }
  },
  {
    "german": "das Dorf",
    "wordType": "noun",
    "article": "das",
    "plural": "die Dörfer",
    "english": "village",
    "level": "A2",
    "related": [
      "Stadt (city)",
      "klein (small)",
      "wohnen (to live)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Großeltern wohnen in einem kleinen Dorf (DAT).",
        "en": "My grandparents live in a small village."
      },
      {
        "de": "Das Dorf hat nur wenige Häuser (AKK).",
        "en": "The village has only a few houses."
      }
    ],
    "practiceQuestion": {
      "de": "Wohnst du in einer Stadt (DAT) oder einem Dorf (DAT)?",
      "en": "Do you live in a city or a village?"
    }
  },
  {
    "german": "der Platz",
    "wordType": "noun",
    "article": "der",
    "plural": "die Plätze",
    "english": "square / place",
    "level": "A2",
    "related": [
      "Stadt (city)",
      "Straße (street)",
      "Markt (market)"
    ],
    "exampleSentences": [
      {
        "de": "Wir treffen uns (AKK) am Marktplatz (DAT).",
        "en": "We meet at the market square."
      },
      {
        "de": "Der Platz ist im Zentrum (DAT) der Stadt.",
        "en": "The square is in the city center."
      }
    ],
    "practiceQuestion": {
      "de": "Gibt es einen Platz (AKK) in deiner Stadt (DAT)?",
      "en": "Is there a square in your city?"
    }
  },
  {
    "german": "die Brücke",
    "wordType": "noun",
    "article": "die",
    "plural": "die Brücken",
    "english": "bridge",
    "level": "A2",
    "related": [
      "Fluss (river)",
      "Straße (street)",
      "Stadt (city)"
    ],
    "exampleSentences": [
      {
        "de": "Die Brücke führt über den Fluss (AKK).",
        "en": "The bridge leads over the river."
      },
      {
        "de": "Wir gehen über die alte Brücke (AKK).",
        "en": "We walk over the old bridge."
      }
    ],
    "practiceQuestion": {
      "de": "Gibt es eine berühmte Brücke (AKK) in deiner Stadt (DAT)?",
      "en": "Is there a famous bridge in your city?"
    }
  },
  {
    "german": "die Ecke",
    "wordType": "noun",
    "article": "die",
    "plural": "die Ecken",
    "english": "corner",
    "level": "A2",
    "related": [
      "Straße (street)",
      "links (left)",
      "rechts (right)"
    ],
    "exampleSentences": [
      {
        "de": "Das Geschäft ist an der nächsten Ecke (DAT).",
        "en": "The store is at the next corner."
      },
      {
        "de": "Er wartet an der Ecke (DAT) auf mich (AKK).",
        "en": "He is waiting for me at the corner."
      }
    ],
    "practiceQuestion": {
      "de": "Wo triffst du deine Freunde (AKK), an welcher Ecke (DAT)?",
      "en": "Where do you meet your friends, at which corner?"
    }
  },
  {
    "german": "links",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "left",
    "level": "A1",
    "related": [
      "rechts (right)",
      "geradeaus (straight ahead)",
      "Richtung (direction)"
    ],
    "exampleSentences": [
      {
        "de": "Gehen Sie an der Ampel (DAT) links.",
        "en": "Go left at the traffic light."
      },
      {
        "de": "Das Geschäft ist auf der linken Seite (DAT).",
        "en": "The store is on the left side."
      }
    ],
    "practiceQuestion": {
      "de": "Ist die Bank links oder rechts von hier?",
      "en": "Is the bank to the left or right from here?"
    }
  },
  {
    "german": "rechts",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "right",
    "level": "A1",
    "related": [
      "links (left)",
      "geradeaus (straight ahead)",
      "Richtung (direction)"
    ],
    "exampleSentences": [
      {
        "de": "Die Post ist rechts um die Ecke (AKK).",
        "en": "The post office is right around the corner."
      },
      {
        "de": "Biegen Sie rechts ab.",
        "en": "Turn right."
      }
    ],
    "practiceQuestion": {
      "de": "Muss ich rechts oder links abbiegen?",
      "en": "Do I need to turn right or left?"
    }
  },
  {
    "german": "geradeaus",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "straight ahead",
    "level": "A2",
    "related": [
      "links (left)",
      "rechts (right)",
      "Richtung (direction)"
    ],
    "exampleSentences": [
      {
        "de": "Gehen Sie immer geradeaus.",
        "en": "Go straight ahead."
      },
      {
        "de": "Der Bahnhof ist geradeaus von hier.",
        "en": "The train station is straight ahead from here."
      }
    ],
    "practiceQuestion": {
      "de": "Muss ich geradeaus gehen oder abbiegen?",
      "en": "Do I need to go straight ahead or turn?"
    }
  },
  {
    "german": "die Karte",
    "wordType": "noun",
    "article": "die",
    "plural": "die Karten",
    "english": "map / card",
    "level": "A2",
    "related": [
      "Stadt (city)",
      "Richtung (direction)",
      "zeigen (to show)"
    ],
    "exampleSentences": [
      {
        "de": "Schau auf die Karte (AKK), wo wir sind.",
        "en": "Look at the map where we are."
      },
      {
        "de": "Diese Karte zeigt die ganze Stadt (AKK).",
        "en": "This map shows the whole city."
      }
    ],
    "practiceQuestion": {
      "de": "Benutzt du eine Karte (AKK) oder dein Handy (AKK)?",
      "en": "Do you use a map or your phone?"
    }
  },
  {
    "german": "die Richtung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Richtungen",
    "english": "direction",
    "level": "A2",
    "related": [
      "Norden (north)",
      "links (left)",
      "rechts (right)"
    ],
    "exampleSentences": [
      {
        "de": "Wir fahren in die falsche Richtung (AKK).",
        "en": "We are driving in the wrong direction."
      },
      {
        "de": "In welche Richtung (AKK) müssen wir gehen?",
        "en": "Which direction do we need to go?"
      }
    ],
    "practiceQuestion": {
      "de": "In welche Richtung (AKK) müssen wir gehen?",
      "en": "Which direction do we need to go?"
    }
  },
  {
    "german": "der Norden",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "north",
    "level": "A2",
    "related": [
      "Süden (south)",
      "Osten (east)",
      "Westen (west)"
    ],
    "exampleSentences": [
      {
        "de": "Hamburg liegt im Norden (DAT) von Deutschland (DAT).",
        "en": "Hamburg is in the north of Germany."
      },
      {
        "de": "Im Norden (DAT) ist es oft windig.",
        "en": "In the north it is often windy."
      }
    ],
    "practiceQuestion": {
      "de": "Was liegt im Norden (DAT) deines Landes?",
      "en": "What is in the north of your country?"
    }
  },
  {
    "german": "der Süden",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "south",
    "level": "A2",
    "related": [
      "Norden (north)",
      "Osten (east)",
      "Westen (west)"
    ],
    "exampleSentences": [
      {
        "de": "München liegt im Süden (DAT) von Deutschland (DAT).",
        "en": "Munich is in the south of Germany."
      },
      {
        "de": "Im Süden (DAT) ist das Wetter wärmer.",
        "en": "In the south the weather is warmer."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist das Wetter im Süden (DAT) deines Landes?",
      "en": "How is the weather in the south of your country?"
    }
  },
  {
    "german": "der Osten",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "east",
    "level": "A2",
    "related": [
      "Westen (west)",
      "Norden (north)",
      "Süden (south)"
    ],
    "exampleSentences": [
      {
        "de": "Die Sonne geht im Osten (DAT) auf.",
        "en": "The sun rises in the east."
      },
      {
        "de": "Dresden liegt im Osten (DAT) von Deutschland (DAT).",
        "en": "Dresden is in the east of Germany."
      }
    ],
    "practiceQuestion": {
      "de": "Wo geht die Sonne auf?",
      "en": "Where does the sun rise?"
    }
  },
  {
    "german": "der Westen",
    "wordType": "noun",
    "article": "der",
    "plural": null,
    "english": "west",
    "level": "A2",
    "related": [
      "Osten (east)",
      "Norden (north)",
      "Süden (south)"
    ],
    "exampleSentences": [
      {
        "de": "Die Sonne geht im Westen (DAT) unter.",
        "en": "The sun sets in the west."
      },
      {
        "de": "Köln liegt im Westen (DAT) von Deutschland (DAT).",
        "en": "Cologne is in the west of Germany."
      }
    ],
    "practiceQuestion": {
      "de": "Wo geht die Sonne unter?",
      "en": "Where does the sun set?"
    }
  },
  {
    "german": "nah",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "near / close",
    "level": "A2",
    "related": [
      "weit (far)",
      "Nähe (vicinity)",
      "in der Nähe (nearby)"
    ],
    "exampleSentences": [
      {
        "de": "Die Schule ist ganz nah.",
        "en": "The school is very close."
      },
      {
        "de": "Wohnst du nah an der Arbeit (DAT)?",
        "en": "Do you live close to work?"
      }
    ],
    "practiceQuestion": {
      "de": "Wohnst du nah an der Schule (DAT)?",
      "en": "Do you live near the school?"
    }
  },
  {
    "german": "weit",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "far",
    "level": "A2",
    "related": [
      "nah (near)",
      "Entfernung (distance)",
      "weit weg (far away)"
    ],
    "exampleSentences": [
      {
        "de": "Der Flughafen ist weit von hier.",
        "en": "The airport is far from here."
      },
      {
        "de": "Wie weit ist es bis zum Bahnhof (DAT)?",
        "en": "How far is it to the train station?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie weit ist es von dir (DAT) zur Arbeit (DAT)?",
      "en": "How far is it from you to work?"
    }
  },
  {
    "german": "die Adresse",
    "wordType": "noun",
    "article": "die",
    "plural": "die Adressen",
    "english": "address",
    "level": "A2",
    "related": [
      "Straße (street)",
      "Stadt (city)",
      "Haus (house)"
    ],
    "exampleSentences": [
      {
        "de": "Wie lautet deine Adresse?",
        "en": "What is your address?"
      },
      {
        "de": "Ich schicke dir (DAT) die Adresse (AKK) per E-Mail.",
        "en": "I'll send you the address by email."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lautet deine Adresse?",
      "en": "What is your address?"
    }
  },
  {
    "german": "gehen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to go / to walk",
    "level": "A1",
    "related": [
      "kommen (to come)",
      "laufen (to run/walk)",
      "fahren (to drive)"
    ],
    "exampleSentences": [
      {
        "de": "Ich gehe jeden Tag (AKK) zu Fuß (DAT) zur Arbeit (DAT).",
        "en": "I walk to work every day."
      },
      {
        "de": "Wir gehen heute ins Kino (AKK).",
        "en": "We are going to the cinema today."
      }
    ],
    "practiceQuestion": {
      "de": "Wohin gehst du heute?",
      "en": "Where are you going today?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "gegangen"
    }
  },
  {
    "german": "kommen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to come",
    "level": "A1",
    "related": [
      "gehen (to go)",
      "ankommen (to arrive)",
      "Herkunft (origin)"
    ],
    "exampleSentences": [
      {
        "de": "Kommst du heute Abend zur Party (DAT)?",
        "en": "Are you coming to the party tonight?"
      },
      {
        "de": "Er kommt aus Spanien (DAT).",
        "en": "He comes from Spain."
      }
    ],
    "practiceQuestion": {
      "de": "Woher kommst du?",
      "en": "Where do you come from?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "gekommen"
    }
  },
  {
    "german": "machen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to do / to make",
    "level": "A1",
    "related": [
      "tun (to do)",
      "arbeiten (to work)",
      "Arbeit (work)"
    ],
    "exampleSentences": [
      {
        "de": "Was (AKK) machst du am Wochenende (DAT)?",
        "en": "What are you doing on the weekend?"
      },
      {
        "de": "Sie macht ihre Hausaufgaben (AKK).",
        "en": "She is doing her homework."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du heute Abend?",
      "en": "What are you doing tonight?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gemacht"
    }
  },
  {
    "german": "sagen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to say",
    "level": "A1",
    "related": [
      "sprechen (to speak)",
      "erzählen (to tell)",
      "fragen (to ask)"
    ],
    "exampleSentences": [
      {
        "de": "Was (AKK) hat er gesagt?",
        "en": "What did he say?"
      },
      {
        "de": "Sie sagt immer die Wahrheit (AKK).",
        "en": "She always tells the truth."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) sagst du zu diesem Plan (DAT)?",
      "en": "What do you say to this plan?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gesagt"
    }
  },
  {
    "german": "sehen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to see",
    "level": "A1",
    "related": [
      "schauen (to look)",
      "Auge (eye)",
      "finden (to find)"
    ],
    "exampleSentences": [
      {
        "de": "Ich sehe dich (AKK) morgen.",
        "en": "I'll see you tomorrow."
      },
      {
        "de": "Siehst du den Vogel (AKK) im Baum (DAT)?",
        "en": "Do you see the bird in the tree?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) siehst du aus dem Fenster (DAT)?",
      "en": "What do you see out the window?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gesehen"
    }
  },
  {
    "german": "geben",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to give",
    "level": "A1",
    "related": [
      "nehmen (to take)",
      "bekommen (to receive)",
      "schenken (to gift)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du mir (DAT) das Buch (AKK) geben?",
        "en": "Can you give me the book?"
      },
      {
        "de": "Er gibt ihr (DAT) ein Geschenk (AKK).",
        "en": "He gives her a gift."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) gibst du deinem Freund (DAT) zum Geburtstag (DAT)?",
      "en": "What do you give your friend for their birthday?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gegeben"
    }
  },
  {
    "german": "nehmen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to take",
    "level": "A1",
    "related": [
      "geben (to give)",
      "bringen (to bring)",
      "holen (to fetch)"
    ],
    "exampleSentences": [
      {
        "de": "Ich nehme den Bus (AKK) zur Arbeit (DAT).",
        "en": "I take the bus to work."
      },
      {
        "de": "Nimm bitte deinen Schirm (AKK) mit.",
        "en": "Please take your umbrella with you."
      }
    ],
    "practiceQuestion": {
      "de": "Welchen Bus (AKK) nimmst du zur Arbeit (DAT)?",
      "en": "Which bus do you take to work?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "genommen"
    }
  },
  {
    "german": "finden",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to find",
    "level": "A1",
    "related": [
      "suchen (to search)",
      "sehen (to see)",
      "verlieren (to lose)"
    ],
    "exampleSentences": [
      {
        "de": "Ich finde meinen Schlüssel (AKK) nicht.",
        "en": "I can't find my key."
      },
      {
        "de": "Wo finde ich den Bahnhof (AKK)?",
        "en": "Where do I find the train station?"
      }
    ],
    "practiceQuestion": {
      "de": "Wo findest du am liebsten neue Bücher (AKK)?",
      "en": "Where do you like to find new books the most?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gefunden"
    }
  },
  {
    "german": "denken",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to think",
    "level": "A2",
    "related": [
      "glauben (to believe)",
      "meinen (to mean/think)",
      "wissen (to know)"
    ],
    "exampleSentences": [
      {
        "de": "Ich denke oft an dich (AKK).",
        "en": "I often think of you."
      },
      {
        "de": "Was (AKK) denkst du darüber?",
        "en": "What do you think about it?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) denkst du über diesen Film (AKK)?",
      "en": "What do you think about this movie?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gedacht"
    }
  },
  {
    "german": "glauben",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to believe",
    "level": "A2",
    "related": [
      "denken (to think)",
      "wissen (to know)",
      "Glaube (belief)"
    ],
    "exampleSentences": [
      {
        "de": "Ich glaube, es wird morgen regnen.",
        "en": "I believe it will rain tomorrow."
      },
      {
        "de": "Glaubst du mir (DAT)?",
        "en": "Do you believe me?"
      }
    ],
    "practiceQuestion": {
      "de": "Glaubst du, dass es morgen regnet?",
      "en": "Do you believe it will rain tomorrow?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geglaubt"
    }
  },
  {
    "german": "bringen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to bring",
    "level": "A2",
    "related": [
      "nehmen (to take)",
      "holen (to fetch)",
      "geben (to give)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du mir (DAT) ein Glas Wasser (AKK) bringen?",
        "en": "Can you bring me a glass of water?"
      },
      {
        "de": "Er bringt die Kinder (AKK) zur Schule (DAT).",
        "en": "He takes the children to school."
      }
    ],
    "practiceQuestion": {
      "de": "Wer bringt dich (AKK) zur Schule (DAT)?",
      "en": "Who takes you to school?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gebracht"
    }
  },
  {
    "german": "bleiben",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to stay / to remain",
    "level": "A2",
    "related": [
      "gehen (to go)",
      "wohnen (to live)",
      "warten (to wait)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bleibe heute zu Hause (DAT).",
        "en": "I am staying home today."
      },
      {
        "de": "Bleib hier, ich komme gleich wieder.",
        "en": "Stay here, I'll be right back."
      }
    ],
    "practiceQuestion": {
      "de": "Bleibst du heute Abend zu Hause (DAT)?",
      "en": "Are you staying home tonight?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "geblieben"
    }
  },
  {
    "german": "beginnen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to begin",
    "level": "A2",
    "related": [
      "anfangen (to start)",
      "aufhören (to stop)",
      "Ende (end)"
    ],
    "exampleSentences": [
      {
        "de": "Der Film beginnt um acht Uhr (AKK).",
        "en": "The movie begins at eight o'clock."
      },
      {
        "de": "Wann beginnt der Unterricht?",
        "en": "When does class begin?"
      }
    ],
    "practiceQuestion": {
      "de": "Wann beginnt deine Arbeit morgens?",
      "en": "When does your work begin in the morning?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "begonnen"
    }
  },
  {
    "german": "helfen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to help",
    "level": "A1",
    "related": [
      "Hilfe (help)",
      "unterstützen (to support)",
      "danken (to thank)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du mir (DAT) bitte helfen?",
        "en": "Can you please help me?"
      },
      {
        "de": "Sie hilft ihrer Mutter (DAT) in der Küche (DAT).",
        "en": "She helps her mother in the kitchen."
      }
    ],
    "practiceQuestion": {
      "de": "Wer hilft dir (DAT) bei den Hausaufgaben (DAT)?",
      "en": "Who helps you with your homework?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geholfen"
    }
  },
  {
    "german": "verstehen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to understand",
    "level": "A1",
    "related": [
      "wissen (to know)",
      "erklären (to explain)",
      "lernen (to learn)"
    ],
    "exampleSentences": [
      {
        "de": "Ich verstehe diese Aufgabe (AKK) nicht.",
        "en": "I don't understand this exercise."
      },
      {
        "de": "Verstehst du mich (AKK)?",
        "en": "Do you understand me?"
      }
    ],
    "practiceQuestion": {
      "de": "Verstehst du diese Übung (AKK)?",
      "en": "Do you understand this exercise?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "verstanden"
    }
  },
  {
    "german": "erklären",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to explain",
    "level": "A2",
    "related": [
      "verstehen (to understand)",
      "zeigen (to show)",
      "Lehrer (teacher)"
    ],
    "exampleSentences": [
      {
        "de": "Der Lehrer erklärt die Grammatik (AKK).",
        "en": "The teacher explains the grammar."
      },
      {
        "de": "Kannst du mir (DAT) das (AKK) erklären?",
        "en": "Can you explain that to me?"
      }
    ],
    "practiceQuestion": {
      "de": "Kannst du mir (DAT) die Aufgabe (AKK) erklären?",
      "en": "Can you explain the exercise to me?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "erklärt"
    }
  },
  {
    "german": "fragen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to ask",
    "level": "A1",
    "related": [
      "antworten (to answer)",
      "Frage (question)",
      "sagen (to say)"
    ],
    "exampleSentences": [
      {
        "de": "Darf ich dich (AKK) etwas (AKK) fragen?",
        "en": "May I ask you something?"
      },
      {
        "de": "Sie fragt den Lehrer (AKK) nach der Hausaufgabe (DAT).",
        "en": "She asks the teacher about the homework."
      }
    ],
    "practiceQuestion": {
      "de": "Darf ich dich (AKK) etwas (AKK) fragen?",
      "en": "May I ask you something?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gefragt"
    }
  },
  {
    "german": "antworten",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to answer",
    "level": "A1",
    "related": [
      "fragen (to ask)",
      "Antwort (answer)",
      "sagen (to say)"
    ],
    "exampleSentences": [
      {
        "de": "Er antwortet schnell auf die Frage (AKK).",
        "en": "He answers the question quickly."
      },
      {
        "de": "Kannst du mir (DAT) bitte antworten?",
        "en": "Can you please answer me?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie antwortest du auf diese Frage (AKK)?",
      "en": "How do you answer this question?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geantwortet"
    }
  },
  {
    "german": "öffnen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to open",
    "level": "A1",
    "related": [
      "schließen (to close)",
      "Tür (door)",
      "Fenster (window)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du bitte die Tür (AKK) öffnen?",
        "en": "Can you please open the door?"
      },
      {
        "de": "Das Geschäft öffnet um neun Uhr (AKK).",
        "en": "The store opens at nine o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) öffnet dein Lieblingsgeschäft?",
      "en": "What time does your favorite store open?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geöffnet"
    }
  },
  {
    "german": "schließen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to close",
    "level": "A1",
    "related": [
      "öffnen (to open)",
      "Tür (door)",
      "zumachen (to shut)"
    ],
    "exampleSentences": [
      {
        "de": "Bitte schließe das Fenster (AKK).",
        "en": "Please close the window."
      },
      {
        "de": "Das Museum schließt um sechs Uhr (AKK).",
        "en": "The museum closes at six o'clock."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) schließt das Museum?",
      "en": "What time does the museum close?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geschlossen"
    }
  },
  {
    "german": "lieben",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to love",
    "level": "A1",
    "related": [
      "Liebe (love)",
      "mögen (to like)",
      "verliebt (in love)"
    ],
    "exampleSentences": [
      {
        "de": "Ich liebe meine Familie (AKK) sehr.",
        "en": "I love my family very much."
      },
      {
        "de": "Sie lieben einander (AKK).",
        "en": "They love each other."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) liebst du an deiner Stadt (DAT)?",
      "en": "What do you love about your city?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geliebt"
    }
  },
  {
    "german": "brauchen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to need",
    "level": "A1",
    "related": [
      "wollen (to want)",
      "suchen (to search)",
      "Bedürfnis (need)"
    ],
    "exampleSentences": [
      {
        "de": "Ich brauche mehr Zeit (AKK).",
        "en": "I need more time."
      },
      {
        "de": "Was (AKK) brauchst du für die Reise (AKK)?",
        "en": "What do you need for the trip?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) brauchst du für die Schule (AKK)?",
      "en": "What do you need for school?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gebraucht"
    }
  },
  {
    "german": "suchen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to search / to look for",
    "level": "A1",
    "related": [
      "finden (to find)",
      "brauchen (to need)",
      "verlieren (to lose)"
    ],
    "exampleSentences": [
      {
        "de": "Ich suche meinen Schlüssel (AKK).",
        "en": "I am looking for my key."
      },
      {
        "de": "Er sucht eine neue Wohnung (AKK).",
        "en": "He is looking for a new apartment."
      }
    ],
    "practiceQuestion": {
      "de": "Suchst du gerade etwas (AKK)?",
      "en": "Are you looking for something right now?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gesucht"
    }
  },
  {
    "german": "warten",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to wait",
    "level": "A1",
    "related": [
      "bleiben (to stay)",
      "Zeit (time)",
      "Geduld (patience)"
    ],
    "exampleSentences": [
      {
        "de": "Wir warten auf den Bus (AKK).",
        "en": "We are waiting for the bus."
      },
      {
        "de": "Warte bitte einen Moment (AKK).",
        "en": "Please wait a moment."
      }
    ],
    "practiceQuestion": {
      "de": "Worauf wartest du gerade?",
      "en": "What are you waiting for right now?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gewartet"
    }
  },
  {
    "german": "schlafen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to sleep",
    "level": "A1",
    "related": [
      "aufstehen (to get up)",
      "Bett (bed)",
      "müde (tired)"
    ],
    "exampleSentences": [
      {
        "de": "Ich schlafe acht Stunden (AKK) pro Nacht.",
        "en": "I sleep eight hours a night."
      },
      {
        "de": "Das Baby schläft im Kinderwagen (DAT).",
        "en": "The baby is sleeping in the stroller."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Stunden (AKK) schläfst du normalerweise?",
      "en": "How many hours do you normally sleep?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geschlafen"
    }
  },
  {
    "german": "aufstehen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to get up",
    "level": "A1",
    "related": [
      "schlafen (to sleep)",
      "früh (early)",
      "Bett (bed)"
    ],
    "exampleSentences": [
      {
        "de": "Ich stehe jeden Tag (AKK) um sieben Uhr (AKK) auf.",
        "en": "I get up at seven o'clock every day."
      },
      {
        "de": "Am Wochenende (DAT) stehe ich spät auf.",
        "en": "On the weekend I get up late."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) stehst du normalerweise auf?",
      "en": "What time do you normally get up?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "aufgestanden"
    }
  },
  {
    "german": "anfangen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to start / to begin",
    "level": "A2",
    "related": [
      "beginnen (to begin)",
      "aufhören (to stop)",
      "Anfang (start)"
    ],
    "exampleSentences": [
      {
        "de": "Wann fängt der Unterricht an?",
        "en": "When does class start?"
      },
      {
        "de": "Ich fange morgen mit dem neuen Job (DAT) an.",
        "en": "I start the new job tomorrow."
      }
    ],
    "practiceQuestion": {
      "de": "Wann fängt dein Arbeitstag an?",
      "en": "When does your workday start?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "angefangen"
    }
  },
  {
    "german": "aufhören",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to stop",
    "level": "A2",
    "related": [
      "anfangen (to start)",
      "beginnen (to begin)",
      "Ende (end)"
    ],
    "exampleSentences": [
      {
        "de": "Hör auf zu reden!",
        "en": "Stop talking!"
      },
      {
        "de": "Der Regen hört gleich auf.",
        "en": "The rain will stop soon."
      }
    ],
    "practiceQuestion": {
      "de": "Wann hört die Schule heute auf?",
      "en": "When does school end today?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "aufgehört"
    }
  },
  {
    "german": "treffen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to meet",
    "level": "A1",
    "related": [
      "besuchen (to visit)",
      "sehen (to see)",
      "Freund (friend)"
    ],
    "exampleSentences": [
      {
        "de": "Wir treffen uns (AKK) um sieben Uhr (AKK).",
        "en": "We are meeting at seven o'clock."
      },
      {
        "de": "Ich treffe meine Freunde (AKK) am Wochenende (DAT).",
        "en": "I meet my friends on the weekend."
      }
    ],
    "practiceQuestion": {
      "de": "Wann triffst du deine Freunde (AKK)?",
      "en": "When do you meet your friends?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "getroffen"
    }
  },
  {
    "german": "besuchen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to visit",
    "level": "A1",
    "related": [
      "treffen (to meet)",
      "Besuch (visit)",
      "Familie (family)"
    ],
    "exampleSentences": [
      {
        "de": "Wir besuchen unsere Großeltern (AKK) am Sonntag (DAT).",
        "en": "We visit our grandparents on Sunday."
      },
      {
        "de": "Ich möchte dich (AKK) bald besuchen.",
        "en": "I would like to visit you soon."
      }
    ],
    "practiceQuestion": {
      "de": "Wann besuchst du deine Familie (AKK)?",
      "en": "When do you visit your family?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "besucht"
    }
  },
  {
    "german": "einladen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to invite",
    "level": "A2",
    "related": [
      "Einladung (invitation)",
      "Party (party)",
      "Gast (guest)"
    ],
    "exampleSentences": [
      {
        "de": "Ich lade dich (AKK) zu meiner Geburtstagsparty (DAT) ein.",
        "en": "I am inviting you to my birthday party."
      },
      {
        "de": "Sie laden viele Gäste (AKK) ein.",
        "en": "They invite many guests."
      }
    ],
    "practiceQuestion": {
      "de": "Wen (AKK) lädst du zu deiner Party (DAT) ein?",
      "en": "Who do you invite to your party?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "eingeladen"
    }
  },
  {
    "german": "schicken",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to send",
    "level": "A2",
    "related": [
      "senden (to send)",
      "Brief (letter)",
      "E-Mail (email)"
    ],
    "exampleSentences": [
      {
        "de": "Ich schicke dir (DAT) die Fotos (AKK) per E-Mail.",
        "en": "I will send you the photos by email."
      },
      {
        "de": "Sie schickt ein Paket (AKK) an ihre Eltern (AKK).",
        "en": "She sends a package to her parents."
      }
    ],
    "practiceQuestion": {
      "de": "Wie schickst du Nachrichten (AKK) an deine Freunde (AKK)?",
      "en": "How do you send messages to your friends?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geschickt"
    }
  },
  {
    "german": "bekommen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to get / to receive",
    "level": "A1",
    "related": [
      "geben (to give)",
      "erhalten (to receive)",
      "Geschenk (gift)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bekomme ein Geschenk (AKK) zum Geburtstag (DAT).",
        "en": "I get a gift for my birthday."
      },
      {
        "de": "Hast du meine Nachricht (AKK) bekommen?",
        "en": "Did you receive my message?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) möchtest du zum Geburtstag (DAT) bekommen?",
      "en": "What would you like to receive for your birthday?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "bekommen"
    }
  },
  {
    "german": "fühlen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to feel",
    "level": "A2",
    "related": [
      "Gefühl (feeling)",
      "glücklich (happy)",
      "traurig (sad)"
    ],
    "exampleSentences": [
      {
        "de": "Wie fühlst du dich (AKK) heute?",
        "en": "How do you feel today?"
      },
      {
        "de": "Ich fühle mich (AKK) müde.",
        "en": "I feel tired."
      }
    ],
    "practiceQuestion": {
      "de": "Wie fühlst du dich (AKK) heute?",
      "en": "How do you feel today?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gefühlt"
    }
  },
  {
    "german": "leben",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to live",
    "level": "A1",
    "related": [
      "wohnen (to reside)",
      "Leben (life)",
      "Stadt (city)"
    ],
    "exampleSentences": [
      {
        "de": "Wir leben seit fünf Jahren (DAT) in Berlin (DAT).",
        "en": "We have lived in Berlin for five years."
      },
      {
        "de": "Sie lebt gesund.",
        "en": "She lives healthily."
      }
    ],
    "practiceQuestion": {
      "de": "Wo lebst du gerade?",
      "en": "Where do you currently live?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gelebt"
    }
  },
  {
    "german": "sprechen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to speak",
    "level": "A1",
    "related": [
      "reden (to talk)",
      "sagen (to say)",
      "Sprache (language)"
    ],
    "exampleSentences": [
      {
        "de": "Sprichst du Deutsch (AKK)?",
        "en": "Do you speak German?"
      },
      {
        "de": "Wir sprechen über das Wetter (AKK).",
        "en": "We talk about the weather."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Sprachen (AKK) sprichst du?",
      "en": "Which languages do you speak?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gesprochen"
    }
  },
  {
    "german": "hören",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to hear / to listen",
    "level": "A1",
    "related": [
      "zuhören (to listen)",
      "Ohr (ear)",
      "Musik (music)"
    ],
    "exampleSentences": [
      {
        "de": "Ich höre gerne Musik (AKK).",
        "en": "I like to listen to music."
      },
      {
        "de": "Hörst du mich (AKK)?",
        "en": "Can you hear me?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) hörst du gerade?",
      "en": "What are you listening to right now?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gehört"
    }
  },
  {
    "german": "kochen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to cook",
    "level": "A1",
    "related": [
      "essen (to eat)",
      "Küche (kitchen)",
      "Rezept (recipe)"
    ],
    "exampleSentences": [
      {
        "de": "Ich koche heute Abend Nudeln (AKK).",
        "en": "I am cooking noodles tonight."
      },
      {
        "de": "Kochst du gerne?",
        "en": "Do you like to cook?"
      }
    ],
    "practiceQuestion": {
      "de": "Kochst du gerne?",
      "en": "Do you like to cook?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gekocht"
    }
  },
  {
    "german": "heißen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to be called / named",
    "level": "A1",
    "related": [
      "Name (name)",
      "sein (to be)",
      "nennen (to call)"
    ],
    "exampleSentences": [
      {
        "de": "Wie heißt du?",
        "en": "What is your name?"
      },
      {
        "de": "Ich heiße Anna.",
        "en": "My name is Anna."
      }
    ],
    "practiceQuestion": {
      "de": "Wie heißt du?",
      "en": "What is your name?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "geheißen"
    }
  },
  {
    "german": "zeigen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to show",
    "level": "A2",
    "related": [
      "sehen (to see)",
      "erklären (to explain)",
      "Finger (finger)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du mir (DAT) den Weg (AKK) zeigen?",
        "en": "Can you show me the way?"
      },
      {
        "de": "Sie zeigt mir (DAT) ihre Fotos (AKK).",
        "en": "She shows me her photos."
      }
    ],
    "practiceQuestion": {
      "de": "Kannst du mir (DAT) den Weg (AKK) zum Bahnhof (DAT) zeigen?",
      "en": "Can you show me the way to the train station?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gezeigt"
    }
  },
  {
    "german": "sein",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to be",
    "level": "A1",
    "related": [
      "haben (to have)",
      "werden (to become)",
      "ich bin (I am)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin müde.",
        "en": "I am tired."
      },
      {
        "de": "Sie ist meine Schwester.",
        "en": "She is my sister."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt bist du?",
      "en": "How old are you?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "gewesen"
    }
  },
  {
    "german": "haben",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to have",
    "level": "A1",
    "related": [
      "sein (to be)",
      "besitzen (to own)",
      "bekommen (to get)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe zwei Brüder (AKK).",
        "en": "I have two brothers."
      },
      {
        "de": "Hast du Zeit (AKK) heute?",
        "en": "Do you have time today?"
      }
    ],
    "practiceQuestion": {
      "de": "Hast du heute Zeit (AKK)?",
      "en": "Do you have time today?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gehabt"
    }
  },
  {
    "german": "werden",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to become",
    "level": "A2",
    "related": [
      "sein (to be)",
      "Zukunft (future)",
      "bleiben (to stay)"
    ],
    "exampleSentences": [
      {
        "de": "Ich werde nächstes Jahr (AKK) dreißig.",
        "en": "I am turning thirty next year."
      },
      {
        "de": "Es wird kalt draußen.",
        "en": "It is getting cold outside."
      }
    ],
    "practiceQuestion": {
      "de": "Was möchtest du einmal werden?",
      "en": "What would you like to become one day?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "geworden"
    }
  },
  {
    "german": "können",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "can / to be able to",
    "level": "A1",
    "related": [
      "dürfen (may)",
      "müssen (must)",
      "wollen (to want)"
    ],
    "exampleSentences": [
      {
        "de": "Ich kann gut schwimmen.",
        "en": "I can swim well."
      },
      {
        "de": "Kannst du mir (DAT) helfen?",
        "en": "Can you help me?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) kannst du gut?",
      "en": "What are you good at?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gekonnt"
    }
  },
  {
    "german": "müssen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "must / to have to",
    "level": "A1",
    "related": [
      "sollen (should)",
      "können (can)",
      "dürfen (may)"
    ],
    "exampleSentences": [
      {
        "de": "Ich muss jetzt gehen.",
        "en": "I have to go now."
      },
      {
        "de": "Wir müssen früh aufstehen.",
        "en": "We have to get up early."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) musst du heute noch machen?",
      "en": "What do you still have to do today?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gemusst"
    }
  },
  {
    "german": "wollen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to want",
    "level": "A1",
    "related": [
      "möchten (would like)",
      "können (can)",
      "brauchen (to need)"
    ],
    "exampleSentences": [
      {
        "de": "Ich will nach Hause (DAT) gehen.",
        "en": "I want to go home."
      },
      {
        "de": "Was (AKK) willst du essen?",
        "en": "What do you want to eat?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) willst du heute Abend machen?",
      "en": "What do you want to do tonight?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gewollt"
    }
  },
  {
    "german": "sollen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "should / to be supposed to",
    "level": "A2",
    "related": [
      "müssen (must)",
      "dürfen (may)",
      "sollten (should)"
    ],
    "exampleSentences": [
      {
        "de": "Du sollst mehr Wasser (AKK) trinken.",
        "en": "You should drink more water."
      },
      {
        "de": "Was (AKK) soll ich machen?",
        "en": "What should I do?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) soll ich deiner Meinung (DAT) nach machen?",
      "en": "What do you think I should do?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gesollt"
    }
  },
  {
    "german": "dürfen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "may / to be allowed to",
    "level": "A2",
    "related": [
      "können (can)",
      "müssen (must)",
      "erlauben (to allow)"
    ],
    "exampleSentences": [
      {
        "de": "Darf ich das Fenster (AKK) öffnen?",
        "en": "May I open the window?"
      },
      {
        "de": "Hier darf man nicht rauchen.",
        "en": "One is not allowed to smoke here."
      }
    ],
    "practiceQuestion": {
      "de": "Darf ich dich (AKK) etwas (AKK) fragen?",
      "en": "May I ask you something?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gedurft"
    }
  },
  {
    "german": "mögen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to like",
    "level": "A1",
    "related": [
      "lieben (to love)",
      "gern haben (to like)",
      "möchten (would like)"
    ],
    "exampleSentences": [
      {
        "de": "Ich mag diesen Film (AKK) sehr.",
        "en": "I like this movie a lot."
      },
      {
        "de": "Magst du Schokolade (AKK)?",
        "en": "Do you like chocolate?"
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) magst du am liebsten?",
      "en": "What do you like the most?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gemocht"
    }
  },
  {
    "german": "wissen",
    "wordType": "verb",
    "article": null,
    "plural": null,
    "english": "to know (facts)",
    "level": "A1",
    "related": [
      "kennen (to know, people/places)",
      "verstehen (to understand)",
      "denken (to think)"
    ],
    "exampleSentences": [
      {
        "de": "Ich weiß die Antwort (AKK) nicht.",
        "en": "I don't know the answer."
      },
      {
        "de": "Weißt du, wo der Bahnhof ist?",
        "en": "Do you know where the train station is?"
      }
    ],
    "practiceQuestion": {
      "de": "Weißt du, wie spät es ist?",
      "en": "Do you know what time it is?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gewusst"
    }
  },
  {
    "german": "groß",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "big / tall",
    "level": "A1",
    "related": [
      "klein (small)",
      "hoch (high)",
      "lang (long)"
    ],
    "exampleSentences": [
      {
        "de": "Das Haus ist sehr groß.",
        "en": "The house is very big."
      },
      {
        "de": "Er ist größer als sein Bruder.",
        "en": "He is taller than his brother."
      }
    ],
    "practiceQuestion": {
      "de": "Wie groß ist deine Wohnung?",
      "en": "How big is your apartment?"
    }
  },
  {
    "german": "klein",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "small",
    "level": "A1",
    "related": [
      "groß (big)",
      "kurz (short)",
      "wenig (little)"
    ],
    "exampleSentences": [
      {
        "de": "Die Wohnung ist klein, aber gemütlich.",
        "en": "The apartment is small but cozy."
      },
      {
        "de": "Mein Hund ist sehr klein.",
        "en": "My dog is very small."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dein Garten groß oder klein?",
      "en": "Is your garden big or small?"
    }
  },
  {
    "german": "alt",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "old",
    "level": "A1",
    "related": [
      "jung (young)",
      "neu (new)",
      "Alter (age)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Großvater ist sehr alt.",
        "en": "My grandfather is very old."
      },
      {
        "de": "Das Haus ist hundert Jahre (AKK) alt.",
        "en": "The house is a hundred years old."
      }
    ],
    "practiceQuestion": {
      "de": "Wie alt ist dein Haus?",
      "en": "How old is your house?"
    }
  },
  {
    "german": "neu",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "new",
    "level": "A1",
    "related": [
      "alt (old)",
      "modern (modern)",
      "kaufen (to buy)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe ein neues Auto (AKK) gekauft.",
        "en": "I bought a new car."
      },
      {
        "de": "Die Schuhe sind neu.",
        "en": "The shoes are new."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du kürzlich etwas Neues (AKK) gekauft?",
      "en": "Have you recently bought something new?"
    }
  },
  {
    "german": "jung",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "young",
    "level": "A1",
    "related": [
      "alt (old)",
      "Jugend (youth)",
      "Kind (child)"
    ],
    "exampleSentences": [
      {
        "de": "Sie ist noch sehr jung.",
        "en": "She is still very young."
      },
      {
        "de": "Junge Menschen lernen schnell.",
        "en": "Young people learn quickly."
      }
    ],
    "practiceQuestion": {
      "de": "Fühlst du dich (AKK) jung oder alt?",
      "en": "Do you feel young or old?"
    }
  },
  {
    "german": "gut",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "good",
    "level": "A1",
    "related": [
      "schlecht (bad)",
      "besser (better)",
      "toll (great)"
    ],
    "exampleSentences": [
      {
        "de": "Das Essen ist sehr gut.",
        "en": "The food is very good."
      },
      {
        "de": "Er spricht gut Deutsch (AKK).",
        "en": "He speaks German well."
      }
    ],
    "practiceQuestion": {
      "de": "Wie gut sprichst du Deutsch (AKK)?",
      "en": "How well do you speak German?"
    }
  },
  {
    "german": "schlecht",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "bad",
    "level": "A1",
    "related": [
      "gut (good)",
      "schlimm (bad)",
      "Fehler (mistake)"
    ],
    "exampleSentences": [
      {
        "de": "Mir (DAT) geht es heute schlecht.",
        "en": "I'm not feeling well today."
      },
      {
        "de": "Das Wetter ist schlecht.",
        "en": "The weather is bad."
      }
    ],
    "practiceQuestion": {
      "de": "Wie ist das Wetter heute, gut oder schlecht?",
      "en": "How is the weather today, good or bad?"
    }
  },
  {
    "german": "schön",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "beautiful / nice",
    "level": "A1",
    "related": [
      "hässlich (ugly)",
      "toll (great)",
      "hübsch (pretty)"
    ],
    "exampleSentences": [
      {
        "de": "Die Blumen sind sehr schön.",
        "en": "The flowers are very beautiful."
      },
      {
        "de": "Das war ein schöner Tag.",
        "en": "That was a beautiful day."
      }
    ],
    "practiceQuestion": {
      "de": "War dein Urlaub schön?",
      "en": "Was your vacation nice?"
    }
  },
  {
    "german": "hässlich",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "ugly",
    "level": "A2",
    "related": [
      "schön (beautiful)",
      "Form (shape)",
      "Farbe (color)"
    ],
    "exampleSentences": [
      {
        "de": "Ich finde diese Farbe (AKK) hässlich.",
        "en": "I find this color ugly."
      },
      {
        "de": "Das alte Gebäude ist ziemlich hässlich.",
        "en": "The old building is quite ugly."
      }
    ],
    "practiceQuestion": {
      "de": "Findest du diese Farbe (AKK) schön oder hässlich?",
      "en": "Do you find this color beautiful or ugly?"
    }
  },
  {
    "german": "schnell",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "fast",
    "level": "A1",
    "related": [
      "langsam (slow)",
      "Geschwindigkeit (speed)",
      "laufen (to run)"
    ],
    "exampleSentences": [
      {
        "de": "Das Auto fährt sehr schnell.",
        "en": "The car drives very fast."
      },
      {
        "de": "Er läuft schneller als ich.",
        "en": "He runs faster than me."
      }
    ],
    "practiceQuestion": {
      "de": "Fährst du gerne schnell?",
      "en": "Do you like to drive fast?"
    }
  },
  {
    "german": "langsam",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "slow",
    "level": "A1",
    "related": [
      "schnell (fast)",
      "Zeit (time)",
      "vorsichtig (careful)"
    ],
    "exampleSentences": [
      {
        "de": "Bitte sprich langsam.",
        "en": "Please speak slowly."
      },
      {
        "de": "Der Bus fährt heute langsam.",
        "en": "The bus is driving slowly today."
      }
    ],
    "practiceQuestion": {
      "de": "Kannst du bitte langsamer sprechen?",
      "en": "Can you please speak more slowly?"
    }
  },
  {
    "german": "leicht",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "light / easy",
    "level": "A1",
    "related": [
      "schwer (heavy/difficult)",
      "einfach (simple)",
      "schnell (fast)"
    ],
    "exampleSentences": [
      {
        "de": "Die Tasche ist sehr leicht.",
        "en": "The bag is very light."
      },
      {
        "de": "Diese Aufgabe ist leicht.",
        "en": "This task is easy."
      }
    ],
    "practiceQuestion": {
      "de": "War die Prüfung leicht oder schwer?",
      "en": "Was the exam easy or hard?"
    }
  },
  {
    "german": "schwer",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "heavy / difficult",
    "level": "A1",
    "related": [
      "leicht (light/easy)",
      "schwierig (difficult)",
      "Gewicht (weight)"
    ],
    "exampleSentences": [
      {
        "de": "Der Koffer ist sehr schwer.",
        "en": "The suitcase is very heavy."
      },
      {
        "de": "Deutsch ist manchmal schwer.",
        "en": "German is sometimes difficult."
      }
    ],
    "practiceQuestion": {
      "de": "Findest du Deutsch (AKK) schwer?",
      "en": "Do you find German difficult?"
    }
  },
  {
    "german": "einfach",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "simple / easy",
    "level": "A1",
    "related": [
      "leicht (easy)",
      "schwierig (difficult)",
      "kompliziert (complicated)"
    ],
    "exampleSentences": [
      {
        "de": "Die Aufgabe ist ganz einfach.",
        "en": "The task is quite simple."
      },
      {
        "de": "Es ist einfach, Deutsch (AKK) zu lernen.",
        "en": "It is simple to learn German."
      }
    ],
    "practiceQuestion": {
      "de": "Ist diese Übung einfach für dich (AKK)?",
      "en": "Is this exercise easy for you?"
    }
  },
  {
    "german": "schwierig",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "difficult",
    "level": "A2",
    "related": [
      "schwer (difficult)",
      "einfach (simple)",
      "Problem (problem)"
    ],
    "exampleSentences": [
      {
        "de": "Diese Frage ist sehr schwierig.",
        "en": "This question is very difficult."
      },
      {
        "de": "Die Situation ist schwierig.",
        "en": "The situation is difficult."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) findest du am schwierigsten beim Deutschlernen (DAT)?",
      "en": "What do you find most difficult about learning German?"
    }
  },
  {
    "german": "wichtig",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "important",
    "level": "A1",
    "related": [
      "Wichtigkeit (importance)",
      "nötig (necessary)",
      "Bedeutung (meaning)"
    ],
    "exampleSentences": [
      {
        "de": "Die Familie ist mir (DAT) sehr wichtig.",
        "en": "Family is very important to me."
      },
      {
        "de": "Das ist eine wichtige Entscheidung.",
        "en": "That is an important decision."
      }
    ],
    "practiceQuestion": {
      "de": "Was ist dir (DAT) im Leben (DAT) wichtig?",
      "en": "What is important to you in life?"
    }
  },
  {
    "german": "interessant",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "interesting",
    "level": "A1",
    "related": [
      "langweilig (boring)",
      "spannend (exciting)",
      "Interesse (interest)"
    ],
    "exampleSentences": [
      {
        "de": "Das Buch ist sehr interessant.",
        "en": "The book is very interesting."
      },
      {
        "de": "Er erzählt interessante Geschichten (AKK).",
        "en": "He tells interesting stories."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) findest du interessant?",
      "en": "What do you find interesting?"
    }
  },
  {
    "german": "langweilig",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "boring",
    "level": "A2",
    "related": [
      "interessant (interesting)",
      "gelangweilt (bored)",
      "Langeweile (boredom)"
    ],
    "exampleSentences": [
      {
        "de": "Der Film war ziemlich langweilig.",
        "en": "The movie was quite boring."
      },
      {
        "de": "Mir (DAT) ist langweilig.",
        "en": "I am bored."
      }
    ],
    "practiceQuestion": {
      "de": "War der Unterricht heute langweilig?",
      "en": "Was class boring today?"
    }
  },
  {
    "german": "laut",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "loud",
    "level": "A1",
    "related": [
      "leise (quiet)",
      "Lärm (noise)",
      "Musik (music)"
    ],
    "exampleSentences": [
      {
        "de": "Die Musik ist zu laut.",
        "en": "The music is too loud."
      },
      {
        "de": "Er spricht sehr laut.",
        "en": "He speaks very loudly."
      }
    ],
    "practiceQuestion": {
      "de": "Ist es bei dir (DAT) zu Hause (DAT) oft laut?",
      "en": "Is it often loud at your home?"
    }
  },
  {
    "german": "leise",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "quiet",
    "level": "A1",
    "related": [
      "laut (loud)",
      "ruhig (calm)",
      "still (silent)"
    ],
    "exampleSentences": [
      {
        "de": "Sprich bitte leise, das Baby schläft.",
        "en": "Please speak quietly, the baby is sleeping."
      },
      {
        "de": "Es ist sehr leise im Haus (DAT).",
        "en": "It is very quiet in the house."
      }
    ],
    "practiceQuestion": {
      "de": "Ist es nachts leise in deiner Straße (DAT)?",
      "en": "Is it quiet at night on your street?"
    }
  },
  {
    "german": "sauber",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "clean",
    "level": "A1",
    "related": [
      "schmutzig (dirty)",
      "putzen (to clean)",
      "waschen (to wash)"
    ],
    "exampleSentences": [
      {
        "de": "Die Küche ist sehr sauber.",
        "en": "The kitchen is very clean."
      },
      {
        "de": "Ich mache mein Zimmer (AKK) sauber.",
        "en": "I am cleaning my room."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dein Zimmer gerade sauber?",
      "en": "Is your room clean right now?"
    }
  },
  {
    "german": "schmutzig",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "dirty",
    "level": "A2",
    "related": [
      "sauber (clean)",
      "waschen (to wash)",
      "Schmutz (dirt)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Schuhe sind schmutzig.",
        "en": "My shoes are dirty."
      },
      {
        "de": "Das Wasser im Fluss (DAT) ist schmutzig.",
        "en": "The water in the river is dirty."
      }
    ],
    "practiceQuestion": {
      "de": "Sind deine Schuhe oft schmutzig?",
      "en": "Are your shoes often dirty?"
    }
  },
  {
    "german": "voll",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "full",
    "level": "A1",
    "related": [
      "leer (empty)",
      "Glas (glass)",
      "genug (enough)"
    ],
    "exampleSentences": [
      {
        "de": "Das Glas ist voll mit Wasser (DAT).",
        "en": "The glass is full of water."
      },
      {
        "de": "Der Bus war heute sehr voll.",
        "en": "The bus was very full today."
      }
    ],
    "practiceQuestion": {
      "de": "War der Bus heute voll?",
      "en": "Was the bus full today?"
    }
  },
  {
    "german": "leer",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "empty",
    "level": "A1",
    "related": [
      "voll (full)",
      "nichts (nothing)",
      "Glas (glass)"
    ],
    "exampleSentences": [
      {
        "de": "Der Kühlschrank ist leer.",
        "en": "The fridge is empty."
      },
      {
        "de": "Mein Glas ist leer.",
        "en": "My glass is empty."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dein Kühlschrank gerade leer oder voll?",
      "en": "Is your fridge empty or full right now?"
    }
  },
  {
    "german": "stark",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "strong",
    "level": "A2",
    "related": [
      "schwach (weak)",
      "Kraft (strength)",
      "stark sein (to be strong)"
    ],
    "exampleSentences": [
      {
        "de": "Er ist sehr stark.",
        "en": "He is very strong."
      },
      {
        "de": "Der Kaffee ist heute stark.",
        "en": "The coffee is strong today."
      }
    ],
    "practiceQuestion": {
      "de": "Trinkst du deinen Kaffee (AKK) stark?",
      "en": "Do you drink your coffee strong?"
    }
  },
  {
    "german": "schwach",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "weak",
    "level": "A2",
    "related": [
      "stark (strong)",
      "krank (sick)",
      "müde (tired)"
    ],
    "exampleSentences": [
      {
        "de": "Nach der Krankheit (DAT) fühlt er sich (AKK) schwach.",
        "en": "After the illness he feels weak."
      },
      {
        "de": "Das Signal ist sehr schwach.",
        "en": "The signal is very weak."
      }
    ],
    "practiceQuestion": {
      "de": "Fühlst du dich (AKK) manchmal schwach?",
      "en": "Do you sometimes feel weak?"
    }
  },
  {
    "german": "reich",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "rich",
    "level": "A2",
    "related": [
      "arm (poor)",
      "Geld (money)",
      "Reichtum (wealth)"
    ],
    "exampleSentences": [
      {
        "de": "Seine Familie ist sehr reich.",
        "en": "His family is very rich."
      },
      {
        "de": "Reich zu sein macht nicht automatisch glücklich.",
        "en": "Being rich doesn't automatically make you happy."
      }
    ],
    "practiceQuestion": {
      "de": "Was bedeutet für dich (AKK), reich zu sein?",
      "en": "What does being rich mean to you?"
    }
  },
  {
    "german": "arm",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "poor",
    "level": "A2",
    "related": [
      "reich (rich)",
      "Geld (money)",
      "Armut (poverty)"
    ],
    "exampleSentences": [
      {
        "de": "Die Familie war früher sehr arm.",
        "en": "The family was very poor in the past."
      },
      {
        "de": "Viele Menschen in der Stadt (DAT) sind arm.",
        "en": "Many people in the city are poor."
      }
    ],
    "practiceQuestion": {
      "de": "Gibt es viele arme Menschen (AKK) in deiner Stadt (DAT)?",
      "en": "Are there many poor people in your city?"
    }
  },
  {
    "german": "lang",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "long",
    "level": "A1",
    "related": [
      "kurz (short)",
      "Länge (length)",
      "groß (tall)"
    ],
    "exampleSentences": [
      {
        "de": "Sie hat lange Haare (AKK).",
        "en": "She has long hair."
      },
      {
        "de": "Der Film war sehr lang.",
        "en": "The movie was very long."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du lange oder kurze Haare (AKK)?",
      "en": "Do you have long or short hair?"
    }
  },
  {
    "german": "kurz",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "short",
    "level": "A1",
    "related": [
      "lang (long)",
      "klein (small)",
      "Kürze (brevity)"
    ],
    "exampleSentences": [
      {
        "de": "Der Rock ist sehr kurz.",
        "en": "The skirt is very short."
      },
      {
        "de": "Wir haben nur kurze Zeit (AKK).",
        "en": "We only have a short time."
      }
    ],
    "practiceQuestion": {
      "de": "Wie kurz ist deine Mittagspause?",
      "en": "How short is your lunch break?"
    }
  },
  {
    "german": "hoch",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "high / tall",
    "level": "A1",
    "related": [
      "niedrig (low)",
      "groß (big)",
      "Berg (mountain)"
    ],
    "exampleSentences": [
      {
        "de": "Der Berg ist sehr hoch.",
        "en": "The mountain is very high."
      },
      {
        "de": "Die Preise sind hoch.",
        "en": "The prices are high."
      }
    ],
    "practiceQuestion": {
      "de": "Wie hoch ist der höchste Berg in deinem Land (DAT)?",
      "en": "How high is the highest mountain in your country?"
    }
  },
  {
    "german": "hell",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "bright / light",
    "level": "A2",
    "related": [
      "dunkel (dark)",
      "Licht (light)",
      "Sonne (sun)"
    ],
    "exampleSentences": [
      {
        "de": "Das Zimmer ist sehr hell.",
        "en": "The room is very bright."
      },
      {
        "de": "Im Sommer (DAT) ist es abends noch hell.",
        "en": "In summer it is still bright in the evening."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dein Zimmer hell oder dunkel?",
      "en": "Is your room bright or dark?"
    }
  },
  {
    "german": "dunkel",
    "wordType": "adjective",
    "article": null,
    "plural": null,
    "english": "dark",
    "level": "A2",
    "related": [
      "hell (bright)",
      "Nacht (night)",
      "schwarz (black)"
    ],
    "exampleSentences": [
      {
        "de": "Im Winter (DAT) wird es früh dunkel.",
        "en": "In winter it gets dark early."
      },
      {
        "de": "Der Keller ist dunkel und kalt.",
        "en": "The basement is dark and cold."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr (AKK) wird es bei dir (DAT) dunkel?",
      "en": "What time does it get dark at your place?"
    }
  },
  {
    "german": "auch",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "also / too",
    "level": "A1",
    "related": [
      "sowohl (as well)",
      "ebenfalls (likewise)",
      "noch (also)"
    ],
    "exampleSentences": [
      {
        "de": "Ich komme auch zur Party (DAT).",
        "en": "I am also coming to the party."
      },
      {
        "de": "Er mag Kaffee (AKK), ich auch.",
        "en": "He likes coffee, me too."
      }
    ],
    "practiceQuestion": {
      "de": "Magst du auch Kaffee (AKK)?",
      "en": "Do you also like coffee?"
    }
  },
  {
    "german": "sehr",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "very",
    "level": "A1",
    "related": [
      "ziemlich (quite)",
      "total (totally)",
      "viel (a lot)"
    ],
    "exampleSentences": [
      {
        "de": "Das Essen ist sehr lecker.",
        "en": "The food is very tasty."
      },
      {
        "de": "Ich bin sehr müde.",
        "en": "I am very tired."
      }
    ],
    "practiceQuestion": {
      "de": "Bist du heute sehr müde?",
      "en": "Are you very tired today?"
    }
  },
  {
    "german": "nur",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "only",
    "level": "A1",
    "related": [
      "bloß (just)",
      "ausschließlich (exclusively)",
      "allein (only/alone)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe nur zehn Euro (AKK).",
        "en": "I only have ten euros."
      },
      {
        "de": "Er spricht nur Deutsch (AKK).",
        "en": "He only speaks German."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Geld (AKK) hast du nur noch?",
      "en": "How much money do you have left?"
    }
  },
  {
    "german": "schon",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "already",
    "level": "A1",
    "related": [
      "noch nicht (not yet)",
      "bereits (already)",
      "jetzt (now)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe schon gegessen.",
        "en": "I have already eaten."
      },
      {
        "de": "Bist du schon fertig?",
        "en": "Are you already finished?"
      }
    ],
    "practiceQuestion": {
      "de": "Bist du schon fertig mit der Arbeit (DAT)?",
      "en": "Are you already finished with the work?"
    }
  },
  {
    "german": "noch",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "still / yet",
    "level": "A1",
    "related": [
      "schon (already)",
      "immer noch (still)",
      "jetzt (now)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bin noch nicht fertig.",
        "en": "I am not finished yet."
      },
      {
        "de": "Er schläft noch.",
        "en": "He is still sleeping."
      }
    ],
    "practiceQuestion": {
      "de": "Schläfst du noch?",
      "en": "Are you still sleeping?"
    }
  },
  {
    "german": "immer",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "always",
    "level": "A1",
    "related": [
      "nie (never)",
      "oft (often)",
      "manchmal (sometimes)"
    ],
    "exampleSentences": [
      {
        "de": "Sie kommt immer pünktlich.",
        "en": "She always comes on time."
      },
      {
        "de": "Ich trinke immer Kaffee (AKK) am Morgen (DAT).",
        "en": "I always drink coffee in the morning."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du immer am Morgen (DAT)?",
      "en": "What do you always do in the morning?"
    }
  },
  {
    "german": "nie",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "never",
    "level": "A1",
    "related": [
      "immer (always)",
      "niemals (never)",
      "selten (rarely)"
    ],
    "exampleSentences": [
      {
        "de": "Er ist nie pünktlich.",
        "en": "He is never on time."
      },
      {
        "de": "Ich esse nie Fleisch (AKK).",
        "en": "I never eat meat."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du nie Fleisch (AKK)?",
      "en": "Do you never eat meat?"
    }
  },
  {
    "german": "oft",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "often",
    "level": "A1",
    "related": [
      "manchmal (sometimes)",
      "selten (rarely)",
      "immer (always)"
    ],
    "exampleSentences": [
      {
        "de": "Wir gehen oft ins Kino (AKK).",
        "en": "We often go to the cinema."
      },
      {
        "de": "Sie ruft mich (AKK) oft an.",
        "en": "She calls me often."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft gehst du ins Kino (AKK)?",
      "en": "How often do you go to the cinema?"
    }
  },
  {
    "german": "manchmal",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "sometimes",
    "level": "A1",
    "related": [
      "oft (often)",
      "selten (rarely)",
      "immer (always)"
    ],
    "exampleSentences": [
      {
        "de": "Manchmal bin ich sehr müde.",
        "en": "Sometimes I am very tired."
      },
      {
        "de": "Wir essen manchmal im Restaurant (DAT).",
        "en": "We sometimes eat at a restaurant."
      }
    ],
    "practiceQuestion": {
      "de": "Isst du manchmal im Restaurant (DAT)?",
      "en": "Do you sometimes eat at a restaurant?"
    }
  },
  {
    "german": "vielleicht",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "maybe / perhaps",
    "level": "A1",
    "related": [
      "vermutlich (probably)",
      "vielleicht nicht (maybe not)",
      "vielleicht doch (maybe after all)"
    ],
    "exampleSentences": [
      {
        "de": "Vielleicht regnet es morgen.",
        "en": "Maybe it will rain tomorrow."
      },
      {
        "de": "Vielleicht komme ich später.",
        "en": "Maybe I'll come later."
      }
    ],
    "practiceQuestion": {
      "de": "Kommst du vielleicht morgen vorbei?",
      "en": "Will you maybe come by tomorrow?"
    }
  },
  {
    "german": "wirklich",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "really",
    "level": "A2",
    "related": [
      "echt (really/genuine)",
      "tatsächlich (actually)",
      "sehr (very)"
    ],
    "exampleSentences": [
      {
        "de": "Das ist wirklich interessant.",
        "en": "That is really interesting."
      },
      {
        "de": "Bist du wirklich sicher?",
        "en": "Are you really sure?"
      }
    ],
    "practiceQuestion": {
      "de": "Bist du dir (DAT) wirklich sicher?",
      "en": "Are you really sure?"
    }
  },
  {
    "german": "gern",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "gladly / like to",
    "level": "A1",
    "related": [
      "mögen (to like)",
      "lieber (prefer)",
      "am liebsten (most of all)"
    ],
    "exampleSentences": [
      {
        "de": "Ich esse gern Pizza (AKK).",
        "en": "I like to eat pizza."
      },
      {
        "de": "Sie hilft gern anderen Menschen (DAT).",
        "en": "She likes to help other people."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) isst du gern?",
      "en": "What do you like to eat?"
    }
  },
  {
    "german": "zusammen",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "together",
    "level": "A1",
    "related": [
      "allein (alone)",
      "mit (with)",
      "Gruppe (group)"
    ],
    "exampleSentences": [
      {
        "de": "Wir wohnen zusammen in einer Wohnung (DAT).",
        "en": "We live together in an apartment."
      },
      {
        "de": "Lass uns (AKK) zusammen essen gehen.",
        "en": "Let's go eat together."
      }
    ],
    "practiceQuestion": {
      "de": "Wohnst du mit jemandem (DAT) zusammen?",
      "en": "Do you live with someone together?"
    }
  },
  {
    "german": "allein",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "alone",
    "level": "A1",
    "related": [
      "zusammen (together)",
      "einsam (lonely)",
      "selbst (self)"
    ],
    "exampleSentences": [
      {
        "de": "Ich wohne allein in meiner Wohnung (DAT).",
        "en": "I live alone in my apartment."
      },
      {
        "de": "Er reist gern allein.",
        "en": "He likes to travel alone."
      }
    ],
    "practiceQuestion": {
      "de": "Wohnst du allein oder mit jemandem (DAT) zusammen?",
      "en": "Do you live alone or with someone?"
    }
  },
  {
    "german": "hier",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "here",
    "level": "A1",
    "related": [
      "dort (there)",
      "da (there)",
      "dorthin (to there)"
    ],
    "exampleSentences": [
      {
        "de": "Ich wohne seit zehn Jahren (DAT) hier.",
        "en": "I have lived here for ten years."
      },
      {
        "de": "Komm bitte hier her.",
        "en": "Please come here."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange wohnst du schon hier?",
      "en": "How long have you already lived here?"
    }
  },
  {
    "german": "dort",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "there",
    "level": "A1",
    "related": [
      "hier (here)",
      "da (there)",
      "dorthin (to there)"
    ],
    "exampleSentences": [
      {
        "de": "Dort steht unser Auto.",
        "en": "Our car is standing there."
      },
      {
        "de": "Wir waren letztes Jahr (AKK) dort.",
        "en": "We were there last year."
      }
    ],
    "practiceQuestion": {
      "de": "Warst du schon einmal dort?",
      "en": "Have you ever been there?"
    }
  },
  {
    "german": "oben",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "above / upstairs",
    "level": "A2",
    "related": [
      "unten (below)",
      "Dach (roof)",
      "hoch (high)"
    ],
    "exampleSentences": [
      {
        "de": "Mein Zimmer ist oben.",
        "en": "My room is upstairs."
      },
      {
        "de": "Die Katze sitzt oben auf dem Schrank (DAT).",
        "en": "The cat sits on top of the cupboard."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dein Zimmer oben oder unten?",
      "en": "Is your room upstairs or downstairs?"
    }
  },
  {
    "german": "unten",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "below / downstairs",
    "level": "A2",
    "related": [
      "oben (above)",
      "Keller (basement)",
      "unter (under)"
    ],
    "exampleSentences": [
      {
        "de": "Die Küche ist unten.",
        "en": "The kitchen is downstairs."
      },
      {
        "de": "Warte unten auf mich (AKK).",
        "en": "Wait for me downstairs."
      }
    ],
    "practiceQuestion": {
      "de": "Ist die Küche bei dir (DAT) oben oder unten?",
      "en": "Is the kitchen upstairs or downstairs at your place?"
    }
  },
  {
    "german": "draußen",
    "wordType": "adverb",
    "article": null,
    "plural": null,
    "english": "outside",
    "level": "A1",
    "related": [
      "drinnen (inside)",
      "Garten (garden)",
      "Wetter (weather)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kinder spielen draußen.",
        "en": "The children play outside."
      },
      {
        "de": "Es ist kalt draußen.",
        "en": "It is cold outside."
      }
    ],
    "practiceQuestion": {
      "de": "Ist es kalt draußen?",
      "en": "Is it cold outside?"
    }
  },
  {
    "german": "in",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "in / into",
    "level": "A1",
    "related": [
      "auf (on)",
      "an (at)",
      "aus (out of)"
    ],
    "exampleSentences": [
      {
        "de": "Das Buch ist in der Tasche (DAT).",
        "en": "The book is in the bag."
      },
      {
        "de": "Wir wohnen in Berlin (DAT).",
        "en": "We live in Berlin."
      }
    ],
    "practiceQuestion": {
      "de": "In welcher Stadt (DAT) wohnst du?",
      "en": "In which city do you live?"
    }
  },
  {
    "german": "an",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "at / on",
    "level": "A1",
    "related": [
      "auf (on)",
      "in (in)",
      "neben (next to)"
    ],
    "exampleSentences": [
      {
        "de": "Das Bild hängt an der Wand (DAT).",
        "en": "The picture hangs on the wall."
      },
      {
        "de": "Wir treffen uns (AKK) am Montag (DAT).",
        "en": "We meet on Monday."
      }
    ],
    "practiceQuestion": {
      "de": "Wann treffen wir uns (AKK), an welchem Tag (DAT)?",
      "en": "When do we meet, on which day?"
    }
  },
  {
    "german": "auf",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "on / onto",
    "level": "A1",
    "related": [
      "in (in)",
      "an (at)",
      "über (over)"
    ],
    "exampleSentences": [
      {
        "de": "Das Buch liegt auf dem Tisch (DAT).",
        "en": "The book lies on the table."
      },
      {
        "de": "Wir fahren auf die Autobahn (AKK).",
        "en": "We drive onto the highway."
      }
    ],
    "practiceQuestion": {
      "de": "Was liegt auf deinem Tisch (DAT)?",
      "en": "What is lying on your table?"
    }
  },
  {
    "german": "unter",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "under / below",
    "level": "A1",
    "related": [
      "über (above)",
      "auf (on)",
      "unten (below)"
    ],
    "exampleSentences": [
      {
        "de": "Die Katze schläft unter dem Tisch (DAT).",
        "en": "The cat sleeps under the table."
      },
      {
        "de": "Der Schlüssel liegt unter der Matte (DAT).",
        "en": "The key lies under the mat."
      }
    ],
    "practiceQuestion": {
      "de": "Wo liegt dein Schlüssel?",
      "en": "Where is your key?"
    }
  },
  {
    "german": "über",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "over / above / about",
    "level": "A1",
    "related": [
      "unter (under)",
      "auf (on)",
      "durch (through)"
    ],
    "exampleSentences": [
      {
        "de": "Die Brücke geht über den Fluss (AKK).",
        "en": "The bridge goes over the river."
      },
      {
        "de": "Wir sprechen über das Wetter (AKK).",
        "en": "We are talking about the weather."
      }
    ],
    "practiceQuestion": {
      "de": "Worüber sprecht ihr gerade?",
      "en": "What are you (plural) talking about right now?"
    }
  },
  {
    "german": "vor",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "in front of / before",
    "level": "A1",
    "related": [
      "hinter (behind)",
      "nach (after)",
      "neben (next to)"
    ],
    "exampleSentences": [
      {
        "de": "Das Auto steht vor dem Haus (DAT).",
        "en": "The car is parked in front of the house."
      },
      {
        "de": "Wir treffen uns (AKK) vor der Schule (DAT).",
        "en": "We meet in front of the school."
      }
    ],
    "practiceQuestion": {
      "de": "Wo treffen wir uns (AKK), vor der Schule (DAT)?",
      "en": "Where do we meet, in front of the school?"
    }
  },
  {
    "german": "hinter",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "behind",
    "level": "A2",
    "related": [
      "vor (in front of)",
      "neben (next to)",
      "zwischen (between)"
    ],
    "exampleSentences": [
      {
        "de": "Der Garten liegt hinter dem Haus (DAT).",
        "en": "The garden is behind the house."
      },
      {
        "de": "Er steht hinter mir (DAT) in der Schlange (DAT).",
        "en": "He is standing behind me in the line."
      }
    ],
    "practiceQuestion": {
      "de": "Was liegt hinter deinem Haus (DAT)?",
      "en": "What is behind your house?"
    }
  },
  {
    "german": "neben",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "next to",
    "level": "A1",
    "related": [
      "zwischen (between)",
      "vor (in front of)",
      "hinter (behind)"
    ],
    "exampleSentences": [
      {
        "de": "Die Schule ist neben dem Park (DAT).",
        "en": "The school is next to the park."
      },
      {
        "de": "Setz dich (AKK) neben mich (AKK).",
        "en": "Sit down next to me."
      }
    ],
    "practiceQuestion": {
      "de": "Was ist neben deiner Schule (DAT)?",
      "en": "What is next to your school?"
    }
  },
  {
    "german": "mit",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "with",
    "level": "A1",
    "related": [
      "ohne (without)",
      "zusammen (together)",
      "bei (at/with)"
    ],
    "exampleSentences": [
      {
        "de": "Ich fahre mit dem Bus (DAT) zur Arbeit (DAT).",
        "en": "I go to work by bus."
      },
      {
        "de": "Sie kommt mit ihrer Familie (DAT).",
        "en": "She is coming with her family."
      }
    ],
    "practiceQuestion": {
      "de": "Womit fährst du zur Arbeit (DAT)?",
      "en": "How (with what) do you get to work?"
    }
  },
  {
    "german": "ohne",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "without",
    "level": "A1",
    "related": [
      "mit (with)",
      "fehlen (to be missing)",
      "allein (alone)"
    ],
    "exampleSentences": [
      {
        "de": "Ich trinke meinen Kaffee (AKK) ohne Zucker (AKK).",
        "en": "I drink my coffee without sugar."
      },
      {
        "de": "Er geht ohne seine Jacke (AKK) raus.",
        "en": "He goes out without his jacket."
      }
    ],
    "practiceQuestion": {
      "de": "Trinkst du Kaffee (AKK) mit oder ohne Zucker?",
      "en": "Do you drink coffee with or without sugar?"
    }
  },
  {
    "german": "für",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "for",
    "level": "A1",
    "related": [
      "gegen (against)",
      "wegen (because of)",
      "von (from)"
    ],
    "exampleSentences": [
      {
        "de": "Das Geschenk ist für dich (AKK).",
        "en": "The gift is for you."
      },
      {
        "de": "Ich arbeite für eine große Firma (AKK).",
        "en": "I work for a big company."
      }
    ],
    "practiceQuestion": {
      "de": "Für wen (AKK) ist dieses Geschenk?",
      "en": "Who is this gift for?"
    }
  },
  {
    "german": "aus",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "from / out of",
    "level": "A1",
    "related": [
      "von (from)",
      "in (in)",
      "Herkunft (origin)"
    ],
    "exampleSentences": [
      {
        "de": "Ich komme aus Deutschland (DAT).",
        "en": "I come from Germany."
      },
      {
        "de": "Er nimmt das Buch (AKK) aus der Tasche (DAT).",
        "en": "He takes the book out of the bag."
      }
    ],
    "practiceQuestion": {
      "de": "Woher kommst du, aus welchem Land (DAT)?",
      "en": "Where are you from, from which country?"
    }
  },
  {
    "german": "von",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "from / of",
    "level": "A1",
    "related": [
      "aus (from)",
      "zu (to)",
      "bis (until)"
    ],
    "exampleSentences": [
      {
        "de": "Das Geschenk ist von meiner Mutter (DAT).",
        "en": "The gift is from my mother."
      },
      {
        "de": "Ich arbeite von Montag (DAT) bis Freitag (AKK).",
        "en": "I work from Monday to Friday."
      }
    ],
    "practiceQuestion": {
      "de": "Von wem (DAT) hast du dieses Geschenk (AKK) bekommen?",
      "en": "From whom did you get this gift?"
    }
  },
  {
    "german": "zu",
    "wordType": "preposition",
    "article": null,
    "plural": null,
    "english": "to / too",
    "level": "A1",
    "related": [
      "von (from)",
      "nach (to/after)",
      "zu viel (too much)"
    ],
    "exampleSentences": [
      {
        "de": "Ich gehe zu meiner Freundin (DAT).",
        "en": "I am going to my friend's place."
      },
      {
        "de": "Das ist mir (DAT) zu teuer.",
        "en": "That is too expensive for me."
      }
    ],
    "practiceQuestion": {
      "de": "Ist dir (DAT) das zu teuer?",
      "en": "Is that too expensive for you?"
    }
  },
  {
    "german": "und",
    "wordType": "conjunction",
    "article": null,
    "plural": null,
    "english": "and",
    "level": "A1",
    "related": [
      "oder (or)",
      "aber (but)",
      "auch (also)"
    ],
    "exampleSentences": [
      {
        "de": "Ich kaufe Brot (AKK) und Milch (AKK).",
        "en": "I buy bread and milk."
      },
      {
        "de": "Er ist groß und stark.",
        "en": "He is big and strong."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) kaufst du im Supermarkt (DAT), Brot (AKK) und was (AKK) noch?",
      "en": "What do you buy at the supermarket, bread and what else?"
    }
  },
  {
    "german": "oder",
    "wordType": "conjunction",
    "article": null,
    "plural": null,
    "english": "or",
    "level": "A1",
    "related": [
      "und (and)",
      "entweder (either)",
      "aber (but)"
    ],
    "exampleSentences": [
      {
        "de": "Möchtest du Tee (AKK) oder Kaffee (AKK)?",
        "en": "Would you like tea or coffee?"
      },
      {
        "de": "Kommst du heute oder morgen?",
        "en": "Are you coming today or tomorrow?"
      }
    ],
    "practiceQuestion": {
      "de": "Möchtest du Tee (AKK) oder Kaffee (AKK)?",
      "en": "Would you like tea or coffee?"
    }
  },
  {
    "german": "aber",
    "wordType": "conjunction",
    "article": null,
    "plural": null,
    "english": "but",
    "level": "A1",
    "related": [
      "sondern (but rather)",
      "doch (yet)",
      "trotzdem (nevertheless)"
    ],
    "exampleSentences": [
      {
        "de": "Ich möchte kommen, aber ich habe keine Zeit (AKK).",
        "en": "I would like to come, but I don't have time."
      },
      {
        "de": "Das Kleid ist schön, aber teuer.",
        "en": "The dress is beautiful but expensive."
      }
    ],
    "practiceQuestion": {
      "de": "Möchtest du kommen, aber hast du Zeit (AKK)?",
      "en": "Would you like to come, but do you have time?"
    }
  },
  {
    "german": "weil",
    "wordType": "conjunction",
    "article": null,
    "plural": null,
    "english": "because",
    "level": "A2",
    "related": [
      "denn (because)",
      "warum (why)",
      "deshalb (therefore)"
    ],
    "exampleSentences": [
      {
        "de": "Ich bleibe zu Hause (DAT), weil ich krank bin.",
        "en": "I am staying home because I am sick."
      },
      {
        "de": "Sie lernt Deutsch (AKK), weil sie in Berlin (DAT) arbeiten möchte.",
        "en": "She is learning German because she wants to work in Berlin."
      }
    ],
    "practiceQuestion": {
      "de": "Warum lernst du Deutsch (AKK)?",
      "en": "Why are you learning German?"
    }
  },
  {
    "german": "dass",
    "wordType": "conjunction",
    "article": null,
    "plural": null,
    "english": "that",
    "level": "A2",
    "related": [
      "weil (because)",
      "ob (whether)",
      "denken (to think)"
    ],
    "exampleSentences": [
      {
        "de": "Ich weiß, dass du müde bist.",
        "en": "I know that you are tired."
      },
      {
        "de": "Sie sagt, dass sie morgen kommt.",
        "en": "She says that she is coming tomorrow."
      }
    ],
    "practiceQuestion": {
      "de": "Weißt du, dass morgen ein Feiertag ist?",
      "en": "Do you know that tomorrow is a holiday?"
    }
  },
  {
    "german": "wenn",
    "wordType": "conjunction",
    "article": null,
    "plural": null,
    "english": "if / when",
    "level": "A2",
    "related": [
      "falls (in case)",
      "dann (then)",
      "obwohl (although)"
    ],
    "exampleSentences": [
      {
        "de": "Wenn es regnet, bleiben wir zu Hause (DAT).",
        "en": "If it rains, we stay home."
      },
      {
        "de": "Ruf mich (AKK) an, wenn du Zeit (AKK) hast.",
        "en": "Call me when you have time."
      }
    ],
    "practiceQuestion": {
      "de": "Was (AKK) machst du, wenn es regnet?",
      "en": "What do you do if it rains?"
    }
  },
  {
    "german": "denn",
    "wordType": "conjunction",
    "article": null,
    "plural": null,
    "english": "because / for",
    "level": "B1",
    "related": [
      "weil (because)",
      "da (since)",
      "deshalb (therefore)"
    ],
    "exampleSentences": [
      {
        "de": "Er bleibt zu Hause (DAT), denn er ist krank.",
        "en": "He stays home, for he is sick."
      },
      {
        "de": "Wir gehen schnell, denn es wird dunkel.",
        "en": "We are going quickly, because it is getting dark."
      }
    ],
    "practiceQuestion": {
      "de": "Warum bleibt er heute zu Hause (DAT)?",
      "en": "Why is he staying home today?"
    }
  }
]
;

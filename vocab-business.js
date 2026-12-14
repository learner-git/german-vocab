const VOCAB_BUSINESS = [
  {
    "german": "das Deployment",
    "wordType": "noun",
    "article": "das",
    "plural": "die Deployments",
    "english": "deployment",
    "level": "Business",
    "related": [
      "bereitstellen (to deploy/provide)",
      "der Rollback (rollback)"
    ],
    "exampleSentences": [
      {
        "de": "Das Deployment (NOM) ist heute Morgen fehlgeschlagen, deshalb müssen wir es neu anstoßen.",
        "en": "The deployment failed this morning, so we have to trigger it again."
      },
      {
        "de": "Wir planen das Deployment (AKK) für Freitagnachmittag, wenn weniger Nutzer aktiv sind.",
        "en": "We're planning the deployment for Friday afternoon, when fewer users are active."
      }
    ],
    "practiceQuestion": {
      "de": "Wann ist das letzte Deployment schiefgelaufen?",
      "en": "When did the last deployment go wrong?"
    }
  },
  {
    "german": "die Bereitstellung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Bereitstellungen",
    "english": "provisioning / deployment",
    "level": "Business",
    "related": [
      "bereitstellen (to provide)",
      "das Deployment (deployment)"
    ],
    "exampleSentences": [
      {
        "de": "Die Bereitstellung (NOM) neuer Server dauert bei uns normalerweise nur wenige Minuten.",
        "en": "Provisioning new servers usually only takes a few minutes for us."
      },
      {
        "de": "Ohne automatisierte Bereitstellung (AKK) müssten wir jeden Server manuell einrichten.",
        "en": "Without automated provisioning, we'd have to set up every server manually."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert die Bereitstellung eines neuen Servers?",
      "en": "How long does provisioning a new server take?"
    }
  },
  {
    "german": "der Server",
    "wordType": "noun",
    "article": "der",
    "plural": "die Server",
    "english": "server",
    "level": "Business",
    "related": [
      "das Rechenzentrum (data center)",
      "der Ausfall (outage)"
    ],
    "exampleSentences": [
      {
        "de": "Der Server (NOM) in Frankfurt ist seit zehn Minuten nicht erreichbar.",
        "en": "The server in Frankfurt has been unreachable for ten minutes."
      },
      {
        "de": "Könnten Sie bitte den Server (AKK) neu starten, bevor Sie Feierabend machen?",
        "en": "Could you please restart the server before you finish for the day?"
      }
    ],
    "practiceQuestion": {
      "de": "Auf welchem Server läuft die Produktionsumgebung?",
      "en": "Which server is the production environment running on?"
    }
  },
  {
    "german": "die Serverfarm",
    "wordType": "noun",
    "article": "die",
    "plural": "die Serverfarmen",
    "english": "server farm",
    "level": "Business",
    "related": [
      "das Rechenzentrum (data center)",
      "die Lastverteilung (load balancing)"
    ],
    "exampleSentences": [
      {
        "de": "Unsere Serverfarm (NOM) in Irland übernimmt den Großteil des europäischen Datenverkehrs.",
        "en": "Our server farm in Ireland handles most of the European traffic."
      },
      {
        "de": "Die neue Serverfarm (AKK) haben wir speichereffizienter als die alte ausgelegt.",
        "en": "We designed the new server farm to be more storage-efficient than the old one."
      }
    ],
    "practiceQuestion": {
      "de": "Wo steht die Serverfarm, die unsere App betreibt?",
      "en": "Where is the server farm that runs our app located?"
    }
  },
  {
    "german": "das Rechenzentrum",
    "wordType": "noun",
    "article": "das",
    "plural": "die Rechenzentren",
    "english": "data center",
    "level": "Business",
    "related": [
      "der Server (server)",
      "die Hochverfügbarkeit (high availability)"
    ],
    "exampleSentences": [
      {
        "de": "Das Rechenzentrum (NOM) in Wien wird gerade auf erneuerbare Energie umgestellt.",
        "en": "The data center in Vienna is currently being switched over to renewable energy."
      },
      {
        "de": "Nach dem Stromausfall musste das Rechenzentrum (AKK) auf den Notstromgenerator umschalten.",
        "en": "After the power outage, the data center had to switch over to the backup generator."
      }
    ],
    "practiceQuestion": {
      "de": "In welchem Rechenzentrum liegen unsere Kundendaten?",
      "en": "In which data center is our customer data stored?"
    }
  },
  {
    "german": "die Cloud",
    "wordType": "noun",
    "article": "die",
    "plural": "die Clouds",
    "english": "cloud",
    "level": "Business",
    "related": [
      "das Hosting (hosting)",
      "der Cloud-Speicher (cloud storage)"
    ],
    "exampleSentences": [
      {
        "de": "Wir haben fast alle Workloads in die Cloud (AKK) migriert.",
        "en": "We've migrated almost all workloads to the cloud."
      },
      {
        "de": "In der Cloud (DAT) zahlen wir nur für die Ressourcen, die wir tatsächlich nutzen.",
        "en": "In the cloud, we only pay for the resources we actually use."
      }
    ],
    "practiceQuestion": {
      "de": "Seit wann läuft unsere Anwendung in der Cloud?",
      "en": "Since when has our application been running in the cloud?"
    }
  },
  {
    "german": "das Hosting",
    "wordType": "noun",
    "article": "das",
    "plural": "",
    "english": "hosting",
    "level": "Business",
    "related": [
      "der Server (server)",
      "die Cloud (cloud)"
    ],
    "exampleSentences": [
      {
        "de": "Das Hosting (NOM) der Website haben wir an einen externen Anbieter ausgelagert.",
        "en": "We've outsourced the hosting of the website to an external provider."
      },
      {
        "de": "Für das Hosting (AKK) unserer Datenbank brauchen wir mehr Redundanz.",
        "en": "For the hosting of our database, we need more redundancy."
      }
    ],
    "practiceQuestion": {
      "de": "Wer kümmert sich bei uns um das Hosting der Kundenportale?",
      "en": "Who at our company handles the hosting of the customer portals?"
    }
  },
  {
    "german": "der Speicherplatz",
    "wordType": "noun",
    "article": "der",
    "plural": "die Speicherplätze",
    "english": "storage space",
    "level": "Business",
    "related": [
      "der Cloud-Speicher (cloud storage)",
      "die Bandbreite (bandwidth)"
    ],
    "exampleSentences": [
      {
        "de": "Uns geht der Speicherplatz (NOM) auf dem Produktionsserver langsam aus.",
        "en": "We're slowly running out of storage space on the production server."
      },
      {
        "de": "Wir haben zusätzlichen Speicherplatz (AKK) gebucht, um die Logdateien länger aufzubewahren.",
        "en": "We booked additional storage space to keep the log files longer."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Speicherplatz brauchen wir noch für die Backups?",
      "en": "How much storage space do we still need for the backups?"
    }
  },
  {
    "german": "der Cloud-Speicher",
    "wordType": "noun",
    "article": "der",
    "plural": "die Cloud-Speicher",
    "english": "cloud storage",
    "level": "Business",
    "related": [
      "der Speicherplatz (storage space)",
      "die Datensicherung (data backup)"
    ],
    "exampleSentences": [
      {
        "de": "Der Cloud-Speicher (NOM) wird automatisch repliziert, falls eine Region ausfällt.",
        "en": "The cloud storage is automatically replicated in case a region goes down."
      },
      {
        "de": "Wir verschlüsseln alle Dateien, bevor wir sie in den Cloud-Speicher (AKK) hochladen.",
        "en": "We encrypt all files before uploading them to cloud storage."
      }
    ],
    "practiceQuestion": {
      "de": "Welcher Anbieter stellt unseren Cloud-Speicher bereit?",
      "en": "Which provider supplies our cloud storage?"
    }
  },
  {
    "german": "die Skalierbarkeit",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "scalability",
    "level": "Business",
    "related": [
      "skalieren (to scale)",
      "die Hochverfügbarkeit (high availability)"
    ],
    "exampleSentences": [
      {
        "de": "Die Skalierbarkeit (NOM) des Systems war uns beim Architekturentwurf besonders wichtig.",
        "en": "Scalability of the system was especially important to us during the architecture design."
      },
      {
        "de": "Ohne Container hätten wir die Skalierbarkeit (AKK) der Anwendung nie so schnell erreicht.",
        "en": "Without containers, we would never have achieved the application's scalability so quickly."
      }
    ],
    "practiceQuestion": {
      "de": "Wie testen wir die Skalierbarkeit vor dem großen Produktlaunch?",
      "en": "How do we test scalability before the big product launch?"
    }
  },
  {
    "german": "skalieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to scale",
    "level": "Business",
    "related": [
      "die Skalierbarkeit (scalability)",
      "die Lastverteilung (load balancing)"
    ],
    "exampleSentences": [
      {
        "de": "Bei einem plötzlichen Besucheransturm skaliert das System automatisch hoch.",
        "en": "When there's a sudden surge in visitors, the system automatically scales up."
      },
      {
        "de": "Wir müssen die Datenbank (AKK) separat skalieren, da sie der eigentliche Flaschenhals ist.",
        "en": "We need to scale the database separately, since it's the actual bottleneck."
      }
    ],
    "practiceQuestion": {
      "de": "Wie schnell können wir bei einem Lastanstieg skalieren?",
      "en": "How quickly can we scale when there's a spike in load?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "skaliert"
    }
  },
  {
    "german": "die Lastverteilung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Lastverteilungen",
    "english": "load balancing",
    "level": "Business",
    "related": [
      "skalieren (to scale)",
      "der Durchsatz (throughput)"
    ],
    "exampleSentences": [
      {
        "de": "Die Lastverteilung (NOM) leitet Anfragen gleichmäßig auf alle drei Instanzen um.",
        "en": "Load balancing routes requests evenly across all three instances."
      },
      {
        "de": "Ohne vernünftige Lastverteilung (AKK) wäre eine Instanz sofort überlastet.",
        "en": "Without proper load balancing, one instance would be overloaded immediately."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Regel nutzen wir für die Lastverteilung zwischen den Instanzen?",
      "en": "Which rule do we use for load balancing between the instances?"
    }
  },
  {
    "german": "die Firewall",
    "wordType": "noun",
    "article": "die",
    "plural": "die Firewalls",
    "english": "firewall",
    "level": "Business",
    "related": [
      "die Verschlüsselung (encryption)",
      "der Zugriff (access)"
    ],
    "exampleSentences": [
      {
        "de": "Die Firewall (NOM) hat den verdächtigen Datenverkehr sofort blockiert.",
        "en": "The firewall immediately blocked the suspicious traffic."
      },
      {
        "de": "Wir müssen die Firewall (AKK) anpassen, damit der neue Dienst nach außen kommunizieren kann.",
        "en": "We need to adjust the firewall so the new service can communicate externally."
      }
    ],
    "practiceQuestion": {
      "de": "Wer hat zuletzt die Regeln der Firewall geändert?",
      "en": "Who last changed the firewall rules?"
    }
  },
  {
    "german": "die Verschlüsselung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Verschlüsselungen",
    "english": "encryption",
    "level": "Business",
    "related": [
      "verschlüsseln (to encrypt)",
      "die Authentifizierung (authentication)"
    ],
    "exampleSentences": [
      {
        "de": "Die Verschlüsselung (NOM) der Datenbank ist seit letztem Quartal verpflichtend.",
        "en": "Encryption of the database has been mandatory since last quarter."
      },
      {
        "de": "Für die Verschlüsselung (AKK) der Backups verwenden wir einen separaten Schlüssel.",
        "en": "For the encryption of the backups, we use a separate key."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Verschlüsselung setzen wir für ruhende Daten ein?",
      "en": "Which encryption do we use for data at rest?"
    }
  },
  {
    "german": "verschlüsseln",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to encrypt",
    "level": "Business",
    "related": [
      "die Verschlüsselung (encryption)",
      "die Schwachstelle (vulnerability)"
    ],
    "exampleSentences": [
      {
        "de": "Wir verschlüsseln sämtliche Kundendaten sowohl bei der Übertragung als auch im Ruhezustand.",
        "en": "We encrypt all customer data both in transit and at rest."
      },
      {
        "de": "Habt ihr die Konfigurationsdatei (AKK) schon verschlüsselt, bevor ihr sie committet?",
        "en": "Have you already encrypted the configuration file before committing it?"
      }
    ],
    "practiceQuestion": {
      "de": "Warum verschlüsseln wir die API-Schlüssel nicht im Repository?",
      "en": "Why don't we encrypt the API keys in the repository?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "verschlüsselt"
    }
  },
  {
    "german": "das Incident",
    "wordType": "noun",
    "article": "das",
    "plural": "die Incidents",
    "english": "incident",
    "level": "Business",
    "related": [
      "der Ausfall (outage)",
      "der Alarm (alert)"
    ],
    "exampleSentences": [
      {
        "de": "Wir haben gerade ein kritisches Incident (AKK) im Zahlungssystem eröffnet.",
        "en": "We've just opened a critical incident in the payment system."
      },
      {
        "de": "Das Incident (NOM) wurde innerhalb von zwanzig Minuten behoben.",
        "en": "The incident was resolved within twenty minutes."
      }
    ],
    "practiceQuestion": {
      "de": "Wer übernimmt heute die Rolle des Incident Commanders?",
      "en": "Who's taking the incident commander role today?"
    }
  },
  {
    "german": "die Wartungsarbeiten",
    "wordType": "noun",
    "article": "die",
    "plural": "die Wartungsarbeiten",
    "english": "maintenance work",
    "level": "Business",
    "related": [
      "der Notfallplan (disaster recovery plan)",
      "das Backup (backup)"
    ],
    "exampleSentences": [
      {
        "de": "Die Wartungsarbeiten (NOM) finden in der Nacht von Samstag auf Sonntag statt.",
        "en": "The maintenance work takes place during the night from Saturday to Sunday."
      },
      {
        "de": "Wegen der Wartungsarbeiten (GEN) wird der Dienst für zwei Stunden nicht erreichbar sein.",
        "en": "Because of the maintenance work, the service will be unreachable for two hours."
      }
    ],
    "practiceQuestion": {
      "de": "Haben wir die Kunden schon über die Wartungsarbeiten informiert?",
      "en": "Have we already informed the customers about the maintenance work?"
    }
  },
  {
    "german": "das Backup",
    "wordType": "noun",
    "article": "das",
    "plural": "die Backups",
    "english": "backup",
    "level": "Business",
    "related": [
      "die Datensicherung (data backup)",
      "wiederherstellen (to restore)"
    ],
    "exampleSentences": [
      {
        "de": "Zum Glück hatten wir ein aktuelles Backup (AKK), sonst wären die Daten verloren gewesen.",
        "en": "Luckily we had a recent backup, otherwise the data would have been lost."
      },
      {
        "de": "Das nächtliche Backup (NOM) läuft automatisch um drei Uhr morgens.",
        "en": "The nightly backup runs automatically at three in the morning."
      }
    ],
    "practiceQuestion": {
      "de": "Wann wurde das letzte Backup der Datenbank erstellt?",
      "en": "When was the last backup of the database created?"
    }
  },
  {
    "german": "die Datensicherung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Datensicherungen",
    "english": "data backup",
    "level": "Business",
    "related": [
      "das Backup (backup)",
      "die Wiederherstellung (restoration)"
    ],
    "exampleSentences": [
      {
        "de": "Die Datensicherung (NOM) erfolgt verschlüsselt und an zwei geografisch getrennten Standorten.",
        "en": "Data backup is encrypted and done at two geographically separated locations."
      },
      {
        "de": "Ohne regelmäßige Datensicherung (AKK) riskieren wir bei einem Ausfall einen Totalverlust.",
        "en": "Without regular data backup, we risk a total loss in the event of a failure."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft prüfen wir, ob die Datensicherung wirklich funktioniert?",
      "en": "How often do we check whether the data backup actually works?"
    }
  },
  {
    "german": "wiederherstellen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to restore",
    "level": "Business",
    "related": [
      "die Wiederherstellung (restoration)",
      "das Backup (backup)"
    ],
    "exampleSentences": [
      {
        "de": "Wir mussten die Datenbank aus dem gestrigen Backup wiederherstellen.",
        "en": "We had to restore the database from yesterday's backup."
      },
      {
        "de": "Kannst du den gelöschten Branch (AKK) aus der Git-Historie wiederherstellen?",
        "en": "Can you restore the deleted branch from the Git history?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert es, die Produktionsdatenbank wiederherzustellen?",
      "en": "How long does it take to restore the production database?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "wiederhergestellt"
    }
  },
  {
    "german": "die Wiederherstellung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Wiederherstellungen",
    "english": "restoration / recovery",
    "level": "Business",
    "related": [
      "wiederherstellen (to restore)",
      "der Notfallplan (disaster recovery plan)"
    ],
    "exampleSentences": [
      {
        "de": "Die Wiederherstellung (NOM) nach dem Ausfall hat insgesamt vierzig Minuten gedauert.",
        "en": "Recovery after the outage took forty minutes in total."
      },
      {
        "de": "Für die Wiederherstellung (AKK) kritischer Systeme haben wir ein eigenes Playbook.",
        "en": "For the recovery of critical systems, we have a dedicated playbook."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Schritte sind im Plan zur Wiederherstellung vorgesehen?",
      "en": "Which steps are specified in the recovery plan?"
    }
  },
  {
    "german": "der Notfallplan",
    "wordType": "noun",
    "article": "der",
    "plural": "die Notfallpläne",
    "english": "disaster recovery plan",
    "level": "Business",
    "related": [
      "die Wiederherstellung (restoration)",
      "die Hochverfügbarkeit (high availability)"
    ],
    "exampleSentences": [
      {
        "de": "Unser Notfallplan (NOM) sieht vor, bei einem Regionsausfall automatisch umzuschalten.",
        "en": "Our disaster recovery plan specifies switching over automatically if a region fails."
      },
      {
        "de": "Wir sollten den Notfallplan (AKK) dieses Quartal noch einmal durchtesten.",
        "en": "We should test the disaster recovery plan again this quarter."
      }
    ],
    "practiceQuestion": {
      "de": "Wann haben wir den Notfallplan zuletzt geübt?",
      "en": "When did we last rehearse the disaster recovery plan?"
    }
  },
  {
    "german": "die Hochverfügbarkeit",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "high availability",
    "level": "Business",
    "related": [
      "die Skalierbarkeit (scalability)",
      "der Ausfall (outage)"
    ],
    "exampleSentences": [
      {
        "de": "Für Hochverfügbarkeit (AKK) betreiben wir die Anwendung in zwei unabhängigen Rechenzentren.",
        "en": "For high availability, we run the application in two independent data centers."
      },
      {
        "de": "Die Hochverfügbarkeit (NOM) des Zahlungssystems hat für uns oberste Priorität.",
        "en": "High availability of the payment system is our top priority."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Maßnahmen garantieren die Hochverfügbarkeit unserer API?",
      "en": "Which measures guarantee the high availability of our API?"
    }
  },
  {
    "german": "die Versionsverwaltung",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "version control",
    "level": "Business",
    "related": [
      "das Repository (repository)",
      "der Branch (branch)"
    ],
    "exampleSentences": [
      {
        "de": "Ohne Versionsverwaltung (AKK) könnten wir Änderungen am Code kaum nachvollziehen.",
        "en": "Without version control, we could hardly track changes to the code."
      },
      {
        "de": "Die Versionsverwaltung (NOM) läuft bei uns komplett über Git.",
        "en": "Version control runs entirely through Git for us."
      }
    ],
    "practiceQuestion": {
      "de": "Seit wann nutzt das Team eine zentrale Versionsverwaltung?",
      "en": "Since when has the team been using centralized version control?"
    }
  },
  {
    "german": "das Repository",
    "wordType": "noun",
    "article": "das",
    "plural": "die Repositorys",
    "english": "repository",
    "level": "Business",
    "related": [
      "der Branch (branch)",
      "der Quellcode (source code)"
    ],
    "exampleSentences": [
      {
        "de": "Das Repository (NOM) enthält den gesamten Quellcode des Backends.",
        "en": "The repository contains all the source code for the backend."
      },
      {
        "de": "Bitte klone das Repository (AKK) und erstelle einen neuen Branch für den Bugfix.",
        "en": "Please clone the repository and create a new branch for the bugfix."
      }
    ],
    "practiceQuestion": {
      "de": "Wer hat Schreibzugriff auf dieses Repository?",
      "en": "Who has write access to this repository?"
    }
  },
  {
    "german": "der Quellcode",
    "wordType": "noun",
    "article": "der",
    "plural": "",
    "english": "source code",
    "level": "Business",
    "related": [
      "das Repository (repository)",
      "die Codequalität (code quality)"
    ],
    "exampleSentences": [
      {
        "de": "Der Quellcode (NOM) ist in mehrere Module aufgeteilt, um die Wartung zu erleichtern.",
        "en": "The source code is split into several modules to make maintenance easier."
      },
      {
        "de": "Bitte kommentiere den Quellcode (AKK) an den komplizierten Stellen ausführlicher.",
        "en": "Please comment the source code more thoroughly at the tricky parts."
      }
    ],
    "practiceQuestion": {
      "de": "Wo liegt der Quellcode für den Zahlungsdienst?",
      "en": "Where is the source code for the payment service located?"
    }
  },
  {
    "german": "der Quellcode-Zweig",
    "wordType": "noun",
    "article": "der",
    "plural": "die Quellcode-Zweige",
    "english": "source code branch",
    "level": "Business",
    "related": [
      "der Branch (branch)",
      "der Merge (merge)"
    ],
    "exampleSentences": [
      {
        "de": "Jeder Quellcode-Zweig (NOM) wird automatisch getestet, bevor er zusammengeführt werden darf.",
        "en": "Every source code branch is automatically tested before it may be merged."
      },
      {
        "de": "Wir benennen jeden Quellcode-Zweig (AKK) nach der zugehörigen Ticketnummer.",
        "en": "We name every source code branch after the corresponding ticket number."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Namenskonvention gilt für einen neuen Quellcode-Zweig?",
      "en": "Which naming convention applies to a new source code branch?"
    }
  },
  {
    "german": "der Branch",
    "wordType": "noun",
    "article": "der",
    "plural": "die Branches",
    "english": "branch",
    "level": "Business",
    "related": [
      "der Merge (merge)",
      "der Pull-Request (pull request)"
    ],
    "exampleSentences": [
      {
        "de": "Erstell dir bitte einen eigenen Branch (AKK), bevor du mit der Umsetzung anfängst.",
        "en": "Please create your own branch before you start the implementation."
      },
      {
        "de": "Der Branch (NOM) ist seit drei Tagen nicht mehr mit main synchronisiert.",
        "en": "The branch hasn't been synced with main for three days."
      }
    ],
    "practiceQuestion": {
      "de": "Von welchem Branch solltest du für den Hotfix abzweigen?",
      "en": "Which branch should you branch off from for the hotfix?"
    }
  },
  {
    "german": "der Merge",
    "wordType": "noun",
    "article": "der",
    "plural": "die Merges",
    "english": "merge",
    "level": "Business",
    "related": [
      "der Merge-Konflikt (merge conflict)",
      "der Branch (branch)"
    ],
    "exampleSentences": [
      {
        "de": "Der Merge (NOM) in den main-Branch ist ohne Konflikte durchgelaufen.",
        "en": "The merge into the main branch went through without conflicts."
      },
      {
        "de": "Bevor du den Merge (AKK) durchführst, lass bitte noch einmal die Tests laufen.",
        "en": "Before you do the merge, please run the tests once more."
      }
    ],
    "practiceQuestion": {
      "de": "Wann planst du den Merge deines Branches?",
      "en": "When are you planning the merge of your branch?"
    }
  },
  {
    "german": "der Merge-Konflikt",
    "wordType": "noun",
    "article": "der",
    "plural": "die Merge-Konflikte",
    "english": "merge conflict",
    "level": "Business",
    "related": [
      "der Merge (merge)",
      "der Branch (branch)"
    ],
    "exampleSentences": [
      {
        "de": "Der Merge-Konflikt (NOM) betraf nur eine einzige Zeile in der Konfigurationsdatei.",
        "en": "The merge conflict only affected a single line in the configuration file."
      },
      {
        "de": "Ich muss zuerst den Merge-Konflikt (AKK) auflösen, bevor ich pushen kann.",
        "en": "I first have to resolve the merge conflict before I can push."
      }
    ],
    "practiceQuestion": {
      "de": "Wie löst man am besten einen Merge-Konflikt in einer generierten Datei?",
      "en": "What's the best way to resolve a merge conflict in a generated file?"
    }
  },
  {
    "german": "committen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to commit",
    "level": "Business",
    "related": [
      "der Commit (commit)",
      "pushen (to push)"
    ],
    "exampleSentences": [
      {
        "de": "Hast du deine Änderungen schon gecommittet, bevor du Feierabend machst?",
        "en": "Have you already committed your changes before you leave for the day?"
      },
      {
        "de": "Bitte committe die Änderungen (AKK) in kleinen, nachvollziehbaren Schritten.",
        "en": "Please commit the changes in small, traceable steps."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft solltest du während eines Tages committen?",
      "en": "How often should you commit during a single day?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gecommittet"
    }
  },
  {
    "german": "der Commit",
    "wordType": "noun",
    "article": "der",
    "plural": "die Commits",
    "english": "commit",
    "level": "Business",
    "related": [
      "committen (to commit)",
      "der Quellcode (source code)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Commit (NOM) hat leider einen kritischen Fehler in die Produktionsumgebung gebracht.",
        "en": "Unfortunately, this commit introduced a critical bug into the production environment."
      },
      {
        "de": "Schreib bitte eine aussagekräftige Nachricht für den Commit (AKK).",
        "en": "Please write a meaningful message for the commit."
      }
    ],
    "practiceQuestion": {
      "de": "Welcher Commit hat diesen Fehler verursacht?",
      "en": "Which commit caused this bug?"
    }
  },
  {
    "german": "pushen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to push",
    "level": "Business",
    "related": [
      "committen (to commit)",
      "der Pull-Request (pull request)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du deine Änderungen schon pushen, damit ich sie reviewen kann?",
        "en": "Can you already push your changes so I can review them?"
      },
      {
        "de": "Vergiss nicht, den Branch (AKK) regelmäßig zu pushen, damit keine Arbeit verloren geht.",
        "en": "Don't forget to push the branch regularly so no work gets lost."
      }
    ],
    "practiceQuestion": {
      "de": "Warum konntest du deinen Branch gestern nicht pushen?",
      "en": "Why couldn't you push your branch yesterday?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gepusht"
    }
  },
  {
    "german": "der Pull-Request",
    "wordType": "noun",
    "article": "der",
    "plural": "die Pull-Requests",
    "english": "pull request",
    "level": "Business",
    "related": [
      "das Code-Review (code review)",
      "der Branch (branch)"
    ],
    "exampleSentences": [
      {
        "de": "Ich habe gerade einen Pull-Request (AKK) für den Bugfix erstellt.",
        "en": "I've just created a pull request for the bugfix."
      },
      {
        "de": "Der Pull-Request (NOM) wartet schon seit zwei Tagen auf ein Review.",
        "en": "The pull request has been waiting for a review for two days now."
      }
    ],
    "practiceQuestion": {
      "de": "Wer sollte deinen Pull-Request als Nächstes reviewen?",
      "en": "Who should review your pull request next?"
    }
  },
  {
    "german": "das Code-Review",
    "wordType": "noun",
    "article": "das",
    "plural": "die Code-Reviews",
    "english": "code review",
    "level": "Business",
    "related": [
      "den Code reviewen (to review the code)",
      "der Pull-Request (pull request)"
    ],
    "exampleSentences": [
      {
        "de": "Das Code-Review (NOM) hat zwei kleinere Verbesserungsvorschläge ergeben.",
        "en": "The code review resulted in two minor suggestions for improvement."
      },
      {
        "de": "Wir führen vor jedem Merge ein verpflichtendes Code-Review (AKK) durch.",
        "en": "We carry out a mandatory code review before every merge."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert bei euch im Schnitt ein Code-Review?",
      "en": "On average, how long does a code review take at your team?"
    }
  },
  {
    "german": "den Code reviewen",
    "wordType": "phrase",
    "article": "",
    "plural": "",
    "english": "to review the code",
    "level": "Business",
    "related": [
      "das Code-Review (code review)",
      "genehmigen (to approve)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du heute noch den Code reviewen, den ich gestern Abend gepusht habe?",
        "en": "Can you review the code I pushed last night sometime today?"
      },
      {
        "de": "Bevor wir mergen, sollte mindestens eine zweite Person den Code reviewen.",
        "en": "Before we merge, at least one other person should review the code."
      }
    ],
    "practiceQuestion": {
      "de": "Wer hat Zeit, heute den Code für den Pull-Request zu reviewen?",
      "en": "Who has time to review the code for the pull request today?"
    }
  },
  {
    "german": "die Codequalität",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "code quality",
    "level": "Business",
    "related": [
      "der Quellcode (source code)",
      "die Testabdeckung (test coverage)"
    ],
    "exampleSentences": [
      {
        "de": "Die Codequalität (NOM) hat sich seit der Einführung automatischer Linter deutlich verbessert.",
        "en": "Code quality has improved noticeably since we introduced automated linters."
      },
      {
        "de": "Wir messen die Codequalität (AKK) unter anderem an der Komplexität einzelner Funktionen.",
        "en": "We measure code quality, among other things, by the complexity of individual functions."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Werkzeuge nutzen wir, um die Codequalität zu überprüfen?",
      "en": "Which tools do we use to check code quality?"
    }
  },
  {
    "german": "die Pipeline",
    "wordType": "noun",
    "article": "die",
    "plural": "die Pipelines",
    "english": "pipeline",
    "level": "Business",
    "related": [
      "die CI/CD-Pipeline (CI/CD pipeline)",
      "der Build (build)"
    ],
    "exampleSentences": [
      {
        "de": "Die Pipeline (NOM) ist heute wegen eines fehlenden Abhängigkeitspakets fehlgeschlagen.",
        "en": "The pipeline failed today because of a missing dependency package."
      },
      {
        "de": "Wir haben die Pipeline (AKK) so erweitert, dass sie auch Sicherheitsscans durchführt.",
        "en": "We extended the pipeline so that it also runs security scans."
      }
    ],
    "practiceQuestion": {
      "de": "Warum ist die Pipeline für diesen Branch rot?",
      "en": "Why is the pipeline red for this branch?"
    }
  },
  {
    "german": "die CI/CD-Pipeline",
    "wordType": "noun",
    "article": "die",
    "plural": "die CI/CD-Pipelines",
    "english": "CI/CD pipeline",
    "level": "Business",
    "related": [
      "die Continuous Integration (continuous integration)",
      "deployen (to deploy)"
    ],
    "exampleSentences": [
      {
        "de": "Unsere CI/CD-Pipeline (NOM) baut, testet und deployt jede Änderung automatisch.",
        "en": "Our CI/CD pipeline automatically builds, tests, and deploys every change."
      },
      {
        "de": "Wir müssen die CI/CD-Pipeline (AKK) um einen zusätzlichen Sicherheitsschritt erweitern.",
        "en": "We need to extend the CI/CD pipeline with an additional security step."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange braucht die CI/CD-Pipeline von Commit bis Deployment?",
      "en": "How long does the CI/CD pipeline take from commit to deployment?"
    }
  },
  {
    "german": "die Continuous Integration",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "continuous integration",
    "level": "Business",
    "related": [
      "die CI/CD-Pipeline (CI/CD pipeline)",
      "der Unit-Test (unit test)"
    ],
    "exampleSentences": [
      {
        "de": "Dank Continuous Integration (DAT) fallen Konflikte zwischen Branches viel früher auf.",
        "en": "Thanks to continuous integration, conflicts between branches are caught much earlier."
      },
      {
        "de": "Die Continuous Integration (NOM) läuft bei jedem Push automatisch im Hintergrund.",
        "en": "Continuous integration runs automatically in the background on every push."
      }
    ],
    "practiceQuestion": {
      "de": "Seit wann praktiziert euer Team Continuous Integration?",
      "en": "Since when has your team been practicing continuous integration?"
    }
  },
  {
    "german": "die kontinuierliche Bereitstellung",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "continuous deployment",
    "level": "Business",
    "related": [
      "die Continuous Integration (continuous integration)",
      "deployen (to deploy)"
    ],
    "exampleSentences": [
      {
        "de": "Mit der kontinuierlichen Bereitstellung (DAT) landet jede genehmigte Änderung innerhalb von Minuten in Produktion.",
        "en": "With continuous deployment, every approved change goes live within minutes."
      },
      {
        "de": "Die kontinuierliche Bereitstellung (NOM) erfordert eine sehr zuverlässige Testabdeckung.",
        "en": "Continuous deployment requires very reliable test coverage."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Voraussetzungen brauchen wir für die kontinuierliche Bereitstellung?",
      "en": "What prerequisites do we need for continuous deployment?"
    }
  },
  {
    "german": "deployen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to deploy",
    "level": "Business",
    "related": [
      "das Deployment (deployment)",
      "bereitstellen (to provide/deploy)"
    ],
    "exampleSentences": [
      {
        "de": "Wir deployen neue Versionen normalerweise nur am Vormittag.",
        "en": "We usually only deploy new versions in the morning."
      },
      {
        "de": "Bitte deploye den Bugfix (AKK) erst, nachdem das Code-Review abgeschlossen ist.",
        "en": "Please don't deploy the bugfix until the code review is finished."
      }
    ],
    "practiceQuestion": {
      "de": "Wer darf bei uns in die Produktionsumgebung deployen?",
      "en": "Who at our company is allowed to deploy to the production environment?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gedeployt"
    }
  },
  {
    "german": "bereitstellen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to provide / deploy",
    "level": "Business",
    "related": [
      "die Bereitstellung (provisioning)",
      "deployen (to deploy)"
    ],
    "exampleSentences": [
      {
        "de": "Das Team muss die neue Version bis Donnerstag bereitstellen.",
        "en": "The team has to deploy the new version by Thursday."
      },
      {
        "de": "Wir stellen zusätzliche Instanzen (AKK) bereit, sobald der Datenverkehr steigt.",
        "en": "We provide additional instances as soon as traffic increases."
      }
    ],
    "practiceQuestion": {
      "de": "Bis wann müsst ihr die neue Funktion bereitstellen?",
      "en": "By when do you need to deploy the new feature?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "bereitgestellt"
    }
  },
  {
    "german": "zurückrollen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to roll back",
    "level": "Business",
    "related": [
      "der Rollback (rollback)",
      "wiederherstellen (to restore)"
    ],
    "exampleSentences": [
      {
        "de": "Nach dem fehlgeschlagenen Deployment mussten wir sofort zurückrollen.",
        "en": "After the failed deployment, we had to roll back immediately."
      },
      {
        "de": "Wir haben die letzte Version (AKK) zurückgerollt, um den Ausfall zu beenden.",
        "en": "We rolled back the last version to end the outage."
      }
    ],
    "practiceQuestion": {
      "de": "Wer entscheidet, wann wir ein Deployment zurückrollen?",
      "en": "Who decides when we roll back a deployment?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "zurückgerollt"
    }
  },
  {
    "german": "der Rollback",
    "wordType": "noun",
    "article": "der",
    "plural": "die Rollbacks",
    "english": "rollback",
    "level": "Business",
    "related": [
      "zurückrollen (to roll back)",
      "der Ausfall (outage)"
    ],
    "exampleSentences": [
      {
        "de": "Der Rollback (NOM) hat den Ausfall innerhalb von fünf Minuten beendet.",
        "en": "The rollback ended the outage within five minutes."
      },
      {
        "de": "Wir sollten vor jedem Deployment einen Plan für den Rollback (AKK) bereithalten.",
        "en": "We should have a rollback plan ready before every deployment."
      }
    ],
    "practiceQuestion": {
      "de": "Wie schnell können wir im Notfall einen Rollback durchführen?",
      "en": "How quickly can we perform a rollback in an emergency?"
    }
  },
  {
    "german": "die Testumgebung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Testumgebungen",
    "english": "test environment",
    "level": "Business",
    "related": [
      "die Produktionsumgebung (production environment)",
      "der Unit-Test (unit test)"
    ],
    "exampleSentences": [
      {
        "de": "Bitte teste die neue Funktion (AKK) zunächst ausführlich in der Testumgebung (DAT).",
        "en": "Please thoroughly test the new feature in the test environment first."
      },
      {
        "de": "Die Testumgebung (NOM) spiegelt die Produktionsumgebung fast vollständig wider.",
        "en": "The test environment mirrors the production environment almost completely."
      }
    ],
    "practiceQuestion": {
      "de": "Funktioniert der Bugfix schon zuverlässig in der Testumgebung?",
      "en": "Is the bugfix already working reliably in the test environment?"
    }
  },
  {
    "german": "die Produktionsumgebung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Produktionsumgebungen",
    "english": "production environment",
    "level": "Business",
    "related": [
      "die Testumgebung (test environment)",
      "das Monitoring (monitoring)"
    ],
    "exampleSentences": [
      {
        "de": "Nichts wird ohne Code-Review in die Produktionsumgebung (AKK) deployt.",
        "en": "Nothing gets deployed to the production environment without a code review."
      },
      {
        "de": "In der Produktionsumgebung (DAT) sind die Zugriffsrechte deutlich strenger geregelt.",
        "en": "In the production environment, access rights are much more strictly regulated."
      }
    ],
    "practiceQuestion": {
      "de": "Wer hat Zugriff auf die Produktionsumgebung?",
      "en": "Who has access to the production environment?"
    }
  },
  {
    "german": "die Staging-Umgebung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Staging-Umgebungen",
    "english": "staging environment",
    "level": "Business",
    "related": [
      "die Testumgebung (test environment)",
      "die Produktionsumgebung (production environment)"
    ],
    "exampleSentences": [
      {
        "de": "Wir testen jede Version zunächst in der Staging-Umgebung (DAT), bevor sie live geht.",
        "en": "We first test every version in the staging environment before it goes live."
      },
      {
        "de": "Die Staging-Umgebung (NOM) nutzt anonymisierte Kopien der echten Kundendaten.",
        "en": "The staging environment uses anonymized copies of real customer data."
      }
    ],
    "practiceQuestion": {
      "de": "Ist der neue Bugfix schon in die Staging-Umgebung deployt?",
      "en": "Has the new bugfix already been deployed to the staging environment?"
    }
  },
  {
    "german": "der Container",
    "wordType": "noun",
    "article": "der",
    "plural": "die Container",
    "english": "container",
    "level": "Business",
    "related": [
      "die Containerisierung (containerization)",
      "das Image (image)"
    ],
    "exampleSentences": [
      {
        "de": "Jeder Microservice läuft bei uns in einem eigenen Container (DAT).",
        "en": "Every microservice at our company runs in its own container."
      },
      {
        "de": "Wir starten den Container (AKK) lokal, um den Fehler besser nachzuvollziehen.",
        "en": "We start the container locally to better reproduce the bug."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Arbeitsspeicher braucht dieser Container im Durchschnitt?",
      "en": "How much memory does this container need on average?"
    }
  },
  {
    "german": "die Containerisierung",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "containerization",
    "level": "Business",
    "related": [
      "der Container (container)",
      "das Image (image)"
    ],
    "exampleSentences": [
      {
        "de": "Die Containerisierung (NOM) hat unsere Deployments deutlich konsistenter gemacht.",
        "en": "Containerization has made our deployments much more consistent."
      },
      {
        "de": "Wir haben die Containerisierung (AKK) der Anwendung schrittweise über zwei Quartale eingeführt.",
        "en": "We introduced containerization of the application gradually over two quarters."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Vorteile bringt uns die Containerisierung der alten Anwendung?",
      "en": "What benefits does containerization bring for the old application?"
    }
  },
  {
    "german": "das Image",
    "wordType": "noun",
    "article": "das",
    "plural": "die Images",
    "english": "image",
    "level": "Business",
    "related": [
      "der Container (container)",
      "das Repository (repository)"
    ],
    "exampleSentences": [
      {
        "de": "Das Image (NOM) wird bei jedem erfolgreichen Build neu erstellt.",
        "en": "The image gets rebuilt on every successful build."
      },
      {
        "de": "Bitte lade das neue Image (AKK) in die Registry hoch, bevor du deployst.",
        "en": "Please upload the new image to the registry before you deploy."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Version des Images läuft gerade in Produktion?",
      "en": "Which version of the image is currently running in production?"
    }
  },
  {
    "german": "die Konfiguration",
    "wordType": "noun",
    "article": "die",
    "plural": "die Konfigurationen",
    "english": "configuration",
    "level": "Business",
    "related": [
      "konfigurieren (to configure)",
      "die Umgebungsvariable (environment variable)"
    ],
    "exampleSentences": [
      {
        "de": "Die Konfiguration (NOM) für die Staging-Umgebung unterscheidet sich kaum von der Produktion.",
        "en": "The configuration for the staging environment barely differs from production."
      },
      {
        "de": "Bitte überprüfe die Konfiguration (AKK), bevor du den Dienst neu startest.",
        "en": "Please check the configuration before you restart the service."
      }
    ],
    "practiceQuestion": {
      "de": "Wo finden wir die Konfiguration für den Zahlungsdienst?",
      "en": "Where do we find the configuration for the payment service?"
    }
  },
  {
    "german": "konfigurieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to configure",
    "level": "Business",
    "related": [
      "die Konfiguration (configuration)",
      "die Umgebungsvariable (environment variable)"
    ],
    "exampleSentences": [
      {
        "de": "Wir müssen den Load Balancer (AKK) neu konfigurieren, bevor wir skalieren können.",
        "en": "We need to reconfigure the load balancer before we can scale."
      },
      {
        "de": "Hast du schon konfiguriert, wie oft die Pipeline automatisch laufen soll?",
        "en": "Have you already configured how often the pipeline should run automatically?"
      }
    ],
    "practiceQuestion": {
      "de": "Wer darf die Firewall-Regeln in der Produktionsumgebung konfigurieren?",
      "en": "Who is allowed to configure the firewall rules in the production environment?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "konfiguriert"
    }
  },
  {
    "german": "die Umgebungsvariable",
    "wordType": "noun",
    "article": "die",
    "plural": "die Umgebungsvariablen",
    "english": "environment variable",
    "level": "Business",
    "related": [
      "die Konfiguration (configuration)",
      "der Token (token)"
    ],
    "exampleSentences": [
      {
        "de": "Der API-Schlüssel wird ausschließlich über eine Umgebungsvariable (AKK) geladen, nie hartkodiert.",
        "en": "The API key is loaded exclusively via an environment variable, never hardcoded."
      },
      {
        "de": "Diese Umgebungsvariable (NOM) fehlt in der Staging-Umgebung, deshalb schlägt der Start fehl.",
        "en": "This environment variable is missing in the staging environment, which is why the startup fails."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Umgebungsvariable steuert den Verbindungs-Timeout?",
      "en": "Which environment variable controls the connection timeout?"
    }
  },
  {
    "german": "testen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to test",
    "level": "Business",
    "related": [
      "der Unit-Test (unit test)",
      "die Testabdeckung (test coverage)"
    ],
    "exampleSentences": [
      {
        "de": "Bitte teste die neue Schnittstelle gründlich, bevor du den Pull-Request öffnest.",
        "en": "Please test the new endpoint thoroughly before you open the pull request."
      },
      {
        "de": "Wir testen jede Änderung automatisch in der CI/CD-Pipeline.",
        "en": "We test every change automatically in the CI/CD pipeline."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du den Bugfix schon in der Staging-Umgebung getestet?",
      "en": "Have you already tested the bugfix in the staging environment?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "getestet"
    }
  },
  {
    "german": "die Testabdeckung",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "test coverage",
    "level": "Business",
    "related": [
      "der Unit-Test (unit test)",
      "die Codequalität (code quality)"
    ],
    "exampleSentences": [
      {
        "de": "Die Testabdeckung (NOM) dieses Moduls liegt leider unter fünfzig Prozent.",
        "en": "Unfortunately, this module's test coverage is below fifty percent."
      },
      {
        "de": "Wir wollen die Testabdeckung (AKK) in diesem Quartal deutlich erhöhen.",
        "en": "We want to significantly increase test coverage this quarter."
      }
    ],
    "practiceQuestion": {
      "de": "Wie hoch ist die aktuelle Testabdeckung des Backends?",
      "en": "How high is the backend's current test coverage?"
    }
  },
  {
    "german": "der Unit-Test",
    "wordType": "noun",
    "article": "der",
    "plural": "die Unit-Tests",
    "english": "unit test",
    "level": "Business",
    "related": [
      "der Integrationstest (integration test)",
      "die Testabdeckung (test coverage)"
    ],
    "exampleSentences": [
      {
        "de": "Für jede neue Funktion schreiben wir zuerst einen Unit-Test (AKK).",
        "en": "For every new feature, we first write a unit test."
      },
      {
        "de": "Der Unit-Test (NOM) ist fehlgeschlagen, weil sich die Schnittstelle geändert hat.",
        "en": "The unit test failed because the interface changed."
      }
    ],
    "practiceQuestion": {
      "de": "Warum schlägt dieser Unit-Test seit dem letzten Commit fehl?",
      "en": "Why has this unit test been failing since the last commit?"
    }
  },
  {
    "german": "der Integrationstest",
    "wordType": "noun",
    "article": "der",
    "plural": "die Integrationstests",
    "english": "integration test",
    "level": "Business",
    "related": [
      "der Unit-Test (unit test)",
      "die Testumgebung (test environment)"
    ],
    "exampleSentences": [
      {
        "de": "Der Integrationstest (NOM) prüft das Zusammenspiel zwischen Zahlungsdienst und Datenbank.",
        "en": "The integration test checks how the payment service and database work together."
      },
      {
        "de": "Wir führen den Integrationstest (AKK) nur in der Staging-Umgebung aus.",
        "en": "We only run the integration test in the staging environment."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert ein kompletter Durchlauf des Integrationstests?",
      "en": "How long does a complete run of the integration test take?"
    }
  },
  {
    "german": "der Bug",
    "wordType": "noun",
    "article": "der",
    "plural": "die Bugs",
    "english": "bug",
    "level": "Business",
    "related": [
      "der Bugfix (bugfix)",
      "beheben (to fix)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Bug (NOM) taucht nur auf, wenn der Nutzer sehr schnell klickt.",
        "en": "This bug only appears when the user clicks very quickly."
      },
      {
        "de": "Wir haben den Bug (AKK) endlich gefunden, nachdem wir die Logs durchsucht haben.",
        "en": "We finally found the bug after searching through the logs."
      }
    ],
    "practiceQuestion": {
      "de": "Wer hat den Bug im Zahlungsformular zuerst gemeldet?",
      "en": "Who first reported the bug in the payment form?"
    }
  },
  {
    "german": "der Bugfix",
    "wordType": "noun",
    "article": "der",
    "plural": "die Bugfixes",
    "english": "bugfix",
    "level": "Business",
    "related": [
      "der Bug (bug)",
      "beheben (to fix)"
    ],
    "exampleSentences": [
      {
        "de": "Der Bugfix (NOM) ist bereits in der Staging-Umgebung gelandet.",
        "en": "The bugfix has already landed in the staging environment."
      },
      {
        "de": "Bitte priorisiere den Bugfix (AKK) für das Login-Problem.",
        "en": "Please prioritize the bugfix for the login problem."
      }
    ],
    "practiceQuestion": {
      "de": "Wann wird der Bugfix für das Suchfeld deployt?",
      "en": "When will the bugfix for the search field be deployed?"
    }
  },
  {
    "german": "beheben",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to fix / resolve",
    "level": "Business",
    "related": [
      "die Fehlerbehebung (troubleshooting)",
      "der Bugfix (bugfix)"
    ],
    "exampleSentences": [
      {
        "de": "Wir konnten den Fehler (AKK) noch vor dem Wochenende beheben.",
        "en": "We were able to fix the error before the weekend."
      },
      {
        "de": "Bitte behebe den Absturz (AKK), bevor du andere Funktionen angehst.",
        "en": "Please fix the crash before you move on to other features."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange braucht ihr normalerweise, um ein kritisches Incident zu beheben?",
      "en": "How long does it usually take you to resolve a critical incident?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "behoben"
    }
  },
  {
    "german": "die Fehlerbehebung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Fehlerbehebungen",
    "english": "troubleshooting / bugfixing",
    "level": "Business",
    "related": [
      "beheben (to fix)",
      "der Bugfix (bugfix)"
    ],
    "exampleSentences": [
      {
        "de": "Die Fehlerbehebung (NOM) hat am Ende nur eine kleine Codeänderung erfordert.",
        "en": "In the end, the troubleshooting only required a small code change."
      },
      {
        "de": "Für die Fehlerbehebung (AKK) brauchen wir Zugriff auf die Produktionslogs.",
        "en": "For the troubleshooting, we need access to the production logs."
      }
    ],
    "practiceQuestion": {
      "de": "Wer übernimmt heute die Fehlerbehebung für das gemeldete Incident?",
      "en": "Who's taking over the troubleshooting for the reported incident today?"
    }
  },
  {
    "german": "der Absturz",
    "wordType": "noun",
    "article": "der",
    "plural": "die Abstürze",
    "english": "crash",
    "level": "Business",
    "related": [
      "abstürzen (to crash)",
      "das Logfile (log file)"
    ],
    "exampleSentences": [
      {
        "de": "Der Absturz (NOM) trat nur unter sehr hoher Last auf.",
        "en": "The crash only occurred under very high load."
      },
      {
        "de": "Wir konnten den Absturz (AKK) im Logfile bis auf die genaue Zeile zurückverfolgen.",
        "en": "We were able to trace the crash in the log file down to the exact line."
      }
    ],
    "practiceQuestion": {
      "de": "Was hat den Absturz des Dienstes gestern Abend ausgelöst?",
      "en": "What triggered the crash of the service last night?"
    }
  },
  {
    "german": "abstürzen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to crash",
    "level": "Business",
    "related": [
      "der Absturz (crash)",
      "der Alarm (alert)"
    ],
    "exampleSentences": [
      {
        "de": "Der Dienst stürzt immer dann ab, wenn der Arbeitsspeicher knapp wird.",
        "en": "The service always crashes when memory runs low."
      },
      {
        "de": "Die Anwendung ist heute Nacht dreimal abgestürzt, bevor wir es gemerkt haben.",
        "en": "The application crashed three times last night before we noticed."
      }
    ],
    "practiceQuestion": {
      "de": "Unter welchen Bedingungen stürzt der Dienst normalerweise ab?",
      "en": "Under what conditions does the service normally crash?"
    },
    "tense": {
      "auxiliary": "sein",
      "partizip": "abgestürzt"
    }
  },
  {
    "german": "das Logfile",
    "wordType": "noun",
    "article": "das",
    "plural": "die Logfiles",
    "english": "log file",
    "level": "Business",
    "related": [
      "die Überwachung (monitoring)",
      "der Alarm (alert)"
    ],
    "exampleSentences": [
      {
        "de": "Im Logfile (DAT) stand genau, zu welchem Zeitpunkt der Fehler auftrat.",
        "en": "The log file showed exactly when the error occurred."
      },
      {
        "de": "Bitte durchsuche das Logfile (AKK) nach der Fehlermeldung von heute Morgen.",
        "en": "Please search the log file for this morning's error message."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange heben wir die Logfiles unserer Dienste auf?",
      "en": "How long do we keep our services' log files?"
    }
  },
  {
    "german": "die Überwachung",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "monitoring",
    "level": "Business",
    "related": [
      "das Monitoring (monitoring)",
      "der Alarm (alert)"
    ],
    "exampleSentences": [
      {
        "de": "Die Überwachung (NOM) hat den Anstieg der Fehlerquote sofort erkannt.",
        "en": "Monitoring detected the rise in error rate immediately."
      },
      {
        "de": "Wir müssen die Überwachung (AKK) für den neuen Dienst noch einrichten.",
        "en": "We still need to set up monitoring for the new service."
      }
    ],
    "practiceQuestion": {
      "de": "Welches Werkzeug nutzen wir für die Überwachung der Produktionsumgebung?",
      "en": "Which tool do we use for monitoring the production environment?"
    }
  },
  {
    "german": "das Monitoring",
    "wordType": "noun",
    "article": "das",
    "plural": "",
    "english": "monitoring",
    "level": "Business",
    "related": [
      "die Überwachung (monitoring)",
      "der Alarm (alert)"
    ],
    "exampleSentences": [
      {
        "de": "Das Monitoring (NOM) schickt bei jeder Anomalie sofort eine Nachricht an den Slack-Kanal.",
        "en": "Monitoring sends a message to the Slack channel immediately whenever there's an anomaly."
      },
      {
        "de": "Ohne vernünftiges Monitoring (AKK) hätten wir den Ausfall viel später bemerkt.",
        "en": "Without proper monitoring, we would have noticed the outage much later."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Kennzahlen zeigt uns das Monitoring-Dashboard?",
      "en": "Which metrics does the monitoring dashboard show us?"
    }
  },
  {
    "german": "der Alarm",
    "wordType": "noun",
    "article": "der",
    "plural": "die Alarme",
    "english": "alert",
    "level": "Business",
    "related": [
      "das Monitoring (monitoring)",
      "der Schwellenwert (threshold)"
    ],
    "exampleSentences": [
      {
        "de": "Der Alarm (NOM) ging um drei Uhr nachts los, weil die Fehlerquote zu hoch war.",
        "en": "The alert went off at three in the morning because the error rate was too high."
      },
      {
        "de": "Wir sollten den Alarm (AKK) weniger sensibel einstellen, damit er nicht ständig auslöst.",
        "en": "We should make the alert less sensitive so it doesn't trigger constantly."
      }
    ],
    "practiceQuestion": {
      "de": "Wer wird benachrichtigt, wenn dieser Alarm ausgelöst wird?",
      "en": "Who gets notified when this alert is triggered?"
    }
  },
  {
    "german": "das Ticket",
    "wordType": "noun",
    "article": "das",
    "plural": "die Tickets",
    "english": "ticket",
    "level": "Business",
    "related": [
      "ein Ticket anlegen (to create a ticket)",
      "das Backlog (backlog)"
    ],
    "exampleSentences": [
      {
        "de": "Das Ticket (NOM) beschreibt den Fehler leider nur sehr oberflächlich.",
        "en": "Unfortunately, the ticket only describes the bug very superficially."
      },
      {
        "de": "Bitte verlinke das Ticket (AKK) im Pull-Request, damit der Kontext klar ist.",
        "en": "Please link the ticket in the pull request so the context is clear."
      }
    ],
    "practiceQuestion": {
      "de": "Wer ist aktuell dem Ticket für den Login-Bug zugewiesen?",
      "en": "Who is currently assigned to the ticket for the login bug?"
    }
  },
  {
    "german": "ein Ticket anlegen",
    "wordType": "phrase",
    "article": "",
    "plural": "",
    "english": "to create a ticket",
    "level": "Business",
    "related": [
      "das Ticket (ticket)",
      "priorisieren (to prioritize)"
    ],
    "exampleSentences": [
      {
        "de": "Bitte leg ein Ticket an, damit wir den Bug im nächsten Sprint einplanen können.",
        "en": "Please create a ticket so we can schedule the bug for the next sprint."
      },
      {
        "de": "Ich habe schon ein Ticket für den fehlenden Fehlerdialog angelegt.",
        "en": "I've already created a ticket for the missing error dialog."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du für dieses Problem schon ein Ticket angelegt?",
      "en": "Have you already created a ticket for this problem?"
    }
  },
  {
    "german": "das Backlog",
    "wordType": "noun",
    "article": "das",
    "plural": "die Backlogs",
    "english": "backlog",
    "level": "Business",
    "related": [
      "der Sprint (sprint)",
      "priorisieren (to prioritize)"
    ],
    "exampleSentences": [
      {
        "de": "Dieses Ticket wandert erst einmal zurück ins Backlog (AKK).",
        "en": "This ticket is going back into the backlog for now."
      },
      {
        "de": "Das Backlog (NOM) ist mittlerweile ziemlich unübersichtlich geworden.",
        "en": "The backlog has become quite cluttered by now."
      }
    ],
    "practiceQuestion": {
      "de": "Wer priorisiert bei euch regelmäßig das Backlog?",
      "en": "Who regularly prioritizes the backlog on your team?"
    }
  },
  {
    "german": "der Sprint",
    "wordType": "noun",
    "article": "der",
    "plural": "die Sprints",
    "english": "sprint",
    "level": "Business",
    "related": [
      "die Sprintplanung (sprint planning)",
      "die Retrospektive (retrospective)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Sprint (NOM) dauert bei uns, wie üblich, zwei Wochen.",
        "en": "This sprint, as usual, lasts two weeks for us."
      },
      {
        "de": "Wir haben zu viele Tickets für den Sprint (AKK) eingeplant.",
        "en": "We scheduled too many tickets for the sprint."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Story Points schaffen wir normalerweise pro Sprint?",
      "en": "How many story points do we normally manage per sprint?"
    }
  },
  {
    "german": "die Sprintplanung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Sprintplanungen",
    "english": "sprint planning",
    "level": "Business",
    "related": [
      "der Sprint (sprint)",
      "der Story Point (story point)"
    ],
    "exampleSentences": [
      {
        "de": "Die Sprintplanung (NOM) findet jeden zweiten Montag um neun Uhr statt.",
        "en": "Sprint planning takes place every other Monday at nine o'clock."
      },
      {
        "de": "In der Sprintplanung (DAT) haben wir drei neue Stories aufgenommen.",
        "en": "In sprint planning, we took on three new stories."
      }
    ],
    "practiceQuestion": {
      "de": "Wer moderiert bei euch die Sprintplanung?",
      "en": "Who facilitates sprint planning on your team?"
    }
  },
  {
    "german": "das Daily Standup",
    "wordType": "noun",
    "article": "das",
    "plural": "die Daily Standups",
    "english": "daily standup",
    "level": "Business",
    "related": [
      "der Sprint (sprint)",
      "das Backlog (backlog)"
    ],
    "exampleSentences": [
      {
        "de": "Im Daily Standup (DAT) berichtet jeder kurz, woran er gerade arbeitet.",
        "en": "In the daily standup, everyone briefly reports what they're currently working on."
      },
      {
        "de": "Lass uns das blockierende Problem nach dem Daily Standup (DAT) im Detail besprechen.",
        "en": "Let's discuss the blocking issue in detail after the daily standup."
      }
    ],
    "practiceQuestion": {
      "de": "Um wie viel Uhr beginnt euer Daily Standup normalerweise?",
      "en": "What time does your daily standup usually start?"
    }
  },
  {
    "german": "die Retrospektive",
    "wordType": "noun",
    "article": "die",
    "plural": "die Retrospektiven",
    "english": "retrospective",
    "level": "Business",
    "related": [
      "der Sprint (sprint)",
      "priorisieren (to prioritize)"
    ],
    "exampleSentences": [
      {
        "de": "In der Retrospektive (DAT) haben wir besprochen, warum das Deployment so lange gedauert hat.",
        "en": "In the retrospective, we discussed why the deployment took so long."
      },
      {
        "de": "Die Retrospektive (NOM) am Ende des Sprints bringt uns oft überraschende Erkenntnisse.",
        "en": "The retrospective at the end of the sprint often brings surprising insights."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Maßnahme nehmen wir aus der letzten Retrospektive mit?",
      "en": "Which action item are we taking from the last retrospective?"
    }
  },
  {
    "german": "die Story",
    "wordType": "noun",
    "article": "die",
    "plural": "die Stories",
    "english": "user story",
    "level": "Business",
    "related": [
      "der Story Point (story point)",
      "das Backlog (backlog)"
    ],
    "exampleSentences": [
      {
        "de": "Diese Story (NOM) ist zu groß, wir sollten sie in kleinere Aufgaben aufteilen.",
        "en": "This story is too big, we should split it into smaller tasks."
      },
      {
        "de": "Kannst du die Story (AKK) genauer beschreiben, bevor wir sie schätzen?",
        "en": "Can you describe the story in more detail before we estimate it?"
      }
    ],
    "practiceQuestion": {
      "de": "Wer übernimmt diese Story im aktuellen Sprint?",
      "en": "Who's taking on this story in the current sprint?"
    }
  },
  {
    "german": "der Story Point",
    "wordType": "noun",
    "article": "der",
    "plural": "die Story Points",
    "english": "story point",
    "level": "Business",
    "related": [
      "die Story (user story)",
      "die Sprintplanung (sprint planning)"
    ],
    "exampleSentences": [
      {
        "de": "Wir haben dieser Story drei Story Points (AKK) gegeben.",
        "en": "We gave this story three story points."
      },
      {
        "de": "Der Story Point (NOM) sagt eher etwas über Komplexität als über Zeitaufwand aus.",
        "en": "The story point says more about complexity than about time required."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Story Points schätzt ihr für diese Aufgabe?",
      "en": "How many story points do you estimate for this task?"
    }
  },
  {
    "german": "das Kanban-Board",
    "wordType": "noun",
    "article": "das",
    "plural": "die Kanban-Boards",
    "english": "kanban board",
    "level": "Business",
    "related": [
      "das Backlog (backlog)",
      "zuweisen (to assign)"
    ],
    "exampleSentences": [
      {
        "de": "Auf dem Kanban-Board (DAT) sehen wir sofort, welche Tickets noch blockiert sind.",
        "en": "On the kanban board, we can immediately see which tickets are still blocked."
      },
      {
        "de": "Bitte verschiebe das Ticket (AKK) auf dem Kanban-Board in die Spalte 'In Arbeit'.",
        "en": "Please move the ticket on the kanban board to the 'In Progress' column."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Spalten hat euer Kanban-Board?",
      "en": "How many columns does your kanban board have?"
    }
  },
  {
    "german": "zuweisen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to assign",
    "level": "Business",
    "related": [
      "das Ticket (ticket)",
      "priorisieren (to prioritize)"
    ],
    "exampleSentences": [
      {
        "de": "Wem sollen wir dieses Ticket zuweisen, da Anna diese Woche im Urlaub ist?",
        "en": "Who should we assign this ticket to, since Anna is on vacation this week?"
      },
      {
        "de": "Der Product Owner hat die Story (AKK) bereits einem Entwickler zugewiesen.",
        "en": "The product owner has already assigned the story to a developer."
      }
    ],
    "practiceQuestion": {
      "de": "Hast du dir dieses Ticket selbst zugewiesen oder wurde es dir zugewiesen?",
      "en": "Did you assign yourself this ticket, or was it assigned to you?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "zugewiesen"
    }
  },
  {
    "german": "priorisieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to prioritize",
    "level": "Business",
    "related": [
      "das Backlog (backlog)",
      "die Sprintplanung (sprint planning)"
    ],
    "exampleSentences": [
      {
        "de": "Wir müssen die Bugs (AKK) im Backlog dringend neu priorisieren.",
        "en": "We urgently need to re-prioritize the bugs in the backlog."
      },
      {
        "de": "Der Product Owner priorisiert jede Woche gemeinsam mit dem Team das Backlog.",
        "en": "The product owner prioritizes the backlog together with the team every week."
      }
    ],
    "practiceQuestion": {
      "de": "Nach welchem Kriterium priorisiert ihr normalerweise die Tickets?",
      "en": "By what criteria do you normally prioritize the tickets?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "priorisiert"
    }
  },
  {
    "german": "der Endpunkt",
    "wordType": "noun",
    "article": "der",
    "plural": "die Endpunkte",
    "english": "endpoint",
    "level": "Business",
    "related": [
      "die API (API)",
      "die Latenz (latency)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Endpunkt (NOM) antwortet seit dem letzten Deployment deutlich langsamer.",
        "en": "This endpoint has been responding noticeably slower since the last deployment."
      },
      {
        "de": "Wir müssen den Endpunkt (AKK) absichern, bevor er öffentlich erreichbar ist.",
        "en": "We need to secure the endpoint before it's publicly accessible."
      }
    ],
    "practiceQuestion": {
      "de": "Welcher Endpunkt liefert die Bestelldaten für das Dashboard?",
      "en": "Which endpoint provides the order data for the dashboard?"
    }
  },
  {
    "german": "die API",
    "wordType": "noun",
    "article": "die",
    "plural": "die APIs",
    "english": "API",
    "level": "Business",
    "related": [
      "der Endpunkt (endpoint)",
      "die Authentifizierung (authentication)"
    ],
    "exampleSentences": [
      {
        "de": "Die API (NOM) erwartet bei jeder Anfrage einen gültigen Token im Header.",
        "en": "The API expects a valid token in the header with every request."
      },
      {
        "de": "Wir haben die API (AKK) um eine neue Version erweitert, ohne die alte zu brechen.",
        "en": "We extended the API with a new version without breaking the old one."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Version der API nutzt das Frontend aktuell?",
      "en": "Which version of the API does the frontend currently use?"
    }
  },
  {
    "german": "die Abfrage",
    "wordType": "noun",
    "article": "die",
    "plural": "die Abfragen",
    "english": "query",
    "level": "Business",
    "related": [
      "der Index (index)",
      "die Latenz (latency)"
    ],
    "exampleSentences": [
      {
        "de": "Diese Abfrage (NOM) dauert viel zu lange, weil ihr der passende Index fehlt.",
        "en": "This query takes far too long because it's missing the right index."
      },
      {
        "de": "Wir haben die Abfrage (AKK) optimiert und die Antwortzeit halbiert.",
        "en": "We optimized the query and cut the response time in half."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Abfrage belastet die Datenbank gerade am meisten?",
      "en": "Which query is currently putting the most load on the database?"
    }
  },
  {
    "german": "der Index",
    "wordType": "noun",
    "article": "der",
    "plural": "die Indizes",
    "english": "index",
    "level": "Business",
    "related": [
      "die Abfrage (query)",
      "der Durchsatz (throughput)"
    ],
    "exampleSentences": [
      {
        "de": "Ein fehlender Index (NOM) war die eigentliche Ursache für die langsame Abfrage.",
        "en": "A missing index was the actual cause of the slow query."
      },
      {
        "de": "Wir sollten einen zusätzlichen Index (AKK) auf diese Spalte anlegen.",
        "en": "We should create an additional index on this column."
      }
    ],
    "practiceQuestion": {
      "de": "Welcher Index würde diese Abfrage am meisten beschleunigen?",
      "en": "Which index would speed up this query the most?"
    }
  },
  {
    "german": "die Latenz",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "latency",
    "level": "Business",
    "related": [
      "der Durchsatz (throughput)",
      "die Bandbreite (bandwidth)"
    ],
    "exampleSentences": [
      {
        "de": "Die Latenz (NOM) zwischen den beiden Regionen ist leider spürbar hoch.",
        "en": "Unfortunately, the latency between the two regions is noticeably high."
      },
      {
        "de": "Wir müssen die Latenz (AKK) der Zahlungsabfrage unter hundert Millisekunden drücken.",
        "en": "We need to get the latency of the payment query under a hundred milliseconds."
      }
    ],
    "practiceQuestion": {
      "de": "Wie messen wir die Latenz unserer wichtigsten Endpunkte?",
      "en": "How do we measure the latency of our most important endpoints?"
    }
  },
  {
    "german": "der Durchsatz",
    "wordType": "noun",
    "article": "der",
    "plural": "",
    "english": "throughput",
    "level": "Business",
    "related": [
      "die Latenz (latency)",
      "die Bandbreite (bandwidth)"
    ],
    "exampleSentences": [
      {
        "de": "Der Durchsatz (NOM) des Systems bricht unter sehr hoher Last merklich ein.",
        "en": "The system's throughput drops noticeably under very high load."
      },
      {
        "de": "Wir haben den Durchsatz (AKK) durch zusätzliche Instanzen fast verdoppelt.",
        "en": "We nearly doubled the throughput with additional instances."
      }
    ],
    "practiceQuestion": {
      "de": "Welchen Durchsatz erwarten wir beim nächsten Produktlaunch?",
      "en": "What throughput do we expect for the next product launch?"
    }
  },
  {
    "german": "die Bandbreite",
    "wordType": "noun",
    "article": "die",
    "plural": "die Bandbreiten",
    "english": "bandwidth",
    "level": "Business",
    "related": [
      "der Durchsatz (throughput)",
      "die Latenz (latency)"
    ],
    "exampleSentences": [
      {
        "de": "Die Bandbreite (NOM) reicht für den normalen Betrieb völlig aus.",
        "en": "The bandwidth is completely sufficient for normal operation."
      },
      {
        "de": "Bei großen Datei-Uploads stoßen wir schnell an die Grenzen der Bandbreite (GEN).",
        "en": "With large file uploads, we quickly hit the limits of the bandwidth."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Bandbreite brauchen wir für das Video-Streaming?",
      "en": "How much bandwidth do we need for the video streaming?"
    }
  },
  {
    "german": "der Token",
    "wordType": "noun",
    "article": "der",
    "plural": "die Token",
    "english": "token",
    "level": "Business",
    "related": [
      "die Authentifizierung (authentication)",
      "der Zugriff (access)"
    ],
    "exampleSentences": [
      {
        "de": "Der Token (NOM) läuft nach einer Stunde automatisch ab.",
        "en": "The token automatically expires after one hour."
      },
      {
        "de": "Bitte speichere den Token (AKK) niemals direkt im Quellcode.",
        "en": "Please never store the token directly in the source code."
      }
    ],
    "practiceQuestion": {
      "de": "Wie erneuern wir einen abgelaufenen Token?",
      "en": "How do we renew an expired token?"
    }
  },
  {
    "german": "die Authentifizierung",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "authentication",
    "level": "Business",
    "related": [
      "authentifizieren (to authenticate)",
      "die Autorisierung (authorization)"
    ],
    "exampleSentences": [
      {
        "de": "Die Authentifizierung (NOM) läuft bei uns über einen zentralen Identitätsanbieter.",
        "en": "Authentication runs through a central identity provider for us."
      },
      {
        "de": "Ohne gültige Authentifizierung (AKK) kann niemand auf die API zugreifen.",
        "en": "Without valid authentication, no one can access the API."
      }
    ],
    "practiceQuestion": {
      "de": "Welches Protokoll nutzen wir für die Authentifizierung?",
      "en": "Which protocol do we use for authentication?"
    }
  },
  {
    "german": "authentifizieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to authenticate",
    "level": "Business",
    "related": [
      "die Authentifizierung (authentication)",
      "der Token (token)"
    ],
    "exampleSentences": [
      {
        "de": "Der Nutzer muss sich zuerst authentifizieren, bevor er auf die Bestellungen zugreifen kann.",
        "en": "The user has to authenticate first before they can access the orders."
      },
      {
        "de": "Wir authentifizieren jede Anfrage (AKK) anhand des mitgesendeten Tokens.",
        "en": "We authenticate every request based on the token sent with it."
      }
    ],
    "practiceQuestion": {
      "de": "Wie authentifiziert sich der Dienst gegenüber der Datenbank?",
      "en": "How does the service authenticate itself to the database?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "authentifiziert"
    }
  },
  {
    "german": "die Autorisierung",
    "wordType": "noun",
    "article": "die",
    "plural": "",
    "english": "authorization",
    "level": "Business",
    "related": [
      "die Authentifizierung (authentication)",
      "die Berechtigung (permission)"
    ],
    "exampleSentences": [
      {
        "de": "Die Autorisierung (NOM) prüft, ob der Nutzer überhaupt die nötigen Rechte hat.",
        "en": "Authorization checks whether the user even has the necessary permissions."
      },
      {
        "de": "Wir trennen Authentifizierung und Autorisierung (AKK) bewusst in zwei Schichten.",
        "en": "We deliberately separate authentication and authorization into two layers."
      }
    ],
    "practiceQuestion": {
      "de": "Wo in der Pipeline findet die Autorisierung des Nutzers statt?",
      "en": "Where in the pipeline does the user's authorization take place?"
    }
  },
  {
    "german": "der Zugriff",
    "wordType": "noun",
    "article": "der",
    "plural": "die Zugriffe",
    "english": "access",
    "level": "Business",
    "related": [
      "die Autorisierung (authorization)",
      "die Firewall (firewall)"
    ],
    "exampleSentences": [
      {
        "de": "Der Zugriff (NOM) auf die Produktionsdatenbank ist auf wenige Personen beschränkt.",
        "en": "Access to the production database is limited to a few people."
      },
      {
        "de": "Wir müssen den Zugriff (AKK) auf diesen Ordner für externe Mitarbeiter sperren.",
        "en": "We need to block access to this folder for external staff."
      }
    ],
    "practiceQuestion": {
      "de": "Wer hat aktuell Zugriff auf die Kundendatenbank?",
      "en": "Who currently has access to the customer database?"
    }
  },
  {
    "german": "die Schwachstelle",
    "wordType": "noun",
    "article": "die",
    "plural": "die Schwachstellen",
    "english": "vulnerability",
    "level": "Business",
    "related": [
      "der Patch (patch)",
      "verschlüsseln (to encrypt)"
    ],
    "exampleSentences": [
      {
        "de": "Die Schwachstelle (NOM) wurde bereits vor zwei Stunden mit einem Patch geschlossen.",
        "en": "The vulnerability was already closed with a patch two hours ago."
      },
      {
        "de": "Der Sicherheitsscan hat eine kritische Schwachstelle (AKK) in einer Abhängigkeit gefunden.",
        "en": "The security scan found a critical vulnerability in a dependency."
      }
    ],
    "practiceQuestion": {
      "de": "Wie schnell müssen wir eine kritische Schwachstelle beheben?",
      "en": "How quickly do we need to fix a critical vulnerability?"
    }
  },
  {
    "german": "der Patch",
    "wordType": "noun",
    "article": "der",
    "plural": "die Patches",
    "english": "patch",
    "level": "Business",
    "related": [
      "patchen (to patch)",
      "die Schwachstelle (vulnerability)"
    ],
    "exampleSentences": [
      {
        "de": "Der Patch (NOM) schließt eine Sicherheitslücke in der Authentifizierung.",
        "en": "The patch closes a security hole in the authentication."
      },
      {
        "de": "Wir sollten den Patch (AKK) noch heute in die Produktionsumgebung einspielen.",
        "en": "We should apply the patch to the production environment today."
      }
    ],
    "practiceQuestion": {
      "de": "Wann wird der Patch für die kritische Schwachstelle ausgerollt?",
      "en": "When will the patch for the critical vulnerability be rolled out?"
    }
  },
  {
    "german": "patchen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to patch",
    "level": "Business",
    "related": [
      "der Patch (patch)",
      "aktualisieren (to update)"
    ],
    "exampleSentences": [
      {
        "de": "Wir müssen das betroffene System sofort patchen, bevor jemand die Lücke ausnutzt.",
        "en": "We need to patch the affected system immediately before someone exploits the hole."
      },
      {
        "de": "Der Anbieter hat die Bibliothek (AKK) innerhalb weniger Stunden gepatcht.",
        "en": "The vendor patched the library within a few hours."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft patchen wir normalerweise unsere Serversysteme?",
      "en": "How often do we normally patch our server systems?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "gepatcht"
    }
  },
  {
    "german": "aktualisieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to update",
    "level": "Business",
    "related": [
      "das Update (update)",
      "patchen (to patch)"
    ],
    "exampleSentences": [
      {
        "de": "Bitte aktualisiere die Abhängigkeiten (AKK), bevor du den nächsten Build startest.",
        "en": "Please update the dependencies before you start the next build."
      },
      {
        "de": "Wir aktualisieren das Betriebssystem der Server einmal im Monat.",
        "en": "We update the server operating system once a month."
      }
    ],
    "practiceQuestion": {
      "de": "Wann wurde diese Bibliothek zuletzt aktualisiert?",
      "en": "When was this library last updated?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "aktualisiert"
    }
  },
  {
    "german": "das Update",
    "wordType": "noun",
    "article": "das",
    "plural": "die Updates",
    "english": "update",
    "level": "Business",
    "related": [
      "aktualisieren (to update)",
      "der Patch (patch)"
    ],
    "exampleSentences": [
      {
        "de": "Das Update (NOM) bringt vor allem Leistungsverbesserungen für die Datenbank.",
        "en": "The update mainly brings performance improvements for the database."
      },
      {
        "de": "Wir spielen das Update (AKK) zuerst in der Staging-Umgebung ein.",
        "en": "We're applying the update in the staging environment first."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Änderungen enthält das nächste Update?",
      "en": "What changes does the next update contain?"
    }
  },
  {
    "german": "der Build",
    "wordType": "noun",
    "article": "der",
    "plural": "die Builds",
    "english": "build",
    "level": "Business",
    "related": [
      "die Pipeline (pipeline)",
      "kompilieren (to compile)"
    ],
    "exampleSentences": [
      {
        "de": "Der Build (NOM) ist wegen eines Syntaxfehlers in der neuen Datei fehlgeschlagen.",
        "en": "The build failed because of a syntax error in the new file."
      },
      {
        "de": "Wir starten den Build (AKK) automatisch bei jedem Push auf den main-Branch.",
        "en": "We automatically start the build on every push to the main branch."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert ein vollständiger Build der Anwendung?",
      "en": "How long does a complete build of the application take?"
    }
  },
  {
    "german": "kompilieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to compile",
    "level": "Business",
    "related": [
      "der Build (build)",
      "der Quellcode (source code)"
    ],
    "exampleSentences": [
      {
        "de": "Der Quellcode (NOM) lässt sich auf meinem Rechner nicht mehr kompilieren.",
        "en": "The source code no longer compiles on my machine."
      },
      {
        "de": "Wir kompilieren das Projekt (AKK) in der Pipeline mit der neuesten Compiler-Version.",
        "en": "We compile the project in the pipeline with the latest compiler version."
      }
    ],
    "practiceQuestion": {
      "de": "Warum lässt sich dieser Branch gerade nicht kompilieren?",
      "en": "Why won't this branch compile right now?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "kompiliert"
    }
  },
  {
    "german": "der Stakeholder",
    "wordType": "noun",
    "article": "der",
    "plural": "die Stakeholder",
    "english": "stakeholder",
    "level": "Business",
    "related": [
      "der Interessenvertreter (interest representative)",
      "die Beteiligten (parties involved)"
    ],
    "exampleSentences": [
      {
        "de": "Wir haben den Stakeholder (AKK) über die Verzögerung informiert.",
        "en": "We informed the stakeholder about the delay."
      },
      {
        "de": "Welche Stakeholder müssen das neue Feature noch absegnen?",
        "en": "Which stakeholders still need to sign off on the new feature?"
      }
    ],
    "practiceQuestion": {
      "de": "Wer ist der wichtigste Stakeholder in diesem Projekt?",
      "en": "Who is the most important stakeholder in this project?"
    }
  },
  {
    "german": "der Scrum Master",
    "wordType": "noun",
    "article": "der",
    "plural": "die Scrum Master",
    "english": "Scrum Master",
    "level": "Business",
    "related": [
      "das Scrum-Team (Scrum team)",
      "die Moderation (facilitation)"
    ],
    "exampleSentences": [
      {
        "de": "Der Scrum Master moderiert das Daily und beseitigt Hindernisse.",
        "en": "The Scrum Master moderates the daily and removes obstacles."
      },
      {
        "de": "Ohne den Scrum Master (AKK) wäre das Sprint-Planning völlig chaotisch verlaufen.",
        "en": "Without the Scrum Master, the sprint planning would have been completely chaotic."
      }
    ],
    "practiceQuestion": {
      "de": "Was macht ein Scrum Master eigentlich im Tagesgeschäft?",
      "en": "What does a Scrum Master actually do day to day?"
    }
  },
  {
    "german": "die Projektleitung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Projektleitungen",
    "english": "project management / project lead",
    "level": "Business",
    "related": [
      "der Projektauftrag (project charter)",
      "die Verantwortlichkeit (responsibility)"
    ],
    "exampleSentences": [
      {
        "de": "Frau Keller hat die Projektleitung (AKK) für die Migration übernommen.",
        "en": "Ms. Keller took over the project management for the migration."
      },
      {
        "de": "Die Projektleitung entscheidet, welche Features priorisiert werden.",
        "en": "The project management decides which features get prioritized."
      }
    ],
    "practiceQuestion": {
      "de": "Wer übernimmt die Projektleitung, wenn Herr Fischer im Urlaub ist?",
      "en": "Who takes over the project management while Mr. Fischer is on vacation?"
    }
  },
  {
    "german": "der Meilenstein",
    "wordType": "noun",
    "article": "der",
    "plural": "die Meilensteine",
    "english": "milestone",
    "level": "Business",
    "related": [
      "der Zeitplan (timeline)",
      "die Abnahme (sign-off)"
    ],
    "exampleSentences": [
      {
        "de": "Den ersten Meilenstein (AKK) haben wir pünktlich erreicht.",
        "en": "We reached the first milestone on time."
      },
      {
        "de": "Der nächste Meilenstein ist die Freigabe der Beta-Version.",
        "en": "The next milestone is the release of the beta version."
      }
    ],
    "practiceQuestion": {
      "de": "Welcher Meilenstein steht als Nächstes an?",
      "en": "Which milestone is coming up next?"
    }
  },
  {
    "german": "das Lastenheft",
    "wordType": "noun",
    "article": "das",
    "plural": "die Lastenhefte",
    "english": "statement of requirements",
    "level": "Business",
    "related": [
      "das Pflichtenheft (functional spec)",
      "die Anforderung (requirement)"
    ],
    "exampleSentences": [
      {
        "de": "Der Kunde hat uns das Lastenheft (AKK) erst letzte Woche geschickt.",
        "en": "The client only sent us the statement of requirements last week."
      },
      {
        "de": "Im Lastenheft fehlen noch die Angaben zur Schnittstelle.",
        "en": "The requirements document is still missing details about the interface."
      }
    ],
    "practiceQuestion": {
      "de": "Wer erstellt bei euch normalerweise das Lastenheft?",
      "en": "Who usually writes the statement of requirements at your company?"
    }
  },
  {
    "german": "das Pflichtenheft",
    "wordType": "noun",
    "article": "das",
    "plural": "die Pflichtenhefte",
    "english": "functional specification",
    "level": "Business",
    "related": [
      "das Lastenheft (statement of requirements)",
      "die Abnahme (sign-off)"
    ],
    "exampleSentences": [
      {
        "de": "Auf Basis des Lastenhefts erstellen wir jetzt das Pflichtenheft (AKK).",
        "en": "Based on the statement of requirements, we are now creating the functional specification."
      },
      {
        "de": "Das Pflichtenheft muss vom Kunden noch freigegeben werden.",
        "en": "The functional specification still needs to be approved by the client."
      }
    ],
    "practiceQuestion": {
      "de": "Was gehört alles in ein gutes Pflichtenheft?",
      "en": "What all belongs in a good functional specification?"
    }
  },
  {
    "german": "die Ressourcenplanung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Ressourcenplanungen",
    "english": "resource planning",
    "level": "Business",
    "related": [
      "die Kapazitätsplanung (capacity planning)",
      "der Ressourcenengpass (resource bottleneck)"
    ],
    "exampleSentences": [
      {
        "de": "Die Ressourcenplanung (AKK) für das dritte Quartal ist noch nicht final.",
        "en": "The resource planning for the third quarter isn't final yet."
      },
      {
        "de": "Ohne saubere Ressourcenplanung geraten wir wieder in Zeitnot.",
        "en": "Without proper resource planning, we'll run short on time again."
      }
    ],
    "practiceQuestion": {
      "de": "Wer kümmert sich bei euch um die Ressourcenplanung?",
      "en": "Who handles resource planning at your company?"
    }
  },
  {
    "german": "die Budgetüberschreitung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Budgetüberschreitungen",
    "english": "budget overrun",
    "level": "Business",
    "related": [
      "die Kostenschätzung (cost estimate)",
      "der Budgetrahmen (budget frame)"
    ],
    "exampleSentences": [
      {
        "de": "Eine Budgetüberschreitung (AKK) müssen wir dem Lenkungsausschuss sofort melden.",
        "en": "We have to report a budget overrun to the steering committee immediately."
      },
      {
        "de": "Die Budgetüberschreitung liegt bei etwa fünfzehn Prozent.",
        "en": "The budget overrun is around fifteen percent."
      }
    ],
    "practiceQuestion": {
      "de": "Wie reagiert ihr normalerweise auf eine Budgetüberschreitung?",
      "en": "How do you usually react to a budget overrun?"
    }
  },
  {
    "german": "der Projektauftrag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Projektaufträge",
    "english": "project charter",
    "level": "Business",
    "related": [
      "die Projektleitung (project management)",
      "der Projektumfang (project scope)"
    ],
    "exampleSentences": [
      {
        "de": "Den Projektauftrag (AKK) hat die Geschäftsführung letzte Woche unterschrieben.",
        "en": "Management signed the project charter last week."
      },
      {
        "de": "Im Projektauftrag stehen Ziele, Budget und Laufzeit.",
        "en": "The project charter lists goals, budget, and duration."
      }
    ],
    "practiceQuestion": {
      "de": "Was sollte unbedingt im Projektauftrag stehen?",
      "en": "What absolutely has to be in the project charter?"
    }
  },
  {
    "german": "das Lieferobjekt",
    "wordType": "noun",
    "article": "das",
    "plural": "die Lieferobjekte",
    "english": "deliverable",
    "level": "Business",
    "related": [
      "der Projektabschluss (project closure)",
      "die Abnahme (sign-off)"
    ],
    "exampleSentences": [
      {
        "de": "Alle Lieferobjekte (AKK) wurden fristgerecht an den Kunden übergeben.",
        "en": "All deliverables were handed over to the client on time."
      },
      {
        "de": "Welches Lieferobjekt steht als Nächstes auf der Liste?",
        "en": "Which deliverable is next on the list?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Lieferobjekte sind für diesen Sprint geplant?",
      "en": "How many deliverables are planned for this sprint?"
    }
  },
  {
    "german": "die Risikoeinschätzung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Risikoeinschätzungen",
    "english": "risk assessment",
    "level": "Business",
    "related": [
      "der Risikofaktor (risk factor)",
      "das Risikomanagement (risk management)"
    ],
    "exampleSentences": [
      {
        "de": "Die Risikoeinschätzung (AKK) hat gezeigt, dass die Schnittstelle instabil ist.",
        "en": "The risk assessment showed that the interface is unstable."
      },
      {
        "de": "Ohne aktuelle Risikoeinschätzung sollten wir nicht live gehen.",
        "en": "We shouldn't go live without an up-to-date risk assessment."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft aktualisiert ihr die Risikoeinschätzung während eines Projekts?",
      "en": "How often do you update the risk assessment during a project?"
    }
  },
  {
    "german": "der Risikofaktor",
    "wordType": "noun",
    "article": "der",
    "plural": "die Risikofaktoren",
    "english": "risk factor",
    "level": "Business",
    "related": [
      "die Risikoeinschätzung (risk assessment)",
      "eskalieren (to escalate)"
    ],
    "exampleSentences": [
      {
        "de": "Der größte Risikofaktor (NOM) ist die knappe Personaldecke.",
        "en": "The biggest risk factor is the thin staffing."
      },
      {
        "de": "Wir haben drei Risikofaktoren identifiziert, die das Projekt gefährden.",
        "en": "We identified three risk factors that endanger the project."
      }
    ],
    "practiceQuestion": {
      "de": "Welchen Risikofaktor unterschätzt ihr am häufigsten?",
      "en": "Which risk factor do you underestimate most often?"
    }
  },
  {
    "german": "die Eskalationsstufe",
    "wordType": "noun",
    "article": "die",
    "plural": "die Eskalationsstufen",
    "english": "escalation level",
    "level": "Business",
    "related": [
      "eskalieren (to escalate)",
      "der Showstopper (showstopper)"
    ],
    "exampleSentences": [
      {
        "de": "Das Ticket wurde auf die höchste Eskalationsstufe (AKK) gesetzt.",
        "en": "The ticket was set to the highest escalation level."
      },
      {
        "de": "Bei dieser Eskalationsstufe wird automatisch der Bereichsleiter informiert.",
        "en": "At this escalation level, the department head is automatically notified."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Eskalationsstufe gilt für einen Produktionsausfall?",
      "en": "Which escalation level applies to a production outage?"
    }
  },
  {
    "german": "der Projektumfang",
    "wordType": "noun",
    "article": "der",
    "plural": "die Projektumfänge",
    "english": "project scope",
    "level": "Business",
    "related": [
      "der Projektauftrag (project charter)",
      "die Abhängigkeit (dependency)"
    ],
    "exampleSentences": [
      {
        "de": "Der Kunde möchte den Projektumfang (AKK) nachträglich erweitern.",
        "en": "The client wants to expand the project scope afterward."
      },
      {
        "de": "Eine Erweiterung des Projektumfangs wirkt sich direkt auf das Budget aus.",
        "en": "Expanding the project scope directly affects the budget."
      }
    ],
    "practiceQuestion": {
      "de": "Wie verhindert ihr, dass der Projektumfang unkontrolliert wächst?",
      "en": "How do you prevent the project scope from growing out of control?"
    }
  },
  {
    "german": "die Terminverschiebung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Terminverschiebungen",
    "english": "schedule/deadline shift",
    "level": "Business",
    "related": [
      "einen Termin verschieben (to postpone an appointment)",
      "die Fristverlängerung (deadline extension)"
    ],
    "exampleSentences": [
      {
        "de": "Die Terminverschiebung (AKK) müssen wir dem Kunden heute noch mitteilen.",
        "en": "We still need to inform the client about the schedule shift today."
      },
      {
        "de": "Eine weitere Terminverschiebung können wir uns nicht leisten.",
        "en": "We can't afford another schedule shift."
      }
    ],
    "practiceQuestion": {
      "de": "Wie begründest du eine Terminverschiebung gegenüber dem Management?",
      "en": "How do you justify a schedule shift to management?"
    }
  },
  {
    "german": "die Kapazitätsplanung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kapazitätsplanungen",
    "english": "capacity planning",
    "level": "Business",
    "related": [
      "die Ressourcenplanung (resource planning)",
      "der Ressourcenengpass (resource bottleneck)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kapazitätsplanung (AKK) für das nächste Quartal steht noch aus.",
        "en": "The capacity planning for next quarter is still pending."
      },
      {
        "de": "Laut Kapazitätsplanung haben wir im Dezember zu wenig Entwickler.",
        "en": "According to the capacity planning, we'll be short on developers in December."
      }
    ],
    "practiceQuestion": {
      "de": "Wer erstellt bei euch die Kapazitätsplanung für neue Projekte?",
      "en": "Who creates the capacity planning for new projects at your company?"
    }
  },
  {
    "german": "das Arbeitspaket",
    "wordType": "noun",
    "article": "das",
    "plural": "die Arbeitspakete",
    "english": "work package",
    "level": "Business",
    "related": [
      "der Projektplan (project plan)",
      "die Abhängigkeit (dependency)"
    ],
    "exampleSentences": [
      {
        "de": "Dieses Arbeitspaket (AKK) übernimmt das Backend-Team.",
        "en": "The backend team is taking on this work package."
      },
      {
        "de": "Jedes Arbeitspaket braucht einen klaren Verantwortlichen.",
        "en": "Every work package needs a clear owner."
      }
    ],
    "practiceQuestion": {
      "de": "Wie groß sollte ein einzelnes Arbeitspaket maximal sein?",
      "en": "How large should a single work package be at most?"
    }
  },
  {
    "german": "die Abhängigkeit",
    "wordType": "noun",
    "article": "die",
    "plural": "die Abhängigkeiten",
    "english": "dependency",
    "level": "Business",
    "related": [
      "das Arbeitspaket (work package)",
      "blockieren (to block)"
    ],
    "exampleSentences": [
      {
        "de": "Diese Abhängigkeit (AKK) hatten wir im Sprint-Planning übersehen.",
        "en": "We overlooked this dependency during sprint planning."
      },
      {
        "de": "Ohne das API-Team können wir diese Abhängigkeit nicht auflösen.",
        "en": "We can't resolve this dependency without the API team."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Abhängigkeiten blockieren gerade euer Team?",
      "en": "Which dependencies are currently blocking your team?"
    }
  },
  {
    "german": "der Showstopper",
    "wordType": "noun",
    "article": "der",
    "plural": "die Showstopper",
    "english": "showstopper / blocker issue",
    "level": "Business",
    "related": [
      "die Eskalationsstufe (escalation level)",
      "blockieren (to block)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Bug ist ein echter Showstopper (NOM) für den Release.",
        "en": "This bug is a real showstopper for the release."
      },
      {
        "de": "Wir müssen den Showstopper (AKK) heute noch beheben, sonst verschieben wir den Launch.",
        "en": "We need to fix the showstopper today, or we'll have to push the launch."
      }
    ],
    "practiceQuestion": {
      "de": "Was macht einen Bug zu einem Showstopper?",
      "en": "What makes a bug a showstopper?"
    }
  },
  {
    "german": "das Kickoff-Meeting",
    "wordType": "noun",
    "article": "das",
    "plural": "die Kickoff-Meetings",
    "english": "kickoff meeting",
    "level": "Business",
    "related": [
      "das Meeting (meeting)",
      "die Agenda (agenda)"
    ],
    "exampleSentences": [
      {
        "de": "Im Kickoff-Meeting (DAT) haben wir die Rollen im Projekt verteilt.",
        "en": "At the kickoff meeting, we assigned roles in the project."
      },
      {
        "de": "Das Kickoff-Meeting ist für Montag um neun Uhr angesetzt.",
        "en": "The kickoff meeting is scheduled for Monday at nine."
      }
    ],
    "practiceQuestion": {
      "de": "Was sollte auf der Agenda eines Kickoff-Meetings stehen?",
      "en": "What should be on the agenda of a kickoff meeting?"
    }
  },
  {
    "german": "der Daily",
    "wordType": "noun",
    "article": "der",
    "plural": "die Dailys",
    "english": "daily stand-up",
    "level": "Business",
    "related": [
      "das Standup (stand-up)",
      "das Hindernis (obstacle)"
    ],
    "exampleSentences": [
      {
        "de": "Im Daily (DAT) berichtet jeder kurz über seinen Fortschritt.",
        "en": "At the daily, everyone briefly reports on their progress."
      },
      {
        "de": "Der Daily sollte nicht länger als fünfzehn Minuten dauern.",
        "en": "The daily shouldn't take longer than fifteen minutes."
      }
    ],
    "practiceQuestion": {
      "de": "Was gehört typischerweise in einen Daily?",
      "en": "What typically belongs in a daily stand-up?"
    }
  },
  {
    "german": "die Velocity",
    "wordType": "noun",
    "article": "die",
    "plural": "die Velocitys",
    "english": "velocity (agile metric)",
    "level": "Business",
    "related": [
      "der Sprint (sprint)",
      "die Sprintplanung (sprint planning)"
    ],
    "exampleSentences": [
      {
        "de": "Unsere Velocity (NOM) ist diesen Sprint deutlich gesunken.",
        "en": "Our velocity dropped significantly this sprint."
      },
      {
        "de": "Anhand der Velocity (GEN) der letzten drei Sprints planen wir den Release.",
        "en": "We're planning the release based on the velocity of the last three sprints."
      }
    ],
    "practiceQuestion": {
      "de": "Wie berechnet ihr die Velocity eures Teams?",
      "en": "How do you calculate your team's velocity?"
    }
  },
  {
    "german": "der Product Owner",
    "wordType": "noun",
    "article": "der",
    "plural": "die Product Owner",
    "english": "Product Owner",
    "level": "Business",
    "related": [
      "das Backlog (backlog)",
      "die User Story (user story)"
    ],
    "exampleSentences": [
      {
        "de": "Der Product Owner (NOM) entscheidet, welche Stories im nächsten Sprint kommen.",
        "en": "The Product Owner decides which stories go into the next sprint."
      },
      {
        "de": "Ohne Freigabe des Product Owners (GEN) dürfen wir das Feature nicht ausliefern.",
        "en": "We can't ship the feature without the Product Owner's approval."
      }
    ],
    "practiceQuestion": {
      "de": "Was unterscheidet einen Product Owner von einem Projektmanager?",
      "en": "What distinguishes a Product Owner from a project manager?"
    }
  },
  {
    "german": "die User Story",
    "wordType": "noun",
    "article": "die",
    "plural": "die User Stories",
    "english": "user story",
    "level": "Business",
    "related": [
      "das Backlog (backlog)",
      "der Product Owner (Product Owner)"
    ],
    "exampleSentences": [
      {
        "de": "Diese User Story (AKK) ist noch nicht fertig geschätzt.",
        "en": "This user story hasn't been fully estimated yet."
      },
      {
        "de": "Die User Story beschreibt, wie ein Kunde die Suchfunktion nutzt.",
        "en": "The user story describes how a customer uses the search function."
      }
    ],
    "practiceQuestion": {
      "de": "Wie schreibt ihr eine gute User Story?",
      "en": "How do you write a good user story?"
    }
  },
  {
    "german": "das Epic",
    "wordType": "noun",
    "article": "das",
    "plural": "die Epics",
    "english": "epic (large user story)",
    "level": "Business",
    "related": [
      "die User Story (user story)",
      "das Backlog (backlog)"
    ],
    "exampleSentences": [
      {
        "de": "Dieses Epic (NOM) umfasst mehrere Sprints.",
        "en": "This epic spans several sprints."
      },
      {
        "de": "Wir haben das Epic (AKK) in kleinere User Stories aufgeteilt.",
        "en": "We broke the epic down into smaller user stories."
      }
    ],
    "practiceQuestion": {
      "de": "Wie groß darf ein Epic maximal sein, bevor ihr es aufteilt?",
      "en": "How large can an epic be at most before you split it?"
    }
  },
  {
    "german": "die Roadmap",
    "wordType": "noun",
    "article": "die",
    "plural": "die Roadmaps",
    "english": "roadmap",
    "level": "Business",
    "related": [
      "der Releaseplan (release plan)",
      "die Priorisierung (prioritization)"
    ],
    "exampleSentences": [
      {
        "de": "Die Roadmap (AKK) für das nächste Jahr stellen wir morgen den Stakeholdern vor.",
        "en": "We're presenting next year's roadmap to the stakeholders tomorrow."
      },
      {
        "de": "Auf der Roadmap steht das neue Dashboard für Q3.",
        "en": "The new dashboard for Q3 is on the roadmap."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft aktualisiert ihr eure Produkt-Roadmap?",
      "en": "How often do you update your product roadmap?"
    }
  },
  {
    "german": "der Releaseplan",
    "wordType": "noun",
    "article": "der",
    "plural": "die Releasepläne",
    "english": "release plan",
    "level": "Business",
    "related": [
      "die Roadmap (roadmap)",
      "die Inbetriebnahme (go-live)"
    ],
    "exampleSentences": [
      {
        "de": "Laut Releaseplan (DAT) geht die neue Version Ende des Monats live.",
        "en": "According to the release plan, the new version goes live at the end of the month."
      },
      {
        "de": "Der Releaseplan (NOM) musste wegen des Showstoppers angepasst werden.",
        "en": "The release plan had to be adjusted because of the showstopper."
      }
    ],
    "practiceQuestion": {
      "de": "Wer stimmt den Releaseplan mit dem Kunden ab?",
      "en": "Who coordinates the release plan with the client?"
    }
  },
  {
    "german": "die Inbetriebnahme",
    "wordType": "noun",
    "article": "die",
    "plural": "die Inbetriebnahmen",
    "english": "go-live / commissioning",
    "level": "Business",
    "related": [
      "die Abnahme (sign-off)",
      "der Releaseplan (release plan)"
    ],
    "exampleSentences": [
      {
        "de": "Die Inbetriebnahme (NOM) des neuen Systems ist für Freitag geplant.",
        "en": "The go-live of the new system is planned for Friday."
      },
      {
        "de": "Vor der Inbetriebnahme müssen alle Tests erfolgreich durchlaufen sein.",
        "en": "Before the go-live, all tests must have passed successfully."
      }
    ],
    "practiceQuestion": {
      "de": "Was prüft ihr unmittelbar vor der Inbetriebnahme?",
      "en": "What do you check right before the go-live?"
    }
  },
  {
    "german": "die Abnahme",
    "wordType": "noun",
    "article": "die",
    "plural": "die Abnahmen",
    "english": "sign-off / acceptance",
    "level": "Business",
    "related": [
      "das Abnahmeprotokoll (acceptance record)",
      "die Inbetriebnahme (go-live)"
    ],
    "exampleSentences": [
      {
        "de": "Der Kunde hat die Abnahme (AKK) nach dem Test unterschrieben.",
        "en": "The client signed off on the acceptance after testing."
      },
      {
        "de": "Ohne formale Abnahme dürfen wir das Projekt nicht abschließen.",
        "en": "We can't close the project without formal sign-off."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Kriterien müssen für die Abnahme erfüllt sein?",
      "en": "Which criteria have to be met for sign-off?"
    }
  },
  {
    "german": "das Abnahmeprotokoll",
    "wordType": "noun",
    "article": "das",
    "plural": "die Abnahmeprotokolle",
    "english": "acceptance record",
    "level": "Business",
    "related": [
      "die Abnahme (sign-off)",
      "das Protokoll (minutes)"
    ],
    "exampleSentences": [
      {
        "de": "Das Abnahmeprotokoll (AKK) muss von beiden Seiten unterschrieben werden.",
        "en": "The acceptance record must be signed by both parties."
      },
      {
        "de": "Im Abnahmeprotokoll sind drei kleinere Mängel vermerkt.",
        "en": "Three minor defects are noted in the acceptance record."
      }
    ],
    "practiceQuestion": {
      "de": "Wer erstellt bei euch das Abnahmeprotokoll?",
      "en": "Who creates the acceptance record at your company?"
    }
  },
  {
    "german": "der Change Request",
    "wordType": "noun",
    "article": "der",
    "plural": "die Change Requests",
    "english": "change request",
    "level": "Business",
    "related": [
      "der Änderungsantrag (change request, German term)",
      "das Change-Management (change management)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Change Request (NOM) betrifft die Schnittstelle zum Zahlungsanbieter.",
        "en": "This change request concerns the interface to the payment provider."
      },
      {
        "de": "Ein neuer Change Request (NOM) wurde heute Morgen eingereicht.",
        "en": "A new change request was submitted this morning."
      }
    ],
    "practiceQuestion": {
      "de": "Wie läuft bei euch die Genehmigung eines Change Requests ab?",
      "en": "How does the approval of a change request work at your company?"
    }
  },
  {
    "german": "der Änderungsantrag",
    "wordType": "noun",
    "article": "der",
    "plural": "die Änderungsanträge",
    "english": "change request",
    "level": "Business",
    "related": [
      "der Change Request (change request, English term)",
      "die Abstimmung (coordination)"
    ],
    "exampleSentences": [
      {
        "de": "Den Änderungsantrag (AKK) muss zuerst der Lenkungsausschuss genehmigen.",
        "en": "The change request first has to be approved by the steering committee."
      },
      {
        "de": "Der Änderungsantrag erhöht das Budget um zehntausend Euro.",
        "en": "The change request increases the budget by ten thousand euros."
      }
    ],
    "practiceQuestion": {
      "de": "Wann reicht man am besten einen Änderungsantrag ein?",
      "en": "When is the best time to submit a change request?"
    }
  },
  {
    "german": "die Qualitätssicherung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Qualitätssicherungen",
    "english": "quality assurance",
    "level": "Business",
    "related": [
      "der Testfall (test case)",
      "die Fehlerbehebung (bug fixing)"
    ],
    "exampleSentences": [
      {
        "de": "Die Qualitätssicherung (NOM) hat vor dem Release noch drei Bugs gefunden.",
        "en": "Quality assurance found three more bugs before the release."
      },
      {
        "de": "Ohne ausreichende Qualitätssicherung riskieren wir Fehler in der Produktion.",
        "en": "Without adequate quality assurance, we risk errors in production."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viel Zeit plant ihr für die Qualitätssicherung ein?",
      "en": "How much time do you budget for quality assurance?"
    }
  },
  {
    "german": "der Testfall",
    "wordType": "noun",
    "article": "der",
    "plural": "die Testfälle",
    "english": "test case",
    "level": "Business",
    "related": [
      "die Qualitätssicherung (quality assurance)",
      "die Fehlerbehebung (bug fixing)"
    ],
    "exampleSentences": [
      {
        "de": "Dieser Testfall (NOM) ist beim letzten Durchlauf fehlgeschlagen.",
        "en": "This test case failed during the last run."
      },
      {
        "de": "Wir haben zwanzig neue Testfälle für die Login-Funktion geschrieben.",
        "en": "We wrote twenty new test cases for the login function."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Testfälle deckt eure automatisierte Testsuite ab?",
      "en": "How many test cases does your automated test suite cover?"
    }
  },
  {
    "german": "der Projektstatus",
    "wordType": "noun",
    "article": "der",
    "plural": "die Projektstatus",
    "english": "project status",
    "level": "Business",
    "related": [
      "der Statusbericht (status report)",
      "die Zwischenbilanz (interim assessment)"
    ],
    "exampleSentences": [
      {
        "de": "Den Projektstatus (AKK) präsentieren wir jeden Freitag dem Management.",
        "en": "We present the project status to management every Friday."
      },
      {
        "de": "Der Projektstatus (NOM) ist aktuell auf Gelb gesetzt.",
        "en": "The project status is currently set to yellow."
      }
    ],
    "practiceQuestion": {
      "de": "Wie bewertet ihr den Projektstatus - mit Ampelfarben oder Prozentwerten?",
      "en": "How do you rate the project status - with traffic-light colors or percentages?"
    }
  },
  {
    "german": "der Statusbericht",
    "wordType": "noun",
    "article": "der",
    "plural": "die Statusberichte",
    "english": "status report",
    "level": "Business",
    "related": [
      "der Projektstatus (project status)",
      "die Zwischenbilanz (interim assessment)"
    ],
    "exampleSentences": [
      {
        "de": "Den Statusbericht (AKK) schicke ich jeden Montagmorgen an den Kunden.",
        "en": "I send the status report to the client every Monday morning."
      },
      {
        "de": "Im Statusbericht fehlen noch die aktuellen Risiken.",
        "en": "The status report is still missing the current risks."
      }
    ],
    "practiceQuestion": {
      "de": "Wie detailliert sollte ein wöchentlicher Statusbericht sein?",
      "en": "How detailed should a weekly status report be?"
    }
  },
  {
    "german": "die Zwischenbilanz",
    "wordType": "noun",
    "article": "die",
    "plural": "die Zwischenbilanzen",
    "english": "interim assessment",
    "level": "Business",
    "related": [
      "der Statusbericht (status report)",
      "der Projektabschluss (project closure)"
    ],
    "exampleSentences": [
      {
        "de": "Nach der Hälfte des Projekts ziehen wir eine Zwischenbilanz (AKK).",
        "en": "Halfway through the project, we take an interim assessment."
      },
      {
        "de": "Die Zwischenbilanz zeigt, dass wir im Budget liegen.",
        "en": "The interim assessment shows that we're within budget."
      }
    ],
    "practiceQuestion": {
      "de": "Wann zieht ihr normalerweise eine Zwischenbilanz?",
      "en": "When do you usually take an interim assessment?"
    }
  },
  {
    "german": "die Übergabe",
    "wordType": "noun",
    "article": "die",
    "plural": "die Übergaben",
    "english": "handover",
    "level": "Business",
    "related": [
      "die Übergabeliste (handover checklist)",
      "die Einarbeitung (onboarding)"
    ],
    "exampleSentences": [
      {
        "de": "Die Übergabe (AKK) an das Support-Team ist für nächste Woche geplant.",
        "en": "The handover to the support team is planned for next week."
      },
      {
        "de": "Bei der Übergabe erklären wir die wichtigsten Systeme im Detail.",
        "en": "During the handover, we explain the most important systems in detail."
      }
    ],
    "practiceQuestion": {
      "de": "Was sollte bei einer sauberen Übergabe keinesfalls fehlen?",
      "en": "What absolutely must not be missing in a clean handover?"
    }
  },
  {
    "german": "die Zuständigkeit",
    "wordType": "noun",
    "article": "die",
    "plural": "die Zuständigkeiten",
    "english": "area of responsibility",
    "level": "Business",
    "related": [
      "die Verantwortlichkeit (responsibility)",
      "das Rollenprofil (role profile)"
    ],
    "exampleSentences": [
      {
        "de": "Die Zuständigkeit (NOM) für das Deployment liegt beim DevOps-Team.",
        "en": "Responsibility for the deployment lies with the DevOps team."
      },
      {
        "de": "Wegen unklarer Zuständigkeiten wurde das Ticket zweimal weitergereicht.",
        "en": "Because of unclear responsibilities, the ticket was passed on twice."
      }
    ],
    "practiceQuestion": {
      "de": "Wie klärt ihr Zuständigkeiten in einem neuen Projekt?",
      "en": "How do you clarify responsibilities in a new project?"
    }
  },
  {
    "german": "die Verantwortlichkeit",
    "wordType": "noun",
    "article": "die",
    "plural": "die Verantwortlichkeiten",
    "english": "responsibility",
    "level": "Business",
    "related": [
      "die Zuständigkeit (area of responsibility)",
      "delegieren (to delegate)"
    ],
    "exampleSentences": [
      {
        "de": "Die Verantwortlichkeiten (AKK) wurden im Kickoff-Meeting klar verteilt.",
        "en": "Responsibilities were clearly assigned in the kickoff meeting."
      },
      {
        "de": "Für diese Verantwortlichkeit brauchst du die Zustimmung deines Teamleiters.",
        "en": "For this responsibility, you need your team lead's approval."
      }
    ],
    "practiceQuestion": {
      "de": "Wie dokumentiert ihr Verantwortlichkeiten im Team?",
      "en": "How do you document responsibilities within the team?"
    }
  },
  {
    "german": "das Rollenprofil",
    "wordType": "noun",
    "article": "das",
    "plural": "die Rollenprofile",
    "english": "role profile",
    "level": "Business",
    "related": [
      "die Zuständigkeit (area of responsibility)",
      "die Teamzusammensetzung (team composition)"
    ],
    "exampleSentences": [
      {
        "de": "Das Rollenprofil (AKK) für den neuen Tech Lead haben wir letzte Woche fertiggestellt.",
        "en": "We finished the role profile for the new tech lead last week."
      },
      {
        "de": "Im Rollenprofil stehen die erwarteten Fähigkeiten und Aufgaben.",
        "en": "The role profile lists the expected skills and tasks."
      }
    ],
    "practiceQuestion": {
      "de": "Wer erstellt bei euch das Rollenprofil für eine offene Stelle?",
      "en": "Who creates the role profile for an open position at your company?"
    }
  },
  {
    "german": "die Teamzusammensetzung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Teamzusammensetzungen",
    "english": "team composition",
    "level": "Business",
    "related": [
      "das Rollenprofil (role profile)",
      "der Ressourcenengpass (resource bottleneck)"
    ],
    "exampleSentences": [
      {
        "de": "Die Teamzusammensetzung (AKK) hat sich nach der Kündigung geändert.",
        "en": "The team composition changed after the resignation."
      },
      {
        "de": "Für das neue Projekt überdenken wir die Teamzusammensetzung.",
        "en": "We're rethinking the team composition for the new project."
      }
    ],
    "practiceQuestion": {
      "de": "Wie wichtig ist die Teamzusammensetzung für den Projekterfolg?",
      "en": "How important is team composition for project success?"
    }
  },
  {
    "german": "der Ressourcenengpass",
    "wordType": "noun",
    "article": "der",
    "plural": "die Ressourcenengpässe",
    "english": "resource bottleneck",
    "level": "Business",
    "related": [
      "die Kapazitätsplanung (capacity planning)",
      "eskalieren (to escalate)"
    ],
    "exampleSentences": [
      {
        "de": "Wegen des Ressourcenengpasses (GEN) verschiebt sich der Liefertermin.",
        "en": "Due to the resource bottleneck, the delivery date is shifting."
      },
      {
        "de": "Den Ressourcenengpass (AKK) haben wir frühzeitig an das Management eskaliert.",
        "en": "We escalated the resource bottleneck to management early on."
      }
    ],
    "practiceQuestion": {
      "de": "Wie geht ihr mit einem plötzlichen Ressourcenengpass um?",
      "en": "How do you deal with a sudden resource bottleneck?"
    }
  },
  {
    "german": "die Budgetplanung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Budgetplanungen",
    "english": "budget planning",
    "level": "Business",
    "related": [
      "die Kostenschätzung (cost estimate)",
      "der Budgetrahmen (budget frame)"
    ],
    "exampleSentences": [
      {
        "de": "Die Budgetplanung (AKK) für das nächste Geschäftsjahr beginnt im Oktober.",
        "en": "Budget planning for the next fiscal year begins in October."
      },
      {
        "de": "Laut Budgetplanung stehen uns zweihunderttausend Euro zur Verfügung.",
        "en": "According to the budget planning, we have two hundred thousand euros available."
      }
    ],
    "practiceQuestion": {
      "de": "Wer ist bei euch für die Budgetplanung verantwortlich?",
      "en": "Who is responsible for budget planning at your company?"
    }
  },
  {
    "german": "die Kostenschätzung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kostenschätzungen",
    "english": "cost estimate",
    "level": "Business",
    "related": [
      "die Budgetplanung (budget planning)",
      "die Nachkalkulation (cost follow-up)"
    ],
    "exampleSentences": [
      {
        "de": "Die Kostenschätzung (NOM) für das Projekt lag deutlich unter den tatsächlichen Kosten.",
        "en": "The cost estimate for the project was significantly below the actual costs."
      },
      {
        "de": "Eine grobe Kostenschätzung können wir schon morgen liefern.",
        "en": "We can deliver a rough cost estimate as early as tomorrow."
      }
    ],
    "practiceQuestion": {
      "de": "Wie genau sollte eine erste Kostenschätzung sein?",
      "en": "How precise should an initial cost estimate be?"
    }
  },
  {
    "german": "die Nachkalkulation",
    "wordType": "noun",
    "article": "die",
    "plural": "die Nachkalkulationen",
    "english": "cost follow-up / post-calculation",
    "level": "Business",
    "related": [
      "die Kostenschätzung (cost estimate)",
      "der Projektabschluss (project closure)"
    ],
    "exampleSentences": [
      {
        "de": "Die Nachkalkulation (NOM) zeigt, wo wir über dem Budget lagen.",
        "en": "The post-calculation shows where we went over budget."
      },
      {
        "de": "Ohne Nachkalkulation lernen wir nichts für das nächste Projekt.",
        "en": "Without a post-calculation, we won't learn anything for the next project."
      }
    ],
    "practiceQuestion": {
      "de": "Wann erstellt ihr die Nachkalkulation nach Projektende?",
      "en": "When do you create the post-calculation after the project ends?"
    }
  },
  {
    "german": "der Projektabschluss",
    "wordType": "noun",
    "article": "der",
    "plural": "die Projektabschlüsse",
    "english": "project closure",
    "level": "Business",
    "related": [
      "das Lieferobjekt (deliverable)",
      "die Nachkalkulation (cost follow-up)"
    ],
    "exampleSentences": [
      {
        "de": "Zum Projektabschluss (DAT) feiern wir traditionell mit dem ganzen Team.",
        "en": "At the project closure, we traditionally celebrate with the whole team."
      },
      {
        "de": "Der Projektabschluss (NOM) umfasst auch die Übergabe der Dokumentation.",
        "en": "The project closure also includes handing over the documentation."
      }
    ],
    "practiceQuestion": {
      "de": "Was gehört für euch zu einem sauberen Projektabschluss?",
      "en": "What, for you, is part of a clean project closure?"
    }
  },
  {
    "german": "die Lessons Learned",
    "wordType": "noun",
    "article": "",
    "plural": "die Lessons Learned",
    "english": "lessons learned",
    "level": "Business",
    "related": [
      "die Retrospektive (retrospective)",
      "der Projektabschluss (project closure)"
    ],
    "exampleSentences": [
      {
        "de": "Die Lessons Learned (AKK) aus diesem Projekt halten wir im Wiki fest.",
        "en": "We document the lessons learned from this project in the wiki."
      },
      {
        "de": "Aus den Lessons Learned (DAT) des letzten Sprints haben wir unseren Prozess angepasst.",
        "en": "Based on the lessons learned from the last sprint, we adjusted our process."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Lessons Learned nehmt ihr aus diesem Projekt mit?",
      "en": "What lessons learned are you taking away from this project?"
    }
  },
  {
    "german": "die Übergabeliste",
    "wordType": "noun",
    "article": "die",
    "plural": "die Übergabelisten",
    "english": "handover checklist",
    "level": "Business",
    "related": [
      "die Übergabe (handover)",
      "die Einarbeitung (onboarding)"
    ],
    "exampleSentences": [
      {
        "de": "Auf der Übergabeliste (DAT) stehen alle Zugänge, die der Nachfolger braucht.",
        "en": "The handover checklist lists all the access rights the successor needs."
      },
      {
        "de": "Bitte hake die Übergabeliste (AKK) Punkt für Punkt ab.",
        "en": "Please check off the handover checklist item by item."
      }
    ],
    "practiceQuestion": {
      "de": "Was darf auf einer Übergabeliste niemals fehlen?",
      "en": "What must never be missing from a handover checklist?"
    }
  },
  {
    "german": "das Meeting",
    "wordType": "noun",
    "article": "das",
    "plural": "die Meetings",
    "english": "meeting",
    "level": "Business",
    "related": [
      "die Agenda (agenda)",
      "das Protokoll (minutes)"
    ],
    "exampleSentences": [
      {
        "de": "Das Meeting (NOM) wurde kurzfristig auf vierzehn Uhr verschoben.",
        "en": "The meeting was moved to two p.m. on short notice."
      },
      {
        "de": "In diesem Meeting (DAT) geht es nur um die Budgetfreigabe.",
        "en": "This meeting is only about the budget approval."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Meetings hast du diese Woche im Kalender?",
      "en": "How many meetings do you have on your calendar this week?"
    }
  },
  {
    "german": "der Workshop",
    "wordType": "noun",
    "article": "der",
    "plural": "die Workshops",
    "english": "workshop",
    "level": "Business",
    "related": [
      "das Meeting (meeting)",
      "moderieren (to facilitate)"
    ],
    "exampleSentences": [
      {
        "de": "Den Workshop (AKK) zur neuen Architektur moderiert unser Tech Lead.",
        "en": "Our tech lead is facilitating the workshop on the new architecture."
      },
      {
        "de": "Im Workshop haben wir gemeinsam die Anforderungen priorisiert.",
        "en": "In the workshop, we jointly prioritized the requirements."
      }
    ],
    "practiceQuestion": {
      "de": "Wie bereitest du dich auf einen Workshop mit dem Kunden vor?",
      "en": "How do you prepare for a workshop with the client?"
    }
  },
  {
    "german": "die Deadline",
    "wordType": "noun",
    "article": "die",
    "plural": "die Deadlines",
    "english": "deadline",
    "level": "Business",
    "related": [
      "die Frist (deadline/deadline, German term)",
      "eine Frist einhalten (to meet a deadline)"
    ],
    "exampleSentences": [
      {
        "de": "Die Deadline (AKK) für den Release können wir nicht mehr halten.",
        "en": "We can no longer meet the deadline for the release."
      },
      {
        "de": "Bis zur Deadline (DAT) am Freitag müssen alle Tests grün sein.",
        "en": "By the deadline on Friday, all tests have to be green."
      }
    ],
    "practiceQuestion": {
      "de": "Was tust du, wenn du eine Deadline nicht einhalten kannst?",
      "en": "What do you do when you can't meet a deadline?"
    }
  },
  {
    "german": "die Agenda",
    "wordType": "noun",
    "article": "die",
    "plural": "die Agenden",
    "english": "agenda",
    "level": "Business",
    "related": [
      "das Meeting (meeting)",
      "das Protokoll (minutes)"
    ],
    "exampleSentences": [
      {
        "de": "Die Agenda (AKK) für das Meeting habe ich gestern Abend verschickt.",
        "en": "I sent out the agenda for the meeting last night."
      },
      {
        "de": "Auf der Agenda stehen heute drei Themen.",
        "en": "Three topics are on today's agenda."
      }
    ],
    "practiceQuestion": {
      "de": "Wer erstellt bei euch normalerweise die Agenda für ein Meeting?",
      "en": "Who usually creates the agenda for a meeting at your company?"
    }
  },
  {
    "german": "die Abwesenheitsnotiz",
    "wordType": "noun",
    "article": "die",
    "plural": "die Abwesenheitsnotizen",
    "english": "out-of-office notice",
    "level": "Business",
    "related": [
      "das Homeoffice (home office)",
      "die Urlaubsvertretung (vacation cover)"
    ],
    "exampleSentences": [
      {
        "de": "Vergiss nicht, die Abwesenheitsnotiz (AKK) vor deinem Urlaub einzuschalten.",
        "en": "Don't forget to turn on the out-of-office notice before your vacation."
      },
      {
        "de": "In der Abwesenheitsnotiz steht, wer mich in dieser Zeit vertritt.",
        "en": "The out-of-office notice states who is covering for me during this time."
      }
    ],
    "practiceQuestion": {
      "de": "Was schreibst du normalerweise in deine Abwesenheitsnotiz?",
      "en": "What do you usually write in your out-of-office notice?"
    }
  },
  {
    "german": "die Zielerreichung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Zielerreichungen",
    "english": "goal achievement",
    "level": "Business",
    "related": [
      "die Zielvereinbarung (goal agreement)",
      "die Leistungsbeurteilung (performance review)"
    ],
    "exampleSentences": [
      {
        "de": "Die Zielerreichung (NOM) liegt dieses Quartal bei neunzig Prozent.",
        "en": "Goal achievement is at ninety percent this quarter."
      },
      {
        "de": "Die Zielerreichung (AKK) wird in der Zielvereinbarung messbar festgelegt.",
        "en": "Goal achievement is defined measurably in the performance agreement."
      }
    ],
    "practiceQuestion": {
      "de": "Wie misst ihr die Zielerreichung bei kreativen Aufgaben?",
      "en": "How do you measure goal achievement for creative tasks?"
    }
  },
  {
    "german": "das Feedbackgespräch",
    "wordType": "noun",
    "article": "das",
    "plural": "die Feedbackgespräche",
    "english": "feedback conversation",
    "level": "Business",
    "related": [
      "das Mitarbeitergespräch (performance review meeting)",
      "Feedback geben (to give feedback)"
    ],
    "exampleSentences": [
      {
        "de": "Nach dem Projekt führen wir ein kurzes Feedbackgespräch (AKK).",
        "en": "After the project, we hold a short feedback conversation."
      },
      {
        "de": "Im Feedbackgespräch solltest du konkrete Beispiele nennen.",
        "en": "In the feedback conversation, you should cite concrete examples."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft führt ihr Feedbackgespräche außerhalb der Jahresgespräche?",
      "en": "How often do you hold feedback conversations outside the annual reviews?"
    }
  },
  {
    "german": "die Einarbeitung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Einarbeitungen",
    "english": "onboarding",
    "level": "Business",
    "related": [
      "der Einarbeitungsplan (onboarding plan)",
      "einarbeiten (to train/onboard)"
    ],
    "exampleSentences": [
      {
        "de": "Die Einarbeitung (NOM) der neuen Kollegin dauert etwa sechs Wochen.",
        "en": "The new colleague's onboarding takes about six weeks."
      },
      {
        "de": "Während der Einarbeitung bekommst du einen festen Mentor zugeteilt.",
        "en": "During onboarding, you'll be assigned a dedicated mentor."
      }
    ],
    "practiceQuestion": {
      "de": "Was hat dir bei deiner eigenen Einarbeitung am meisten geholfen?",
      "en": "What helped you the most during your own onboarding?"
    }
  },
  {
    "german": "der Einarbeitungsplan",
    "wordType": "noun",
    "article": "der",
    "plural": "die Einarbeitungspläne",
    "english": "onboarding plan",
    "level": "Business",
    "related": [
      "die Einarbeitung (onboarding)",
      "das Rollenprofil (role profile)"
    ],
    "exampleSentences": [
      {
        "de": "Der Einarbeitungsplan (NOM) für die erste Woche sieht viele Schulungen vor.",
        "en": "The onboarding plan for the first week includes a lot of training."
      },
      {
        "de": "Ohne Einarbeitungsplan verliert man in den ersten Tagen schnell den Überblick.",
        "en": "Without an onboarding plan, you quickly lose track in the first days."
      }
    ],
    "practiceQuestion": {
      "de": "Wer erstellt bei euch den Einarbeitungsplan für neue Mitarbeiter?",
      "en": "Who creates the onboarding plan for new employees at your company?"
    }
  },
  {
    "german": "die Telearbeit",
    "wordType": "noun",
    "article": "die",
    "plural": "die Telearbeiten",
    "english": "telecommuting / remote work",
    "level": "Business",
    "related": [
      "das Homeoffice (home office)",
      "die Kernarbeitszeit (core working hours)"
    ],
    "exampleSentences": [
      {
        "de": "Telearbeit (NOM) ist bei uns seit letztem Jahr vertraglich geregelt.",
        "en": "Telecommuting has been contractually regulated at our company since last year."
      },
      {
        "de": "Für die Telearbeit (AKK) braucht man eine Betriebsvereinbarung.",
        "en": "Telecommuting requires a company agreement."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Tage Telearbeit sind bei euch erlaubt?",
      "en": "How many days of telecommuting are allowed at your company?"
    }
  },
  {
    "german": "die Kernarbeitszeit",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kernarbeitszeiten",
    "english": "core working hours",
    "level": "Business",
    "related": [
      "der Gleitzeit (flextime)",
      "die Telearbeit (telecommuting)"
    ],
    "exampleSentences": [
      {
        "de": "Während der Kernarbeitszeit (GEN) müssen alle für Meetings erreichbar sein.",
        "en": "During core working hours, everyone must be reachable for meetings."
      },
      {
        "de": "Unsere Kernarbeitszeit (NOM) ist von zehn bis fünfzehn Uhr.",
        "en": "Our core working hours are from ten to three."
      }
    ],
    "practiceQuestion": {
      "de": "Wie streng wird die Kernarbeitszeit bei euch kontrolliert?",
      "en": "How strictly are core working hours monitored at your company?"
    }
  },
  {
    "german": "die Urlaubsvertretung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Urlaubsvertretungen",
    "english": "vacation cover",
    "level": "Business",
    "related": [
      "der Vertretungsplan (cover schedule)",
      "die Abwesenheitsnotiz (out-of-office notice)"
    ],
    "exampleSentences": [
      {
        "de": "Meine Urlaubsvertretung (NOM) übernimmt in dieser Zeit alle dringenden Anfragen.",
        "en": "My vacation cover will handle all urgent requests during this time."
      },
      {
        "de": "Wer ist eigentlich deine Urlaubsvertretung nächste Woche?",
        "en": "Who is actually covering for you next week?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie organisiert ihr die Urlaubsvertretung im Team?",
      "en": "How do you organize vacation cover within the team?"
    }
  },
  {
    "german": "der Vertretungsplan",
    "wordType": "noun",
    "article": "der",
    "plural": "die Vertretungspläne",
    "english": "cover schedule",
    "level": "Business",
    "related": [
      "die Urlaubsvertretung (vacation cover)",
      "die Abwesenheitsnotiz (out-of-office notice)"
    ],
    "exampleSentences": [
      {
        "de": "Den Vertretungsplan (AKK) für den Sommer hat die Teamleitung schon erstellt.",
        "en": "The team lead has already created the cover schedule for the summer."
      },
      {
        "de": "Laut Vertretungsplan (DAT) übernimmst du am Montag die Hotline.",
        "en": "According to the cover schedule, you're covering the hotline on Monday."
      }
    ],
    "practiceQuestion": {
      "de": "Wo hinterlegt ihr euren Vertretungsplan?",
      "en": "Where do you store your cover schedule?"
    }
  },
  {
    "german": "die Dienstreise",
    "wordType": "noun",
    "article": "die",
    "plural": "die Dienstreisen",
    "english": "business trip",
    "level": "Business",
    "related": [
      "die Reisekostenabrechnung (travel expense report)",
      "die Geschäftsreise (business trip, synonym)"
    ],
    "exampleSentences": [
      {
        "de": "Die Dienstreise (AKK) nach Wien muss noch genehmigt werden.",
        "en": "The business trip to Vienna still needs to be approved."
      },
      {
        "de": "Für die Dienstreise brauchst du eine Reisekostenabrechnung im Anschluss.",
        "en": "For the business trip, you need a travel expense report afterward."
      }
    ],
    "practiceQuestion": {
      "de": "Wer genehmigt bei euch eine Dienstreise ins Ausland?",
      "en": "Who approves a business trip abroad at your company?"
    }
  },
  {
    "german": "die Reisekostenabrechnung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Reisekostenabrechnungen",
    "english": "travel expense report",
    "level": "Business",
    "related": [
      "die Dienstreise (business trip)",
      "die Unterschriftenregelung (signature policy)"
    ],
    "exampleSentences": [
      {
        "de": "Die Reisekostenabrechnung (AKK) reichst du spätestens zwei Wochen nach der Reise ein.",
        "en": "You submit the travel expense report no later than two weeks after the trip."
      },
      {
        "de": "Ohne Belege akzeptiert die Buchhaltung keine Reisekostenabrechnung.",
        "en": "Accounting won't accept a travel expense report without receipts."
      }
    ],
    "practiceQuestion": {
      "de": "Wie lange dauert bei euch die Bearbeitung einer Reisekostenabrechnung?",
      "en": "How long does processing a travel expense report take at your company?"
    }
  },
  {
    "german": "der Dienstweg",
    "wordType": "noun",
    "article": "der",
    "plural": "die Dienstwege",
    "english": "official channel / chain of command",
    "level": "Business",
    "related": [
      "die Zuständigkeit (area of responsibility)",
      "die Unterschriftenregelung (signature policy)"
    ],
    "exampleSentences": [
      {
        "de": "Diese Anfrage solltest du über den Dienstweg (AKK) einreichen.",
        "en": "You should submit this request through the official channel."
      },
      {
        "de": "Auf dem kurzen Dienstweg (DAT) haben wir die Freigabe schon telefonisch bekommen.",
        "en": "Through informal channels, we already got the approval by phone."
      }
    ],
    "practiceQuestion": {
      "de": "Warum ist der Dienstweg in großen Unternehmen oft so langsam?",
      "en": "Why is the chain of command often so slow in large companies?"
    }
  },
  {
    "german": "die Unterschriftenregelung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Unterschriftenregelungen",
    "english": "signature policy / sign-off authority",
    "level": "Business",
    "related": [
      "der Dienstweg (official channel)",
      "die Zuständigkeit (area of responsibility)"
    ],
    "exampleSentences": [
      {
        "de": "Laut Unterschriftenregelung (DAT) braucht dieser Vertrag zwei Unterschriften.",
        "en": "According to the signature policy, this contract requires two signatures."
      },
      {
        "de": "Die Unterschriftenregelung (AKK) wurde letztes Jahr überarbeitet.",
        "en": "The signature policy was revised last year."
      }
    ],
    "practiceQuestion": {
      "de": "Wer darf laut Unterschriftenregelung Verträge über zehntausend Euro freigeben?",
      "en": "Who, according to the signature policy, may approve contracts over ten thousand euros?"
    }
  },
  {
    "german": "die Gehaltsverhandlung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Gehaltsverhandlungen",
    "english": "salary negotiation",
    "level": "Business",
    "related": [
      "die Gehaltserhöhung (salary increase)",
      "das Mitarbeitergespräch (performance review meeting)"
    ],
    "exampleSentences": [
      {
        "de": "Die Gehaltsverhandlung (AKK) habe ich direkt an die Zielerreichung geknüpft.",
        "en": "I tied the salary negotiation directly to goal achievement."
      },
      {
        "de": "Vor der Gehaltsverhandlung solltest du dich über marktübliche Gehälter informieren.",
        "en": "Before the salary negotiation, you should research typical market salaries."
      }
    ],
    "practiceQuestion": {
      "de": "Wie bereitest du dich auf eine Gehaltsverhandlung vor?",
      "en": "How do you prepare for a salary negotiation?"
    }
  },
  {
    "german": "der Lenkungsausschuss",
    "wordType": "noun",
    "article": "der",
    "plural": "die Lenkungsausschüsse",
    "english": "steering committee",
    "level": "Business",
    "related": [
      "die Projektleitung (project management)",
      "die Entscheidungsvorlage (decision paper)"
    ],
    "exampleSentences": [
      {
        "de": "Der Lenkungsausschuss (NOM) entscheidet morgen über die Budgetaufstockung.",
        "en": "The steering committee decides tomorrow on the budget increase."
      },
      {
        "de": "Wir müssen die Budgetüberschreitung dem Lenkungsausschuss (DAT) erklären.",
        "en": "We have to explain the budget overrun to the steering committee."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft tagt bei euch der Lenkungsausschuss?",
      "en": "How often does the steering committee meet at your company?"
    }
  },
  {
    "german": "das Jahresgespräch",
    "wordType": "noun",
    "article": "das",
    "plural": "die Jahresgespräche",
    "english": "annual review meeting",
    "level": "Business",
    "related": [
      "das Mitarbeitergespräch (performance review meeting)",
      "die Zielvereinbarung (goal agreement)"
    ],
    "exampleSentences": [
      {
        "de": "Im Jahresgespräch (DAT) legen wir die Ziele für das kommende Jahr fest.",
        "en": "In the annual review meeting, we set the goals for the coming year."
      },
      {
        "de": "Mein Jahresgespräch (NOM) wurde wegen der Krankheit meiner Führungskraft verschoben.",
        "en": "My annual review meeting was postponed because my manager was sick."
      }
    ],
    "practiceQuestion": {
      "de": "Wie läuft ein typisches Jahresgespräch bei euch ab?",
      "en": "What does a typical annual review meeting look like at your company?"
    }
  },
  {
    "german": "der Firmenausweis",
    "wordType": "noun",
    "article": "der",
    "plural": "die Firmenausweise",
    "english": "company ID badge",
    "level": "Business",
    "related": [
      "die Einarbeitung (onboarding)",
      "der Datenschutzbeauftragte (data protection officer)"
    ],
    "exampleSentences": [
      {
        "de": "Ohne Firmenausweis (AKK) kommst du nicht ins Gebäude.",
        "en": "You can't get into the building without a company ID badge."
      },
      {
        "de": "Den Firmenausweis (AKK) bekommst du am ersten Arbeitstag von der Personalabteilung.",
        "en": "You get your company ID badge from HR on your first day of work."
      }
    ],
    "practiceQuestion": {
      "de": "Was passiert, wenn du deinen Firmenausweis verlierst?",
      "en": "What happens if you lose your company ID badge?"
    }
  },
  {
    "german": "die Betriebsvereinbarung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Betriebsvereinbarungen",
    "english": "company agreement / works agreement",
    "level": "Business",
    "related": [
      "der Betriebsrat (works council)",
      "die Telearbeit (telecommuting)"
    ],
    "exampleSentences": [
      {
        "de": "Die Betriebsvereinbarung (AKK) zum Homeoffice wurde letztes Jahr unterschrieben.",
        "en": "The company agreement on home office was signed last year."
      },
      {
        "de": "Laut Betriebsvereinbarung (DAT) sind maximal drei Tage Homeoffice pro Woche erlaubt.",
        "en": "According to the company agreement, a maximum of three home office days per week is allowed."
      }
    ],
    "practiceQuestion": {
      "de": "Worüber verhandelt der Betriebsrat bei einer neuen Betriebsvereinbarung?",
      "en": "What does the works council negotiate for a new company agreement?"
    }
  },
  {
    "german": "die Dienstanweisung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Dienstanweisungen",
    "english": "work instruction / directive",
    "level": "Business",
    "related": [
      "der Dienstweg (official channel)",
      "die Compliance-Richtlinie (compliance policy)"
    ],
    "exampleSentences": [
      {
        "de": "Laut Dienstanweisung (DAT) müssen alle Kundendaten verschlüsselt gespeichert werden.",
        "en": "According to the work instruction, all customer data must be stored encrypted."
      },
      {
        "de": "Die neue Dienstanweisung (NOM) tritt ab nächstem Monat in Kraft.",
        "en": "The new work instruction takes effect next month."
      }
    ],
    "practiceQuestion": {
      "de": "Wo findest du bei euch die aktuellen Dienstanweisungen?",
      "en": "Where do you find the current work instructions at your company?"
    }
  },
  {
    "german": "die Vertraulichkeitsvereinbarung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Vertraulichkeitsvereinbarungen",
    "english": "non-disclosure agreement (NDA)",
    "level": "Business",
    "related": [
      "die Compliance-Richtlinie (compliance policy)",
      "der Datenschutzbeauftragte (data protection officer)"
    ],
    "exampleSentences": [
      {
        "de": "Vor dem Projektstart musst du die Vertraulichkeitsvereinbarung (AKK) unterschreiben.",
        "en": "Before the project starts, you have to sign the non-disclosure agreement."
      },
      {
        "de": "Die Vertraulichkeitsvereinbarung (NOM) gilt auch nach Ende des Vertrags weiter.",
        "en": "The non-disclosure agreement remains in effect even after the contract ends."
      }
    ],
    "practiceQuestion": {
      "de": "Was passiert, wenn man gegen die Vertraulichkeitsvereinbarung verstößt?",
      "en": "What happens if you violate the non-disclosure agreement?"
    }
  },
  {
    "german": "der Datenschutzbeauftragte",
    "wordType": "noun",
    "article": "der",
    "plural": "die Datenschutzbeauftragten",
    "english": "data protection officer",
    "level": "Business",
    "related": [
      "die Vertraulichkeitsvereinbarung (NDA)",
      "die Compliance-Richtlinie (compliance policy)"
    ],
    "exampleSentences": [
      {
        "de": "Diese Frage solltest du besser dem Datenschutzbeauftragten (DAT) stellen.",
        "en": "You'd better ask the data protection officer this question."
      },
      {
        "de": "Der Datenschutzbeauftragte (NOM) prüft jede neue Datenverarbeitung.",
        "en": "The data protection officer reviews every new data processing activity."
      }
    ],
    "practiceQuestion": {
      "de": "Wann muss ein Unternehmen einen Datenschutzbeauftragten bestellen?",
      "en": "When must a company appoint a data protection officer?"
    }
  },
  {
    "german": "die Compliance-Richtlinie",
    "wordType": "noun",
    "article": "die",
    "plural": "die Compliance-Richtlinien",
    "english": "compliance policy",
    "level": "Business",
    "related": [
      "die Dienstanweisung (work instruction)",
      "der Datenschutzbeauftragte (data protection officer)"
    ],
    "exampleSentences": [
      {
        "de": "Jede neue Software muss die Compliance-Richtlinie (AKK) erfüllen.",
        "en": "Every new software has to comply with the compliance policy."
      },
      {
        "de": "Die Compliance-Richtlinie (NOM) schreibt regelmäßige Sicherheitsschulungen vor.",
        "en": "The compliance policy mandates regular security training."
      }
    ],
    "practiceQuestion": {
      "de": "Wer aktualisiert bei euch die Compliance-Richtlinien?",
      "en": "Who updates the compliance policies at your company?"
    }
  },
  {
    "german": "die Geschäftsreise",
    "wordType": "noun",
    "article": "die",
    "plural": "die Geschäftsreisen",
    "english": "business trip",
    "level": "Business",
    "related": [
      "die Dienstreise (business trip, synonym)",
      "die Reisekostenabrechnung (travel expense report)"
    ],
    "exampleSentences": [
      {
        "de": "Die Geschäftsreise (AKK) zur Konferenz in Berlin hat sich wirklich gelohnt.",
        "en": "The business trip to the conference in Berlin really paid off."
      },
      {
        "de": "Vor jeder Geschäftsreise musst du die Reisekosten im Voraus schätzen.",
        "en": "Before every business trip, you have to estimate the travel costs in advance."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft bist du im Jahr auf Geschäftsreise?",
      "en": "How often are you on a business trip each year?"
    }
  },
  {
    "german": "die Niederlassung",
    "wordType": "noun",
    "article": "die",
    "plural": "die Niederlassungen",
    "english": "branch office",
    "level": "Business",
    "related": [
      "die Geschäftsreise (business trip)",
      "der Standort (location)"
    ],
    "exampleSentences": [
      {
        "de": "Die neue Niederlassung (NOM) in Warschau eröffnet im Frühjahr.",
        "en": "The new branch office in Warsaw opens in spring."
      },
      {
        "de": "Unsere Niederlassung (NOM) in München betreut vor allem Kunden aus Süddeutschland.",
        "en": "Our branch office in Munich mainly serves customers from southern Germany."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Niederlassungen hat euer Unternehmen weltweit?",
      "en": "How many branch offices does your company have worldwide?"
    }
  },
  {
    "german": "das Standup",
    "wordType": "noun",
    "article": "das",
    "plural": "die Standups",
    "english": "stand-up meeting",
    "level": "Business",
    "related": [
      "der Daily (daily)",
      "das Hindernis (obstacle)"
    ],
    "exampleSentences": [
      {
        "de": "Im Standup (DAT) heute hat jeder nur dreißig Sekunden Redezeit.",
        "en": "In today's stand-up, everyone only has thirty seconds to speak."
      },
      {
        "de": "Das Standup findet bei uns immer vor dem Kaffeeautomaten statt.",
        "en": "Our stand-up always takes place in front of the coffee machine."
      }
    ],
    "practiceQuestion": {
      "de": "Warum sollte ein Standup im Stehen abgehalten werden?",
      "en": "Why should a stand-up meeting be held standing up?"
    }
  },
  {
    "german": "das Taskboard",
    "wordType": "noun",
    "article": "das",
    "plural": "die Taskboards",
    "english": "task board",
    "level": "Business",
    "related": [
      "die Kanbantafel (kanban board)",
      "das Backlog (backlog)"
    ],
    "exampleSentences": [
      {
        "de": "Zieh die Karte auf dem Taskboard (DAT) einfach in die Spalte 'Erledigt'.",
        "en": "Just drag the card on the task board into the 'Done' column."
      },
      {
        "de": "Unser Taskboard (NOM) hängt digital in Jira.",
        "en": "Our task board is digital in Jira."
      }
    ],
    "practiceQuestion": {
      "de": "Wie viele Spalten hat euer Taskboard?",
      "en": "How many columns does your task board have?"
    }
  },
  {
    "german": "die Kanbantafel",
    "wordType": "noun",
    "article": "die",
    "plural": "die Kanbantafeln",
    "english": "kanban board",
    "level": "Business",
    "related": [
      "das Taskboard (task board)",
      "priorisieren (to prioritize)"
    ],
    "exampleSentences": [
      {
        "de": "An der Kanbantafel (DAT) siehst du sofort, wo es gerade hakt.",
        "en": "On the kanban board, you can immediately see where things are stuck."
      },
      {
        "de": "Die Kanbantafel (AKK) haben wir letzte Woche um eine Spalte für 'Review' erweitert.",
        "en": "We added a column for 'Review' to the kanban board last week."
      }
    ],
    "practiceQuestion": {
      "de": "Wie begrenzt ihr die Anzahl der Karten pro Spalte auf der Kanbantafel?",
      "en": "How do you limit the number of cards per column on the kanban board?"
    }
  },
  {
    "german": "einen Termin verschieben",
    "wordType": "phrase",
    "article": "",
    "plural": "",
    "english": "to postpone / reschedule an appointment",
    "level": "Business",
    "related": [
      "die Terminverschiebung (schedule shift)",
      "die Fristverlängerung (deadline extension)"
    ],
    "exampleSentences": [
      {
        "de": "Können wir den Termin (AKK) auf nächste Woche verschieben?",
        "en": "Can we reschedule the appointment to next week?"
      },
      {
        "de": "Der Kunde musste den Termin kurzfristig verschieben.",
        "en": "The client had to reschedule the appointment on short notice."
      }
    ],
    "practiceQuestion": {
      "de": "Wie fragst du höflich, ob man einen Termin verschieben kann?",
      "en": "How do you politely ask whether an appointment can be rescheduled?"
    }
  },
  {
    "german": "ein Risiko einschätzen",
    "wordType": "phrase",
    "article": "",
    "plural": "",
    "english": "to assess a risk",
    "level": "Business",
    "related": [
      "die Risikoeinschätzung (risk assessment)",
      "eskalieren (to escalate)"
    ],
    "exampleSentences": [
      {
        "de": "Bevor wir starten, sollten wir das Risiko (AKK) gemeinsam einschätzen.",
        "en": "Before we start, we should assess the risk together."
      },
      {
        "de": "Der Projektleiter hat das Risiko (AKK) als gering eingeschätzt.",
        "en": "The project manager assessed the risk as low."
      }
    ],
    "practiceQuestion": {
      "de": "Wer sollte in eurem Team ein neues Risiko einschätzen?",
      "en": "Who in your team should assess a new risk?"
    }
  },
  {
    "german": "eine Frist einhalten",
    "wordType": "phrase",
    "article": "",
    "plural": "",
    "english": "to meet a deadline",
    "level": "Business",
    "related": [
      "die Deadline (deadline)",
      "die Fristverlängerung (deadline extension)"
    ],
    "exampleSentences": [
      {
        "de": "Mit zwei zusätzlichen Entwicklern können wir die Frist (AKK) noch einhalten.",
        "en": "With two additional developers, we can still meet the deadline."
      },
      {
        "de": "Wir haben die Frist (AKK) knapp eingehalten.",
        "en": "We barely met the deadline."
      }
    ],
    "practiceQuestion": {
      "de": "Was tust du, wenn dein Team eine Frist nicht einhalten kann?",
      "en": "What do you do when your team can't meet a deadline?"
    }
  },
  {
    "german": "koordinieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to coordinate",
    "level": "Business",
    "related": [
      "abstimmen (to align/coordinate)",
      "die Projektleitung (project management)"
    ],
    "exampleSentences": [
      {
        "de": "Sie koordiniert die Zusammenarbeit zwischen den drei Teams.",
        "en": "She coordinates the collaboration between the three teams."
      },
      {
        "de": "Wer koordiniert eigentlich die Schnittstelle zum externen Dienstleister?",
        "en": "Who actually coordinates the interface with the external vendor?"
      }
    ],
    "practiceQuestion": {
      "de": "Wie koordiniert ihr mehrere Teams über verschiedene Zeitzonen hinweg?",
      "en": "How do you coordinate multiple teams across different time zones?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "koordiniert"
    }
  },
  {
    "german": "präsentieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to present",
    "level": "Business",
    "related": [
      "das Meeting (meeting)",
      "der Statusbericht (status report)"
    ],
    "exampleSentences": [
      {
        "de": "Morgen präsentiere ich die Ergebnisse vor dem Lenkungsausschuss.",
        "en": "Tomorrow I'll present the results to the steering committee."
      },
      {
        "de": "Er hat die neue Roadmap sehr überzeugend präsentiert.",
        "en": "He presented the new roadmap very convincingly."
      }
    ],
    "practiceQuestion": {
      "de": "Wie bereitest du dich vor, wenn du Zahlen vor dem Management präsentierst?",
      "en": "How do you prepare when you present figures to management?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "präsentiert"
    }
  },
  {
    "german": "moderieren",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to facilitate / moderate",
    "level": "Business",
    "related": [
      "der Workshop (workshop)",
      "der Scrum Master (Scrum Master)"
    ],
    "exampleSentences": [
      {
        "de": "Kannst du morgen das Meeting (AKK) moderieren, ich bin leider im Urlaub?",
        "en": "Can you moderate the meeting tomorrow, I'm on vacation unfortunately?"
      },
      {
        "de": "Sie moderiert die Retrospektive immer sehr strukturiert.",
        "en": "She always facilitates the retrospective in a very structured way."
      }
    ],
    "practiceQuestion": {
      "de": "Welche Techniken nutzt du, um einen Workshop zu moderieren?",
      "en": "Which techniques do you use to facilitate a workshop?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "moderiert"
    }
  },
  {
    "german": "nachfassen",
    "wordType": "verb",
    "article": "",
    "plural": "",
    "english": "to follow up",
    "level": "Business",
    "related": [
      "die Rücksprache (consultation)",
      "die E-Mail (email)"
    ],
    "exampleSentences": [
      {
        "de": "Ich fasse nächste Woche noch einmal beim Kunden nach.",
        "en": "I'll follow up with the client again next week."
      },
      {
        "de": "Wenn niemand antwortet, solltest du nach zwei Tagen nachfassen.",
        "en": "If nobody responds, you should follow up after two days."
      }
    ],
    "practiceQuestion": {
      "de": "Wie oft fasst du bei einem offenen Angebot nach?",
      "en": "How often do you follow up on an open quote?"
    },
    "tense": {
      "auxiliary": "haben",
      "partizip": "nachgefasst"
    }
  }
]
;

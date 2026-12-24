import { additionalHomeContent } from "@/lib/home-translations";
import { regionalHomeContent } from "@/lib/home-translations-regional";
import { moreHomeContent } from "@/lib/home-translations-more";

const homeContent = {
  ...moreHomeContent,
  ...regionalHomeContent,
  ...additionalHomeContent,
  us: {
    language: "en-US",
    openGraphLocale: "en_US",
    url: "/",
    metadata: {
      title: "AI Music Generator – Hear Your Ideas Come to Life | SongLume",
      description:
        "Bring your ideas to life with SongLume’s AI music generator. Turn lyrics or a text prompt into an original song in your style. Download the app to get started.",
      imageAlt: "SongLume logo on a purple and orange gradient",
    },
    appDescription:
      "SongLume’s AI music generator turns text prompts and lyrics into songs. Describe the sound you want and pick a mood to get started, even if you’ve never produced music before.",
    hero: {
      title: "AI Music Generator",
      titleRemainder: " for Your Song Ideas",
      create: "Get the App & Create",
      explore: "Explore Features",
      imageAlt: "Colorful artwork of music being created from an idea",
    },
    definition: {
      title: "What Is an AI Music Generator?",
      description:
        "An AI music generator uses artificial intelligence to create music from a text description, lyrics, or an audio clip. In SongLume, you can start with whichever input fits your project.",
      link: "See how it works",
      listLabel: "Ways to start creating music",
      items: [
        {
          title: "Text prompt",
          description: "Describe the genre, tempo, and instruments you want.",
        },
        {
          title: "Lyrics",
          description: "Turn words you’ve written into a song.",
        },
        {
          title: "Audio clip",
          description: "Use audio you own to make a cover or extend a track.",
        },
      ],
    },
    steps: {
      title: "How It Works: From Prompt to Song",
      subtitle: "Create a song from text in three steps.",
      items: [
        {
          title: "Write a prompt or add lyrics",
          description:
            "Describe your song idea in plain language, or enter lyrics you’ve written.",
        },
        {
          title: "Choose a mood and describe the style",
          description:
            "Choose a mood and use your prompt to specify a genre, tempo, or instruments, such as mellow lo-fi with soft piano.",
        },
        {
          title: "Generate and listen",
          description:
            "Generate your song in the app and listen to the result. Adjust your prompt and try again if you want a different sound.",
        },
      ],
      imageAlt: "Illustration showing how a music idea becomes a complete song",
    },
    features: {
      title: "Music Generation Features and Benefits",
      subtitle: "Start with text or build on audio you already have.",
      items: [
        {
          title: "AI Song Generator",
          description:
            "Turn a song idea or lyrics you’ve written into a track you can listen to and refine.",
        },
        {
          title: "Text-to-Music Prompts",
          description:
            "Describe the genre, tempo, or instrumentation in plain language to guide the sound.",
        },
        {
          title: "Custom Mood",
          description:
            "Set the mood to suit the project, from a relaxed podcast intro to an upbeat video track.",
        },
        {
          title: "AI Cover Generator",
          description:
            "Try a different style or arrangement using audio you own or have permission to use.",
        },
        {
          title: "Extend an Existing Track",
          description:
            "Add a section to a short track when you need more music for a scene, reel, or intro.",
        },
        {
          title: "Audio Upload",
          description:
            "Start a cover or extension from a clip you’ve already recorded.",
        },
      ],
    },
    creators: {
      title: "Built For Everyday Creators",
      subtitle: "Make background tracks for reels, videos, games, and demos",
      items: [
        {
          title: "Content Creators",
          description:
            "Generate royalty-friendly hooks and background loops tailored to short videos and social posts.",
          imageAlt: "Creator recording a video with a phone and ring light",
        },
        {
          title: "Filmmakers & Podcasters",
          description:
            "Match scene pacing and episode moods quickly with custom ambient cues and transitions.",
          imageAlt: "Two podcasters talking in a recording studio",
        },
        {
          title: "Songwriters & Beatmakers",
          description:
            "Test melody extensions, arrangement ideas, & vocal covers whenever creative inspiration strikes.",
          imageAlt: "Songwriter with a guitar writing sheet music",
        },
      ],
    },
    musicCreation: {
      title: "Built To Simplify Music Creation",
      subtitle: "Turn raw ideas into finished tracks without studio barriers",
      description:
        "SongLume is built for creators, storytellers, and everyday music lovers who want to bring sound ideas to life without complex studio gear. Whether you start with a quick text prompt, a detailed song description, a custom mood, or an uploaded audio clip for a fresh cover, every tool works together so you can compose, remix, and extend music in minutes.",
      imageAlt: "Music creator working on a song with SongLume",
    },
    testimonials: {
      title: "Loved By Creators Around The World",
      subtitle: "See how musicians and creators turn prompts into songs",
      starLabel: "5 out of 5 stars",
      items: [
        {
          name: "Elena Carter",
          role: "Content Creator",
          quote:
            "I typed a short song description, picked a chill late-night mood, and had a clean background track ready for my reel in under a minute.",
        },
        {
          name: "Daniel Brooks",
          role: "Songwriter",
          quote:
            "The Cover Music feature let me upload a rough vocal clip and reshape the whole arrangement into a fresh track without opening a DAW",
        },
        {
          name: "Sara Jenkins",
          role: "Podcaster",
          quote:
            "Extend Music saved my podcast intro—I stretched a short beat into a full two-minute theme with smooth transitions and custom energy",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Can I create a song from my own lyrics?",
          answer:
            "Yes. Enter lyrics you’ve written and choose a mood or describe the style you want. SongLume uses those inputs to generate a song.",
        },
        {
          question: "How does AI music generation work?",
          answer:
            "Describe the song you want, including its style, instruments, tempo, and mood. The AI then generates a track based on your description.",
        },
        {
          question: "Do I need any music production experience?",
          answer:
            "No, you don't need any experience. You can start with a simple text prompt and shape your track using mood and style choices.",
        },
        {
          question: "Can I upload my own audio to make an AI cover?",
          answer:
            "Yes, you can upload your existing audio and use it to create an AI cover with a fresh sound and new arrangement.",
        },
        {
          question: "Can I extend an existing track?",
          answer:
            "Yes, the Extend Music feature adds new AI-generated sections to your track, making it longer while keeping a natural flow.",
        },
      ],
    },
    contact: {
      title: "Contact Us",
      description:
        "We are committed to processing the information in order to contact you and talk about your project.",
      sendTitle: "Send Us a Message",
      sentTitle: "Message Sent Successfully",
      thanks: "Thanks for reaching out!",
      sentFrom: "Sent from the SongLume music creation website.",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email Address",
      subject: "Subject",
      subjects: ["Support", "Feedback", "Partnership", "Other"],
      message: "Your Message",
      securityCheck: "Security check",
      captchaAlt: "CAPTCHA code with six mixed-case letters and numbers",
      enterCaptcha: "Enter the CAPTCHA code",
      code: "Code",
      refreshCaptcha: "Refresh CAPTCHA",
      refreshCaptchaTitle: "Get a new security code",
      loading: "Loading...",
      unavailable: "Unavailable",
      send: "Send Message",
      sending: "Sending...",
      loadError: "The security check could not be loaded. Please try again.",
      sendError: "We couldn't send your message. Please try again.",
      captchaError: "Please try a new security code.",
      successMessage:
        "We've received your message, and the SongLume team will get back to you soon.",
    },
    navigation: {
      slogan: "Music Generated",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      links: ["Home", "How It Works", "Features", "FAQ", "Blog", "About Us"],
      download: "Download App",
      downloadLabel: "Download SongLume App",
    },
    loadingFaq: "Loading frequently asked questions...",
    loadingContact: "Loading contact form...",
    footer: {
      downloadTitle: "Download SongLume App",
      description:
        "Create songs, covers, and beats anytime, anywhere with our smart mobile app. All your music tools in one powerful mobile app.",
      homeLabel: "SongLume home",
      links: ["Home", "Blog", "Privacy Policy", "Terms & Conditions", "Contact Us"],
      copyrightPrefix: "© 2026 SongLume. Built with",
      copyrightSuffix:
        "by Devsrank Pvt. Ltd. All rights reserved",
    },
  },
  uk: {
    language: "en-GB",
    openGraphLocale: "en_GB",
    url: "/uk",
    metadata: {
      title: "AI Music Generator – Bring Your Song Ideas to Life | SongLume",
      description:
        "Bring your ideas to life with SongLume’s AI music generator. Turn lyrics or a text prompt into an original song in your style. Download the app to get started.",
      imageAlt: "SongLume logo on a purple and orange gradient",
    },
    appDescription:
      "SongLume’s AI music generator turns text prompts and lyrics into songs. Describe the sound you want and choose a mood to get started, even if you’ve never produced music before.",
    hero: {
      title: "AI Music Generator",
      titleRemainder: " for Your Song Ideas",
      create: "Get the App & Create",
      explore: "Explore Features",
      imageAlt: "Colourful artwork of music being created from an idea",
    },
    definition: {
      title: "What Is an AI Music Generator?",
      description:
        "An AI music generator uses artificial intelligence to create music from a text description, lyrics or an audio clip. In SongLume, you can start with whichever input suits your project.",
      link: "See how it works",
      listLabel: "Ways to start creating music",
      items: [
        {
          title: "Text prompt",
          description: "Describe the genre, tempo and instruments you want.",
        },
        {
          title: "Lyrics",
          description: "Turn words you’ve written into a song.",
        },
        {
          title: "Audio clip",
          description: "Use audio you own to make a cover or extend a track.",
        },
      ],
    },
    steps: {
      title: "How It Works: From Prompt to Song",
      subtitle: "Create a song from text in three steps.",
      items: [
        {
          title: "Write a prompt or add lyrics",
          description:
            "Describe your song idea in plain language, or enter lyrics you’ve written.",
        },
        {
          title: "Choose a mood and describe the style",
          description:
            "Choose a mood and use your prompt to specify a genre, tempo or instruments, such as mellow lo-fi with soft piano.",
        },
        {
          title: "Generate and listen",
          description:
            "Generate your song in the app and listen to the result. Adjust your prompt and try again if you want a different sound.",
        },
      ],
      imageAlt: "Illustration showing how a music idea becomes a complete song",
    },
    features: {
      title: "Music Generation Features and Benefits",
      subtitle: "Start with text or build on audio you already have.",
      items: [
        {
          title: "AI Song Generator",
          description:
            "Turn a song idea or lyrics you’ve written into a track you can listen to and refine.",
        },
        {
          title: "Text-to-Music Prompts",
          description:
            "Describe the genre, tempo or instrumentation in plain language to guide the sound.",
        },
        {
          title: "Custom Mood",
          description:
            "Set the mood to suit the project, from a relaxed podcast intro to an upbeat video track.",
        },
        {
          title: "AI Cover Generator",
          description:
            "Try a different style or arrangement using audio you own or have permission to use.",
        },
        {
          title: "Extend an Existing Track",
          description:
            "Add a section to a short track when you need more music for a scene, reel or intro.",
        },
        {
          title: "Audio Upload",
          description:
            "Start a cover or extension from a clip you’ve already recorded.",
        },
      ],
    },
    creators: {
      title: "Built For Everyday Creators",
      subtitle: "Make background tracks for reels, videos, games and demos",
      items: [
        {
          title: "Content Creators",
          description:
            "Generate royalty-friendly hooks and background loops tailored to short videos and social posts.",
          imageAlt: "Creator recording a video with a phone and ring light",
        },
        {
          title: "Filmmakers & Podcasters",
          description:
            "Match scene pacing and episode moods quickly with custom ambient cues and transitions.",
          imageAlt: "Two podcasters talking in a recording studio",
        },
        {
          title: "Songwriters & Beatmakers",
          description:
            "Test melody extensions, arrangement ideas, and vocal covers whenever creative inspiration strikes.",
          imageAlt: "Songwriter with a guitar writing sheet music",
        },
      ],
    },
    musicCreation: {
      title: "Built To Simplify Music Creation",
      subtitle: "Turn raw ideas into finished tracks without studio barriers",
      description:
        "SongLume is built for creators, storytellers and everyday music lovers who want to bring sound ideas to life without complex studio gear. Whether you start with a quick text prompt, a detailed song description, a custom mood or an uploaded audio clip for a fresh cover, every tool works together so you can compose, remix and extend music in minutes.",
      imageAlt: "Music creator working on a song with SongLume",
    },
    testimonials: {
      title: "Loved By Creators Around The World",
      subtitle: "See how musicians and creators turn prompts into songs",
      starLabel: "5 out of 5 stars",
      items: [
        {
          name: "Elena Carter",
          role: "Content Creator",
          quote:
            "I typed a short song description, picked a chilled late-night mood, and had a clean backing track ready for my reel in under a minute.",
        },
        {
          name: "Daniel Brooks",
          role: "Songwriter",
          quote:
            "The Cover Music feature let me upload a rough vocal clip and reshape the whole arrangement into a fresh track without opening a DAW.",
        },
        {
          name: "Sara Jenkins",
          role: "Podcaster",
          quote:
            "Extend Music saved my podcast intro—I stretched a short beat into a full two-minute theme with smooth transitions and custom energy.",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Can I create a song from my own lyrics?",
          answer:
            "Yes. Enter lyrics you’ve written and choose a mood or describe the style you want. SongLume uses those inputs to generate a song.",
        },
        {
          question: "How does AI music generation work?",
          answer:
            "Describe the song you want, including its style, instruments, tempo and mood. The AI then generates a track based on your description.",
        },
        {
          question: "Do I need any music production experience?",
          answer:
            "No, you don't need any experience. You can start with a simple text prompt and shape your track using mood and style choices.",
        },
        {
          question: "Can I upload my own audio to make an AI cover?",
          answer:
            "Yes, you can upload your existing audio and use it to create an AI cover with a fresh sound and new arrangement.",
        },
        {
          question: "Can I extend an existing track?",
          answer:
            "Yes, the Extend Music feature adds new AI-generated sections to your track, making it longer while keeping a natural flow.",
        },
      ],
    },
    contact: {
      title: "Contact Us",
      description:
        "We’re committed to processing your information so we can contact you and discuss your project.",
      sendTitle: "Send Us a Message",
      sentTitle: "Message Sent Successfully",
      thanks: "Thanks for getting in touch!",
      sentFrom: "Sent from the SongLume music creation website.",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email Address",
      subject: "Subject",
      subjects: ["Support", "Feedback", "Partnership", "Other"],
      message: "Your Message",
      securityCheck: "Security check",
      captchaAlt: "CAPTCHA code with six mixed-case letters and numbers",
      enterCaptcha: "Enter the CAPTCHA code",
      code: "Code",
      refreshCaptcha: "Refresh CAPTCHA",
      refreshCaptchaTitle: "Get a new security code",
      loading: "Loading...",
      unavailable: "Unavailable",
      send: "Send Message",
      sending: "Sending...",
      loadError: "The security check could not be loaded. Please try again.",
      sendError: "We couldn't send your message. Please try again.",
      captchaError: "Please try a new security code.",
      successMessage:
        "We've received your message, and the SongLume team will get back to you soon.",
    },
    navigation: {
      slogan: "Music Generated",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      links: ["Home", "How It Works", "Features", "FAQ", "Blog", "About Us"],
      download: "Download App",
      downloadLabel: "Download SongLume App",
    },
    loadingFaq: "Loading frequently asked questions...",
    loadingContact: "Loading contact form...",
    footer: {
      downloadTitle: "Download SongLume App",
      description:
        "Create songs, covers and beats anytime, anywhere with our smart mobile app. All your music tools in one powerful mobile app.",
      homeLabel: "SongLume home",
      links: ["Home", "Blog", "Privacy Policy", "Terms & Conditions", "Contact Us"],
      copyrightPrefix: "© 2026 SongLume. Built with",
      copyrightSuffix:
        "by Devsrank Pvt. Ltd. All rights reserved",
    },
  },
  de: {
    language: "de-DE",
    openGraphLocale: "de_DE",
    url: "/de",
    metadata: {
      title: "KI-Musikgenerator – Bring deine Songideen zum Leben | SongLume",
      description:
        "Verwandle deine Ideen mit dem KI-Musikgenerator von SongLume in Musik. Erstelle aus Text oder eigenen Songtexten einen Song in deinem Stil. Lade die App herunter und leg los.",
      imageAlt: "SongLume-Logo auf einem violett-orangen Farbverlauf",
    },
    appDescription:
      "Der KI-Musikgenerator von SongLume verwandelt Textbeschreibungen und Songtexte in Songs. Beschreibe deinen gewünschten Sound und wähle eine Stimmung – ganz ohne Erfahrung in der Musikproduktion.",
    hero: {
      title: "KI-Musikgenerator",
      titleRemainder: " für deine Songideen",
      create: "App laden & Musik erstellen",
      explore: "Funktionen entdecken",
      imageAlt: "Farbenfrohe Illustration: Aus einer Idee entsteht Musik",
    },
    definition: {
      title: "Was ist ein KI-Musikgenerator?",
      description:
        "Ein KI-Musikgenerator nutzt künstliche Intelligenz, um aus einer Textbeschreibung, Songtexten oder einem Audioclip Musik zu erstellen. Bei SongLume kannst du mit dem passenden Ausgangsmaterial für dein Projekt beginnen.",
      link: "So funktioniert es",
      listLabel: "So kannst du mit dem Musikmachen beginnen",
      items: [
        {
          title: "Textbeschreibung",
          description:
            "Beschreibe das gewünschte Genre, Tempo und die Instrumente.",
        },
        {
          title: "Songtexte",
          description:
            "Verwandle selbst geschriebene Songtexte in einen Song.",
        },
        {
          title: "Audioclip",
          description:
            "Nutze eigenes Audio, um ein Cover zu erstellen oder einen Track zu verlängern.",
        },
      ],
    },
    steps: {
      title: "So funktioniert es: Von der Idee zum Song",
      subtitle: "In drei Schritten vom Text zum Song.",
      items: [
        {
          title: "Beschreibe deine Idee oder füge Songtexte ein",
          description:
            "Beschreibe deinen Song in einfachen Worten oder gib selbst geschriebene Songtexte ein.",
        },
        {
          title: "Wähle eine Stimmung und beschreibe den Stil",
          description:
            "Wähle eine Stimmung und nenne im Text Genre, Tempo oder Instrumente – zum Beispiel entspannten Lo-Fi mit sanftem Klavier.",
        },
        {
          title: "Erstellen und anhören",
          description:
            "Erstelle deinen Song in der App und hör ihn dir an. Passe deine Beschreibung an und versuche es erneut, wenn du einen anderen Sound möchtest.",
        },
      ],
      imageAlt: "Illustration der Schritte von der Musikidee zum fertigen Song",
    },
    features: {
      title: "Funktionen und Vorteile der Musikgenerierung",
      subtitle: "Beginne mit Text oder arbeite mit vorhandenem Audio weiter.",
      items: [
        {
          title: "KI-Songgenerator",
          description:
            "Verwandle eine Songidee oder eigene Songtexte in einen Track, den du anhören und weiterentwickeln kannst.",
        },
        {
          title: "Text-zu-Musik-Prompts",
          description:
            "Beschreibe Genre, Tempo oder Instrumentierung in eigenen Worten und bestimme so den Sound.",
        },
        {
          title: "Individuelle Stimmung",
          description:
            "Lege die passende Stimmung fest – vom entspannten Podcast-Intro bis zum energiegeladenen Videotrack.",
        },
        {
          title: "KI-Cover-Generator",
          description:
            "Probiere mit eigenem Audio oder einer Aufnahme, für die du die Erlaubnis hast, einen anderen Stil oder ein neues Arrangement aus.",
        },
        {
          title: "Vorhandenen Track verlängern",
          description:
            "Ergänze einen kurzen Track um einen Abschnitt, wenn du mehr Musik für eine Szene, ein Reel oder ein Intro brauchst.",
        },
        {
          title: "Audio hochladen",
          description:
            "Starte ein Cover oder eine Verlängerung mit einem bereits aufgenommenen Audioclip.",
        },
      ],
    },
    creators: {
      title: "Für Kreative im Alltag",
      subtitle: "Hintergrundmusik für Reels, Videos, Games und Demos",
      items: [
        {
          title: "Content Creator",
          description:
            "Erstelle passende Hooks und Hintergrund-Loops für kurze Videos und Social-Media-Beiträge.",
          imageAlt: "Creator nimmt mit Smartphone und Ringlicht ein Video auf",
        },
        {
          title: "Filmschaffende und Podcaster",
          description:
            "Stimme Szenen und Episoden schnell mit individuellen Klangflächen und Übergängen ab.",
          imageAlt: "Zwei Podcaster sprechen in einem Aufnahmestudio",
        },
        {
          title: "Songwriter und Beatmaker",
          description:
            "Probiere Melodie-Erweiterungen, Arrangement-Ideen und Vocal-Cover aus, sobald dich die Inspiration packt.",
          imageAlt: "Songwriter mit Gitarre beim Schreiben von Noten",
        },
      ],
    },
    musicCreation: {
      title: "Musikmachen leicht gemacht",
      subtitle: "Von der ersten Idee zum fertigen Track – ganz ohne Studio",
      description:
        "SongLume ist für Kreative, Geschichtenerzähler und Musikfans gemacht, die ihre Klangideen ohne komplizierte Studioausrüstung zum Leben erwecken möchten. Ob du mit einem kurzen Text-Prompt, einer ausführlichen Songbeschreibung, einer individuellen Stimmung oder einem Audioclip für ein neues Cover startest: Alle Werkzeuge greifen ineinander, damit du in wenigen Minuten komponieren, remixen und Musik verlängern kannst.",
      imageAlt: "Musikschaffender arbeitet mit SongLume an einem Song",
    },
    testimonials: {
      title: "Kreative auf der ganzen Welt sind begeistert",
      subtitle: "So machen Musiker und Kreative aus Prompts Songs",
      starLabel: "5 von 5 Sternen",
      items: [
        {
          name: "Elena Carter",
          role: "Content Creator",
          quote:
            "Ich habe eine kurze Songbeschreibung eingegeben, eine entspannte Stimmung für den späten Abend gewählt und hatte in weniger als einer Minute einen passenden Hintergrundtrack für mein Reel.",
        },
        {
          name: "Daniel Brooks",
          role: "Songwriter",
          quote:
            "Mit der Cover-Funktion konnte ich einen groben Gesangsclip hochladen und das ganze Arrangement neu gestalten – ganz ohne eine DAW zu öffnen.",
        },
        {
          name: "Sara Jenkins",
          role: "Podcasterin",
          quote:
            "Mit Extend Music habe ich mein Podcast-Intro verlängert: Aus einem kurzen Beat wurde ein ganzes zweiminütiges Thema mit fließenden Übergängen und individueller Energie.",
        },
      ],
    },
    faq: {
      title: "Häufig gestellte Fragen",
      items: [
        {
          question: "Kann ich einen Song aus meinen eigenen Texten erstellen?",
          answer:
            "Ja. Füge deine selbst geschriebenen Songtexte ein und wähle eine Stimmung oder beschreibe den gewünschten Stil. SongLume erstellt daraus einen Song.",
        },
        {
          question: "Wie funktioniert KI-Musikgenerierung?",
          answer:
            "Beschreibe den gewünschten Song und nenne Stil, Instrumente, Tempo und Stimmung. Die KI erstellt anhand deiner Beschreibung einen Track.",
        },
        {
          question: "Brauche ich Erfahrung in der Musikproduktion?",
          answer:
            "Nein, Vorkenntnisse sind nicht nötig. Beginne mit einer einfachen Textbeschreibung und passe den Track über Stimmung und Stil an.",
        },
        {
          question: "Kann ich eigenes Audio für ein KI-Cover hochladen?",
          answer:
            "Ja. Lade dein vorhandenes Audio hoch und erstelle daraus ein KI-Cover mit einem neuen Sound und Arrangement.",
        },
        {
          question: "Kann ich einen vorhandenen Track verlängern?",
          answer:
            "Ja. Mit der Funktion „Musik verlängern“ kannst du neue, KI-generierte Abschnitte ergänzen und deinen Track natürlich erweitern.",
        },
      ],
    },
    contact: {
      title: "Kontakt",
      description:
        "Wir verarbeiten deine Angaben, um dich zu kontaktieren und dein Projekt mit dir zu besprechen.",
      sendTitle: "Nachricht senden",
      sentTitle: "Nachricht erfolgreich gesendet",
      thanks: "Vielen Dank für deine Nachricht!",
      sentFrom: "Gesendet über die SongLume-Website zur Musikerstellung.",
      firstName: "Vorname",
      lastName: "Nachname",
      email: "E-Mail-Adresse",
      subject: "Betreff",
      subjects: ["Support", "Feedback", "Partnerschaft", "Sonstiges"],
      message: "Deine Nachricht",
      securityCheck: "Sicherheitsprüfung",
      captchaAlt: "CAPTCHA-Code mit sechs Groß- und Kleinbuchstaben und Ziffern",
      enterCaptcha: "CAPTCHA-Code eingeben",
      code: "Code",
      refreshCaptcha: "CAPTCHA aktualisieren",
      refreshCaptchaTitle: "Neuen Sicherheitscode laden",
      loading: "Wird geladen...",
      unavailable: "Nicht verfügbar",
      send: "Nachricht senden",
      sending: "Wird gesendet...",
      loadError:
        "Die Sicherheitsprüfung konnte nicht geladen werden. Bitte versuche es erneut.",
      sendError:
        "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es erneut.",
      captchaError: "Bitte versuche es mit einem neuen Sicherheitscode.",
      successMessage:
        "Wir haben deine Nachricht erhalten. Das SongLume-Team meldet sich bald bei dir.",
    },
    navigation: {
      slogan: "Musik erstellen",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      links: [
        "Startseite",
        "So funktioniert es",
        "Funktionen",
        "FAQ",
        "Blog",
        "Über uns",
      ],
      download: "App laden",
      downloadLabel: "SongLume-App herunterladen",
    },
    loadingFaq: "Häufig gestellte Fragen werden geladen...",
    loadingContact: "Kontaktformular wird geladen...",
    footer: {
      downloadTitle: "SongLume-App herunterladen",
      description:
        "Erstelle jederzeit und überall Songs, Cover und Beats mit unserer smarten mobilen App. Alle Musikwerkzeuge in einer leistungsstarken App.",
      homeLabel: "SongLume-Startseite",
      links: [
        "Startseite",
        "Blog",
        "Datenschutzerklärung",
        "Allgemeine Geschäftsbedingungen",
        "Kontakt",
      ],
      copyrightPrefix: "© 2026 SongLume. Erstellt mit",
      copyrightSuffix:
        "von Devsrank Pvt. Ltd. Alle Rechte vorbehalten",
    },
  },
};

export function getHomeContent(locale = "us") {
  return homeContent[locale] || homeContent.us;
}

export function getHomeLocaleFromPathname(pathname = "/") {
  const locale = [
    "uk",
    "de",
    "fr",
    "ru",
    "cn",
    "br",
    "jp",
    "mx",
    "vn",
    "it",
    "sa",
  ].find(
    (supportedLocale) =>
      pathname === `/${supportedLocale}` ||
      pathname.startsWith(`/${supportedLocale}/`),
  );
  if (locale) return locale;
  return "us";
}

export function getHomePathFromPathname(pathname = "/") {
  const locale = getHomeLocaleFromPathname(pathname);
  return locale === "us" ? "/" : `/${locale}`;
}

function getSiteMetadataBase() {
  const vercelEnvironment = process.env.VERCEL_ENV;
  if (
    process.env.NODE_ENV === "development" ||
    vercelEnvironment === "development"
  ) {
    const port = process.env.PORT?.trim() || "3000";
    return new URL(`http://localhost:${port}`);
  }

  const vercelDomain =
    vercelEnvironment === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
        process.env.VERCEL_URL?.trim()
      : vercelEnvironment === "preview"
        ? process.env.VERCEL_URL?.trim()
        : "";
  if (vercelDomain) {
    return new URL(`https://${vercelDomain}`);
  }

  const siteUrl = process.env.SITE_URL?.trim();
  if (siteUrl) {
    return new URL(siteUrl);
  }

  const port = process.env.PORT?.trim() || "3000";
  return new URL(`http://localhost:${port}`);
}

export function getHomeMetadata(locale = "us") {
  const content = getHomeContent(locale);
  const metadataBase = getSiteMetadataBase();
  const languages = {
    "en-US": "/",
    "en-GB": "/uk",
    "de-DE": "/de",
    "fr-FR": "/fr",
    "ru-RU": "/ru",
    "zh-CN": "/cn",
    "pt-BR": "/br",
    "ja-JP": "/jp",
    "es-MX": "/mx",
    "vi-VN": "/vn",
    "it-IT": "/it",
    "ar-SA": "/sa",
    "x-default": "/",
  };
  const image = {
    url: "/Music-generation-Logo.png",
    alt: content.metadata.imageAlt,
    width: 320,
    height: 320,
  };

  return {
    metadataBase,
    title: content.metadata.title,
    description: content.metadata.description,
    alternates: {
      canonical: content.url,
      languages,
    },
    openGraph: {
      type: "website",
      siteName: "SongLume",
      title: content.metadata.title,
      description: content.metadata.description,
      url: content.url,
      locale: content.openGraphLocale,
      images: [image],
    },
    twitter: {
      card: "summary",
      title: content.metadata.title,
      description: content.metadata.description,
      images: [image],
    },
  };
}

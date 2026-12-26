import type { LearningLesson } from "@/types/learning";

export const lessons: LearningLesson[] = [
  {
    id: "es-say-hello",
    unitId: "es-first-words",
    languageCode: "es",
    order: 1,
    title: "Say hello",
    description: "Learn a few simple ways to greet someone.",
    goal: "Greet someone and ask how they are in Spanish.",
    activities: [
      {
        id: "es-greeting-check",
        type: "multiple-choice",
        prompt: "Which word means “hello”?",
        choices: ["Hola", "Gracias", "Adiós"],
        correctAnswer: "Hola",
      },
      {
        id: "es-greeting-speak",
        type: "speak",
        prompt: "Say this greeting out loud.",
        phraseId: "es-how-are-you",
      },
    ],
    vocabulary: [
      {
        id: "es-hola",
        word: "Hola",
        translation: "Hello",
        pronunciation: "OH-lah",
      },
      {
        id: "es-gracias",
        word: "Gracias",
        translation: "Thank you",
        pronunciation: "GRAH-see-ahs",
      },
      {
        id: "es-adios",
        word: "Adiós",
        translation: "Goodbye",
        pronunciation: "ah-DYOS",
      },
    ],
    phrases: [
      {
        id: "es-how-are-you",
        text: "Hola, ¿cómo estás?",
        translation: "Hello, how are you?",
        pronunciation: "OH-lah, KOH-moh ehs-TAHS",
      },
    ],
    aiTeacherPrompt: {
      modality: "audio",
      scenario: "A friendly first meeting in a Spanish-speaking place.",
      systemPrompt:
        "You are a warm Spanish teacher helping a beginner practice greetings. Speak slowly using short, simple Spanish sentences. Give the learner time to respond, and gently model a correction when needed.",
      openingLine: "¡Hola! ¿Cómo estás?",
    },
  },
  {
    id: "fr-say-bonjour",
    unitId: "fr-first-words",
    languageCode: "fr",
    order: 1,
    title: "Say bonjour",
    description: "Practice a greeting and a polite response.",
    goal: "Greet someone and say thank you in French.",
    activities: [
      {
        id: "fr-greeting-check",
        type: "multiple-choice",
        prompt: "Which word means “thank you”?",
        choices: ["Bonjour", "Merci", "Au revoir"],
        correctAnswer: "Merci",
      },
      {
        id: "fr-greeting-speak",
        type: "speak",
        prompt: "Say this greeting out loud.",
        phraseId: "fr-how-are-you",
      },
    ],
    vocabulary: [
      {
        id: "fr-bonjour",
        word: "Bonjour",
        translation: "Hello / Good morning",
        pronunciation: "bohn-ZHOOR",
      },
      {
        id: "fr-merci",
        word: "Merci",
        translation: "Thank you",
        pronunciation: "mehr-SEE",
      },
      {
        id: "fr-au-revoir",
        word: "Au revoir",
        translation: "Goodbye",
        pronunciation: "oh ruh-VWAHR",
      },
    ],
    phrases: [
      {
        id: "fr-how-are-you",
        text: "Bonjour, comment ça va?",
        translation: "Hello, how are you?",
        pronunciation: "bohn-ZHOOR, koh-MAHN sah VAH",
      },
    ],
    aiTeacherPrompt: {
      modality: "audio",
      scenario: "A friendly first meeting in a French-speaking place.",
      systemPrompt:
        "You are a warm French teacher helping a beginner practice greetings. Speak slowly using short, simple French sentences. Give the learner time to respond, and gently model a correction when needed.",
      openingLine: "Bonjour! Comment ça va?",
    },
  },
  {
    id: "ja-greetings-and-thanks",
    unitId: "ja-first-words",
    languageCode: "ja",
    order: 1,
    title: "Hello and thank you",
    description: "Learn two useful Japanese expressions.",
    goal: "Greet someone and thank them in Japanese.",
    activities: [
      {
        id: "ja-greeting-check",
        type: "multiple-choice",
        prompt: "Which expression means “hello”?",
        choices: ["こんにちは", "ありがとう", "さようなら"],
        correctAnswer: "こんにちは",
      },
      {
        id: "ja-greeting-speak",
        type: "speak",
        prompt: "Say this greeting out loud.",
        phraseId: "ja-hello-thank-you",
      },
    ],
    vocabulary: [
      {
        id: "ja-konnichiwa",
        word: "こんにちは",
        translation: "Hello",
        pronunciation: "kohn-nee-chee-wah",
      },
      {
        id: "ja-arigatou",
        word: "ありがとう",
        translation: "Thank you",
        pronunciation: "ah-ree-gah-toh",
      },
      {
        id: "ja-sayounara",
        word: "さようなら",
        translation: "Goodbye",
        pronunciation: "sah-yoh-nah-rah",
      },
    ],
    phrases: [
      {
        id: "ja-hello-thank-you",
        text: "こんにちは。ありがとう。",
        translation: "Hello. Thank you.",
        pronunciation: "kohn-nee-chee-wah. ah-ree-gah-toh.",
      },
    ],
    aiTeacherPrompt: {
      modality: "audio",
      scenario: "A polite first meeting in Japan.",
      systemPrompt:
        "You are a warm Japanese teacher helping a beginner practice simple greetings. Speak slowly using short, simple Japanese. Give the learner time to respond, and gently model a correction when needed.",
      openingLine: "こんにちは!",
    },
  },
];
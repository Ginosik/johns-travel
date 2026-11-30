import { homeUnit, marketUnit } from "./maluzinhaUnits.js";

export function getMaluzinhaAudioPath(lessonId, clipId) {
  return `/audio/maluzinha/${lessonId}/${clipId}.mp3`;
}

export const maluzinha = {
  name: "Maluzinha",
  avatar: "/images/maluzinha.webp",
  href: "/maluzinha",
  labels: {
    pt: {
      openProfile: "Abrir o perfil de Maluzinha e aprender iorubá",
      bio: "Aprenda iorubá com Maluzinha na escola, em casa e no mercado. Em cada unidade, ouça uma conversa, pratique a língua e leia um pouco de história.",
      print: "Imprimir lições",
      curriculum: "Lições de iorubá",
      unit: "Unidade",
      dialogue: "Diálogo",
      chapter: "Capítulo textual",
      history: "Leitura histórica",
      historyQuestions: "Pense sobre o texto",
      listen: "Ouvir em iorubá",
      listenDialogue: "Ouvir conversa completa",
      stopDialogue: "Parar conversa",
      audioUnavailable: "Não foi possível reproduzir o áudio. Tente novamente depois que o arquivo for gerado.",
      name: "Nome",
      date: "Data",
      phrases: "Leia em voz alta",
      practice: "Escreva o que você diria",
      instructions: "Escolha uma frase do quadro para cada situação. Copie também os acentos e os pontinhos embaixo das letras.",
      teacher: "Professora",
      showTranslation: "Mostrar traduções",
      hideTranslation: "Ocultar traduções",
      comprehension: "Entenda a conversa",
      grammar: "Como funciona",
      answers: "Conferir respostas",
      rolePlay: "Em dupla, façam a cena da chegada à escola. Troquem de papel e usem seus próprios nomes.",
      draw: "Desenhe e fale",
      drawPrompt: "Desenhe o sol da manhã ou da tarde. Depois, diga a saudação em iorubá que combina com seu desenho."
    },
    en: {
      openProfile: "Open Maluzinha’s profile and learn Yoruba",
      bio: "Learn Yoruba with Maluzinha at school, at home, and at the market. In each unit, listen to a conversation, practice the language, and read about its history.",
      print: "Print lessons",
      curriculum: "Yoruba lessons",
      unit: "Unit",
      dialogue: "Dialogue",
      chapter: "Text chapter",
      history: "History reading",
      historyQuestions: "Think about the text",
      listen: "Listen in Yoruba",
      listenDialogue: "Listen to the full conversation",
      stopDialogue: "Stop conversation",
      audioUnavailable: "The audio could not play. Try again after the file has been generated.",
      name: "Name",
      date: "Date",
      phrases: "Read aloud",
      practice: "Write what you would say",
      instructions: "Choose a phrase from the table for each situation. Copy the accents and the dots under the letters too.",
      teacher: "Teacher",
      showTranslation: "Show translations",
      hideTranslation: "Hide translations",
      comprehension: "Understand the conversation",
      grammar: "How it works",
      answers: "Check your answers",
      rolePlay: "With a partner, act out the scene at school. Switch roles and use your own names.",
      draw: "Draw and say it",
      drawPrompt: "Draw the morning or afternoon sun. Then say the Yoruba greeting that goes with your drawing."
    }
  },
  lessons: [
    {
      id: "greetings",
      unitTitle: { pt: "Na escola", en: "At school" },
      title: { pt: "Saudações em iorubá", en: "Greetings in Yoruba" },
      conversationTitle: { pt: "Primeiro dia de aula", en: "First day of class" },
      setting: {
        pt: "De manhã, Maluzinha chega à sala e encontra a professora pela primeira vez. Leia a conversa em voz alta. Depois, releia sem a tradução.",
        en: "One morning, Maluzinha arrives in class and meets her teacher for the first time. Read the conversation aloud. Then read it again with the translations hidden."
      },
      dialogue: [
        { id: "morning-teacher", speaker: "maluzinha", yo: "Ẹ káàárọ̀, olùkọ́.", pt: "Bom dia, professora.", en: "Good morning, teacher." },
        { id: "morning-reply", speaker: "teacher", yo: "Káàárọ̀! Káàbọ̀.", pt: "Bom dia! Bem-vinda.", en: "Good morning! Welcome." },
        { id: "thanks-welcome", speaker: "maluzinha", yo: "Ẹ ṣé.", pt: "Obrigada.", en: "Thank you." },
        { id: "how-are-you", speaker: "teacher", yo: "Báwo ni?", pt: "Como você está?", en: "How are you?" },
        { id: "doing-well", speaker: "maluzinha", yo: "Dáadáa ni. Ẹ ṣé.", pt: "Estou bem. Obrigada.", en: "I’m well. Thank you." },
        { id: "ask-name", speaker: "teacher", yo: "Kí ni orúkọ rẹ?", pt: "Qual é o seu nome?", en: "What’s your name?" },
        { id: "give-name", speaker: "maluzinha", yo: "Orúkọ mi ni Maluzinha.", pt: "Meu nome é Maluzinha.", en: "My name is Maluzinha." },
        { id: "sit-down", speaker: "teacher", yo: "Jòkó, Maluzinha.", pt: "Sente-se, Maluzinha.", en: "Sit down, Maluzinha." },
        { id: "thanks-seat", speaker: "maluzinha", yo: "Ẹ ṣé, olùkọ́.", pt: "Obrigada, professora.", en: "Thank you, teacher." },
        {
          id: "goodbye-teacher", speaker: "maluzinha", yo: "Ó dàbọ̀, olùkọ́.", pt: "Até logo, professora.", en: "Goodbye, teacher.",
          cue: { pt: "No fim da aula…", en: "At the end of class…" }
        },
        { id: "goodbye-reply", speaker: "teacher", yo: "Ó dàbọ̀, Maluzinha.", pt: "Até logo, Maluzinha.", en: "Goodbye, Maluzinha." }
      ],
      comprehension: {
        pt: ["A conversa começa de manhã ou à tarde? Que fala mostra isso?", "Em que momento Maluzinha diz o nome dela? Copie a fala."],
        en: ["Does the conversation start in the morning or afternoon? Which line tells you?", "When does Maluzinha say her name? Copy that line."]
      },
      reading: [
        { yo: "Ẹ káàárọ̀, olùkọ́. Orúkọ mi ni Maluzinha.", pt: "Bom dia, professora. Meu nome é Maluzinha.", en: "Good morning, teacher. My name is Maluzinha." },
        { yo: "Dáadáa ni. Ẹ ṣé, olùkọ́.", pt: "Estou bem. Obrigada, professora.", en: "I’m well. Thank you, teacher." }
      ],
      history: {
        title: { pt: "O iorubá também virou livro", en: "Yoruba in print" },
        intro: { pt: "O que muda quando uma língua passa a circular também em jornais e livros impressos? Vamos comparar a fala, um vocabulário e um jornal do século XIX para investigar.", en: "What changes when a language begins circulating in printed newspapers and books as well? We will compare speech, a vocabulary, and a nineteenth-century newspaper to find out." },
        prompts: { pt: ["Como uma história pode chegar a outra pessoa sem um livro?", "O que Crowther publicou em 1843?"], en: ["How can a story reach someone without a book?", "What did Crowther publish in 1843?"] }
      },
      notes: [
        {
          pt: "Em Ẹ káàárọ̀ e Ẹ ṣé, Ẹ marca respeito a um adulto ou serve para falar com mais de uma pessoa. Na cena, a professora responde à menina com Káàárọ̀.",
          en: "In Ẹ káàárọ̀ and Ẹ ṣé, Ẹ shows respect when addressing an adult and is also used for more than one person. In the scene, the teacher answers the child with Káàárọ̀."
        },
        {
          pt: "Em orúkọ mi, mi significa ‘meu’. Em orúkọ rẹ, rẹ significa ‘seu’ quando você fala com uma pessoa de modo familiar.",
          en: "In orúkọ mi, mi means ‘my’. In orúkọ rẹ, rẹ means ‘your’ when speaking to one person familiarly."
        },
        {
          pt: "O acento agudo marca um tom alto e o grave, um tom baixo. Em geral, o tom médio fica sem acento. Os pontos em ẹ, ọ e ṣ distinguem letras, independentemente do tom.",
          en: "An acute accent marks a high tone and a grave accent marks a low tone. The middle tone is usually unmarked. The dots under ẹ, ọ and ṣ distinguish letters independently of tone."
        }
      ],
      phrases: [
        { id: "phrase-morning", yoruba: "Ẹ káàárọ̀", pt: "Bom dia", en: "Good morning" },
        { id: "phrase-afternoon", yoruba: "Ẹ káàsán", pt: "Boa tarde", en: "Good afternoon" },
        { id: "phrase-evening", yoruba: "Ẹ káalẹ́", pt: "Boa noite (ao chegar)", en: "Good evening" },
        { id: "phrase-thanks", yoruba: "Ẹ ṣé", pt: "Obrigada / obrigado", en: "Thank you" },
        { id: "phrase-goodbye", yoruba: "Ó dàbọ̀", pt: "Até logo", en: "Goodbye" },
        { id: "phrase-my-name", yoruba: "Orúkọ mi ni…", pt: "Meu nome é…", en: "My name is…" }
      ],
      prompts: {
        pt: ["Você encontra a professora depois do almoço.", "Você quer agradecer à professora.", "Uma colega pergunta seu nome. Escreva uma resposta usando o seu nome."],
        en: ["You see your teacher after lunch.", "You want to thank your teacher.", "A classmate asks your name. Write an answer using your own name."]
      },
      answers: ["Ẹ káàsán.", "Ẹ ṣé.", "Orúkọ mi ni…"]
    },
    homeUnit,
    marketUnit
  ]
};

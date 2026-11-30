function bilingual(pt, en) {
  return { pt, en };
}

function line(id, speaker, yo, pt, en) {
  return { id, speaker, yo, pt, en };
}

function phrase(id, yoruba, pt, en) {
  return { id, yoruba, pt, en };
}

export const homeUnit = {
  id: "home",
  unitTitle: bilingual("Em casa", "At home"),
  conversationTitle: bilingual("Uma visita à vovó", "A visit to Grandma"),
  title: bilingual("Como está a família?", "How is the family?"),
  setting: bilingual("Depois da escola, Maluzinha visita a avó. Elas perguntam pela família e conversam antes do lanche.", "After school, Maluzinha visits Grandma. They ask about the family and talk before having a snack."),
  speakers: { teacher: bilingual("Vovó", "Grandma") },
  dialogue: [
    line("afternoon", "maluzinha", "Ẹ káàsán.", "Boa tarde.", "Good afternoon."),
    line("welcome", "teacher", "Káàbọ̀, Maluzinha.", "Bem-vinda, Maluzinha.", "Welcome, Maluzinha."),
    line("thanks", "maluzinha", "Ẹ ṣé.", "Obrigada.", "Thank you."),
    line("how-are-you", "teacher", "Ṣé àlàáfíà ni?", "Está tudo bem?", "Is everything all right?"),
    line("doing-well", "maluzinha", "Dáadáa ni.", "Estou bem.", "I’m well."),
    line("ask-mother", "teacher", "Màmá ńkọ́?", "E sua mãe, como está?", "And how is your mother?"),
    line("mother-fine", "maluzinha", "Wọ́n wà.", "Ela está bem.", "She’s well."),
    line("take-a-seat", "teacher", "Jòkó, Maluzinha.", "Sente-se, Maluzinha.", "Sit down, Maluzinha."),
    line("want-water", "maluzinha", "Mo fẹ́ omi, ẹ jọ̀wọ́.", "Quero água, por favor.", "I’d like some water, please.")
  ],
  comprehension: bilingual(["Que saudação mostra que já passou do meio-dia?", "Por quem a avó pergunta? O que Maluzinha quer beber?"], ["Which greeting tells you it’s past noon?", "Who does Grandma ask about? What does Maluzinha want to drink?"]),
  rolePlay: bilingual("Em dupla, encenem uma visita e troquem Màmá por Bàbá na pergunta.", "In pairs, act out a visit and substitute Bàbá for Màmá in the question."),
  reading: [
    { yo: "Ẹ káàsán! Màmá ńkọ́? Wọ́n wà.", pt: "Boa tarde! E a mãe, como está? Ela está bem.", en: "Good afternoon! And how is Mother? She’s well." },
    { yo: "Mo fẹ́ omi, ẹ jọ̀wọ́.", pt: "Quero água, por favor.", en: "I’d like some water, please." }
  ],
  notes: [
    bilingual("Depois de um nome, ńkọ́ devolve a atenção àquela pessoa. Màmá ńkọ́? e Bàbá ńkọ́? perguntam pela mãe e pelo pai.", "After a name, ńkọ́ turns attention to that person. Màmá ńkọ́? and Bàbá ńkọ́? ask about Mother and Father."),
    bilingual("Wọ́n pode marcar respeito quando se fala de uma pessoa mais velha. Nesta cena, refere-se à mãe de Maluzinha.", "Wọ́n can mark respect for an older person. Here it refers to Maluzinha’s mother."),
    bilingual("Em Mo fẹ́ omi, Mo significa ‘eu’, fẹ́ significa ‘querer’ e omi significa ‘água’.", "In Mo fẹ́ omi, Mo means ‘I’, fẹ́ means ‘want’, and omi means ‘water’.")
  ],
  phrases: [
    phrase("phrase-mother", "Màmá", "Mãe", "Mother"),
    phrase("phrase-father", "Bàbá", "Pai", "Father"),
    phrase("phrase-family", "Màmá ńkọ́?", "E a mãe, como está?", "And how is Mother?"),
    phrase("phrase-fine", "Wọ́n wà", "Ela ou ele está bem (com respeito)", "She or he is well (respectful)"),
    phrase("phrase-water", "Mo fẹ́ omi", "Quero água", "I want water"),
    phrase("phrase-please", "Ẹ jọ̀wọ́", "Por favor", "Please")
  ],
  prompts: bilingual(["Pergunte como está a mãe.", "Responda com respeito que ela está bem.", "Peça água, acrescentando ‘por favor’."], ["Ask how Mother is.", "Reply respectfully that she’s well.", "Ask for water and add ‘please’."]),
  answers: ["Màmá ńkọ́?", "Wọ́n wà.", "Mo fẹ́ omi, ẹ jọ̀wọ́."],
  drawPrompt: bilingual("Desenhe um copo de água e escreva omi ao lado.", "Draw a glass of water and write omi next to it."),
  history: {
    title: bilingual("Gèlèdé: histórias que passam de pessoa a pessoa", "Gèlèdé: stories passed from person to person"),
    intro: bilingual("Como uma história passa de uma pessoa a outra por meio da música, da dança e do trabalho artesanal? Vamos conhecer o Gèlèdé e investigar como se aprende uma tradição na prática.", "How can a story pass from person to person through music, dance, and craft? We will learn about Gèlèdé and investigate how people learn a tradition by taking part."),
    prompts: bilingual(["Em quais países há comunidades que praticam o Gèlèdé?", "Cite duas formas usadas para transmitir a tradição."], ["In which countries do communities practice Gèlèdé?", "Name two ways the tradition can be passed on."])
  }
};

export const marketUnit = {
  id: "market",
  unitTitle: bilingual("No mercado", "At the market"),
  conversationTitle: bilingual("Milho na feira", "Corn at the market"),
  title: bilingual("Como pedir e perguntar o preço", "How to ask for something and its price"),
  setting: bilingual("Maluzinha chega à banca de uma feirante com a avó. Ela cumprimenta a vendedora e pergunta quanto custa o milho.", "Maluzinha visits a market stall with Grandma. She greets the seller and asks how much the corn costs."),
  speakers: { teacher: bilingual("Feirante", "Market seller") },
  dialogue: [
    line("afternoon", "maluzinha", "Ẹ káàsán.", "Boa tarde.", "Good afternoon."),
    line("welcome", "teacher", "Káàsán. Káàbọ̀!", "Boa tarde. Bem-vinda!", "Good afternoon. Welcome!"),
    line("want-corn", "maluzinha", "Mo fẹ́ ra àgbàdo.", "Quero comprar milho.", "I’d like to buy corn."),
    line("here-it-is", "teacher", "Àgbàdo nìyí.", "Aqui está o milho.", "Here is the corn."),
    line("price", "maluzinha", "Ẹ jọ̀wọ́, ẹlòó ni?", "Por favor, quanto custa?", "How much is it, please?"),
    line("price-reply", "teacher", "Náírà ọgọ́rùn-ún ni.", "Custa cem nairas.", "It costs one hundred naira."),
    line("thanks", "maluzinha", "Ẹ ṣé. Ó dàbọ̀.", "Obrigada. Até logo.", "Thank you. Goodbye."),
    line("goodbye", "teacher", "Ó dàbọ̀, Maluzinha.", "Até logo, Maluzinha.", "Goodbye, Maluzinha.")
  ],
  comprehension: bilingual(["Que alimento Maluzinha quer comprar?", "Copie a pergunta que ela faz antes de ouvir o preço."], ["What food does Maluzinha want to buy?", "Copy the question she asks before hearing the price."]),
  rolePlay: bilingual("Montem uma banca de brincadeira. Uma pessoa pede milho ou banana e a outra responde com um preço imaginário.", "Set up a pretend stall. One person asks for corn or a banana and the other gives a made-up price."),
  reading: [
    { yo: "Mo fẹ́ ra àgbàdo. Ẹ jọ̀wọ́, ẹlòó ni?", pt: "Quero comprar milho. Por favor, quanto custa?", en: "I’d like to buy corn. How much is it, please?" },
    { yo: "Náírà ọgọ́rùn-ún ni. Ẹ ṣé.", pt: "Custa cem nairas. Obrigada.", en: "It costs one hundred naira. Thank you." }
  ],
  notes: [
    bilingual("Mo fẹ́ ra significa ‘quero comprar’. Troque àgbàdo por ọ̀gẹ̀dẹ̀ para pedir banana.", "Mo fẹ́ ra means ‘I want to buy’. Replace àgbàdo with ọ̀gẹ̀dẹ̀ to ask for a banana."),
    bilingual("Ẹlòó ni? permite perguntar o preço quando já está claro de qual produto se fala. Acrescente Ẹ jọ̀wọ́ para dizer ‘por favor’.", "Ẹlòó ni? asks the price when it’s clear which item you mean. Add Ẹ jọ̀wọ́ to say ‘please’.")
  ],
  phrases: [
    phrase("phrase-market", "Ọjà", "Mercado", "Market"),
    phrase("phrase-corn", "Àgbàdo", "Milho", "Corn"),
    phrase("phrase-banana", "Ọ̀gẹ̀dẹ̀", "Banana", "Banana"),
    phrase("phrase-buy", "Mo fẹ́ ra…", "Quero comprar…", "I want to buy…"),
    phrase("phrase-price", "Ẹlòó ni?", "Quanto custa?", "How much is it?")
  ],
  prompts: bilingual(["Diga que quer comprar milho.", "Pergunte quanto custa, com ‘por favor’.", "Troque milho por banana e escreva o novo pedido."], ["Say you want to buy corn.", "Ask how much it costs and say ‘please’.", "Replace corn with banana and write the new request."]),
  answers: ["Mo fẹ́ ra àgbàdo.", "Ẹ jọ̀wọ́, ẹlòó ni?", "Mo fẹ́ ra ọ̀gẹ̀dẹ̀."],
  drawPrompt: bilingual("Desenhe uma banca de mercado e escreva o nome de um alimento em iorubá.", "Draw a market stall and label one food in Yoruba."),
  history: {
    title: bilingual("Ilé-Ifẹ̀: artistas, materiais e trocas", "Ilé-Ifẹ̀: artists, materials, and trade"),
    intro: bilingual("O que dá para descobrir olhando uma escultura? Vamos examinar uma cabeça de cavalo de terracota, comparar materiais e seguir a pista de trocas que levavam metal a Ilé-Ifẹ̀.", "What can you find out by looking at a sculpture? We will examine a terracotta horse’s head, compare materials, and follow evidence of trade that brought metal to Ilé-Ifẹ̀."),
    prompts: bilingual(["Quais materiais os artistas de Ilé-Ifẹ̀ usavam?", "Como as trocas ajudavam os artesãos a conseguir metal?"], ["Which materials did artists in Ilé-Ifẹ̀ use?", "How did trade help artisans obtain metal?"])
  }
};

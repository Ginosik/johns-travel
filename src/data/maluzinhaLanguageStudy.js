function text(pt, en) {
  return { pt, en };
}

const yemi = { label: "COERLL · Yorùbá Yé Mi", url: "https://coerll.utexas.edu/yemi/" };
const introductions = { label: "UW–Madison · Make Social Introductions", url: "https://wisc.pb.unizin.org/yorubadictionary/chapter/make-social-introductions/" };
const greetings = { label: "UW–Madison · Ẹ̀kọ́ Kìíní", url: "https://wisc.pb.unizin.org/lctlresources/chapter/eko-kiini/" };
const market = { label: "UW–Madison · Ọjà Níná", url: "https://wisc.pb.unizin.org/yoruba/part/haggling-in-a-market/" };

export const maluzinhaLanguageStudy = {
  greetings: {
    objective: text("Cumprimentar alguém de acordo com o horário e a relação entre as pessoas, dizer seu nome e reconhecer as marcas da escrita iorubá.", "Choose a greeting for the time of day and the relationship, introduce yourself, and recognize marks in written Yoruba."),
    sessions: [
      text("40 min · Ouça a conversa em três passagens. Anote cinco expressões e localize as saudações.", "40 min · Listen to the conversation in three passes. Write down five expressions and locate the greetings."),
      text("50 min · Estude os tons e as formas de tratamento. Faça os exercícios sem consultar a tabela na primeira tentativa.", "50 min · Study tones and forms of address. Try the exercises without checking the table on your first attempt."),
      text("25 min em outro dia · Escreva uma apresentação curta, encene e confira o que consegue lembrar.", "25 min on another day · Write a short introduction, act it out, and check what you can recall.")
    ],
    sections: [
      {
        id: "listening",
        title: text("Escuta em três passagens", "Listening in three passes"),
        paragraphs: [
          text("Na primeira escuta, pense na cena inteira. Maluzinha chega, cumprimenta a professora, responde a uma pergunta e se apresenta. No fim da aula, elas se despedem. Tente identificar pelo menos uma fala de cada momento sem ler a tradução. Se você reconhecer o nome Maluzinha, use-o para localizar a apresentação e escute as palavras que vêm antes.", "On the first listen, think about the whole scene. Maluzinha arrives, greets her teacher, answers a question, and introduces herself. At the end of class, they say goodbye. Find at least one line from each moment without reading the translation. If you recognize the name Maluzinha, use it to locate the introduction and listen to the words just before it."),
          text("Na segunda passagem, pare depois de cada fala curta. Leia em iorubá, escute o mesmo trecho outra vez e só então confira a tradução. Na terceira, cubra o texto e repita uma fala de cada vez. Escute de novo para comparar. Use também os áudios de Yorùbá Yé Mi como referência adicional de escuta e pronúncia.", "On the second pass, pause after each short line. Read the Yoruba, listen to the same clip again, and only then check the translation. On the third, cover the text and repeat one line at a time. Listen again to compare. Use the Yorùbá Yé Mi recordings as an additional reference for listening and pronunciation.")
        ],
        tasks: [text("Faça quatro colunas: chegada, pergunta, apresentação e despedida. Anote uma fala da cena em cada uma.", "Make four columns: arrival, question, introduction, and goodbye. Write one line from the scene in each.")]
      },
      {
        id: "tones",
        title: text("Tons, vogais e pontos sob as letras", "Tones, vowels, and underdots"),
        paragraphs: [
          text("No iorubá, o tom faz parte da palavra. Os sinais agudo e grave indicam, respectivamente, tom alto e baixo. O tom médio em geral fica sem sinal. A altura é relativa à voz de quem fala. Uma pessoa de voz grave e uma de voz aguda podem usar o mesmo padrão tonal em alturas diferentes. Leia lentamente e compare a sequência de tons antes de tentar falar na velocidade do diálogo.", "In Yoruba, tone is part of a word. Acute and grave marks indicate high and low tones, respectively. Mid tone is usually unmarked. Pitch is relative to the speaker’s voice. A low-voiced speaker and a high-voiced speaker can use the same tone pattern at different pitches. Read slowly and compare the tone sequence before trying to match the speed of the dialogue."),
          text("O ponto embaixo também importa. E e ẹ, o e ọ, s e ṣ são pares de letras distintas. A palavra ọ̀kọ̀ mostra que um ponto sob a letra e um acento de tom podem aparecer juntos. Em uma folha, escreva a vogal primeiro, acrescente os pontos abaixo dela e só depois os acentos. Assim você pode revisar cada tipo de marca separadamente.", "The underdot matters too. E and ẹ, o and ọ, and s and ṣ are pairs of distinct letters. The word ọ̀kọ̀ shows that an underdot and a tone mark can appear together. On paper, write the vowel first, add underdots, and then add the tone marks. This lets you check each type of mark separately."),
          text("Compare ọkọ, ‘marido’, e ọkọ̀, ‘veículo’. As letras são as mesmas, mas o tom da última vogal muda. Nesse par, escrever o acento ajuda quem lê a distinguir os sentidos. Na saudação Ẹ káàárọ̀, marque no papel onde você vê tom alto, baixo e médio. Compare com o áudio e repita como uma sequência curta, várias vezes.", "Compare ọkọ, ‘husband’, and ọkọ̀, ‘vehicle’. The letters are the same, but the last vowel has a different tone. In this pair, writing the tone mark helps the reader distinguish the meanings. In Ẹ káàárọ̀, mark where you see high, low, and mid tone. Check against the audio and repeat the short sequence several times.")
        ],
        table: {
          caption: text("Compare a última vogal", "Compare the final vowel"),
          headers: [text("Palavra", "Word"), text("Tons", "Tones"), text("Sentido", "Meaning")],
          rows: [
            [{ ...text("ọkọ", "ọkọ"), lang: "yo" }, text("médio, médio", "mid, mid"), text("marido", "husband")],
            [{ ...text("ọkọ́", "ọkọ́"), lang: "yo" }, text("médio, alto", "mid, high"), text("enxada", "hoe")],
            [{ ...text("ọkọ̀", "ọkọ̀"), lang: "yo" }, text("médio, baixo", "mid, low"), text("veículo", "vehicle")]
          ]
        },
        tasks: [text("Copie Ẹ káàárọ̀, Ẹ ṣé e Ó dàbọ̀. Faça uma revisão só dos pontos abaixo das letras e outra só dos acentos. Depois copie novamente de memória.", "Copy Ẹ káàárọ̀, Ẹ ṣé, and Ó dàbọ̀. Check just the underdots first, then just the tone marks. Copy the phrases again from memory.")]
      },
      {
        id: "address",
        title: text("Hora do dia e respeito", "Time of day and respect"),
        paragraphs: [
          text("A ordem dos elementos ajuda a entender a cena. Ẹ káàárọ̀ indica que já é de manhã e mostra a forma respeitosa que a menina escolhe ao falar com a professora. A professora responde Káàárọ̀. Compare o que as falas têm em comum e observe como a relação entre as duas pessoas aparece numa palavra curta. Ẹ também pode ser usado ao falar com várias pessoas.", "The words help you understand the scene. Ẹ káàárọ̀ places it in the morning and shows the respectful form the girl chooses for her teacher. The teacher replies Káàárọ̀. Compare what the greetings share and how one short word reflects the relationship between the speakers. Ẹ is also used to address more than one person."),
          text("Nem todo encontro exige a mesma saudação. Depois do almoço, a forma do nosso quadro é Ẹ káàsán. Ao chegar à noite, você pode usar Ẹ káalẹ́ no contexto apresentado aqui. Para sair de uma conversa, use Ó dàbọ̀. Idiomas organizam o dia e a despedida de maneiras diferentes. Observe como as pessoas de cada comunidade usam essas formas e em que horário.", "Not every encounter calls for the same greeting. After lunch, the form in our table is Ẹ káàsán. When arriving in the evening, you can use Ẹ káalẹ́ in the context shown here. To leave a conversation, use Ó dàbọ̀. Languages organize times of day and farewells differently. Pay attention to when and how people in a particular community use these forms.")
        ],
        tasks: [text("Imagine três encontros: com a professora de manhã, com duas pessoas depois do almoço e com alguém à noite. Escreva a saudação de cada um e explique por que escolheu Ẹ.", "Imagine three encounters: your teacher in the morning, two people after lunch, and someone in the evening. Write the greeting for each and explain why you chose Ẹ.")]
      },
      {
        id: "names",
        title: text("Perguntar e dizer o nome", "Asking for and saying a name"),
        paragraphs: [
          text("Orúkọ significa ‘nome’. Em orúkọ mi, o possuidor vem depois daquilo que é possuído. Compare com ‘meu nome’, em português. Na pergunta Kí ni orúkọ rẹ?, rẹ indica que a pergunta é sobre o nome da outra pessoa. No diálogo, a professora fala com uma criança. Se você estiver falando com um adulto em uma situação que pede respeito, o material da UW–Madison apresenta a forma respeitosa yín e orienta quando usá-la.", "Orúkọ means ‘name’. In orúkọ mi, the possessor comes after the thing possessed, unlike English ‘my name’. In Kí ni orúkọ rẹ?, rẹ tells you that the question is about the other person’s name. In the dialogue the teacher is addressing a child. When addressing an adult in a situation that calls for respect, the UW–Madison material introduces respectful yín and shows when to use it."),
          text("Treine com um molde: Orúkọ mi ni ___ . Coloque seu nome no espaço e mantenha as outras palavras. Em uma segunda rodada, troque os papéis com alguém. Fale devagar, deixando a outra pessoa responder. Se praticar sozinho, grave uma pergunta, faça uma pausa e depois grave a resposta. O objetivo é recuperar a frase inteira, com os tons, em vez de montar cada palavra em português.", "Practice with a frame: Orúkọ mi ni ___. Put your name in the blank and keep the other words. On the second round, exchange roles with someone. Speak slowly and give them time to answer. If working alone, record the question, pause, and record the answer. Aim to recall the whole phrase, including its tones, rather than translating it one word at a time.")
        ],
        tasks: [text("Escreva um diálogo de quatro falas com uma saudação, uma pergunta de nome, uma apresentação e uma despedida. Leia em voz alta sem olhar para a tradução.", "Write a four-line dialogue with a greeting, a question about someone’s name, an introduction, and a farewell. Read it aloud without looking at the translation.")]
      },
      {
        id: "recall",
        title: text("Ditado, revisão e autoavaliação", "Dictation, review, and self-assessment"),
        paragraphs: [
          text("Faça um ditado com três gravações: a saudação da manhã, o agradecimento e a despedida. Escute cada uma duas vezes. Na primeira, tente lembrar o contexto. Na segunda, escreva com todas as marcas. Confira e anote um tipo de erro por linha: expressão, letra, ponto ou tom. Se cometeu o mesmo erro mais de uma vez, faça uma nova rodada só com esse detalhe.", "Use three recordings for dictation: the morning greeting, the thank-you, and the goodbye. Listen to each twice. On the first listen, try to recall the context. On the second, write it with all marks. Check the spelling and label one type of error per line: expression, letter, underdot, or tone. If the same error appears twice, do another round focused on that feature."),
          text("Em outro dia, volte sem ler o quadro. Tente cumprimentar, dizer o seu nome, agradecer e se despedir. Considere a atividade concluída quando você conseguir usar essas quatro ações em uma cena curta e justificar por que usou uma forma de tratamento. Se ainda precisar de ajuda, marque o ponto e escolha uma gravação da lição para revisar.", "Come back another day without reading the table. Try to greet, give your name, thank someone, and say goodbye. You have completed the activity when you can do all four in a short scene and explain one choice of address. If you still need help, mark the difficulty and choose one clip to review.")
        ],
        answer: text("Modelo possível: Ẹ káàárọ̀. / Kí ni orúkọ rẹ? / Orúkọ mi ni Maluzinha. / Ó dàbọ̀. O uso de Ẹ depende de com quem começa a cena.", "One possible model: Ẹ káàárọ̀. / Kí ni orúkọ rẹ? / Orúkọ mi ni Maluzinha. / Ó dàbọ̀. The use of Ẹ depends on who is addressed at the start.")
      }
    ],
    sources: [yemi, introductions, greetings, { label: "Akinlabi & Liberman · Tonal complexes in Yoruba", url: "https://languagelog.ldc.upenn.edu/myl/ldc/Yoruba.pdf" }]
  },
  home: {
    objective: text("Participar de uma visita curta: cumprimentar, perguntar por outra pessoa, responder com respeito e pedir água com cortesia.", "Take part in a short visit: greet someone, ask about another person, reply respectfully, and ask politely for water."),
    sessions: [
      text("40 min · Escute a visita, identifique quem está na casa e quem é mencionado. Releia as falas com as traduções ocultas.", "40 min · Listen to the visit, identify who is in the house and who is mentioned, then reread with the translations hidden."),
      text("50 min · Estude a pergunta com ńkọ́, compare pronomes e resolva as atividades de troca de palavras.", "50 min · Study questions with ńkọ́, compare pronouns, and do the substitution activities."),
      text("25 min em outro dia · Encene uma nova visita e use o gabarito para corrigir a escrita.", "25 min on another day · Act out a new visit and use the answer key to check your writing.")
    ],
    sections: [
      {
        id: "who",
        title: text("Quem fala e de quem se fala?", "Who is speaking, and about whom?"),
        paragraphs: [
          text("Neste diálogo há duas pessoas presentes, mas três pessoas entram na conversa. Maluzinha e a avó falam. A mãe de Maluzinha é mencionada. Antes de traduzir, organize esses papéis em um desenho com setas. A fala Màmá ńkọ́? aponta para uma pessoa que está fora da cena. Wọ́n wà responde sobre essa mesma pessoa. A expressão fica clara porque as duas falantes sabem de quem se trata.", "Two people are present, but three people enter the conversation. Maluzinha and Grandma speak. Maluzinha’s mother is mentioned. Before translating, draw their roles with arrows. Màmá ńkọ́? points to someone outside the scene. Wọ́n wà answers about the same person. The expression is clear because both speakers know who is being discussed."),
          text("Acompanhe a mudança de assunto. A avó começa perguntando como está Maluzinha. Só depois pergunta pela mãe. Anote em uma coluna as falas voltadas a quem está ali. Na outra, copie as falas sobre a mãe. Essa distinção é útil para não confundir o pronome de quem recebe a pergunta com o pronome de quem é assunto da pergunta.", "Follow the shift in topic. Grandma first asks how Maluzinha is. Only then does she ask about her mother. In one column, write lines addressed to the people present. In the other, copy the lines about Mother. This distinction helps separate the pronoun for the person being addressed from the one for the person under discussion.")
        ],
        tasks: [text("Trace uma seta da avó para Maluzinha na pergunta sobre seu bem-estar. Depois trace outra que indique de quem se fala em Màmá ńkọ́?", "Draw an arrow from Grandma to Maluzinha for the question about how she is. Draw a second arrow showing who is discussed in Màmá ńkọ́?")]
      },
      {
        id: "nko",
        title: text("Perguntas curtas com ńkọ́", "Short questions with ńkọ́"),
        paragraphs: [
          text("No diálogo, Màmá ńkọ́? funciona como ‘E sua mãe, como está?’. A palavra ńkọ́ vem depois do tópico. Ela convoca uma informação que ainda não foi dada. O resto da pergunta é entendido pelo contexto. Se a conversa já é sobre o bem-estar de alguém, perguntar Bàbá ńkọ́? leva o mesmo assunto adiante e muda a pessoa focalizada.", "In the dialogue, Màmá ńkọ́? works like ‘And how is your mother?’ The word ńkọ́ follows the topic and asks for information that has not been given. The rest of the question is understood from context. If the conversation is already about how someone is doing, Bàbá ńkọ́? continues that topic and changes the person in focus."),
          text("Treine a troca sem mudar o restante da frase. Comece com Màmá ńkọ́? e depois diga Bàbá ńkọ́?. Identifique o ń inicial com acento. Ele merece atenção na escuta e na cópia. Compare as versões em português: a pergunta pode dizer ‘E a mãe?’ ou ‘E o pai, como está?’. Na fala iorubá apresentada aqui, a situação já permite a forma curta.", "Practice substituting the topic while leaving the rest of the sentence the same. Begin with Màmá ńkọ́?, then say Bàbá ńkọ́?. Notice the initial accented ń. Listen for it and preserve it when copying. English can use ‘And Mother?’ or the longer ‘And how is Father?’. In the Yoruba scene, the context makes the short form possible.")
        ],
        tasks: [text("Escreva as duas perguntas. Depois peça a outra pessoa que aponte ‘mãe’ ou ‘pai’ enquanto você escolhe uma delas de memória.", "Write both questions. Then ask someone to point to ‘mother’ or ‘father’ while you choose the matching question from memory.")]
      },
      {
        id: "respect",
        title: text("Respeito ao falar com alguém e sobre alguém", "Respect when addressing and discussing someone"),
        paragraphs: [
          text("Compare Ẹ káàsán e Wọ́n wà. Na primeira fala, Ẹ marca respeito dirigido à avó. Na segunda, Wọ́n refere-se à mãe com respeito. Wọ́n também pode indicar ‘eles’ ou ‘elas’. Nesta cena, a pergunta Màmá ńkọ́? deixa claro que se trata de uma única pessoa. Em português, ‘ela’ é uma boa tradução aqui porque o contexto indica a mãe.", "Compare Ẹ káàsán and Wọ́n wà. In the first line, Ẹ expresses respect toward Grandma. In the second, Wọ́n refers respectfully to Mother. Wọ́n can also mean ‘they’. Here, the question Màmá ńkọ́? makes it clear that only one person is meant. In English, ‘she’ works because the context identifies Mother."),
          text("Passe pelo diálogo e circule os sinais de respeito. Depois sublinhe a pessoa a que cada sinal se refere. Um falante pode ser respeitoso quando fala com a avó e também quando conversa com ela sobre a mãe. Compare como a sua família marca respeito: um pronome, um título, uma saudação, palavras de cortesia ou uma escolha de tom de voz.", "Go through the dialogue and circle the signs of respect. Underline the person each sign refers to. A speaker can show respect when addressing Grandma and again when talking with her about Mother. Compare the ways your family marks respect: a pronoun, a title, a greeting, courtesy words, or a particular tone of voice.")
        ],
        table: {
          caption: text("Pronomes da cena", "Pronouns in the scene"),
          headers: [text("Forma", "Form"), text("Para quem ou sobre quem?", "To whom or about whom?")],
          rows: [
            [{ ...text("Ẹ", "Ẹ"), lang: "yo" }, text("Para a avó em Ẹ káàsán.", "To Grandma in Ẹ káàsán.")],
            [{ ...text("Wọ́n", "Wọ́n"), lang: "yo" }, text("Sobre a mãe em Wọ́n wà.", "About Mother in Wọ́n wà.")],
            [{ ...text("Mo", "Mo"), lang: "yo" }, text("Maluzinha fala dela mesma em Mo fẹ́ omi.", "Maluzinha refers to herself in Mo fẹ́ omi.")]
          ]
        },
        tasks: [text("Por que traduzimos Wọ́n wà no singular nesta cena? Escreva uma resposta que cite a pergunta anterior.", "Why do we translate Wọ́n wà with a singular pronoun here? Write an answer that cites the preceding question.")],
        answer: text("A pergunta anterior é Màmá ńkọ́?, sobre uma única pessoa, a mãe. Wọ́n funciona aqui como forma respeitosa.", "The preceding question is Màmá ńkọ́?, about one person, Mother. Wọ́n functions here as a respectful form.")
      },
      {
        id: "request",
        title: text("Um pedido curto e cortês", "A short, polite request"),
        paragraphs: [
          text("Em Mo fẹ́ omi, Mo é o sujeito que fala, fẹ́ indica o que a pessoa quer e omi é água. Em Mo fẹ́ omi, ẹ jọ̀wọ́, a expressão de cortesia vem depois do pedido. Ouça a frase completa e a versão curta do glossário. Faça uma pausa natural entre o pedido e a cortesia, como se estivesse falando com alguém que acabou de chegar à cozinha.", "In Mo fẹ́ omi, Mo is the person speaking, fẹ́ expresses what the person wants, and omi means water. In Mo fẹ́ omi, ẹ jọ̀wọ́, the courtesy phrase follows the request. Listen to the full sentence and the shorter glossary version. Put a natural pause between the request and the courtesy phrase, as if speaking to someone who has just come into the kitchen."),
          text("Ao revisar, preste atenção em fẹ́. A vogal tem ponto embaixo e acento agudo acima. Em ẹ jọ̀wọ́, há marcas abaixo e acima das vogais. Escolha uma ordem de checagem para não esquecer nenhuma. Escreva a frase primeiro a partir do áudio. Depois, confronte o que escreveu com o texto e corrija com outra cor.", "When reviewing, pay attention to fẹ́. Its vowel has an underdot and an acute accent. In ẹ jọ̀wọ́, marks appear under and above the vowels. Choose an order for checking so that you miss none. Write the sentence from the audio first. Then compare it with the text and correct it in another color.")
        ],
        tasks: [text("Escreva o pedido curto. Em outra linha, acrescente a cortesia. Leia as duas versões e explique o que mudou na situação.", "Write the short request. On another line, add the courtesy phrase. Read both versions and explain what changed in the situation.")]
      },
      {
        id: "rehearse",
        title: text("Uma visita com mudanças", "A visit with substitutions"),
        paragraphs: [
          text("Prepare três cartões de situação: visita à tarde, visita de manhã e pergunta pelo pai. Pegue um sem olhar. Comece com a saudação adequada e continue a visita com duas ou três falas. Ao trocar de cartão, mantenha a parte do diálogo que ainda serve e mude somente o que o novo cenário exige. A troca de cartões ajuda a verificar se você sabe usar a expressão fora da ordem original.", "Prepare three situation cards: an afternoon visit, a morning visit, and asking about Father. Draw one without looking. Start with the matching greeting and continue the visit with two or three lines. When you change cards, keep the parts of the dialogue that still fit and change only what the new scene requires. Switching cards checks whether you can use expressions outside the original order."),
          text("Para terminar, peça ao colega que faça uma pergunta de cada vez e espere a resposta. O colega pode marcar se ouviu a saudação, a pergunta pela pessoa certa e o pedido cortês. Refaça só o trecho que falta. Em uma revisão no dia seguinte, tente escrever Màmá ńkọ́?, Wọ́n wà e Mo fẹ́ omi antes de reler o quadro.", "To finish, have your partner ask one question at a time and wait for the answer. They can mark whether they heard a greeting, a question about the right person, and a polite request. Repeat only the missing part. On the next day, try writing Màmá ńkọ́?, Wọ́n wà, and Mo fẹ́ omi before rereading the table.")
        ],
        answer: text("Para uma visita de manhã, troque Ẹ káàsán por Ẹ káàárọ̀. Para perguntar pelo pai, escreva Bàbá ńkọ́?. A resposta respeitosa Wọ́n wà continua possível no contexto.", "For a morning visit, replace Ẹ káàsán with Ẹ káàárọ̀. To ask about Father, write Bàbá ńkọ́?. The respectful reply Wọ́n wà can still fit the context.")
      }
    ],
    sources: [greetings, introductions, yemi]
  },
  market: {
    objective: text("Cumprimentar em uma banca, pedir um produto, identificar o preço e agradecer. Ler a mesma situação sem depender da tradução.", "Greet a seller, ask for an item, identify the price, and thank someone. Read the same situation without depending on the translation."),
    sessions: [
      text("40 min · Escute e reconstrua a ordem da conversa. Registre o produto e o preço em uma ficha de compra.", "40 min · Listen and reconstruct the conversation order. Record the item and price on a shopping slip."),
      text("50 min · Estude as partes do pedido e a pergunta de preço. Treine com dois produtos e escreva um novo diálogo.", "50 min · Study how requests and price questions work. Practice two products and write a new dialogue."),
      text("25 min em outro dia · Simule a compra e confira se a outra pessoa conseguiu identificar produto, preço e despedida.", "25 min on another day · Act out the purchase and check whether your partner identified the item, price, and farewell.")
    ],
    sections: [
      {
        id: "sequence",
        title: text("A cena, da chegada à despedida", "The scene, from greeting to goodbye"),
        paragraphs: [
          text("No início, Maluzinha e a feirante ainda não sabem o que será comprado. Elas se cumprimentam. Quando Maluzinha diz que quer milho e a feirante mostra o produto, as falas seguintes podem ser mais curtas. O pedido, a pergunta de preço e a resposta fazem sentido em sequência. A despedida marca o fim da cena. Nesse diálogo de treino, o valor é inventado para praticar, sem representar uma cotação de feira.", "At the start, Maluzinha and the seller have yet to establish what will be bought. They greet each other. Once Maluzinha asks for corn and the seller shows it, the following lines can be shorter. The request, the price question, and the answer make sense in sequence. The goodbye closes the scene. The price is made up for the exercise and does not represent a market price."),
          text("Faça uma ficha só com produto, preço e encerramento. Escute sem tradução para preencher o que conseguir. Em outra rodada, confira as palavras com a transcrição, depois ouça novamente com a ficha em branco. Se só lembrar do produto, escolha a fala do preço e repita a escuta até conseguir separar a moeda da quantidade.", "Make a slip with just item, price, and closing. Listen without translation and fill in what you can. On another pass, check the words against the transcript, then listen again with a blank slip. If you only remember the item, select the price line and replay it until you can distinguish the currency from the quantity.")
        ],
        tasks: [text("Numere as ações na ordem: despedir-se, dizer o preço, cumprimentar, pedir milho, perguntar quanto custa.", "Number the actions in order: say goodbye, give the price, greet, ask for corn, ask how much it costs.")],
        answer: text("Cumprimentar → pedir milho → perguntar quanto custa → dizer o preço → despedir-se.", "Greet → ask for corn → ask how much it costs → give the price → say goodbye.")
      },
      {
        id: "substitute",
        title: text("O molde Mo fẹ́ ra…", "The frame Mo fẹ́ ra…"),
        paragraphs: [
          text("Mo fẹ́ ra àgbàdo pode ser lido em partes: Mo indica quem fala, fẹ́ expressa querer, ra indica comprar e àgbàdo informa o produto. Ao treinar, cubra o fim da frase e tente completá-la ao ouvir ‘milho’. Em seguida, diga a mesma frase para pedir uma banana, usando ọ̀gẹ̀dẹ̀. O pedido muda sem exigir que você reconstrua a frase inteira.", "Read Mo fẹ́ ra àgbàdo in parts: Mo identifies the speaker, fẹ́ expresses wanting, ra means buying, and àgbàdo names the item. Cover the end of the sentence and try completing it when you hear ‘corn’. Then make the same request for a banana, using ọ̀gẹ̀dẹ̀. The item changes while the rest of the sentence stays in place."),
          text("Compare com Mo fẹ́ omi, da visita à vovó. Na visita, o pedido é para beber água. Na feira, o verbo ra deixa explícito que se trata de uma compra. Faça cartões com os dois itens e com o contexto de compra. Embaralhe-os e diga o pedido correspondente. Revise por escrito as marcas em àgbàdo e ọ̀gẹ̀dẹ̀ para que a diferença apareça também no caderno.", "Compare this with Mo fẹ́ omi from the visit to Grandma. On the visit, the request is for drinking water. At the market, ra makes the purchase explicit. Make cards for the two items and the shopping context. Shuffle them and say the corresponding request. Check the marks in àgbàdo and ọ̀gẹ̀dẹ̀ so the difference appears in writing too.")
        ],
        table: {
          caption: text("Troque o produto e mantenha o início", "Change the item and keep the start"),
          headers: [text("Para comprar…", "To buy…"), text("Diga…", "Say…")],
          rows: [
            [text("milho", "corn"), { ...text("Mo fẹ́ ra àgbàdo.", "Mo fẹ́ ra àgbàdo."), lang: "yo" }],
            [text("banana", "a banana"), { ...text("Mo fẹ́ ra ọ̀gẹ̀dẹ̀.", "Mo fẹ́ ra ọ̀gẹ̀dẹ̀."), lang: "yo" }]
          ]
        },
        tasks: [text("Escreva um pedido de milho e um de banana. Em cada um, marque o trecho fixo e o trecho que mudou.", "Write a request for corn and one for a banana. Mark the fixed part and the part that changed.")]
      },
      {
        id: "price",
        title: text("Perguntar, ouvir e registrar o preço", "Asking, listening, and recording the price"),
        paragraphs: [
          text("A pergunta Ẹlòó ni? é curta porque a feirante e Maluzinha já olharam para o milho. Quando lê-la, observe o ponto abaixo do Ẹ inicial e o contraste entre as marcas acima dos dois últimos sons vocálicos. Depois acrescente a cortesia do diálogo: Ẹ jọ̀wọ́, ẹlòó ni? Pratique com a feirante indicando um produto e a aprendiz perguntando logo em seguida.", "Ẹlòó ni? is short because the seller and Maluzinha have already looked at the corn. Notice the underdot in the initial Ẹ and the contrast between the marks over the last two vowel sounds. Then add the courtesy phrase from the dialogue: Ẹ jọ̀wọ́, ẹlòó ni? Practice with a seller pointing to an item and the learner asking right after."),
          text("Na resposta Náírà ọgọ́rùn-ún ni, Náírà nomeia a moeda e ọgọ́rùn-ún indica cem. Comece anotando o número em algarismos e a unidade que ouviu. Em outra escuta, tente copiar o trecho em iorubá. Para esta lição, o foco é reconhecer a fala completa. A formação de outros números em iorubá é um estudo separado que pode ser feito com a seção de números de Yorùbá Yé Mi.", "In Náírà ọgọ́rùn-ún ni, Náírà names the currency and ọgọ́rùn-ún means one hundred. Start by noting the numeral and the unit you heard. On another listen, try copying the Yoruba. Here the goal is to recognize the whole line. Building other Yoruba numbers is a separate topic you can study in the numbers section of Yorùbá Yé Mi.")
        ],
        tasks: [text("Ouça só a resposta ao preço. Anote a moeda e a quantidade em duas colunas. Depois copie a pergunta que veio antes.", "Listen only to the price answer. Note currency and quantity in two columns. Then copy the question that came before it.")]
      },
      {
        id: "context",
        title: text("Mercado, loja e cortesia", "Market, shop, and courtesy"),
        paragraphs: [
          text("O material da UW–Madison distingue situações de preço fixo e de negociação. Observe o lugar e o comportamento das pessoas antes de supor que é preciso pechinchar. Neste diálogo, Maluzinha só pede o preço. Ela cumprimenta, usa uma expressão de cortesia, agradece e se despede. Essas etapas continuam úteis mesmo quando o valor está escrito em uma etiqueta.", "The UW–Madison material distinguishes fixed prices from situations where buyers can negotiate. Notice the setting and what people do before assuming that you should bargain. In this dialogue Maluzinha only asks the price. She greets, uses a courtesy expression, gives thanks, and says goodbye. Those steps remain useful even when a price is printed on a label."),
          text("Faça duas encenações. Na primeira, o preço já está visível. Na segunda, a pessoa precisa perguntar. Compare quais falas continuam iguais. Ao trocar de papel, deixe a pessoa que faz o papel de feirante terminar sua fala. Para conferir se as duas partes se entenderam, peça a cada uma que anote o produto escolhido. Se os registros não coincidirem, descubram em qual fala houve dúvida.", "Act out two scenes. In the first, the price is visible. In the second, someone has to ask. Compare which lines stay the same. Switch roles and let the seller finish each line. To check that both sides understood, have each person note the chosen item. If the notes differ, find the line where the confusion began.")
        ],
        tasks: [text("Imagine a banca sem placa de preço. Escreva a pergunta, uma resposta de treino e o agradecimento. Leia as três falas em dupla.", "Imagine a stall without a price sign. Write a question, a practice answer, and a thank-you. Read all three in pairs.")]
      },
      {
        id: "transfer",
        title: text("Uma compra nova sem consultar o texto", "A new purchase without looking at the text"),
        paragraphs: [
          text("Crie duas fichas de produto com os desenhos e seus nomes em iorubá. Combine um preço de treino. Quem compra deve saudar, pedir o produto e perguntar quanto custa. Quem vende identifica o produto e dá a resposta. Na primeira rodada, use a tabela. Na segunda, vire a tabela e troque de produto. Na terceira rodada, escreva apenas as falas que não conseguiu dizer, depois tente de novo.", "Make two product cards with pictures and their Yoruba names. Agree on a practice price. The buyer greets, requests an item, and asks how much it costs. The seller identifies it and replies. Use the table in round one. Turn it over and switch items in round two. In round three, write only the lines you could not say and then try again."),
          text("Em uma revisão posterior, escute o diálogo completo com a tradução oculta. Escreva uma frase explicando o que Maluzinha compraria e outra sobre o momento em que ela pergunta o preço. Termine lendo suas duas falas favoritas em voz alta. A meta é conseguir explicar a situação e produzir um pedido novo com as palavras que já aprendeu.", "On a later review, listen to the whole dialogue with translations hidden. Write one sentence explaining what Maluzinha would buy and another about when she asks the price. Finish by reading your two favorite lines aloud. The goal is to explain the situation and make a new request with the words you already know.")
        ],
        answer: text("Um pedido possível na segunda rodada é Mo fẹ́ ra ọ̀gẹ̀dẹ̀. Se o preço não estiver visível, pergunte Ẹ jọ̀wọ́, ẹlòó ni? Depois, use Ẹ ṣé.", "A possible request in round two is Mo fẹ́ ra ọ̀gẹ̀dẹ̀. If the price is not visible, ask Ẹ jọ̀wọ́, ẹlòó ni? Then use Ẹ ṣé.")
      }
    ],
    sources: [market, yemi]
  }
};

function text(pt, en) {
  return { pt, en };
}

export const maluzinhaHistoryStudy = {
  greetings: {
    objective: text("Distinguir tradição oral, manuscrito, vocabulário e jornal. Usar documentos do século XIX para explicar o que a impressão mudou na circulação do iorubá.", "Distinguish oral tradition, manuscripts, vocabularies, and newspapers. Use nineteenth-century documents to explain what printing changed for the circulation of Yoruba."),
    sessions: [
      text("45 min · Leia e monte uma linha do tempo com o documento de 1843, a edição de 1852 e o jornal de 1859.", "45 min · Read and make a timeline with the 1843 document, the 1852 edition, and the 1859 newspaper."),
      text("50 min · Abra as fontes, observe a folha de rosto e compare a finalidade de um vocabulário com a de um jornal.", "50 min · Open the sources, examine the title page, and compare the purpose of a vocabulary with that of a newspaper."),
      text("25 min · Escreva um parágrafo com duas evidências e explique o que ainda não se sabe só pela página impressa.", "25 min · Write a paragraph with two pieces of evidence and explain what the printed page alone cannot tell you.")
    ],
    sections: [
      {
        id: "spoken",
        title: text("Uma história pode viver na voz", "A story can live in the voice"),
        paragraphs: [
          text("Imagine aprender uma história escutando alguém contá-la várias vezes. Você guarda a sequência, reconhece as partes que voltam e, mais tarde, reconta o que ouviu. Quem narra pode mudar uma explicação para que outra pessoa compreenda. Esse processo não depende de ter um exemplar impresso na mão. Em comunidades iorubás, formas orais de transmitir saber convivem com formas escritas.", "Imagine learning a story by hearing someone tell it several times. You remember the sequence, recognize repeating parts, and later retell what you heard. A storyteller may change an explanation to help a listener understand. The process does not require a printed copy. In Yoruba communities, oral ways of passing on knowledge coexist with written ones."),
          text("A fala pode guardar detalhes que uma página deixa de fora, como a altura da voz, o ritmo e a reação de quem ouve. A página ajuda a comparar versões separadas por tempo ou distância. Na lição de Maluzinha, a saudação escrita permite ver os sinais de tom, enquanto o áudio permite ouvir uma realização da saudação. Combine as duas evidências e descreva o que aprende com cada uma.", "Speech can preserve details a page leaves out, such as pitch, rhythm, and listeners’ reactions. A page helps compare versions separated by time or distance. In Maluzinha’s lesson, a written greeting lets you see tone marks, while audio lets you hear one rendering of it. Use both forms of evidence and explain what you learn from each.")
        ],
        tasks: [text("Conte oralmente um acontecimento curto e depois escreva uma versão de três linhas. Compare quais detalhes foram mantidos e quais mudaram.", "Tell a short event aloud, then write a three-line version. Compare which details were kept and which changed.")]
      },
      {
        id: "manuscript",
        title: text("Escrita à mão, escrita com tipos", "Writing by hand and printing with type"),
        paragraphs: [
          text("Manuscrito é um texto escrito à mão. Uma oficina de impressão pode reunir letras e sinais para produzir muitas cópias de uma mesma página. Existe ainda uma diferença entre a língua e o sistema de escrita usado para registrá-la. A biblioteca da Universidade de Boston inclui o iorubá entre as línguas africanas registradas em ajami, ou seja, com uma adaptação da escrita árabe. Os impressos que veremos nesta lição usam o alfabeto latino.", "A manuscript is a handwritten text. A print shop can arrange letters and marks to produce many copies of a page. A language is also distinct from the writing system used to record it. Boston University Libraries includes Yoruba among African languages written in Ajami, an adapted Arabic script. The printed works in this lesson use the Latin alphabet."),
          text("Uma pergunta histórica precisa deixar claro qual tipo de evidência estamos procurando. ‘Quando aparece este vocabulário impresso?’ pode ser respondida pela data da edição. ‘Quando pessoas começaram a escrever em iorubá?’ é uma questão diferente, que exige investigar mais de um sistema de escrita e mais de um conjunto de documentos. Guarde essa diferença para ler a próxima seção.", "Historical questions should specify the evidence they seek. ‘When does this printed vocabulary appear?’ can be answered with the edition date. ‘When did people start writing Yoruba?’ is different and calls for examining more than one writing system and more than one collection of documents. Keep that distinction in mind for the next section.")
        ],
        tasks: [text("No caderno, escreva uma definição de manuscrito, uma de impressão e uma de ajami. Dê um exemplo de informação que uma data de edição permite confirmar.", "Write definitions of manuscript, printing, and Ajami. Give one example of information an edition date can confirm.")]
      },
      {
        id: "crowther",
        title: text("Crowther e o vocabulário de 1843", "Crowther and the 1843 vocabulary"),
        paragraphs: [
          text("Abra a ficha do vocabulário de Samuel Ajayi Crowther. A edição de 1843 organiza o material em duas direções, do inglês para o iorubá e do iorubá para o inglês. Inclui ainda uma apresentação de elementos gramaticais. Essa organização é uma pista sobre o uso do livro: a pessoa pode partir de um termo conhecido para procurar um equivalente, ou partir de uma palavra que encontrou em iorubá para tentar compreendê-la.", "Open the catalogue entry for Samuel Ajayi Crowther’s vocabulary. The 1843 edition organizes material in both directions, English to Yoruba and Yoruba to English. It also introduces elements of grammar. That arrangement is a clue to how the book was used: a reader can start from a known word to look for an equivalent, or start from a word encountered in Yoruba and try to understand it."),
          text("O catálogo da Smithsonian Libraries registra que um dicionário posterior se baseou nas edições de Crowther de 1843 e 1852, além de outros materiais. Isso permite acompanhar um trabalho que foi retomado ao longo do tempo. Um registro posterior pode conservar parte de um livro anterior, acrescentando decisões editoriais feitas para um novo público. Ao comparar duas fichas, anote o que foi registrado em cada uma antes de tirar conclusões sobre autoria.", "Smithsonian Libraries records that a later dictionary drew on Crowther’s editions of 1843 and 1852 as well as other material. This lets us trace work that was revisited over time. A later publication can preserve part of an earlier book while adding editorial decisions for a new audience. When comparing catalogue records, note what each one actually says before drawing conclusions about authorship.")
        ],
        tasks: [text("Registre autor, data e ordem das duas partes do título. Explique em qual delas você começaria se já soubesse a palavra em iorubá.", "Record the author, date, and order of the title’s two parts. Explain which part you would start with if you already knew the Yoruba word.")],
        answer: text("Na parte iorubá–inglês, porque a busca começaria por uma palavra em iorubá.", "In the Yoruba–English part, because the search would start with a Yoruba word.")
      },
      {
        id: "newspaper",
        title: text("Abeokuta, 1859: para que serve um jornal?", "Abeokuta, 1859: what is a newspaper for?"),
        paragraphs: [
          text("Em 1859, Henry Townsend publicou o jornal Ìwé Ìròhìn em Abeokuta, ligado à imprensa da missão anglicana. Uma pesquisa da Northwestern University situa esse jornal no contexto de oficinas tipográficas, publicações religiosas e materiais escolares que circulavam no século XIX. A existência de uma imprensa local ajudava a produzir materiais com frequência, em vez de depender sempre da impressão em outro lugar.", "In 1859, Henry Townsend published Ìwé Ìròhìn in Abeokuta, connected to the Anglican mission press. A Northwestern University study places the newspaper alongside nineteenth-century print shops, religious publications, and school materials. Having a local press made it possible to publish regularly without always relying on printing elsewhere."),
          text("Um vocabulário permite buscar palavras que podem ser consultadas muitas vezes. Um jornal organiza notícias que chegam ao leitor em edições sucessivas. Essa diferença de finalidade muda o aspecto das páginas e o modo de ler. Imagine que uma pessoa consulte um vocabulário antes de ler uma notícia. Um tipo de publicação pode ajudar a usar o outro, mesmo que cada um tenha uma função própria.", "A vocabulary lets readers look up words repeatedly. A newspaper organizes news for readers in successive issues. That difference in purpose changes how the page looks and how it is read. Imagine someone consulting a vocabulary before reading a story in the newspaper. One kind of publication can help readers use the other, even though each has its own function.")
        ],
        table: {
          caption: text("Três datas para organizar a leitura", "Three dates to organize your reading"),
          headers: [text("Ano", "Year"), text("Publicação", "Publication"), text("Onde conferir", "Where to check")],
          rows: [
            [text("1843", "1843"), text("Vocabulário de Crowther", "Crowther’s vocabulary"), text("Folha de rosto digitalizada", "Digitized title page")],
            [text("1852", "1852"), text("Edição posterior de Crowther", "Later Crowther edition"), text("Ficha da Smithsonian Libraries", "Smithsonian Libraries record")],
            [text("1859", "1859"), text("Jornal Ìwé Ìròhìn, Abeokuta", "Ìwé Ìròhìn newspaper, Abeokuta"), text("Pesquisa sobre impressão", "Research on printing")]
          ]
        },
        tasks: [text("Monte uma linha do tempo sem olhar o quadro. Reabra as fontes e acrescente a cada data um detalhe que não aparece na tabela.", "Make a timeline without looking at the table. Reopen the sources and add one detail to each date that the table leaves out.")]
      },
      {
        id: "evidence",
        title: text("Oficina: escrever com duas evidências", "Workshop: write from two pieces of evidence"),
        paragraphs: [
          text("Antes de responder, separe três coisas na página: autor, data e tipo de documento. A folha de rosto de 1843 é uma fonte primária para o conteúdo do título e da edição que você está observando. O catálogo atual é um registro posterior que ajuda a localizar o material. O estudo sobre impressão oferece contexto que não aparece todo na folha de rosto. Você pode combinar fontes mantendo claro de onde vem cada informação.", "Before answering, separate three things on the page: author, date, and document type. The 1843 title page is primary evidence for the title and edition you are examining. A modern catalogue record helps locate the item. The study of printing provides context that is not fully visible on the title page. You can combine sources while keeping clear where each fact comes from."),
          text("Redija um parágrafo de cinco a oito linhas. Comece com a afirmação que quer defender, apresente dois detalhes das fontes e termine explicando até onde eles permitem concluir. Leia para outra pessoa. Peça que sublinhe as duas evidências e diga se cada uma está ligada à afirmação. Reescreva a frase que tiver ficado vaga.", "Draft a five- to eight-line paragraph. Begin with a claim, present two details from the sources, and finish by explaining how far they support your conclusion. Read it to someone else. Ask them to underline the two pieces of evidence and say whether each relates to the claim. Rewrite any sentence that remains vague.")
        ],
        tasks: [text("Pergunta final: o que a impressão acrescentou às maneiras de compartilhar a língua iorubá? Use 1843 e 1859 como evidências e indique uma coisa que esses documentos não demonstram.", "Final question: what did printing add to ways of sharing Yoruba? Use 1843 and 1859 as evidence and identify one thing those documents do not demonstrate.")],
        answer: text("Um caminho é comparar um livro de consulta com um jornal de edições sucessivas. As datas documentam duas publicações; elas não datam a origem da língua nem dizem quantas pessoas de fato leram os exemplares.", "One approach is to compare a reference book with a newspaper published in successive issues. The dates document two publications; they do not date the origin of the language or tell us how many people actually read the copies.")
      }
    ],
    sources: [
      { label: "Boston University Libraries · manuscritos e ajami", url: "https://library.bu.edu/precolonialafrica/primarysources" },
      { label: "Samuel Crowther · Vocabulary of the Yoruba Language (1843)", url: "https://books.google.com/books?id=uadfAAAAcAAJ" },
      { label: "Smithsonian Libraries · Dictionary of Yoruba language", url: "https://www.si.edu/object/dictionary-yoruba-language%3Asiris_sil_480794" },
      { label: "Northwestern University · pesquisa sobre impressão em língua iorubá", url: "https://africanstudies.northwestern.edu/docs/publications-research/working-papers/pas-working-paper-25-renne.pdf" }
    ]
  },
  home: {
    objective: text("Localizar as comunidades descritas pela UNESCO, identificar como o Gèlèdé reúne diferentes modos de expressão e pensar em como um conhecimento passa de uma pessoa para outra.", "Locate the communities described by UNESCO, identify how Gèlèdé brings different forms of expression together, and consider how knowledge passes from person to person."),
    sessions: [
      text("45 min · Leia e localize Benim, Nigéria e Togo num mapa. Faça uma ficha com cinco palavras e expressões do texto.", "45 min · Read and locate Benin, Nigeria, and Togo on a map. Make a study card with five words and phrases from the reading."),
      text("50 min · Explore o registro da UNESCO. Compare observação, descrição e interpretação e monte um mapa de ofícios.", "50 min · Explore the UNESCO record. Compare observation, description, and interpretation, and map the skills involved."),
      text("25 min · Prepare uma explicação curta sobre transmissão oral e dê um exemplo da sua comunidade ou família.", "25 min · Prepare a short explanation of oral transmission and give an example from your community or family.")
    ],
    sections: [
      {
        id: "map",
        title: text("Uma tradição além de uma fronteira", "A tradition across borders"),
        paragraphs: [
          text("No registro da UNESCO, o Gèlèdé é praticado por comunidades iorubás-nagôs que vivem no Benim, na Nigéria e no Togo. São três países da África Ocidental. Procure-os no mapa e veja como o Benim fica entre Togo e Nigéria. O mapa político ajuda a localizar os lugares citados, mas uma comunidade, uma língua ou um costume podem atravessar as linhas que separam países.", "In UNESCO’s record, Gèlèdé is practiced by Yoruba-Nago communities living in Benin, Nigeria, and Togo. These are three West African countries. Find them on a map and notice that Benin lies between Togo and Nigeria. A political map helps locate the places named, while communities, languages, and customs can cross national boundaries."),
          text("Evite transformar a lista dos três países em uma descrição de tudo o que se faz neles. A UNESCO descreve comunidades e uma prática específica. Cidades, famílias e participantes podem viver a tradição de maneiras próprias. Ao pesquisar, pergunte sempre quem realiza uma atividade, onde ela acontece e quem registra a informação. Essas três perguntas ajudam a evitar generalizações.", "Treat the list of three countries as a location guide for the communities described. UNESCO is documenting particular communities and a particular practice. Cities, families, and participants can experience the tradition in their own ways. When researching, ask who performs an activity, where it happens, and who records the information. These questions help avoid overgeneralizing.")
        ],
        tasks: [text("Marque três países no mapa. Escreva uma legenda de duas linhas que comece com ‘Segundo a UNESCO…’. Diga de quais comunidades o registro está falando.", "Mark three countries on a map. Write a two-line caption beginning ‘According to UNESCO…’. Identify the communities the record describes.")]
      },
      {
        id: "meaning",
        title: text("Iyà Nlà e o papel das mulheres", "Iyà Nlà and the role of women"),
        paragraphs: [
          text("A descrição da UNESCO diz que a cerimônia homenageia Iyà Nlà, a mãe primordial, e reconhece a importância das mulheres na vida social das comunidades que a praticam. Essa informação oferece uma chave de leitura para a cerimônia. Ela ajuda a perguntar por que a apresentação existe e o que os participantes querem lembrar ou valorizar.", "UNESCO’s description says the ceremony honors Iyà Nlà, the primordial mother, and recognizes the importance of women in the social life of the communities that practice it. This offers a way to interpret the ceremony. It helps us ask why the performance takes place and what participants want to remember or value."),
          text("A visita à vovó no diálogo da Maluzinha é uma cena inventada de sala de aula. Podemos usá-la para pensar em quem ensina, cuida e compartilha histórias numa família. O Gèlèdé, por sua vez, tem significado próprio para as comunidades que o realizam. Use a comparação para formular uma pergunta, depois volte ao registro cultural para encontrar uma resposta apoiada nele.", "Maluzinha’s visit to Grandma is an invented classroom scene. It lets us consider who teaches, cares for others, and shares family stories. Gèlèdé has its own meaning for the communities that practice it. Use the comparison to formulate a question, then return to the cultural record to look for a supported answer.")
        ],
        tasks: [text("Escreva a diferença entre a vovó, personagem do diálogo, e Iyà Nlà, figura mencionada na descrição da UNESCO. Por que as duas aparecem na mesma unidade de estudo?", "Explain the difference between Grandma, a character in the dialogue, and Iyà Nlà, the figure named in UNESCO’s description. Why are they discussed in the same study unit?")]
      },
      {
        id: "craft",
        title: text("Máscaras, vestes, música e movimento", "Masks, clothing, music, and movement"),
        paragraphs: [
          text("Uma máscara vista sozinha em uma foto mostra materiais, formas e talvez marcas de uso. Na apresentação, ela também aparece em movimento, em relação com as roupas, com quem dança e com quem toca ou canta. Segundo a UNESCO, a preparação inclui trabalho artesanal, como esculpir máscaras e fazer trajes. A união desses ofícios ajuda a criar a apresentação que o público acompanha.", "A mask alone in a photograph shows materials, shapes, and perhaps signs of use. In performance, it also appears in motion alongside clothing, dancers, and people playing or singing. According to UNESCO, preparation includes work such as carving masks and making costumes. These different skills help create the performance the audience experiences."),
          text("A UNESCO menciona cantos em iorubá que retomam episódios, histórias e tradições do grupo. Uma gravação ajuda a reparar na ordem dos acontecimentos, mas mostra apenas o trecho e o ponto de vista de quem filmou. Se usar o registro audiovisual, pause duas vezes. Descreva o que de fato viu ou ouviu antes de sugerir o que aquilo pode significar.", "UNESCO describes Yoruba songs that recall episodes, stories, and traditions of the group. A recording can help you notice the sequence of events, but it gives only the recorded excerpt and the camera’s point of view. If you use the video record, pause twice. Describe what you actually saw or heard before suggesting what it might mean.")
        ],
        table: {
          caption: text("Guia de observação do registro", "Guide to observing the record"),
          headers: [text("O que procurar", "What to look for"), text("Pergunta para a leitura", "Question for the reading")],
          rows: [
            [text("Objeto", "Object"), text("Que parte da roupa ou da máscara consigo descrever?", "What part of the clothing or mask can I describe?")],
            [text("Som", "Sound"), text("Quando noto canto ou um padrão rítmico?", "When do I notice song or a rhythmic pattern?")],
            [text("Movimento", "Movement"), text("O que muda entre duas pausas do vídeo?", "What changes between two pauses in the video?")],
            [text("Pessoas", "People"), text("Que trabalhos a descrição menciona antes da apresentação?", "Which kinds of work does the description mention before the performance?")]
          ]
        },
        tasks: [text("Faça quatro colunas: objeto, som, movimento e pessoas. Em cada uma, anote algo que a fonte descreve. Destaque em outra cor o que você interpretou.", "Make four columns: object, sound, movement, and people. In each, note something the source describes. Highlight your own interpretations in a different color.")]
      },
      {
        id: "practice",
        title: text("Aprender ao participar", "Learning through participation"),
        paragraphs: [
          text("A UNESCO registra um projeto que organizou oficinas para mestres e aprendizes em Kétou e Kilibo, no Benim. Um modo de imaginar o que uma oficina torna possível é comparar duas tarefas: ler a descrição de uma habilidade e praticar essa habilidade com alguém que possa observar e orientar. As duas experiências podem servir ao aprendizado, especialmente quando a atividade depende de ritmo, gesto ou uso de ferramentas.", "UNESCO records a project that held workshops for masters and apprentices in Kétou and Kilibo, Benin. To imagine what a workshop enables, compare reading a description of a skill with practicing it alongside someone who can observe and guide you. Both can support learning, especially when a skill involves rhythm, gesture, or tools."),
          text("Chamar uma prática de patrimônio imaterial dá atenção aos conhecimentos, aos modos de fazer e às pessoas que os transmitem. Um objeto pode durar numa coleção. Habilidades e decisões precisam ser aprendidas e colocadas em prática de novo. O reconhecimento em uma lista, como a inscrição de 2008, é uma parte da história recente da prática, enquanto a transmissão acontece no trabalho das comunidades.", "Calling a practice intangible heritage draws attention to knowledge, ways of doing things, and the people who pass them on. An object may survive in a collection. Skills and decisions have to be learned and put into practice again. Recognition through a list, such as the 2008 inscription, is part of the practice’s recent history; transmission happens through the work of communities.")
        ],
        tasks: [text("Escreva duas coisas que um aprendiz pode aprender numa oficina. Indique uma delas que seria difícil entender só com uma fotografia.", "Write two things an apprentice might learn in a workshop. Identify one that would be difficult to understand from a photograph alone.")]
      },
      {
        id: "teach",
        title: text("Oficina: registrar um saber, com permissão", "Workshop: document a skill, with permission"),
        paragraphs: [
          text("Escolha uma atividade cotidiana que alguém da sua família ou comunidade sabe ensinar, como um jogo, uma receita ou um modo de cuidar de plantas. Pergunte primeiro se a pessoa quer participar e se prefere que você só escreva. Peça que mostre o primeiro passo. Observe, experimente e anote uma pergunta que surgiu quando você tentou executar a tarefa.", "Choose an everyday activity someone in your family or community can teach, such as a game, a recipe, or a way to care for plants. Ask first whether they want to participate and whether they prefer you to take written notes only. Ask them to show the first step. Watch, try it, and write down a question you had while doing it yourself."),
          text("Prepare uma ficha com três itens: quem ensinou, o que foi mostrado e o que você só entendeu na prática. Compare sua ficha com a descrição do projeto da UNESCO. Use a comparação para explicar o valor da aprendizagem guiada, mantendo separados os significados da atividade cotidiana e da tradição Gèlèdé.", "Prepare a note with three items: who taught you, what they showed, and what you only understood by trying. Compare your note with UNESCO’s project description. Use the comparison to explain the value of guided learning while keeping the meanings of the everyday activity and of Gèlèdé distinct."),
          text("Ao apresentar sua ficha, diga quem demonstrou o passo e quando você tomou nota. Separe a explicação da pessoa do que você concluiu depois. Se ela preferir que uma parte fique em particular, escreva sobre o seu modo de aprender e deixe de fora o detalhe pessoal. Faça o mesmo tipo de distinção com a fonte histórica: identifique o que vem do registro público da UNESCO e o que vem da sua comparação. Assim, quem lê pode rastrear cada ideia e fazer novas perguntas.", "When presenting your note, name who demonstrated the step and when you took notes. Distinguish what the person explained from what you concluded afterward. If they prefer to keep something private, describe how you learned and leave the personal detail out. Make the same distinction with the historical source: identify what comes from UNESCO’s public record and what comes from your comparison. Readers can then trace each idea and ask further questions.")
        ],
        tasks: [text("Pergunta final: por que manter uma tradição viva envolve pessoas, e não somente guardar objetos? Responda com um exemplo da leitura e um exemplo da sua atividade.", "Final question: why does keeping a tradition alive involve people as well as caring for objects? Answer with one example from the reading and one from your activity.")],
        answer: text("Uma resposta possível cita a aprendizagem entre mestres e aprendizes e explica uma habilidade que o aprendiz só consegue desenvolver observando, recebendo orientação e praticando.", "One possible answer cites learning between masters and apprentices and explains a skill the learner can develop only by watching, receiving guidance, and practicing.")
      }
    ],
    sources: [
      { label: "UNESCO · Oral heritage of Gelede", url: "https://ich.unesco.org/en/RL/oral-heritage-of-gelede-00002" },
      { label: "UNESCO · oficinas e transmissão em Kétou e Kilibo", url: "https://ich.unesco.org/en/projects/action-plan-for-the-safeguarding-and-promotion-of-the-oral-tradition-of-gelede-00006" }
    ]
  },
  market: {
    objective: text("Observar uma escultura de Ilé-Ifẹ̀, distinguir materiais e técnicas e usar evidências para explicar o que as trocas de longa distância tornavam possível.", "Observe a sculpture from Ilé-Ifẹ̀, distinguish materials and techniques, and use evidence to explain what long-distance exchange made possible."),
    sessions: [
      text("45 min · Leia, situe Ilé-Ifẹ̀ no mapa e faça uma ficha comparando terracota e latão.", "45 min · Read, locate Ilé-Ifẹ̀ on a map, and make a study card comparing terracotta and brass."),
      text("50 min · Observe a cabeça de cavalo do acervo do Met. Esboce uma cadeia de trabalho e de circulação de materiais.", "50 min · Examine the Met’s horse head. Sketch a chain showing work and the movement of materials."),
      text("25 min · Escreva uma legenda de museu e revise o que é observação, informação de catálogo ou interpretação.", "25 min · Write a museum label and check which details are observations, catalogue information, or interpretation.")
    ],
    sections: [
      {
        id: "city",
        title: text("Ilé-Ifẹ̀, cidade de artistas", "Ilé-Ifẹ̀, a city of artists"),
        paragraphs: [
          text("Ilé-Ifẹ̀ fica no sudoeste da atual Nigéria. Segundo o Metropolitan Museum of Art, arqueólogos identificaram vestígios de ruas, pátios, pavimentos e outros espaços da cidade histórica. Essa informação ajuda a situar as esculturas em uma cidade com lugares de trabalho e circulação. Os objetos arqueológicos são uma forma de conhecer a cidade em conjunto com outros vestígios encontrados no local.", "Ilé-Ifẹ̀ lies in present-day southwestern Nigeria. According to the Metropolitan Museum of Art, archaeologists have identified traces of streets, courtyards, pavements, and other spaces in the historic city. That places the sculptures in a city where people worked and moved about. Archaeological objects are one way to learn about the city alongside other evidence from the site."),
          text("O catálogo do Met descreve obras com figuras humanas, animais e outros temas, feitas por artesãos de Ifẹ̀ entre os séculos XII e XV. Esse intervalo diz respeito às obras tratadas pelo museu. A história da cidade se estende antes e depois dele. Ao montar uma linha do tempo, coloque a data de um objeto junto ao nome desse objeto e indique quando a ficha usa um intervalo.", "The Met describes works with human figures, animals, and other subjects made by Ifẹ̀ artists between the twelfth and fifteenth centuries. That range refers to the works the museum discusses. The city’s history extends before and after it. When making a timeline, put an object’s date beside its name and note when a catalogue gives a range.")
        ],
        tasks: [text("Em um mapa, anote Ilé-Ifẹ̀, Nigéria e oceano Atlântico. Explique em uma frase a diferença entre a localização da cidade e a data de uma obra.", "On a map, mark Ilé-Ifẹ̀, Nigeria, and the Atlantic Ocean. Explain in one sentence how the city’s location differs from the date of an artwork.")]
      },
      {
        id: "materials",
        title: text("Terracota, latão e técnicas de oficina", "Terracotta, brass, and workshop techniques"),
        paragraphs: [
          text("Terracota é argila que foi modelada e queimada. Latão é uma liga à base de cobre e zinco. As duas matérias permitem produzir formas, mas os gestos e as condições de trabalho são diferentes. Uma ficha que diz ‘terracota’ oferece uma pista para pensar em modelagem e queima. Uma ficha que diz ‘latão’ convida a pensar em como o metal tomou a forma do objeto e de onde veio.", "Terracotta is clay that has been shaped and fired. Brass is a copper and zinc alloy. Both materials can take shapes, but the work and conditions differ. A label reading ‘terracotta’ points toward modeling and firing. A label reading ‘brass’ invites questions about how the metal took its shape and where it came from."),
          text("O ensaio do Met explica a fundição por cera perdida. Um modelo de cera recebe um revestimento que forma o molde. A cera sai, deixando um espaço com a sua forma. Nesse espaço entra metal derretido. Quando esfria, o molde pode ser quebrado para retirar a peça. Faça um esquema com setas. Use-o para explicar por que conhecer o material não basta para entender todas as etapas de fabricação.", "The Met’s essay explains lost-wax casting. A wax model receives a coating that forms the mold. The wax is removed, leaving a cavity in its shape. Molten metal fills that cavity. Once cool, the mold can be broken to remove the piece. Draw the steps with arrows. Use your diagram to explain why naming the material does not describe the whole manufacturing process.")
        ],
        table: {
          caption: text("Dois materiais, duas formas de trabalhar", "Two materials, two ways of working"),
          headers: [text("Material", "Material"), text("Transformação", "Transformation"), text("Uma pista na fonte", "A clue in the source")],
          rows: [
            [text("Terracota", "Terracotta"), text("Argila modelada e queimada", "Shaped and fired clay"), text("Material da cabeça de cavalo", "Material of the horse’s head")],
            [text("Latão", "Brass"), text("Metal que pode ser fundido em molde", "Metal that can be cast in a mold"), text("Matéria discutida no ensaio sobre fundição", "Material discussed in the casting essay")]
          ]
        },
        tasks: [text("Numere quatro passos: resfriar, criar o modelo de cera, retirar a cera e preencher a cavidade com metal. Explique por que a cavidade importa.", "Number four steps: cool the metal, make the wax model, remove the wax, and fill the cavity with metal. Explain why the cavity matters.")],
        answer: text("Modelo de cera → retirada da cera → entrada do metal → resfriamento. A cavidade conserva a forma que o metal deve ocupar.", "Wax model → wax removal → metal is poured → cooling. The cavity holds the shape the metal will take.")
      },
      {
        id: "object",
        title: text("Leitura de objeto: uma cabeça de cavalo", "Reading an object: a horse’s head"),
        paragraphs: [
          text("Abra a ficha ‘Horse head’ no catálogo do Met. Observe o contorno, as linhas da face e os detalhes do arreio antes de ler a descrição. Escolha duas coisas que você consegue mostrar apontando para a imagem. Só então compare suas observações com o texto do museu. Veja quais detalhes o catálogo confirma e quais informações, como a datação, dependem da pesquisa.", "Open the Met catalogue record ‘Horse head’. Observe the outline, facial lines, and harness details before reading the description. Choose two things you can show by pointing to the image. Then compare your observations with the museum’s text. Notice which details the catalogue confirms and which, such as dating, depend on research."),
          text("A ficha registra a peça como terracota e a data entre os séculos XII e XV. Saber que a escultura é de argila queimada permite compará-la com as peças de metal discutidas nesta unidade. Pergunte que marcas visíveis talvez tenham sido deixadas por ferramentas, pelo modo de construir a forma ou pela passagem do tempo. Se não houver evidência suficiente para decidir, escreva a pergunta sem transformar a hipótese em certeza.", "The catalogue records the work as terracotta and dates it to the twelfth through fifteenth centuries. Knowing it is fired clay allows comparison with the metal works discussed in this unit. Ask which visible marks might come from tools, from shaping the piece, or from the passage of time. When there is too little evidence to decide, keep the question open instead of treating a hypothesis as certain.")
        ],
        tasks: [text("Faça uma legenda breve: nome da obra, local, material, data aproximada e dois detalhes que você observou. Marque quais dados vieram da ficha.", "Write a short label: title, place, material, approximate date, and two details you observed. Mark which details came from the catalogue.")]
      },
      {
        id: "routes",
        title: text("O caminho dos materiais", "The journeys of materials"),
        paragraphs: [
          text("O ensaio do Met liga parte dos metais usados nas obras de Ifẹ̀ a circuitos de troca que atravessavam o Saara. Um material pode passar por várias mãos e lugares antes de chegar a uma oficina. Quem extrai, transporta, vende, compra e transforma participa de etapas diferentes. Uma rota indicada de maneira ampla ajuda a pensar nessas relações, sem precisar adivinhar as paradas exatas de uma peça específica.", "The Met’s essay connects some metals used in Ifẹ̀ works to exchange networks that crossed the Sahara. Material may pass through many hands and places before it reaches a workshop. Extraction, transport, sale, purchase, and transformation are different steps. A broad route helps us think about these relationships without guessing the exact stops for a particular object."),
          text("A feira da Maluzinha oferece uma comparação próxima: o milho também chegou à banca por um caminho que não está todo visível na conversa. Alguém plantou, colheu ou transportou o produto. Uma cadeia de comércio pode ser investigada começando pelo que vemos na ponta final. Para reconstruir as etapas anteriores, precisamos de mais fontes do que o objeto ou o produto exposto.", "Maluzinha’s market offers a familiar comparison: the corn reached the stall by a route that is not fully visible in the conversation. Someone grew, harvested, or carried the crop. We can begin investigating a chain of exchange from the endpoint we see. Reconstructing earlier steps requires more evidence than the displayed object or product alone.")
        ],
        tasks: [text("Desenhe duas cadeias: milho até a banca e metal até a oficina. Em cada uma, identifique um passo documentado no material e outro que é só uma hipótese.", "Draw two chains: corn to the stall and metal to the workshop. In each, identify one step documented in the materials and one that is only a hypothesis.")]
      },
      {
        id: "label",
        title: text("Oficina: uma legenda que explica os limites", "Workshop: a label that explains its limits"),
        paragraphs: [
          text("Imagine que a cabeça de cavalo esteja numa vitrine numa sala de aula. Quem passa tem pouco tempo. Em cinco a oito linhas, apresente primeiro a obra e depois descreva um detalhe que vale observar. Inclua uma frase que explique como o material foi identificado e outra que indique uma pergunta que ainda não pode ser respondida só olhando para a imagem.", "Imagine the horse’s head displayed in a classroom case. Visitors have little time. In five to eight lines, introduce the work first, then describe one feature worth observing. Include one sentence explaining where the material identification comes from and another asking a question the image alone cannot answer."),
          text("Troque a legenda com uma pessoa. Peça a ela que marque o nome do objeto, o material e uma evidência. Se ela não souber qual frase veio da ficha e qual veio de sua observação, ajuste o texto. Termine comparando a legenda com a lista de compras da Maluzinha: as duas registram informações, mas respondem a perguntas diferentes sobre o que as pessoas fizeram.", "Exchange labels with someone. Ask them to mark the object’s name, its material, and a piece of evidence. If they cannot tell which sentence comes from the catalogue and which from your observation, revise. Finish by comparing the label with Maluzinha’s shopping slip: both record information, but they answer different questions about what people did.")
        ],
        tasks: [text("Pergunta final: o que a escultura nos deixa ver sobre os artistas de Ifẹ̀ e o que ainda precisamos perguntar a outras fontes? Apresente uma observação e uma pergunta.", "Final question: what does the sculpture show about Ifẹ̀ artists, and what still needs evidence from other sources? Give one observation and one question.")],
        answer: text("Uma resposta possível observa os detalhes modelados do arreio e pergunta como os artesãos aprendiam a modelar argila ou como a obra era usada. A ficha apoia a identificação do material, enquanto o uso exige outras evidências.", "One possible answer notes the modeled harness details and asks how artisans learned to shape clay or how the object was used. The catalogue supports the material identification; use requires more evidence.")
      }
    ],
    sources: [
      { label: "The Met · Heroic Africans, seção sobre Ifẹ̀", url: "https://www.metmuseum.org/exhibitions/listings/2011/heroic-africans-legendary-leaders-iconic-sculptures" },
      { label: "The Met · Horse head, acervo nº 935750", url: "https://www.metmuseum.org/art/collection/search/935750" },
      { label: "The Met · African Lost-Wax Casting", url: "https://www.metmuseum.org/pt/essays/african-lost-wax-casting" }
    ]
  }
};

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FeedLayout from "../components/FeedLayout.jsx";
import { StudyIndex, StudySections, StudySources } from "../components/MaluzinhaStudy.jsx";
import MarianaAudioButton from "../components/mariana/MarianaAudioButton.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getMaluzinhaAudioPath, maluzinha } from "../data/maluzinha.js";
import { maluzinhaHistoryStudy } from "../data/maluzinhaHistoryStudy.js";
import { maluzinhaLanguageStudy } from "../data/maluzinhaLanguageStudy.js";
import { posts } from "../data/posts.js";
import useMessageAudio from "../hooks/useMessageAudio.js";
import "../styles/maluzinha.css";
import "../styles/maluzinhaEditorial.css";

const chapterIndex = [
  { id: "read", title: { pt: "Texto de abertura", en: "Opening text" } },
  { id: "vocabulary", title: { pt: "Vocabulário com áudio", en: "Vocabulary with audio" } },
  { id: "grammar", title: { pt: "Como funciona", en: "How it works" } },
  { id: "practice", title: { pt: "Exercícios de escrita", en: "Writing exercises" } }
];

const artwork = {
  greetings: {
    src: "/images/maluzinha/escola.webp",
    alt: { pt: "Maluzinha cumprimenta a professora à entrada da sala de aula.", en: "Maluzinha greets her teacher at the classroom door." },
    reference: {
      src: "/images/maluzinha/crowther-1852.webp", width: 550, height: 930,
      title: { pt: "O vocabulário de Crowther, edição de 1852", en: "Crowther’s vocabulary, 1852 edition" },
      alt: { pt: "Página amarelada, com o título em inglês, o nome de Crowther e o ano 1852.", en: "Yellowed title page showing the English title, Crowther’s name, and the year 1852." },
      description: { pt: "Observe a folha de rosto. A data aparece embaixo, perto do nome de quem publicou. Compare com a ficha da edição de 1843 citada na leitura.", en: "Look at the title page. The date is near the publisher’s name at the bottom. Compare it with the 1843 edition in the reading." },
      credit: "University of California Libraries · Internet Archive",
      href: "https://archive.org/details/vocabularyofyoru00crow/page/n4/mode/1up"
    }
  },
  home: {
    src: "/images/maluzinha/casa.webp",
    alt: { pt: "Maluzinha e a avó conversam na varanda à luz da tarde.", en: "Maluzinha and her grandmother talk on the porch in the afternoon light." },
    reference: {
      src: "/images/maluzinha/gelede-berlim.webp", width: 690, height: 921,
      title: { pt: "Máscara de dança Gèlèdé, Abeokuta", en: "Gèlèdé dance mask, Abeokuta" },
      alt: { pt: "Máscara de madeira com olhos claros e uma parte superior pintada com faixas coloridas.", en: "Wooden mask with pale eyes and a top painted in colored bands." },
      description: { pt: "A fotografia mostra o trabalho da madeira e da pintura. O registro audiovisual da UNESCO ajuda a observar o que uma peça em vitrine só sugere: som, movimento e relação com as pessoas.", en: "The photo shows the carving and painted details. UNESCO’s film adds what an object in a case can only suggest: sound, movement, and the people around it." },
      credit: "Nick Ash · Brücke-Museum Berlin · CC0",
      href: "https://commons.wikimedia.org/wiki/File:Gelede_Dance_Helmet_Mask,_Nigeria,_Br%C3%BCcke-Museum_Berlin,_65059,_view_a.jpg"
    }
  },
  market: {
    src: "/images/maluzinha/mercado.webp",
    alt: { pt: "Maluzinha escolhe milho numa feira com a avó.", en: "Maluzinha picks out corn at the market with her grandmother." },
    reference: {
      src: "/images/maluzinha/ife-terracota.webp", width: 690, height: 919,
      title: { pt: "Fragmento de uma cabeça de terracota de Ifẹ̀", en: "Fragment of a terracotta head from Ifẹ̀" },
      alt: { pt: "Fragmento de rosto humano modelado em terracota, com linhas finas na face.", en: "Fragment of a human face modeled in terracotta, with fine lines on the surface." },
      description: { pt: "Compare as linhas e a superfície desta escultura com a cabeça de cavalo indicada na atividade. As duas são de terracota. Que detalhes você consegue distinguir em cada uma?", en: "Compare the lines and surface on this sculpture with the horse’s head in the activity. Both are terracotta. What details can you identify on each piece?" },
      credit: "Daderot · Brooklyn Museum · CC0",
      href: "https://commons.wikimedia.org/wiki/File:Fragment_of_a_head,_Yoruba,_Ife,_Osun_state,_Nigeria,_1100-1500_AD,_terracotta_-_Brooklyn_Museum_-_Brooklyn,_NY_-_DSC08497.JPG"
    }
  }
};

const courseNotes = {
  pt: {
    guide: "Comece pelo diálogo. Reserve duas sessões para o capítulo textual e duas para a leitura histórica. Volte em outro dia para as atividades de revisão. Cada índice leva a uma parte da lição.",
    duration: "Roteiro completo: cerca de 12 horas de leitura e prática, divididas em sessões.",
    design: "O visual combina faixas inspiradas na tecelagem em tiras do aṣọ òkè e pontos em índigo inspirados no tingimento por reserva do àdìrẹ.",
    textile: "V&A · Tecidos àdìrẹ",
    weaving: "Smithsonian · Tecelagem aṣọ òkè",
    browse: "Explorar as lições",
    dialogueGuide: "Ouça uma vez sem tradução para entender a situação. Na segunda escuta, pause para repetir as falas. Por fim, responda às perguntas e encene a conversa.",
    practiceHeading: "Exercícios de escrita"
  },
  en: {
    guide: "Start with the dialogue. Set aside two sessions for the text chapter and two for the history reading. Return on another day for the review activities. Each contents link takes you to a part of the lesson.",
    duration: "Full study plan: about 12 hours of reading and practice, spread across sessions.",
    design: "The design combines bands inspired by aṣọ òkè strip weaving and indigo dots inspired by àdìrẹ resist dyeing.",
    textile: "V&A · Àdìrẹ textiles",
    weaving: "Smithsonian · Aṣọ òkè weaving",
    browse: "Explore the lessons",
    dialogueGuide: "Listen once without translation to understand the scene. On the second listen, pause and repeat the lines. Then answer the questions and act out the conversation.",
    practiceHeading: "Writing exercises"
  }
};

function WritingPrompts({ prompts }) {
  return (
    <ol className="maluzinha-prompts">
      {prompts.map((prompt) => (
        <li key={prompt}>{prompt}<span aria-hidden="true" /></li>
      ))}
    </ol>
  );
}

function LessonHeader({ id, kind, title, children }) {
  return (
    <header className="maluzinha-lesson-header">
      <span className="maluzinha-lesson-kind">{kind}</span>
      <h2 id={id} tabIndex={-1}>{title}</h2>
      {children}
    </header>
  );
}

function LessonArtwork({ artwork, alt = "", sizes }) {
  return <img
    src={artwork.src}
    srcSet={`${artwork.src.replace(".webp", "-640.webp")} 640w, ${artwork.src} 1200w`}
    sizes={sizes}
    alt={alt}
    width="1200"
    height="800"
    loading="lazy"
    decoding="async"
  />;
}

function HistoryArtwork({ reference, language }) {
  return (
    <figure className="maluzinha-history-art">
      <div className="maluzinha-history-art-frame">
        <img src={reference.src} width={reference.width} height={reference.height} alt={reference.alt[language]} loading="lazy" decoding="async" />
      </div>
      <figcaption>
        <h3>{reference.title[language]}</h3>
        <p>{reference.description[language]}</p>
        <a href={reference.href}>{reference.credit}</a>
      </figcaption>
    </figure>
  );
}

function MaluzinhaLesson({ audio, labels, language, lesson }) {
  const [showTranslations, setShowTranslations] = useState(true);
  const [dialogueIndex, setDialogueIndex] = useState(null);
  const { audioState, playMessageAudio, stopCurrentAudio } = audio;
  const audioUnavailable = ["error", "waiting"].includes(audioState.status);
  const chapter = maluzinhaLanguageStudy[lesson.id];
  const history = maluzinhaHistoryStudy[lesson.id];
  const historyId = `${lesson.id}-history`;

  useEffect(() => {
    if (dialogueIndex === null) return;

    const current = lesson.dialogue[dialogueIndex];
    if (audioState.audioPath !== getMaluzinhaAudioPath(lesson.id, current.id)) {
      setDialogueIndex(null);
      return;
    }

    if (audioUnavailable) {
      setDialogueIndex(null);
    } else if (audioState.status === "completed") {
      const next = lesson.dialogue[dialogueIndex + 1];
      setDialogueIndex(next ? dialogueIndex + 1 : null);
      if (next) playMessageAudio(getMaluzinhaAudioPath(lesson.id, next.id));
    }
  }, [audioState, audioUnavailable, dialogueIndex, lesson, playMessageAudio]);

  function toggleDialogueAudio() {
    if (dialogueIndex !== null) {
      setDialogueIndex(null);
      stopCurrentAudio();
      return;
    }

    setDialogueIndex(0);
    playMessageAudio(getMaluzinhaAudioPath(lesson.id, lesson.dialogue[0].id));
  }

  function audioButton(id, text) {
    const audioPath = getMaluzinhaAudioPath(lesson.id, id);
    return (
      <span className="maluzinha-audio">
        <MarianaAudioButton
          audioPath={audioPath}
          audioState={audioState}
          label={`${labels.listen}: ${text}`}
          onPlayAudio={(requestedPath) => {
            setDialogueIndex(null);
            if (audioState.audioPath === requestedPath && audioState.status === "playing") {
              stopCurrentAudio();
            } else {
              playMessageAudio(requestedPath);
            }
          }}
        />
        {audioState.audioPath === audioPath && audioUnavailable && <span role="status">{labels.audioUnavailable}</span>}
      </span>
    );
  }

  return (
    <article className="maluzinha-lesson" data-unit={lesson.id}>
      <section className="maluzinha-conversation" aria-labelledby={`${lesson.id}-conversation`}>
        <LessonHeader id={`${lesson.id}-conversation`} kind={labels.dialogue} title={lesson.conversationTitle[language]}>
          <p>{lesson.setting[language]}</p>
        </LessonHeader>
        <figure className="maluzinha-scene">
          <LessonArtwork artwork={artwork[lesson.id]} alt={artwork[lesson.id].alt[language]} sizes="(max-width: 700px) 88vw, 1024px" />
        </figure>

        <div className="maluzinha-conversation-actions">
          <button className="maluzinha-print" type="button" onClick={toggleDialogueAudio}>
            {dialogueIndex === null ? labels.listenDialogue : labels.stopDialogue}
          </button>
          <button className="maluzinha-translation-toggle" type="button" aria-controls={`${lesson.id}-dialogue`} onClick={() => setShowTranslations((current) => !current)}>
            {showTranslations ? labels.hideTranslation : labels.showTranslation}
          </button>
        </div>

        <ol className="maluzinha-dialogue" id={`${lesson.id}-dialogue`}>
          {lesson.dialogue.map((line) => (
            <li key={line.id}>
              {line.cue && <p className="maluzinha-scene-cue">{line.cue[language]}</p>}
              <div className={`maluzinha-turn ${line.speaker}`}>
                <strong className="maluzinha-speaker">{line.speaker === "maluzinha" ? maluzinha.name : (lesson.speakers?.teacher[language] ?? labels.teacher)}</strong>
                <p lang="yo">{line.yo}</p>
                <p className={showTranslations ? "maluzinha-translation" : "maluzinha-translation is-hidden"}>{line[language]}</p>
                {audioButton(line.id, line.yo)}
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby={`${lesson.id}-comprehension`}>
          <h3 id={`${lesson.id}-comprehension`}>{labels.comprehension}</h3>
          <p className="maluzinha-dialogue-guide">{courseNotes[language].dialogueGuide}</p>
          <WritingPrompts prompts={lesson.comprehension[language]} />
          <p>{lesson.rolePlay?.[language] ?? labels.rolePlay}</p>
        </section>
      </section>

      <section className="maluzinha-worksheet maluzinha-chapter" aria-labelledby={lesson.id}>
        <LessonHeader id={lesson.id} kind={labels.chapter} title={lesson.title[language]}>
          <p className="maluzinha-print-fields"><span>{labels.name} ___________________</span><span>{labels.date} __________</span></p>
        </LessonHeader>

        <StudyIndex contents={[...chapterIndex.slice(0, -1), ...chapter.sections, chapterIndex.at(-1)]} language={language} prefix={lesson.id} study={chapter} />

        <section className="maluzinha-text-reading" aria-labelledby={`${lesson.id}-read`}>
          <h3 id={`${lesson.id}-read`} tabIndex={-1}>{chapterIndex[0].title[language]}</h3>
          {lesson.reading.map((line) => (
            <p key={line.yo}><strong lang="yo">{line.yo}</strong><br />{line[language]}</p>
          ))}
        </section>

        <section aria-labelledby={`${lesson.id}-vocabulary`}>
          <h3 id={`${lesson.id}-vocabulary`} tabIndex={-1}>{labels.phrases}</h3>
          <dl className="maluzinha-phrases">
            {lesson.phrases.map((phrase) => (
              <div key={phrase.id}>
                <dt lang="yo">{phrase.yoruba}</dt>
                <dd>
                  {phrase[language]}
                  {audioButton(phrase.id, phrase.yoruba)}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby={`${lesson.id}-grammar`}>
          <h3 id={`${lesson.id}-grammar`} tabIndex={-1}>{labels.grammar}</h3>
          <ul className="maluzinha-notes">
            {lesson.notes.map((note) => <li key={note.en}>{note[language]}</li>)}
          </ul>
        </section>

        <StudySections language={language} prefix={lesson.id} sections={chapter.sections} />

        <section aria-labelledby={`${lesson.id}-practice`}>
          <h3 id={`${lesson.id}-practice`} tabIndex={-1}>{courseNotes[language].practiceHeading}</h3>
          <p><strong>{labels.practice}</strong></p>
          <p>{labels.instructions}</p>
          <WritingPrompts prompts={lesson.prompts[language]} />
          <details className="maluzinha-answers">
            <summary>{labels.answers}</summary>
            <ol lang="yo">{lesson.answers.map((answer) => <li key={answer}>{answer}</li>)}</ol>
          </details>
        </section>

        <section>
          <h3>{labels.draw}</h3>
          <p>{lesson.drawPrompt?.[language] ?? labels.drawPrompt}</p>
          <div className="maluzinha-drawing" aria-hidden="true" />
        </section>
        <StudySources language={language} sources={chapter.sources} />
      </section>

      <section className="maluzinha-worksheet maluzinha-history" aria-labelledby={historyId}>
        <LessonHeader id={historyId} kind={labels.history} title={lesson.history.title[language]}>
          <p className="maluzinha-print-fields"><span>{labels.name} ___________________</span><span>{labels.date} __________</span></p>
        </LessonHeader>
        <StudyIndex language={language} prefix={historyId} study={history} />
        <div className="maluzinha-history-copy">
          <p>{lesson.history.intro[language]}</p>
        </div>
        <HistoryArtwork reference={artwork[lesson.id].reference} language={language} />
        <StudySections language={language} prefix={historyId} sections={history.sections} />
        <section>
          <h3>{labels.historyQuestions}</h3>
          <WritingPrompts prompts={lesson.history.prompts[language]} />
        </section>
        <StudySources language={language} sources={history.sources} />
      </section>
    </article>
  );
}

function MaluzinhaPage() {
  const { language, toggleLanguage } = useLanguage();
  const labels = maluzinha.labels[language];
  const audio = useMessageAudio();

  return (
    <FeedLayout
      isPortuguese={language === "pt"}
      onToggleLanguage={toggleLanguage}
      profileAvatar={posts[0].author.avatar}
      profileName="Conversante"
      toggleLabel={language === "pt" ? "English" : "Portuguese"}
    >
      <div className="maluzinha-page">
        <header className="maluzinha-profile">
          <div className="maluzinha-profile-copy">
            <span className="maluzinha-profile-language" lang="yo">Èdè Yorùbá</span>
            <h1>{maluzinha.name}</h1>
            <p>{labels.bio}</p>
            <div className="maluzinha-profile-actions">
              <Link className="maluzinha-profile-link" to="#maluzinha-curriculum-title">{courseNotes[language].browse}</Link>
              <button className="maluzinha-print" type="button" onClick={() => window.print()}>{labels.print}</button>
            </div>
          </div>
          <figure className="maluzinha-portrait">
            <img className="maluzinha-avatar" src={maluzinha.avatar} alt="" width="1254" height="1254" />
          </figure>
        </header>

        <nav className="maluzinha-curriculum" aria-labelledby="maluzinha-curriculum-title">
          <div className="maluzinha-curriculum-heading">
            <h2 id="maluzinha-curriculum-title" tabIndex={-1}>{labels.curriculum}</h2>
            <div>
              <p>{courseNotes[language].guide}</p>
              <p className="maluzinha-curriculum-duration">{courseNotes[language].duration}</p>
            </div>
          </div>
          <div className="maluzinha-curriculum-units">
            {maluzinha.lessons.map((lesson, index) => (
              <section data-unit={lesson.id} key={lesson.id}>
                <div className="maluzinha-unit-cover">
                  <LessonArtwork artwork={artwork[lesson.id]} sizes="(max-width: 560px) 88vw, (max-width: 800px) 43vw, 350px" />
                  <div className="maluzinha-unit-cover-copy">
                    <span>{labels.unit} {index + 1}</span>
                    <h3>{lesson.unitTitle[language]}</h3>
                  </div>
                </div>
                <ul className="maluzinha-unit-links">
                  <li><Link to={`#${lesson.id}-conversation`}><span>{labels.dialogue}</span>{lesson.conversationTitle[language]}</Link></li>
                  <li><Link to={`#${lesson.id}`}><span>{labels.chapter}</span>{lesson.title[language]}</Link></li>
                  <li><Link to={`#${lesson.id}-history`}><span>{labels.history}</span>{lesson.history.title[language]}</Link></li>
                </ul>
              </section>
            ))}
          </div>
          <p className="maluzinha-textile-credit">{courseNotes[language].design} <a href="https://www.vam.ac.uk/articles/adire-tied-and-dyed-indigo-textiles/">{courseNotes[language].textile}</a> · <a href="https://africa.si.edu/collection/object/nmafa_2000-18-1">{courseNotes[language].weaving}</a></p>
        </nav>

        {maluzinha.lessons.map((lesson) => <MaluzinhaLesson key={lesson.id} audio={audio} labels={labels} language={language} lesson={lesson} />)}
      </div>
    </FeedLayout>
  );
}

export default MaluzinhaPage;

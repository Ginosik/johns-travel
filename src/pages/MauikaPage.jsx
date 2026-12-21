import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FeedLayout from "../components/FeedLayout.jsx";
import { StudyIndex, StudySections, StudySources } from "../components/MauikaStudy.jsx";
import MarianaAudioButton from "../components/mariana/MarianaAudioButton.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getMauikaAudioPath, mauika } from "../data/mauika.js";
import { mauikaHistoryStudy } from "../data/mauikaHistoryStudy.js";
import { mauikaLanguageStudy } from "../data/mauikaLanguageStudy.js";
import { posts } from "../data/posts.js";
import useMessageAudio from "../hooks/useMessageAudio.js";
import "../styles/mauika.css";
import "../styles/mauikaEditorial.css";

const chapterIndex = [
  { id: "read", title: { pt: "Texto de abertura", en: "Opening text" } },
  { id: "vocabulary", title: { pt: "Vocabulário com áudio", en: "Vocabulary with audio" } },
  { id: "grammar", title: { pt: "Como funciona", en: "How it works" } },
  { id: "practice", title: { pt: "Exercícios de escrita", en: "Writing exercises" } }
];

const artwork = {
  greetings: {
    src: "/images/mauika/escola.webp",
    alt: { pt: "Mauika cumprimenta a professora à entrada da sala de aula.", en: "Mauika greets her teacher at the classroom door." },
    reference: {
      src: "/images/mauika/crowther-1852.webp", width: 550, height: 930,
      title: { pt: "O vocabulário de Crowther, edição de 1852", en: "Crowther’s vocabulary, 1852 edition" },
      alt: { pt: "Página amarelada, com o título em inglês, o nome de Crowther e o ano 1852.", en: "Yellowed title page showing the English title, Crowther’s name, and the year 1852." },
      description: { pt: "Observe a folha de rosto. A data aparece embaixo, perto do nome de quem publicou. Compare com a ficha da edição de 1843 citada na leitura.", en: "Look at the title page. The date is near the publisher’s name at the bottom. Compare it with the 1843 edition in the reading." },
      credit: "University of California Libraries · Internet Archive",
      href: "https://archive.org/details/vocabularyofyoru00crow/page/n4/mode/1up"
    }
  },
  home: {
    src: "/images/mauika/casa.webp",
    alt: { pt: "Mauika e a avó conversam na varanda à luz da tarde.", en: "Mauika and her grandmother talk on the porch in the afternoon light." },
    reference: {
      src: "/images/mauika/gelede-berlim.webp", width: 690, height: 921,
      title: { pt: "Máscara de dança Gèlèdé, Abeokuta", en: "Gèlèdé dance mask, Abeokuta" },
      alt: { pt: "Máscara de madeira com olhos claros e uma parte superior pintada com faixas coloridas.", en: "Wooden mask with pale eyes and a top painted in colored bands." },
      description: { pt: "A fotografia mostra o trabalho da madeira e da pintura. O registro audiovisual da UNESCO ajuda a observar o que uma peça em vitrine só sugere: som, movimento e relação com as pessoas.", en: "The photo shows the carving and painted details. UNESCO’s film adds what an object in a case can only suggest: sound, movement, and the people around it." },
      credit: "Nick Ash · Brücke-Museum Berlin · CC0",
      href: "https://commons.wikimedia.org/wiki/File:Gelede_Dance_Helmet_Mask,_Nigeria,_Br%C3%BCcke-Museum_Berlin,_65059,_view_a.jpg"
    }
  },
  market: {
    src: "/images/mauika/mercado.webp",
    alt: { pt: "Mauika escolhe milho numa feira com a avó.", en: "Mauika picks out corn at the market with her grandmother." },
    reference: {
      src: "/images/mauika/ife-terracota.webp", width: 690, height: 919,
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
    <ol className="mauika-prompts">
      {prompts.map((prompt) => (
        <li key={prompt}>{prompt}<span aria-hidden="true" /></li>
      ))}
    </ol>
  );
}

function LessonHeader({ id, kind, title, children }) {
  return (
    <header className="mauika-lesson-header">
      <span className="mauika-lesson-kind">{kind}</span>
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
    <figure className="mauika-history-art">
      <div className="mauika-history-art-frame">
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

function MauikaLesson({ audio, labels, language, lesson }) {
  const [showTranslations, setShowTranslations] = useState(true);
  const [dialogueIndex, setDialogueIndex] = useState(null);
  const { audioState, playMessageAudio, stopCurrentAudio } = audio;
  const audioUnavailable = ["error", "waiting"].includes(audioState.status);
  const chapter = mauikaLanguageStudy[lesson.id];
  const history = mauikaHistoryStudy[lesson.id];
  const historyId = `${lesson.id}-history`;

  useEffect(() => {
    if (dialogueIndex === null) return;

    const current = lesson.dialogue[dialogueIndex];
    if (audioState.audioPath !== getMauikaAudioPath(lesson.id, current.id)) {
      setDialogueIndex(null);
      return;
    }

    if (audioUnavailable) {
      setDialogueIndex(null);
    } else if (audioState.status === "completed") {
      const next = lesson.dialogue[dialogueIndex + 1];
      setDialogueIndex(next ? dialogueIndex + 1 : null);
      if (next) playMessageAudio(getMauikaAudioPath(lesson.id, next.id));
    }
  }, [audioState, audioUnavailable, dialogueIndex, lesson, playMessageAudio]);

  function toggleDialogueAudio() {
    if (dialogueIndex !== null) {
      setDialogueIndex(null);
      stopCurrentAudio();
      return;
    }

    setDialogueIndex(0);
    playMessageAudio(getMauikaAudioPath(lesson.id, lesson.dialogue[0].id));
  }

  function audioButton(id, text) {
    const audioPath = getMauikaAudioPath(lesson.id, id);
    return (
      <span className="mauika-audio">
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
    <article className="mauika-lesson" data-unit={lesson.id}>
      <section className="mauika-conversation" aria-labelledby={`${lesson.id}-conversation`}>
        <LessonHeader id={`${lesson.id}-conversation`} kind={labels.dialogue} title={lesson.conversationTitle[language]}>
          <p>{lesson.setting[language]}</p>
        </LessonHeader>
        <figure className="mauika-scene">
          <LessonArtwork artwork={artwork[lesson.id]} alt={artwork[lesson.id].alt[language]} sizes="(max-width: 700px) 88vw, 1024px" />
        </figure>

        <div className="mauika-conversation-actions">
          <button className="mauika-print" type="button" onClick={toggleDialogueAudio}>
            {dialogueIndex === null ? labels.listenDialogue : labels.stopDialogue}
          </button>
          <button className="mauika-translation-toggle" type="button" aria-controls={`${lesson.id}-dialogue`} onClick={() => setShowTranslations((current) => !current)}>
            {showTranslations ? labels.hideTranslation : labels.showTranslation}
          </button>
        </div>

        <ol className="mauika-dialogue" id={`${lesson.id}-dialogue`}>
          {lesson.dialogue.map((line) => (
            <li key={line.id}>
              {line.cue && <p className="mauika-scene-cue">{line.cue[language]}</p>}
              <div className={`mauika-turn ${line.speaker}`}>
                <strong className="mauika-speaker">{line.speaker === "mauika" ? mauika.name : (lesson.speakers?.teacher[language] ?? labels.teacher)}</strong>
                <p lang="yo">{line.yo}</p>
                <p className={showTranslations ? "mauika-translation" : "mauika-translation is-hidden"}>{line[language]}</p>
                {audioButton(line.id, line.yo)}
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby={`${lesson.id}-comprehension`}>
          <h3 id={`${lesson.id}-comprehension`}>{labels.comprehension}</h3>
          <p className="mauika-dialogue-guide">{courseNotes[language].dialogueGuide}</p>
          <WritingPrompts prompts={lesson.comprehension[language]} />
          <p>{lesson.rolePlay?.[language] ?? labels.rolePlay}</p>
        </section>
      </section>

      <section className="mauika-worksheet mauika-chapter" aria-labelledby={lesson.id}>
        <LessonHeader id={lesson.id} kind={labels.chapter} title={lesson.title[language]}>
          <p className="mauika-print-fields"><span>{labels.name} ___________________</span><span>{labels.date} __________</span></p>
        </LessonHeader>

        <StudyIndex contents={[...chapterIndex.slice(0, -1), ...chapter.sections, chapterIndex.at(-1)]} language={language} prefix={lesson.id} study={chapter} />

        <section className="mauika-text-reading" aria-labelledby={`${lesson.id}-read`}>
          <h3 id={`${lesson.id}-read`} tabIndex={-1}>{chapterIndex[0].title[language]}</h3>
          {lesson.reading.map((line) => (
            <p key={line.yo}><strong lang="yo">{line.yo}</strong><br />{line[language]}</p>
          ))}
        </section>

        <section aria-labelledby={`${lesson.id}-vocabulary`}>
          <h3 id={`${lesson.id}-vocabulary`} tabIndex={-1}>{labels.phrases}</h3>
          <dl className="mauika-phrases">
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
          <ul className="mauika-notes">
            {lesson.notes.map((note) => <li key={note.en}>{note[language]}</li>)}
          </ul>
        </section>

        <StudySections language={language} prefix={lesson.id} sections={chapter.sections} />

        <section aria-labelledby={`${lesson.id}-practice`}>
          <h3 id={`${lesson.id}-practice`} tabIndex={-1}>{courseNotes[language].practiceHeading}</h3>
          <p><strong>{labels.practice}</strong></p>
          <p>{labels.instructions}</p>
          <WritingPrompts prompts={lesson.prompts[language]} />
          <details className="mauika-answers">
            <summary>{labels.answers}</summary>
            <ol lang="yo">{lesson.answers.map((answer) => <li key={answer}>{answer}</li>)}</ol>
          </details>
        </section>

        <section>
          <h3>{labels.draw}</h3>
          <p>{lesson.drawPrompt?.[language] ?? labels.drawPrompt}</p>
          <div className="mauika-drawing" aria-hidden="true" />
        </section>
        <StudySources language={language} sources={chapter.sources} />
      </section>

      <section className="mauika-worksheet mauika-history" aria-labelledby={historyId}>
        <LessonHeader id={historyId} kind={labels.history} title={lesson.history.title[language]}>
          <p className="mauika-print-fields"><span>{labels.name} ___________________</span><span>{labels.date} __________</span></p>
        </LessonHeader>
        <StudyIndex language={language} prefix={historyId} study={history} />
        <div className="mauika-history-copy">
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

function MauikaPage() {
  const { language, toggleLanguage } = useLanguage();
  const labels = mauika.labels[language];
  const audio = useMessageAudio();

  return (
    <FeedLayout
      isPortuguese={language === "pt"}
      onToggleLanguage={toggleLanguage}
      profileAvatar={posts[0].author.avatar}
      profileName="Conversante"
      toggleLabel={language === "pt" ? "English" : "Portuguese"}
    >
      <div className="mauika-page">
        <header className="mauika-profile">
          <div className="mauika-profile-copy">
            <span className="mauika-profile-language" lang="yo">Èdè Yorùbá</span>
            <h1>{mauika.name}</h1>
            <p>{labels.bio}</p>
            <div className="mauika-profile-actions">
              <Link className="mauika-profile-link" to="#mauika-curriculum-title">{courseNotes[language].browse}</Link>
              <button className="mauika-print" type="button" onClick={() => window.print()}>{labels.print}</button>
            </div>
          </div>
          <figure className="mauika-portrait">
            <img className="mauika-avatar" src={mauika.avatar} alt="" width="1254" height="1254" />
          </figure>
        </header>

        <nav className="mauika-curriculum" aria-labelledby="mauika-curriculum-title">
          <div className="mauika-curriculum-heading">
            <h2 id="mauika-curriculum-title" tabIndex={-1}>{labels.curriculum}</h2>
            <div>
              <p>{courseNotes[language].guide}</p>
              <p className="mauika-curriculum-duration">{courseNotes[language].duration}</p>
            </div>
          </div>
          <div className="mauika-curriculum-units">
            {mauika.lessons.map((lesson, index) => (
              <section data-unit={lesson.id} key={lesson.id}>
                <div className="mauika-unit-cover">
                  <LessonArtwork artwork={artwork[lesson.id]} sizes="(max-width: 560px) 88vw, (max-width: 800px) 43vw, 350px" />
                  <div className="mauika-unit-cover-copy">
                    <span>{labels.unit} {index + 1}</span>
                    <h3>{lesson.unitTitle[language]}</h3>
                  </div>
                </div>
                <ul className="mauika-unit-links">
                  <li><Link to={`#${lesson.id}-conversation`}><span>{labels.dialogue}</span>{lesson.conversationTitle[language]}</Link></li>
                  <li><Link to={`#${lesson.id}`}><span>{labels.chapter}</span>{lesson.title[language]}</Link></li>
                  <li><Link to={`#${lesson.id}-history`}><span>{labels.history}</span>{lesson.history.title[language]}</Link></li>
                </ul>
              </section>
            ))}
          </div>
          <p className="mauika-textile-credit">{courseNotes[language].design} <a href="https://www.vam.ac.uk/articles/adire-tied-and-dyed-indigo-textiles/">{courseNotes[language].textile}</a> · <a href="https://africa.si.edu/collection/object/nmafa_2000-18-1">{courseNotes[language].weaving}</a></p>
        </nav>

        {mauika.lessons.map((lesson) => <MauikaLesson key={lesson.id} audio={audio} labels={labels} language={language} lesson={lesson} />)}
      </div>
    </FeedLayout>
  );
}

export default MauikaPage;

import { Link } from "react-router-dom";

const studyLabels = {
  pt: {
    index: "Nesta lição",
    objective: "Objetivo",
    sessions: "Roteiro sugerido",
    tasks: "Pratique no caderno",
    answer: "Conferir uma resposta possível",
    sources: "Fontes para consultar",
    back: "Voltar ao índice do curso"
  },
  en: {
    index: "In this lesson",
    objective: "Objective",
    sessions: "Suggested study sessions",
    tasks: "Practice in your notebook",
    answer: "Check a possible answer",
    sources: "Sources to explore",
    back: "Back to the course contents"
  }
};

export function StudyIndex({ language, prefix, study, contents = study.sections }) {
  const labels = studyLabels[language];

  return (
    <div className="maiuka-study-overview">
      <nav className="maiuka-study-index" aria-labelledby={`${prefix}-index`}>
        <h3 id={`${prefix}-index`}>{labels.index}</h3>
        <ol>
          {contents.map((section) => (
            <li key={section.id}><Link to={`#${prefix}-${section.id}`}>{section.title[language]}</Link></li>
          ))}
        </ol>
      </nav>
      <div className="maiuka-study-plan">
        <h3>{labels.objective}</h3>
        <p>{study.objective[language]}</p>
        <h3>{labels.sessions}</h3>
        <ol>
          {study.sessions.map((session) => <li key={session.en}>{session[language]}</li>)}
        </ol>
      </div>
    </div>
  );
}

function StudyTable({ language, table }) {
  return (
    <table className="maiuka-study-table">
      <caption>{table.caption[language]}</caption>
      <thead><tr>{table.headers.map((heading) => <th scope="col" key={heading.en}>{heading[language]}</th>)}</tr></thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row[0].en}>
            <th scope="row" lang={row[0].lang}>{row[0][language]}</th>
            {row.slice(1).map((cell) => <td key={cell.en} lang={cell.lang}>{cell[language]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function StudySections({ language, prefix, sections }) {
  const labels = studyLabels[language];

  return (
    <div className="maiuka-study-sections">
      {sections.map((section) => (
        <section className="maiuka-study-section" aria-labelledby={`${prefix}-${section.id}`} key={section.id}>
          <h3 id={`${prefix}-${section.id}`} tabIndex={-1}>{section.title[language]}</h3>
          {section.paragraphs.map((paragraph) => <p key={paragraph.en}>{paragraph[language]}</p>)}
          {section.table && <StudyTable language={language} table={section.table} />}
          {section.tasks && (
            <div className="maiuka-study-practice">
              <h4>{labels.tasks}</h4>
              <ul>{section.tasks.map((task) => <li key={task.en}>{task[language]}</li>)}</ul>
            </div>
          )}
          {section.answer && (
            <>
              <details className="maiuka-study-answer">
                <summary>{labels.answer}</summary>
                <p>{section.answer[language]}</p>
              </details>
              <p className="maiuka-printed-answer"><strong>{labels.answer}.</strong> {section.answer[language]}</p>
            </>
          )}
        </section>
      ))}
    </div>
  );
}

export function StudySources({ language, sources }) {
  const labels = studyLabels[language];

  return (
    <footer className="maiuka-study-sources">
      <h3>{labels.sources}</h3>
      <ul>
        {sources.map((source) => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}
      </ul>
      <Link className="maiuka-course-return" to="#maiuka-curriculum-title">{labels.back}</Link>
    </footer>
  );
}

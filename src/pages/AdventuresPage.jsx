import {Link} from "react-router-dom";
import TopBar from "../components/TopBar";
import {useLanguage} from "../context/LanguageContext";
import {feedTranslations} from "../data/feedTranslations";
import {posts} from "../data/posts";
import {adventures} from "../data/adventures";
import "../styles/adventures.css";

export default function AdventuresPage(){
  const {language,toggleLanguage}=useLanguage();
  const pt=language==="pt";
  return <>
    <TopBar profileName="Conversante" profileAvatar={posts[0].author.avatar}
      isPortuguese={pt} toggleLabel={feedTranslations[language].toggle} onToggleLanguage={toggleLanguage}
      navLinks={[{href:"/",label:pt?"Início":"Home"}]} />
    <main className="adventures">
      <small>{pt?"Livros-jogos do Conversante":"Conversante gamebooks"}</small>
      <h1>{pt?"Aventuras":"Adventures"}</h1>
      <p>{pt?"Jogue no navegador ou leve o livro de bolso com você. Na edição impressa, escolha o áudio pelo número da passagem.":"Play online or take the pocket book with you. For the printed edition, choose the track by passage number."}</p>
      {adventures.map(book=>{
        const copy=book[language];
        return <article key={book.game}>
          <img src={book.cover} alt="" />
          <div>
            <small>{copy.language}</small>
            <h2>{book.title}</h2>
            <p>{copy.description}</p>
            <Link className="ad-play" to={book.game}>{pt?"Jogar no navegador":"Play online"} →</Link>
            <section>
              <h3>{pt?"Edição de bolso":"Pocket edition"}</h3>
              <p>{copy.edition}</p>
              <nav>
                <Link to={book.audio}>{pt?"Ouvir as faixas":"Listen"}</Link>
                <a href={book.read} target="_blank" rel="noreferrer">{pt?"Ler PDF":"Read PDF"}</a>
                <a href={book.print} download>{pt?"Baixar A4 para imprimir":"Download printable A4"}</a>
              </nav>
            </section>
          </div>
        </article>;
      })}
      <details><summary>{pt?"Como montar o livro de bolso":"How to make the pocket book"}</summary>
        <p>{pt?"Imprima uma folha A4 em tamanho real, frente e verso pela borda longa. Corte nas linhas contínuas e dobre nas marcas curtas. Encaixe as cinco duplas na ordem da folha, costure pelo vinco e cole as capas em papel grosso.":"Print one A4 sheet at actual size, double-sided, flipping on the long edge. Cut along solid lines, fold at short marks, nest the five pairs in order and sew along the fold. Glue the covers to card."}</p>
      </details>
    </main>
  </>;
}

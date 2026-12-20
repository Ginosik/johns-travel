import {useEffect, useRef, useState} from "react";
import TopBar from "../components/TopBar";
import {useLanguage} from "../context/LanguageContext";
import {feedTranslations} from "../data/feedTranslations";
import {posts} from "../data/posts";
import cards from "../data/mercado-vozes.json";
import {scenes} from "../data/mercado";
import "../styles/mercado.css";

export default function Mercado(){
  const {language, toggleLanguage} = useLanguage();
  const pt = language === "pt";
  const [page, setPage] = useState(1);
  const [heard, setHeard] = useState([]);
  const [playing, setPlaying] = useState("");
  const [error, setError] = useState("");
  const player = useRef(null);
  const book = useRef(null);
  const [title, word, story, ...choices] = scenes[page-1];
  useEffect(()=>{
    return ()=>player.current?.pause();
  },[]);
  const lookup = key => cards.find(c=>c.front===key);
  function play(key){
    player.current?.pause();
    setError("");
    const card = lookup(key);
    if(!card) return setError("Pista indisponível. Tente novamente.");
    const sound = new Audio("/audio/aventuras/"+card.file);
    player.current = sound;
    setPlaying(key);
    sound.onended = ()=>setPlaying("");
    sound.play().then(()=>{
      setHeard(old=>[key,...old.filter(item=>item!==key)]);
    }).catch(()=>{
      if(player.current===sound){
        setPlaying("");
        setError("Não consegui tocar a pista. Tente outra vez.");
      }
    });
  }
  function turn(next){
    player.current?.pause();
    player.current=null;
    setPlaying("");
    setError("");
    if(next===1) setHeard([]);
    setPage(next);
    window.scrollTo(0,0);
  }
  return <>
    <TopBar profileName="Conversante" profileAvatar={posts[0].author.avatar}
      isPortuguese={pt} toggleLabel={feedTranslations[language].toggle} onToggleLanguage={toggleLanguage}
      navLinks={[{href:"/aventuras", label:pt?"Aventuras":"Adventures"}]} />
    <main className="mercado">
    <div className="m-frame">
      <aside style={{filter:page===20?"sepia(.55)":page>=16?"grayscale(.85)":"none"}}>
        <small className="m-prototype">{pt ? "Livro-jogo" : "Gamebook"}</small>
        <div><small>Um livro-jogo em iorubá</small><h1>O Mercado<br/><i>dos Ecos</i></h1></div>
      </aside>
      <section>
        <header><small>§ {String(page).padStart(2,"0")}　/　20</small>
          <button onClick={()=>book.current.showModal()}>Caderno · {heard.length}</button>
        </header>
        <article key={page} aria-live="polite">
          {!word && <small>{page===20?"Resgate":page===19?"Sacrifício":"Fim da aventura"}</small>}
          <h2>{title}</h2>
          <p>{story}</p>
          {word && <>
            <button className="m-sound" onClick={()=>play(word)}>
              <b>▶</b>{playing===word?"Ouvindo…":heard.includes(word)?"Ouvir de novo":"Ouvir a pista"}
              <span aria-hidden="true">{Array.from({length:26},(_,i)=><em key={i} style={{height:4+(i*17%21)}}/>)}</span>
            </button>
            {heard.includes(word) && <details><summary lang="yo">{word}</summary>{lookup(word).back}</details>}
          </>}
          {error && <p role="alert">{error}</p>}
          <div className="m-actions">
            {choices.map(([label,next],i)=><button key={label} onClick={()=>turn(next)}><strong>{"ABC"[i]}</strong>{label}<span>→</span></button>)}
            {!word && <button onClick={()=>turn(1)}>Recomeçar a aventura <span>↻</span></button>}
          </div>
        </article>
      </section>
    </div>
    <dialog ref={book}>
      <button onClick={()=>book.current.close()}>Fechar ×</button>
      <h2>Caderno</h2>
      {!heard.length && <p>Ouça uma pista para registrar a fala e sua tradução.</p>}
      {heard.map(key=><div key={key}><button lang="yo" onClick={()=>play(key)}>▶　{key}</button><p>{lookup(key).back}</p></div>)}
    </dialog>
  </main></>;
}

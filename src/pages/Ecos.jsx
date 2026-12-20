import {useEffect, useRef, useState} from "react";
import {Link} from "react-router-dom";
import tracks from "../data/ecos.json";
import "../styles/ecos.css";

const video = import.meta.env.VITE_ECOS_VIDEO_URL;
const offer = import.meta.env.VITE_ECOS_OFFER_URL;

export default function Ecos(){
  const sound = useRef(null);
  const [selected,select] = useState(null);
  const [playing,setPlaying] = useState(false);
  const [error,setError] = useState(false);
  const [end,finish] = useState(false);
  useEffect(()=>()=>sound.current?.pause(),[]);
  function listen(track){
    sound.current?.pause();
    if(selected===track && playing){setPlaying(false);return;}
    const audio = new Audio("/audio/aventuras/"+track.file);
    sound.current=audio;
    select(track);
    setError(false);
    setPlaying(true);
    audio.onended=()=>{if(sound.current===audio)setPlaying(false)};
    audio.play().catch(()=>{if(sound.current===audio){setError(true);setPlaying(false)}});
  }
  return <main className="ecos">
    <section>
      <Link to="/aventuras">← Aventuras do Conversante</Link>
      <h1>O Mercado dos Ecos</h1>
      <p>Toque no número do trecho que está lendo. Ouça a voz antes de escolher seu caminho no livro.</p>
      <div className="ecos-keys">{tracks.map(t=>
        <button key={t.id} aria-label={"Faixa "+t.id} aria-pressed={selected===t} onClick={()=>listen(t)}>
          {selected===t && playing?"Ⅱ":"▶"}　{t.id}
        </button>)}</div>
      <div aria-live="polite">{error?<p>Não foi possível tocar a faixa. Tente de novo.</p>:selected &&
        <details key={selected.id}><summary>Conferir a fala {selected.id}</summary><p lang="yo">{selected.word}</p></details>}</div>
      <button className="ecos-end" aria-expanded={end} onClick={()=>{sound.current?.pause();setPlaying(false);finish(!end)}}>Terminei a aventura {end?"−":"+"}</button>
      {end && <aside>
        <h2>Depois do portão</h2>
        <p>Você aprendeu a reconhecer pedidos, saudações e preços em iorubá. Qual voz ficou na memória?</p>
        {video ? <a href={video}>Assistir à apresentação do Conversante →</a> :
          <section className="ecos-note">
            <strong>Conheça o Conversante</strong>
            <p>Você acabou de estudar iorubá dentro de uma história. No Conversante, cada diálogo dá um motivo para escutar de novo. Experimente ouvir uma fala sem ler e depois confira o que entendeu.</p>
            <small>Vídeo de apresentação em breve</small>
          </section>}
        {offer ? <a href={offer}>Ver a oferta para leitores →</a> :
          <p>Em breve, você poderá conhecer a promoção de aulas para leitores e as opções de apoio pelo Apoia.se.</p>}
        <Link to="/aventuras">Ver a estante de aventuras →</Link>
        <Link to="/mercado">Jogar a versão interativa →</Link>
      </aside>}
    </section>
  </main>;
}

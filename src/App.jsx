import { useMemo, useState } from 'react';
import organizations from './data/organizations.json';
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
function score(q, value) {
  const a=norm(q), b=norm(value);
  if (!a) return 1;
  if (a===b) return 100;
  if (b.startsWith(a)) return 80;
  if (b.includes(a)) return 60;
  let i=0; for (const ch of a) { i=b.indexOf(ch,i); if(i<0)return 0; i++; }
  return Math.max(1,35-(b.length-a.length));
}
export default function App() {
  const [query,setQuery]=useState('');
  const [selectedId,setSelectedId]=useState(null);
  const [topic,setTopic]=useState('all');
  const results=useMemo(()=>organizations.map(o=>({...o,rank:Math.max(score(query,o.name),...(o.aliases||[]).map(a=>score(query,a)))})).filter(o=>o.rank>0).sort((a,b)=>b.rank-a.rank||a.name.localeCompare(b.name,'pt-BR')),[query]);
  const selected=organizations.find(o=>o.id===selectedId);
  const topics=[...new Set(organizations.flatMap(o=>o.claims.map(c=>c.topic)))].sort();
  const claims=selected?.claims.filter(c=>topic==='all'||c.topic===topic)||[];
  return <div className="shell">
    <header><a className="brand" href="#inicio"><b>dq</b> de quem compro<span>?</span></a><a href="#metodologia">Como funciona ↗</a></header>
    <main id="inicio">
      <section className="hero"><p className="eyebrow">CONSUMO COM CONTEXTO</p><h1>Seu dinheiro também<br/><em>faz escolhas.</em></h1><p className="intro">Pesquise organizações, conheça registros públicos e consulte as fontes. Informação para decidir com mais contexto, sem atalhos nem vereditos automáticos.</p>
        <label htmlFor="search">O que você quer pesquisar?</label><div className="search"><span>⌕</span><input id="search" type="search" placeholder="Digite o nome de uma empresa ou organização" value={query} onChange={e=>{setQuery(e.target.value);setSelectedId(null)}}/>{query&&<button onClick={()=>{setQuery('');setSelectedId(null)}} aria-label="Limpar pesquisa">×</button>}</div><small>Busca instantânea por nome e nomes alternativos.</small>
      </section>
      <section className="catalog" aria-live="polite"><div className="section-title"><div><p className="eyebrow">EXPLORAR</p><h2>{selected?'Registro consultado':query?'Resultados da pesquisa':'Organizações no acervo'}</h2></div><small>{results.length} {results.length===1?'registro':'registros'}</small></div>
      {selected?<article className="detail"><button className="back" onClick={()=>setSelectedId(null)}>← Voltar aos resultados</button><div className="detail-title"><div className="avatar">{selected.logo&&<img src={selected.logo} alt="" onError={e=>e.currentTarget.remove()}/>}<span>{selected.name[0]}</span></div><div><p className="eyebrow">ORGANIZAÇÃO</p><h3>{selected.name}</h3><small>Acervo histórico em revisão editorial</small></div></div><aside>ⓘ　Os itens abaixo foram migrados de uma base antiga e estão pendentes de revisão. A presença de um link não significa que a alegação foi verificada ou que a fonte sustente integralmente o resumo.</aside><div className="filter"><label htmlFor="topic">Filtrar por assunto</label><select id="topic" value={topic} onChange={e=>setTopic(e.target.value)}><option value="all">Todos os assuntos</option>{topics.map(t=><option key={t}>{t}</option>)}</select></div>
      {claims.length?claims.map(c=><section className="claim" key={c.id}><p className="status">● PENDENTE DE REVISÃO <span>{c.period}</span></p><h4>{c.topic}</h4><p>{c.summary}</p>{c.sources.map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a>)}</section>):<p>Nenhum registro deste assunto.</p>}</article>
      :<div className="grid">{results.map(o=><button className="org" key={o.id} onClick={()=>{setSelectedId(o.id);setTopic('all')}}><span className="avatar">{o.logo&&<img src={o.logo} alt="" loading="lazy" onError={e=>e.currentTarget.remove()}/>}<span>{o.name[0]}</span></span><span><b>{o.name}</b><small>{o.claims.length} {o.claims.length===1?'registro histórico':'registros históricos'}</small></span><i>↗</i></button>)}{!results.length&&<p className="empty">Não encontramos esse nome. Tente uma variação ou confira a grafia.</p>}</div>}</section>
      <section className="method" id="metodologia"><p className="eyebrow">01 / METODOLOGIA</p><div><h2>Fonte não é sentença.</h2><p>Este projeto organiza referências públicas para facilitar a pesquisa. Uma reportagem é um ponto de partida, não uma conclusão automática. Cada registro precisa de contexto, data, atribuição correta e revisão antes de receber qualquer classificação.</p><a href="https://github.com/danimesq/dequemcompro.com.br" target="_blank" rel="noreferrer">Consulte o código e proponha correções ↗</a></div></section>
    </main>
    <footer><div><b>de quem compro?</b><small>Informação pública. Contexto importa.</small></div><p>Parte do projeto <a href="https://partidovelho.github.io/">Partido Velho</a>.</p><small className="credit">Feito com cuidado por Plasma Clara Nexus GPT6-infused.</small></footer>
  </div>;
}

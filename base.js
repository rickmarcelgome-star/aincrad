export const [D, TAM] = await Promise.all(['dados/jogo.json', 'arte/bichos/tamanhos.json'].map(async u => (await fetch(u)).json()));
export const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const nu = n => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
export const pc = c => { const p = c * 100; return (p < 1 ? p.toFixed(p < .1 ? 2 : 1) : nu(Math.round(p * 10) / 10)).toString().replace('.', ',').replace(/,0$/, '') + '%'; };
export const tempo = s => s >= 3600 ? nu(s / 3600) + ' h' : s >= 60 ? nu(Math.round(s / 6) / 10) + ' min' : nu(s) + ' s';
const mapaDe = l => new Map(l.map(x => [x.id, x]));
export const I = mapaDe(D.itens), B = mapaDe(D.bichos), S = mapaDe(D.skills), P = mapaDe(D.profissoes), N = mapaDe(D.gente), R = mapaDe(D.regioes), Q = mapaDe(D.buscas), E = mapaDe(D.estilos), Rec = mapaDe(D.receitas), Cj = mapaDe(D.conjuntos);
export const nItem = i => I.get(i)?.nome || ({ peixe: 'Peixe (qualquer um)' })[i] || i, nNpc = i => N.get(i)?.nome || i;
export function ico(g, id, c = '') { const f = D.icones[g], p = f?.i[id]; return p ? `<i class="ico ${c}" style="--f:url(arte/icones/${f.f});--x:${p[0]};--y:${p[1]};--w:${f.w};--h:${f.h}"></i>` : ''; }
export const chip = (rota, nome, ic = '', extra = '') => `<a class="chip" href="#/${rota}">${ic}<span>${h(nome)}${extra ? ` <small>${extra}</small>` : ''}</span></a>`;
export const cItem = (i, extra) => I.has(i) ? chip('itens/' + i, nItem(i), ico('itens', i), extra) : `<span class="chip">${h(nItem(i))}${extra ? ` <small>${extra}</small>` : ''}</span>`;
export const cBicho = (i, extra) => chip('bichos/' + i, B.get(i)?.nome || i, '', extra), cReg = (i, extra) => chip('mapa/' + i, R.get(i)?.nome || i, '', extra);
export const cNpc = (i, extra) => chip('moradores/' + i, nNpc(i), '', extra);
export const chips = a => `<div class="chips">${a.join('')}</div>`;
export const foto = (n, leg = '', alt = '') => `<figure><img loading="lazy" src="arte/fotos/${n}-p.webp" data-grande="arte/fotos/${n}.webp" alt="${h(alt || leg)}" width="720" height="405" tabindex="0" role="button">${leg ? `<figcaption>${h(leg)}</figcaption>` : ''}</figure>`;
export const selo = (t, txt) => `<span class="selo ${t}">${h(txt || ({ pronto: 'pronto', amostra: 'em amostra', falta: 'ainda não existe', espera: 'em obras', robo: 'medido em testes' })[t])}</span>`;
export const segredo = (t, c) => `<details class="segredo"><summary>${h(t)}</summary><div>${c}</div></details>`;
export const premio = p => { if (!p) return ''; const o = []; if (p.lumes) o.push(`<span class="chip">${nu(p.lumes)} lumes</span>`); if (p.lumesPorNivel) o.push(`<span class="chip">${p.lumesPorNivel} lumes × o seu nível</span>`); if (p.xpPct) o.push(`<span class="chip">experiência: ${p.xpPct}% de um nível</span>`); for (const i of p.itens || []) o.push(cItem(i.item, i.qtd > 1 ? '× ' + i.qtd : i.raridade === 'rara' ? 'Rara' : '')); if (p.receita) { const r = Rec.get(p.receita); o.push(chip('receitas/' + p.receita, 'Receita: ' + nItem(r?.sai.item))); } if (p.armaDoTipo) o.push('<span class="chip">Uma arma Rara do seu estilo</span>'); if (p.titulo) o.push('<span class="chip">Um título</span>'); return chips(o); };

export const bloco = (pag, id, titulo, html) => `<section class="bloco" id="${pag}-${id}"><h2>${h(titulo)}</h2>${html}</section>`;

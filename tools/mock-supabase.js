// Supabase de mentira para capturar as telas do app.forlabs: responde às consultas do app
// (PostgREST, RPC, auth e storage) com uma empresa, pessoas, produtos e números fictícios.
const EMP = 'emp-demo';
const UID = 'user-ana';
const hoje = new Date('2026-11-28T12:00:00-03:00');
const dia = (d, h = 10, m = 0) => { const x = new Date(hoje); x.setDate(x.getDate() + d); x.setHours(h, m, 0, 0); return x.toISOString(); };
const iso = (d) => dia(d).slice(0, 10);

const empresas = [{ id: EMP, nome: 'Laboratório Demonstração', cnpj: '12.345.678/0001-90', cidade: 'Ribeirão Preto', estado: 'SP', endereco: 'Av. das Indústrias, 1200', telefone: '(16) 3333-0000', email: 'qualidade@demo.com.br', logo_url: null, cancelada_em: null, excluir_em: null, created_at: dia(-300) }];
const perfis = [
  { id: UID, nome: 'Ana Ribeiro', username: 'ana', cargo: 'Admin', empresa_id: EMP, email: 'ana@demo.com.br', avatar_url: null, tema_preferido: 'claro', status: 'Ativo', empresas: { nome: 'Laboratório Demonstração', cancelada_em: null, excluir_em: null } },
  { id: 'u2', nome: 'Carla Mendes', username: 'carla', cargo: 'Analista', empresa_id: EMP, status: 'Ativo' },
  { id: 'u3', nome: 'Bruno Carvalho', username: 'bruno', cargo: 'Analista', empresa_id: EMP, status: 'Ativo' },
];
const tipos_campos = [
  { id: 1, tipo: 'RESINAS', empresa_id: EMP, campos_json: ['Viscosidade (KU)', 'Sólidos (%)', 'pH', 'Densidade (g/cm³)'] },
  { id: 2, tipo: 'LÁTEX', empresa_id: EMP, campos_json: ['Cobertura (%)', 'Brilho (UB)', 'Viscosidade (KU)'] },
  { id: 3, tipo: 'ADITIVOS', empresa_id: EMP, campos_json: ['Densidade (g/cm³)', 'pH', 'Aparência'] },
  { id: 4, tipo: 'PIGMENTOS', empresa_id: EMP, campos_json: [] },
];
const R = (v, s, p, d) => ({ 'Viscosidade (KU)': v, 'Sólidos (%)': s, 'pH': p, 'Densidade (g/cm³)': d });
const T = (cod, produto, fab, lote, cat, dd, dados, validade, autor = 'Ana Ribeiro') => ({
  id: 't' + cod, codigo_visual: cod, produto, fabricante: fab, lote, categoria: cat, data_teste: iso(dd), data_fabricacao: iso(dd - 2),
  validade: validade == null ? iso(dd + 365) : iso(validade), dados_tecnicos: dados, empresa_id: EMP, criado_por: autor, alterado_por: autor,
  created_at: dia(dd, 9, 23), updated_at: dia(dd, 15, 10), observacoes: 'Amostra dentro da especificação do fornecedor.',
});
const testes = [
  T(142, 'Resina Acrílica Estirenada', 'Polimer Química', 'RA-2610', 'RESINAS', 0, R('86', '45,2', '8,4', '1,04'), 5),
  T(141, 'Látex PVA Premium', 'Vinilsul', 'LX-0931', 'LÁTEX', -1, { 'Cobertura (%)': '97,8', 'Brilho (UB)': '6', 'Viscosidade (KU)': '102' }, 12, 'Bruno Carvalho'),
  T(140, 'Espessante Celulósico', 'Aditiva', 'AD-4410', 'ADITIVOS', -2, {}, 120, 'Carla Mendes'),
  T(139, 'Resina Alquídica Média', 'Polimer Química', 'AL-7781', 'RESINAS', -3, R('91', '50,1', '7,2', '0,98'), 21),
  T(138, 'Látex Acrílico Fosco', 'Vinilsul', 'LX-0927', 'LÁTEX', -5, {}, 200, 'Bruno Carvalho'),
  T(137, 'Base Sintética B2', 'Tintas Paulista', 'BS-2204', 'RESINAS', -6, R('90', '48,1', '7,8', '1,01'), 27),
  T(136, 'Resina Acrílica Pura', 'Polimer Química', 'RA-2598', 'RESINAS', -8, {}, 300),
  T(135, 'Dispersante Aniônico', 'Aditiva', 'AD-4402', 'ADITIVOS', -10, { 'Densidade (g/cm³)': '1,12', 'pH': '7,9', 'Aparência': 'Líquido límpido' }, 160, 'Carla Mendes'),
  T(133, 'Emulsão Vinílica', 'Vinilsul', 'EV-1187', 'RESINAS', -12, R('78', '55,0', '5,1', '1,08'), 180),
  T(131, 'Resina Acrílica Estirenada', 'Polimer Química', 'RA-2577', 'RESINAS', -16, R('85', '44,9', '8,3', '1,04'), 200),
];
const P = (cod, prod, lote, base, res, dd, autor, comp) => ({
  id: 'p' + cod, codigo_visual: cod, tipo_teste: 'Avaliação de lote', base_tinta: base, data_analise: iso(dd),
  produto_padrao: prod, fabricante_padrao: 'Mineração Sul', lote_padrao: 'PADRÃO-2026', produto_teste: prod, fabricante_teste: 'Mineração Sul', lote_teste: lote,
  sol_padrao_dl: '0,00', sol_padrao_da: '0,00', sol_padrao_db: '0,00', sol_padrao_de: '0,00', sol_padrao_forca: '100',
  sol_teste_dl: comp[0], sol_teste_da: comp[1], sol_teste_db: comp[2], sol_teste_de: comp[3], sol_teste_forca: comp[4],
  comp_dl: comp[0], comp_da: comp[1], comp_db: comp[2], comp_de: comp[3], comp_forca: comp[4],
  resultado_final: res, observacoes: res === 'Aprovado' ? 'Cor dentro da tolerância de ΔE* 1,0.' : '', empresa_id: EMP, criado_por: autor, alterado_por: autor,
  created_at: dia(dd, 10, 2), updated_at: dia(dd, 11, 40),
});
const analises_pigmentos = [
  P(58, 'Dióxido de Titânio R-902', 'LT-881', 'Tinta Acrílica Branca', 'Aprovado', 0, 'Carla Mendes', ['0,12', '-0,05', '0,41', '0,45', '99,1']),
  P(57, 'Óxido de Ferro Vermelho 130', 'LT-877', 'Esmalte Sintético', '', -1, 'Carla Mendes', ['', '', '', '', '']),
  P(56, 'Azul Ftalocianina 15:3', 'LT-872', 'Tinta Acrílica', 'Ajuste Necessário', -4, 'Bruno Carvalho', ['-0,62', '0,31', '-0,88', '1,12', '96,4']),
  P(55, 'Amarelo Óxido 920', 'LT-869', 'Látex PVA', 'Aprovado', -7, 'Carla Mendes', ['0,08', '0,10', '0,22', '0,26', '100,4']),
  P(54, 'Negro de Fumo 300', 'LT-861', 'Esmalte Sintético', 'Aprovado', -11, 'Bruno Carvalho', ['-0,15', '0,02', '0,05', '0,16', '101,2']),
  P(53, 'Verde Ftalocianina 7', 'LT-855', 'Tinta Acrílica', 'Reprovado', -15, 'Carla Mendes', ['1,40', '-1,22', '0,60', '1,95', '92,7']),
];
// Histórico para o painel ter volume
let semente = 7;
const sorteio = (n) => { semente = (semente * 9301 + 49297) % 233280; return Math.floor((semente / 233280) * n); };
const HIST_T = [
  ['Resina Acrílica Estirenada', 'Polimer Química', 'RA', 'RESINAS', () => R(String(84 + sorteio(5)), '4' + (4 + sorteio(2)) + ',' + sorteio(10), '8,' + (2 + sorteio(3)), '1,0' + (3 + sorteio(2)))],
  ['Resina Alquídica Média', 'Polimer Química', 'AL', 'RESINAS', () => R(String(89 + sorteio(4)), '50,' + sorteio(10), '7,' + (1 + sorteio(3)), '0,9' + (7 + sorteio(3)))],
  ['Látex PVA Premium', 'Vinilsul', 'LX', 'LÁTEX', () => ({ 'Cobertura (%)': '97,' + sorteio(10), 'Brilho (UB)': String(5 + sorteio(3)), 'Viscosidade (KU)': String(98 + sorteio(8)) })],
  ['Látex Acrílico Fosco', 'Vinilsul', 'LX', 'LÁTEX', () => ({ 'Cobertura (%)': '96,' + sorteio(10), 'Brilho (UB)': String(3 + sorteio(3)), 'Viscosidade (KU)': String(100 + sorteio(8)) })],
  ['Dispersante Aniônico', 'Aditiva', 'AD', 'ADITIVOS', () => ({ 'Densidade (g/cm³)': '1,1' + sorteio(4), 'pH': '7,' + (7 + sorteio(3)), 'Aparência': 'Líquido límpido' })],
  ['Emulsão Vinílica', 'Vinilsul', 'EV', 'RESINAS', () => R(String(76 + sorteio(5)), '55,' + sorteio(10), '5,' + sorteio(3), '1,08')],
];
const HIST_P = [['Dióxido de Titânio R-902', 'Tinta Acrílica Branca'], ['Óxido de Ferro Vermelho 130', 'Esmalte Sintético'], ['Azul Ftalocianina 15:3', 'Tinta Acrílica'], ['Amarelo Óxido 920', 'Látex PVA'], ['Negro de Fumo 300', 'Esmalte Sintético']];
// Dias úteis dos últimos dois meses: 2 a 4 testes e 0 a 2 análises por dia, além dos registros acima
for (let dd = -62; dd <= 0; dd++) {
  const sem = new Date(dia(dd)).getDay();
  if (sem === 0 || sem === 6) continue;
  const nT = 2 + sorteio(3) - testes.filter((t) => t.data_teste === iso(dd)).length;
  for (let k = 0; k < nT; k++) {
    const [prod, fab, pre, cat, dados] = HIST_T[sorteio(HIST_T.length)];
    const t = T(0, prod, fab, `${pre}-${1500 + sorteio(900)}`, cat, dd, dados(), dd + 365, ['Ana Ribeiro', 'Bruno Carvalho', 'Carla Mendes'][sorteio(3)]);
    t.id = 'ht' + testes.length; t.created_at = dia(dd, 7, 5 + k * 15); testes.push(t);
  }
  const nP = sorteio(3) - analises_pigmentos.filter((a) => a.data_analise === iso(dd)).length;
  for (let k = 0; k < nP; k++) {
    const [prod, base] = HIST_P[sorteio(HIST_P.length)];
    const r = sorteio(10);
    const a = P(0, prod, 'LT-' + (600 + sorteio(250)), base, r < 7 ? 'Aprovado' : r < 9 ? 'Ajuste Necessário' : 'Reprovado', dd, ['Carla Mendes', 'Bruno Carvalho'][sorteio(2)], ['0,1' + sorteio(9), '-0,0' + sorteio(9), '0,' + sorteio(5) + '0', '0,' + (2 + sorteio(6)) + '0', '99,' + sorteio(9)]);
    a.id = 'hp' + analises_pigmentos.length; a.created_at = dia(dd, 8, 5 + k * 20); analises_pigmentos.push(a);
  }
}
// Códigos em ordem de cadastro, como no sistema; os mais recentes (T-00142 e P-00058) são os das fichas mostradas no site
const numerar = (lista, ultimo) => { lista.sort((a, b) => (a.created_at < b.created_at ? 1 : -1)); lista.forEach((x, i) => { x.codigo_visual = ultimo - i; }); };
numerar(testes, 142); numerar(analises_pigmentos, 58);

const manuais_globais = [
  { id: 'm1', nome_arquivo: 'FISPQ - Resina Acrílica Estirenada.pdf', url_arquivo: 'm1.pdf', empresa_id: EMP, created_at: dia(-60) },
  { id: 'm2', nome_arquivo: 'Procedimento - Medição de Viscosidade KU.pdf', url_arquivo: 'm2.pdf', empresa_id: EMP, created_at: dia(-50) },
  { id: 'm3', nome_arquivo: 'FISPQ - Dióxido de Titânio R-902.pdf', url_arquivo: 'm3.pdf', empresa_id: EMP, created_at: dia(-40) },
  { id: 'm4', nome_arquivo: 'Procedimento - Leitura no Espectrofotômetro.pdf', url_arquivo: 'm4.pdf', empresa_id: EMP, created_at: dia(-30) },
];
const relacionamento_manuais_tipos = [
  { id: 1, manual_id: 'm1', tipo: 'RESINAS', empresa_id: EMP }, { id: 2, manual_id: 'm2', tipo: 'RESINAS', empresa_id: EMP },
  { id: 3, manual_id: 'm3', tipo: 'PIGMENTOS', empresa_id: EMP }, { id: 4, manual_id: 'm4', tipo: 'PIGMENTOS', empresa_id: EMP },
];
const A = (id, nome, tid, pid, dd) => ({ id, nome_arquivo: nome, url_storage: EMP + '/' + id, teste_id: tid, analise_id: pid, pigmento_id: pid, empresa_id: EMP, created_at: dia(dd, 9, 35) });
const arquivos_laudos = [
  A('a1', 'Laudo T-00142 Resina Acrílica.pdf', 't142', null, 0), A('a2', 'Foto aplicação Leneta.jpg', 't142', null, 0),
  A('a3', 'Curva de viscosidade.xlsx', 't142', null, -1), A('a4', 'Certificado fornecedor RA-2610.pdf', 't142', null, -2),
  A('a5', 'Foto amostra LT-881.jpg', null, 'p58', 0), A('a6', 'Laudo P-00058 Dióxido de Titânio.pdf', null, 'p58', 0),
  A('a7', 'Certificado Mineração Sul LT-881.pdf', null, 'p58', -1),
];
const L = (id, username, acao, dd, h, m) => ({ id, username, acao, empresa_id: EMP, created_at: dia(dd, h, m) });
const log_atividades = [
  L(1, 'Ana Ribeiro', 'Criou novo teste: Resina Acrílica Estirenada (Lote: RA-2610)', 0, 9, 23),
  L(2, 'Carla Mendes', 'Aprovou a análise: Dióxido de Titânio R-902 (Lote: LT-881)', 0, 10, 2),
  L(3, 'Bruno Carvalho', 'Emitiu o laudo em PDF do teste T-00141', 0, 10, 14),
  L(4, 'Ana Ribeiro', 'Anexou Foto aplicação Leneta.jpg', 0, 9, 35),
];
const logs_testes = [
  { id: 1, teste_id: 't142', usuario: 'Ana Ribeiro', username: 'Ana Ribeiro', acao: 'Criou o teste', created_at: dia(0, 9, 23) },
  { id: 2, teste_id: 't142', usuario: 'Ana Ribeiro', username: 'Ana Ribeiro', acao: 'Registrou os parâmetros', created_at: dia(0, 15, 10) },
];
const logs_analises_pigmentos = [
  { id: 1, analise_id: 'p58', usuario: 'Carla Mendes', username: 'Carla Mendes', acao: 'Criou a análise', created_at: dia(0, 10, 2) },
];
const DB = { empresas, perfis, tipos_campos, testes, analises_pigmentos, manuais_globais, relacionamento_manuais_tipos, arquivos_laudos, log_atividades, logs_testes, logs_analises_pigmentos, tickets_suporte: [] };

function cmp(a, b) { if (a == null) return b == null ? 0 : -1; if (b == null) return 1; return a < b ? -1 : a > b ? 1 : 0; }
function test(row, col, op, val) {
  let v = row[col];
  const neg = op.startsWith('not.'); if (neg) { const [o, ...r] = op.slice(4).split('.'); return !test(row, col, o, r.join('.')); }
  if (val === undefined) { const i = op.indexOf('.'); val = op.slice(i + 1); op = op.slice(0, i); }
  switch (op) {
    case 'eq': if (val === '{}') return v && typeof v === 'object' && !Object.keys(v).length; if (val === '""') return v === ''; return String(v) === val;
    case 'neq': return String(v) !== val;
    case 'gte': return v != null && String(v) >= val; case 'lte': return v != null && String(v).slice(0, val.length) <= val;
    case 'gt': return v != null && String(v) > val; case 'lt': return v != null && String(v) < val;
    case 'is': return val === 'null' ? v == null : String(v) === val;
    case 'ilike': case 'like': { const re = new RegExp('^' + val.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/[%*]/g, '.*') + '$', 'i'); return re.test(String(v ?? '')); }
    case 'in': return val.replace(/^\(|\)$/g, '').split(',').map(s => s.replace(/"/g, '')).includes(String(v));
    default: return true;
  }
}
function splitTop(s) { const out = []; let d = 0, cur = ''; for (const c of s) { if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { out.push(cur); cur = ''; } else cur += c; } if (cur) out.push(cur); return out; }
function orTest(row, expr) { return splitTop(expr.replace(/^\(|\)$/g, '')).some(p => { const [col, ...rest] = p.split('.'); return test(row, col, rest.join('.')); }); }

async function handle(route) {
  const req = route.request(); const url = new URL(req.url()); const method = req.method();
  const json = (body, status = 200, headers = {}) => route.fulfill({ status, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': 'content-range', ...headers }, body: body === undefined ? '' : JSON.stringify(body) });
  if (method === 'OPTIONS') return json(undefined, 200, { 'access-control-allow-methods': '*' });
  if (url.pathname.startsWith('/auth/v1/user')) return json({ id: UID, email: 'ana@demo.com.br', aud: 'authenticated', role: 'authenticated' });
  if (url.pathname.startsWith('/auth/v1/')) return json({});
  if (url.pathname.startsWith('/storage/v1/')) {
    if (url.pathname.includes('/sign')) { const body = req.postDataJSON?.() || {}; if (body.paths) return json(body.paths.map(p => ({ path: p, signedURL: '/x', error: null }))); return json({ signedURL: '/storage/v1/x' }); }
    return route.fulfill({ status: 404, body: '' });
  }
  if (url.pathname === '/rest/v1/rpc/dashboard_metricas') return json({ mes: 134, totalLastMes: 118, ano: 1250, grafico: [86, 92, 101, 97, 110, 105, 121, 116, 128, 124, 134, 0] });
  if (url.pathname.startsWith('/rest/v1/rpc/')) return json(null);
  const table = url.pathname.replace('/rest/v1/', '');
  if (method !== 'GET' && method !== 'HEAD') return json(method === 'DELETE' ? [] : [], 201);
  let rows = (DB[table] || []).slice();
  let order = null, limit = null, offset = 0;
  for (const [k, v] of url.searchParams) {
    if (k === 'select' || k === 'columns') continue;
    if (k === 'order') { order = v; continue; } if (k === 'limit') { limit = +v; continue; } if (k === 'offset') { offset = +v; continue; }
    if (k === 'or') { rows = rows.filter(r => orTest(r, v)); continue; }
    if (k === 'and') continue;
    rows = rows.filter(r => test(r, k, v));
  }
  if (order) { const parts = order.split(',').map(o => o.split('.')); rows.sort((a, b) => { for (const [c, dir] of parts) { const x = cmp(a[c], b[c]); if (x) return dir === 'desc' ? -x : x; } return 0; }); }
  const total = rows.length; rows = rows.slice(offset, limit != null ? offset + limit : undefined);
  const headers = { 'content-range': `${offset}-${offset + rows.length - 1}/${total}` };
  if (method === 'HEAD') return json(undefined, 200, headers);
  if ((req.headers()['accept'] || '').includes('vnd.pgrst.object')) return rows[0] ? json(rows[0], 200, headers) : json({ code: 'PGRST116', message: 'no rows' }, 406);
  return json(rows, 200, headers);
}

function fakeJwt() { const b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url'); return b({ alg: 'HS256', typ: 'JWT' }) + '.' + b({ sub: UID, exp: 4102444800, role: 'authenticated', aud: 'authenticated', email: 'ana@demo.com.br' }) + '.sig'; }
const session = { access_token: fakeJwt(), refresh_token: 'r', token_type: 'bearer', expires_in: 3600 * 24 * 365 * 30, expires_at: 4102444800, user: { id: UID, email: 'ana@demo.com.br', aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: {} } };
module.exports = { handle, session, hoje };

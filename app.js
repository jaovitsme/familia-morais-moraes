(() => {
  'use strict';

  const DEFAULT_API_URL = 'https://script.google.com/macros/s/AKfycbzzimOFrU3gewHHedX4-lek68FyeQ9GuN9gBxA7gf8nT3CaEpbJuKG9YV54JVpy2VA/exec';

  const STORAGE_KEYS = {
    DATA: 'morais_moraes_site_members_v2',
    REF: 'morais_moraes_site_ref_v2',
    API: 'morais_moraes_site_api_v2',
    CSV: 'morais_moraes_site_csv_v2',
    LOG: 'morais_moraes_site_log_v2'
  };

  const CHAPTER_STORIES = {
    0: {
      kicker: 'Capítulo 1 &bull; Século XVII (1646 a 1680)',
      title: 'Ancestral 0: As raízes em Portugal e no Brasil colonial',
      story:
        'A história conhecida começa em <strong>1646</strong>, em Portugal, com <strong>Gonçalo Ribeiro</strong> e <strong>Ana Francisca de Souza</strong>. Na mesma época, no <strong>Porto</strong>, viviam <strong>João Vieira Passos (1660)</strong> e <strong>Joana Pereira (1670)</strong>, origem do sobrenome Vieira Passos. Do outro lado do Atlântico, no Nordeste colonial, já atuavam os troncos <strong>Muniz do Valle / Bezerra de Mello</strong> e <strong>Félix de Sousa</strong>.'
    },
    1: {
      kicker: 'Capítulo 2 &bull; Final do séc. XVII e início do XVIII (1667 a 1710)',
      title: 'A travessia portuguesa para o "Siará Grande"',
      story:
        'Nascido no Porto em 1692, o <strong>Tenente-Coronel João Vieira Passos</strong> atravessou o oceano e se estabeleceu no Ceará colonial (faleceu em 24/11/1745 no Sítio Tapera, em Acaraú, sepultado em Sobral). Em paralelo, os ramos <strong>Álvares Ribeiro</strong>, <strong>Bezerra do Valle</strong> e <strong>Souza de Oliveira</strong> se consolidavam entre Portugal, Pernambuco e Ceará.'
    },
    2: {
      kicker: 'Capítulo 3 &bull; Século XVIII (1710 a 1730)',
      title: 'A consolidação das famílias no sertão nordestino',
      story:
        'Filho do patriarca português, <strong>Antônio Vieira Passos (1728)</strong> forma lar com <strong>Ana Maria Pereira</strong>. Na mesma geração prosperam os troncos do <strong>Cel. Manoel Gonçalves de Souza</strong>, do <strong>Tenente José Nunes de Abreu</strong> e do <strong>Tenente Theodozio Bezerra de Mello</strong>, todos muito documentados em registros coloniais.'
    },
    3: {
      kicker: 'Capítulo 4 &bull; Meados do séc. XVIII (1738 a 1755)',
      title: 'O encontro dos Vieira Passos com os Gonçalves de Souza e Nunes de Abreu',
      story:
        'As linhas começam a se aproximar: <strong>João Vieira Passos (1749–1837)</strong> casa-se com <strong>Josefa Gonçalves de Souza</strong>, enquanto <strong>Francisco Nunes de Abreu (1738–1801)</strong> une-se a <strong>Francisca de Resende Bezerra</strong>.'
    },
    4: {
      kicker: 'Capítulo 5 &bull; Final do séc. XVIII (1770 a 1786)',
      title: 'A grande fusão das linhagens coloniais',
      story:
        'O casamento de <strong>Antonio Nunes de Abreu (1770–1803)</strong> com <strong>Ana Francisca Vieira da Rocha (1786)</strong> reúne em um só tronco todos os ramos vindos de Portugal, Pernambuco e Acaraú. No mesmo período viviam <strong>Victo Gomes de Oliveira</strong> e <strong>Paulina Carneiro Lima</strong>.'
    },
    5: {
      kicker: 'Capítulo 6 &bull; Início do século XIX (c. 1802)',
      title: 'Rumo à Serra da Ibiapaba',
      story:
        'Filho de Antonio e Ana Francisca, <strong>João Vieira Passos (1802)</strong> resgata o nome tradicional da linhagem e casa-se com <strong>Benedicta Vieira de Souza</strong>. Na mesma geração surgem <strong>Ignacio Gomes de Oliveira</strong> com <strong>Senhorinha Maria da Silva</strong> e, pelo futuro lado da avó Terezinha, <strong>José Vieira Passos</strong> e <strong>Maria Cassiana de Jesus</strong>.'
    },
    6: {
      kicker: 'Capítulo 7 &bull; Século XIX (1841 a 1900)',
      title: 'Raízes firmadas em Viçosa do Ceará',
      story:
        'Em Viçosa do Ceará, <strong>Joaquim Vieira Passos (1845)</strong> e <strong>Josefa Gomes de Oliveira (1841)</strong> formam um grande núcleo familiar (no Inventário de 1900 de Ignácio Gomes de Oliveira constam 12 filhos de Josefa nascidos entre 1864 e 1877). Na mesma geração vive o casal que trouxe o sobrenome <strong>Morais / Moraes</strong> à família: <strong>João Vieira de Moraes</strong> e <strong>Raimunda Francisca da Silva (c. 1856)</strong>, além de <strong>Manoel Vieira Passos (1900–1976)</strong> com <strong>Maria Alves Vieira</strong> e <strong>Raimundo Martins de Carvalho</strong> com <strong>Maria Antonia da Conceição</strong>.'
    },
    7: {
      kicker: 'Capítulo 8 &bull; Virada do século XX (1879 a 1950)',
      title: 'Juá dos Vieiras: o coração da família Morais / Moraes',
      story:
        'O agricultor <strong>Raimundo Domingues de Sousa (21/02/1879 – 29/06/1950)</strong> casa-se com <strong>Maria Raimunda de Moraes</strong> em <strong>Juá dos Vieiras</strong> (unindo os Vieira Passos aos Moraes de João Vieira de Moraes). No outro lado paterno, <strong>João Raimundo de Carvalho</strong> e <strong>Vitória Alves Vieira</strong> formam o lar onde nasceria a avó <strong>Terezinha</strong>.'
    },
    8: {
      kicker: 'Capítulo 9 &bull; Século XX (1908 a 2011)',
      title: 'Oito irmãos, duas grafias no cartório e o elo entre pai e mãe',
      story:
        'Entre 1908 e 1946 nascem os oito filhos de Raimundo e Maria Raimunda: cinco registrados como <strong>Morais</strong> e três como <strong>Moraes</strong>. Aqui nasce o grande laço que une os dois lados da árvore: <strong>Isaías Raimundo de Morais (1924–2011)</strong> (casado primeiro com <strong>Hilda Francisca de Oliveira</strong> e depois com <strong>Terezinha Vieira de Carvalho</strong>), sua irmã <strong>Ana Maria de Morais (1908–1967)</strong> (casada com <strong>Paulino Muniz de Oliveira</strong>) e seu irmão <strong>Manoel Raimundo de Moraes (1911–1988)</strong> (casado com <strong>Maria Araújo</strong>, na Lagoa dos Matias).'
    },
    9: {
      kicker: 'Capítulo 10 &bull; Século XX (1928 a 2009)',
      title: 'As grandes famílias de Isaías, Ana Maria e Manoel Raimundo',
      story:
        'O avô <strong>Isaías</strong> teve <strong>15 filhos</strong>: seis do 1º casamento com <strong>Hilda</strong> (<em>Maria José, Maria Alice, José Maria, Terezinha, Francisco das Chagas e Raimundo Oliveira</em>) e nove do 2º casamento com <strong>Terezinha</strong> (<em>João Morais, Antônia — autora do desenho original —, Valdemir, Margarida, Maria, José, Raimundo Nonato/Carvalho, Rosa e Luciano</em>). Os ramos voltam a se encontrar quando <strong>Maria Alice</strong> se casa com o primo-irmão <strong>José Araújo de Moraes ("Tio Zeca Moraes")</strong>, filho de Manoel Raimundo, e quando <strong>Maria Vieira da Silva</strong> (filha de Ana Maria e Paulino) forma lar com <strong>Constantino Cardoso Silva</strong>.'
    },
    10: {
      kicker: 'Capítulo 11 &bull; Final do século XX (1981)',
      title: 'A linha materna que fecha o círculo',
      story:
        'Filha de Maria Vieira da Silva e Constantino Cardoso Silva, <strong>Osmarina Vieira da Silva Moraes (1981)</strong> casa-se com <strong>Raimundo Carvalho de Moraes (1977)</strong>, reunindo novamente sob o mesmo teto os dois ramos que haviam saído de Juá dos Vieiras nos irmãos Isaías e Ana Maria.'
    },
    11: {
      kicker: 'Capítulo 12 &bull; Século XXI (2002 em diante)',
      title: 'Geração atual: João Vítor e Heloise',
      story:
        'Em <strong>03/02/2002</strong> nasce <strong>João Vítor da Silva Moraes</strong> em Viçosa do Ceará, seguido por sua irmã <strong>Heloise da Silva Moraes (2010)</strong>. Neles convergem mais de três séculos de história entre Portugal, Pernambuco, Piauí, Acaraú, Sobral e a Serra da Ibiapaba.'
    }
  };

  let officialSeed = [];
  let members = [];
  let referenceId = null;
  let apiUrl = '';
  let csvUrl = '';
  let currentView = 'story';
  let zoomFactor = 1;
  let editingId = null;
  let isCreating = false;
  let pendingPhotoData = null;
  let sessionLog = [];

  const $ = (id) => document.getElementById(id);

  function normalizeStr(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(s) {
    const clean = normalizeStr(s).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    return clean || 'familiar_' + Date.now();
  }

  function initials(name) {
    const parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function cleanSheetDate(val) {
    const s = String(val || '').trim();
    const m = s.match(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})\s+(\d{4})\b/i);
    if (!m) return s;
    const months = { jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06', jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12' };
    const mm = months[m[1].toLowerCase()] || '01';
    const dd = m[2].padStart(2, '0');
    return `${dd}/${mm}/${m[3]}`;
  }

  function extractYear(dateStr) {
    const m = String(dateStr || '').match(/(\d{4})/);
    return m ? parseInt(m[1], 10) : 9999;
  }

  function showToast(msg, isError = false) {
    const box = $('toast-container');
    const el = document.createElement('div');
    el.className = 'toast' + (isError ? ' error' : '');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function addLog(action, personName, details = '') {
    const ref = members.find((m) => m.id === referenceId);
    const entry = {
      at: new Date().toLocaleString('pt-BR'),
      by: ref ? ref.name : 'Visitante',
      action,
      personName,
      details
    };
    sessionLog.unshift(entry);
    sessionLog = sessionLog.slice(0, 60);
    try {
      localStorage.setItem(STORAGE_KEYS.LOG, JSON.stringify(sessionLog));
    } catch (_) {}
  }

  function getSpouseIds(m) {
    const set = new Set();
    if (m.spouseId) set.add(m.spouseId);
    if (Array.isArray(m.spouseIds)) {
      m.spouseIds.forEach((id) => { if (id) set.add(id); });
    }
    members.forEach((other) => {
      if (other.id === m.id) return;
      if (other.spouseId === m.id || (Array.isArray(other.spouseIds) && other.spouseIds.includes(m.id))) {
        set.add(other.id);
      }
    });
    return Array.from(set).filter((id) => members.some((x) => x.id === id));
  }

  function detectSpelling(m) {
    if (m.spelling && m.spelling !== 'auto') return m.spelling;
    const n = normalizeStr(m.name);
    const hasI = /\bmorais\b/.test(n);
    const hasE = /\bmoraes\b/.test(n);
    if (hasI && hasE) return 'Ambos';
    if (hasI) return 'Morais';
    if (hasE) return 'Moraes';
    return 'Outro';
  }

  function recomputeGenerationsAndDivergences() {
    const byId = new Map(members.map((m) => [m.id, m]));
    const depthMemo = new Map();

    function maxDepth(id, visiting = new Set()) {
      if (depthMemo.has(id)) return depthMemo.get(id);
      if (visiting.has(id)) return 0;
      visiting.add(id);
      const m = byId.get(id);
      if (!m) return 0;
      let d = 0;
      if (m.fatherId && byId.has(m.fatherId)) d = Math.max(d, maxDepth(m.fatherId, visiting) + 1);
      if (m.motherId && byId.has(m.motherId)) d = Math.max(d, maxDepth(m.motherId, visiting) + 1);
      visiting.delete(id);
      depthMemo.set(id, d);
      return d;
    }

    members.forEach((m) => maxDepth(m.id));

    const gen = new Map();
    if (byId.has('raimundo_domingos')) {
      gen.set('raimundo_domingos', depthMemo.get('raimundo_domingos'));
    } else if (members.length > 0) {
      let deepest = members[0];
      members.forEach((m) => {
        if ((depthMemo.get(m.id) || 0) > (depthMemo.get(deepest.id) || 0)) deepest = m;
      });
      gen.set(deepest.id, depthMemo.get(deepest.id) || 0);
    }

    for (let pass = 0; pass < 45; pass++) {
      let changed = false;
      for (const m of members) {
        let pMax = -1;
        if (m.fatherId && gen.has(m.fatherId)) pMax = Math.max(pMax, gen.get(m.fatherId));
        if (m.motherId && gen.has(m.motherId)) pMax = Math.max(pMax, gen.get(m.motherId));
        if (pMax >= 0) {
          const needed = pMax + 1;
          if (!gen.has(m.id) || gen.get(m.id) < needed) {
            gen.set(m.id, needed);
            changed = true;
          }
        }
        if (gen.has(m.id)) {
          const myG = gen.get(m.id);
          [m.fatherId, m.motherId].forEach((pid) => {
            if (pid && byId.has(pid) && !gen.has(pid)) {
              gen.set(pid, myG - 1);
              changed = true;
            }
          });
          getSpouseIds(m).forEach((sid) => {
            if (!gen.has(sid)) {
              const sp = byId.get(sid);
              const spHasParent = sp && ((sp.fatherId && byId.has(sp.fatherId)) || (sp.motherId && byId.has(sp.motherId)));
              if (!spHasParent) {
                gen.set(sid, myG);
                changed = true;
              }
            }
          });
        }
      }
      for (const m of members) {
        if (!gen.has(m.id)) {
          for (const sid of getSpouseIds(m)) {
            if (gen.has(sid)) {
              gen.set(m.id, gen.get(sid));
              changed = true;
              break;
            }
          }
        }
      }
      if (!changed) break;
    }

    members.forEach((m) => {
      if (!gen.has(m.id)) gen.set(m.id, depthMemo.get(m.id) || 0);
    });

    const minG = Math.min(...Array.from(gen.values()));
    members.forEach((m) => {
      m.birth = cleanSheetDate(m.birth);
      m.death = cleanSheetDate(m.death);
      m.generation = gen.get(m.id) - minG;
      m.spelling = detectSpelling(m);
      m.cartorio_divergencia = false;
      m.uncertain = (m.status_confirmacao && m.status_confirmacao !== 'confirmado') || Boolean(m.uncertain);
      if (!m.status_confirmacao) m.status_confirmacao = m.uncertain ? 'a_confirmar' : 'confirmado';
    });

    // Divergência Morais <-> Moraes com pais ou irmãos
    const sibMap = new Map();
    members.forEach((m) => {
      if (m.spelling === 'Morais' || m.spelling === 'Moraes') {
        [m.fatherId, m.motherId].forEach((pid) => {
          const p = pid ? byId.get(pid) : null;
          if (p && (p.spelling === 'Morais' || p.spelling === 'Moraes') && p.spelling !== m.spelling) {
            m.cartorio_divergencia = true;
          }
        });
      }
      if (m.fatherId || m.motherId) {
        const key = `${m.fatherId || ''}|${m.motherId || ''}`;
        if (!sibMap.has(key)) sibMap.set(key, []);
        sibMap.get(key).push(m);
      }
    });
    sibMap.forEach((sibs) => {
      const hasI = sibs.some((s) => s.spelling === 'Morais');
      const hasE = sibs.some((s) => s.spelling === 'Moraes');
      if (hasI && hasE) {
        sibs.forEach((s) => {
          if (s.spelling === 'Morais' || s.spelling === 'Moraes') s.cartorio_divergencia = true;
        });
      }
    });

    members.sort((a, b) => {
      if (a.generation !== b.generation) return a.generation - b.generation;
      const ya = extractYear(a.birth);
      const yb = extractYear(b.birth);
      if (ya !== yb) return ya - yb;
      return String(a.name).localeCompare(String(b.name), 'pt-BR');
    });
  }

  // Cálculo dinâmico de parentesco até 11 gerações
  function getKinshipLabel(target, refId) {
    if (!target || !refId) return 'Familiar';
    if (target.id === refId) return 'Você';

    const byId = new Map(members.map((m) => [m.id, m]));
    const ref = byId.get(refId);
    if (!ref) return 'Familiar';

    if (getSpouseIds(ref).includes(target.id)) return 'Cônjuge';

    const isF = target.gender === 'F';

    // BFS encontrando TODOS os caminhos sanguíneos curtos para detectar duplo parentesco
    const queue = [{ id: ref.id, up: 0, down: 0, lineage: null, depth: 0 }];
    const visited = new Map();
    visited.set(ref.id, 0);
    const hits = [];

    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur.id === target.id && cur.depth > 0) {
        hits.push(cur);
        if (hits.length >= 2) break;
        continue;
      }
      if (cur.depth >= 12) continue;

      const person = byId.get(cur.id);
      if (!person) continue;

      // Subir para pai/mãe somente se ainda não desceu (evita caminhos estranhos)
      if (cur.down === 0) {
        if (person.fatherId && byId.has(person.fatherId)) {
          const nextDepth = cur.depth + 1;
          const lin = cur.depth === 0 ? 'paternal' : cur.lineage;
          if (!visited.has(person.fatherId) || visited.get(person.fatherId) >= nextDepth - 1) {
            if (!visited.has(person.fatherId)) visited.set(person.fatherId, nextDepth);
            queue.push({ id: person.fatherId, up: cur.up + 1, down: 0, lineage: lin, depth: nextDepth });
          }
        }
        if (person.motherId && byId.has(person.motherId)) {
          const nextDepth = cur.depth + 1;
          const lin = cur.depth === 0 ? 'maternal' : cur.lineage;
          if (!visited.has(person.motherId) || visited.get(person.motherId) >= nextDepth - 1) {
            if (!visited.has(person.motherId)) visited.set(person.motherId, nextDepth);
            queue.push({ id: person.motherId, up: cur.up + 1, down: 0, lineage: lin, depth: nextDepth });
          }
        }
      }

      // Descer para filhos
      for (const ch of members) {
        if (ch.fatherId === cur.id || ch.motherId === cur.id) {
          const nextDepth = cur.depth + 1;
          if (!visited.has(ch.id) || visited.get(ch.id) > nextDepth) {
            visited.set(ch.id, nextDepth);
            queue.push({ id: ch.id, up: cur.up, down: cur.down + 1, lineage: cur.lineage, depth: nextDepth });
          }
        }
      }
    }

    function labelFromPath(p) {
      const { up, down, lineage } = p;
      const side = lineage === 'paternal' ? (isF ? ' paterna' : ' paterno') :
                   lineage === 'maternal' ? (isF ? ' materna' : ' materno') : '';
      if (down === 0) {
        const namesM = ['', 'Pai', 'Avô', 'Bisavô', 'Trisavô', 'Tetravô', 'Pentavô', 'Hexavô', 'Heptavô', 'Octavô', 'Eneavô', 'Decavô'];
        const namesF = ['', 'Mãe', 'Avó', 'Bisavó', 'Trisavó', 'Tetravó', 'Pentavó', 'Hexavó', 'Heptavó', 'Octavó', 'Eneavó', 'Decavó'];
        const base = (isF ? namesF[up] : namesM[up]) || `Ancestral (${up}ª ger.)`;
        return up >= 2 && up <= 3 ? base + side : base;
      }
      if (up === 0) {
        const dM = ['', 'Filho', 'Neto', 'Bisneto', 'Trineto', 'Tetraneto'];
        const dF = ['', 'Filha', 'Neta', 'Bisneta', 'Trineta', 'Tetraneta'];
        return (isF ? dF[down] : dM[down]) || `Descendente (${down}ª ger.)`;
      }
      if (up === 1 && down === 1) {
        const sameFather = ref.fatherId && ref.fatherId === target.fatherId;
        const sameMother = ref.motherId && ref.motherId === target.motherId;
        if (sameFather && sameMother) return isF ? 'Irmã' : 'Irmão';
        return isF ? 'Meia-irmã' : 'Meio-irmão';
      }
      if (up === 2 && down === 1) return (isF ? 'Tia' : 'Tio') + side;
      if (up === 3 && down === 1) return (isF ? 'Tia-avó' : 'Tio-avô') + side;
      if (up === 4 && down === 1) return (isF ? 'Tia-bisavó' : 'Tio-bisavô') + side;
      if (up === 1 && down === 2) return isF ? 'Sobrinha' : 'Sobrinho';
      if (up === 1 && down === 3) return isF ? 'Sobrinha-neta' : 'Sobrinho-neto';
      if (up === 2 && down === 2) return isF ? 'Prima' : 'Primo';
      if (up === 3 && down === 2) return isF ? 'Prima dos pais' : 'Primo dos pais';
      if (up === 2 && down === 3) return isF ? 'Filha de primo(a)' : 'Filho de primo(a)';
      if (up === down) return isF ? `Prima (${up - 1}º grau)` : `Primo (${up - 1}º grau)`;
      return isF ? 'Parente (ramo colateral)' : 'Parente (ramo colateral)';
    }

    if (hits.length > 0) {
      const labels = Array.from(new Set(hits.map(labelFromPath)));
      return labels.slice(0, 2).join(' / ');
    }

    // Relações por afinidade (casamento)
    for (const spId of getSpouseIds(ref)) {
      const sp = byId.get(spId);
      if (!sp) continue;
      if (sp.fatherId === target.id || sp.motherId === target.id) return isF ? 'Sogra' : 'Sogro';
      if ((sp.fatherId && sp.fatherId === target.fatherId) || (sp.motherId && sp.motherId === target.motherId)) {
        return isF ? 'Cunhada' : 'Cunhado';
      }
    }
    for (const spId of getSpouseIds(target)) {
      const sp = byId.get(spId);
      if (!sp) continue;
      if (sp.fatherId === ref.id || sp.motherId === ref.id) return isF ? 'Nora' : 'Genro';
      const rel = getKinshipLabel(sp, refId);
      if (rel.startsWith('Avô') || rel.startsWith('Avó')) return isF ? 'Cônjuge de avô/avó' : 'Cônjuge de avô/avó';
      if (rel.startsWith('Tio') || rel.startsWith('Tia')) return isF ? 'Tia (por casamento)' : 'Tio (por casamento)';
      if (rel.startsWith('Irmã') || rel.startsWith('Irmão')) return isF ? 'Cunhada' : 'Cunhado';
    }

    return 'Familiar';
  }

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(members));
    } catch (e) {
      showToast('Espaço local cheio; remova fotos muito grandes ou use links.', true);
    }
  }

  function updateSyncBadge() {
    const dot = $('sync-dot');
    const lbl = $('sync-status-label');
    const disconnectBtn = $('btn-disconnect-api');
    $('sync-api-url').value = apiUrl;
    $('sync-csv-url').value = csvUrl;
    if (apiUrl) {
      dot.classList.add('online');
      lbl.textContent = 'Nuvem ativa';
      disconnectBtn.classList.remove('hidden');
    } else if (csvUrl) {
      dot.classList.add('online');
      lbl.textContent = 'CSV conectado';
      disconnectBtn.classList.add('hidden');
    } else {
      dot.classList.remove('online');
      lbl.textContent = 'Modo local';
      disconnectBtn.classList.add('hidden');
    }
  }

  async function syncFromApi(silent = false) {
    if (!apiUrl) return false;
    try {
      const sep = apiUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${apiUrl}${sep}t=${Date.now()}`);
      const json = await res.json();
      if (json && json.ok && Array.isArray(json.members)) {
        if (json.members.length > 0) {
          members = json.members;
          recomputeGenerationsAndDivergences();
          saveLocal();
          renderWelcomePeople();
          renderAll();
          if (!silent) showToast(`Sincronizado! ${members.length} familiares carregados da nuvem.`);
        } else if (!silent) {
          showToast('Planilha vazia. Clique em "Enviar base completa para planilha" para iniciar.');
        }
        return true;
      }
      throw new Error(json && json.error ? json.error : 'Resposta inesperada');
    } catch (err) {
      if (!silent) showToast('Não foi possível ler a planilha conectada. Verifique a URL /exec.', true);
      return false;
    }
  }

  async function pushToApi(payload) {
    if (!apiUrl) return;
    try {
      const ref = members.find((m) => m.id === referenceId);
      const body = Object.assign({ editor: ref ? ref.name : 'Familiar no site' }, payload);
      await fetch(apiUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body)
      });
    } catch (_) {
      showToast('Salvo localmente, mas falhou ao enviar para a nuvem.', true);
    }
  }

  function parseCsv(text) {
    const rows = [];
    let cur = [];
    let val = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { val += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else val += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ',') { cur.push(val.trim()); val = ''; }
        else if (ch === '\r' && next === '\n') { cur.push(val.trim()); rows.push(cur); cur = []; val = ''; i++; }
        else if (ch === '\n' || ch === '\r') { cur.push(val.trim()); rows.push(cur); cur = []; val = ''; }
        else val += ch;
      }
    }
    if (val.length || cur.length) { cur.push(val.trim()); rows.push(cur); }
    return rows.filter((r) => r.some((c) => c !== ''));
  }

  async function syncFromCsv(url, silent = false) {
    if (!url) return;
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}t=${Date.now()}`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const rows = parseCsv(await res.text());
      if (rows.length < 2) throw new Error('CSV vazio');
      const headers = rows[0].map(normalizeStr);
      const col = (keys) => headers.findIndex((h) => keys.includes(h));
      const idx = {
        id: col(['id']),
        name: col(['nome', 'name']),
        gender: col(['sexo', 'genero', 'gender']),
        spelling: col(['grafia', 'sobrenome', 'spelling']),
        birth: col(['nascimento', 'birth']),
        death: col(['falecimento', 'death', 'obito']),
        location: col(['local', 'localidade', 'cidade', 'location']),
        fatherId: col(['pai_id', 'pai', 'fatherid']),
        motherId: col(['mae_id', 'mae', 'motherid']),
        spouseId: col(['conjuge_id', 'conjuge', 'spouseid']),
        status: col(['status_confirmacao', 'status', 'confirmar']),
        fonte: col(['fonte', 'source']),
        fsId: col(['familysearch_id', 'fs_id', 'pid']),
        photo: col(['foto_perfil', 'foto', 'photo']),
        notes: col(['observacoes', 'notas', 'notes'])
      };
      const loaded = [];
      for (let r = 1; r < rows.length; r++) {
        const row = rows[r];
        const name = idx.name >= 0 ? row[idx.name] : '';
        if (!name) continue;
        const st = idx.status >= 0 && row[idx.status] ? normalizeStr(row[idx.status]) : 'confirmado';
        const statusNorm = st.includes('confirmar') ? 'a_confirmar' : (st.includes('sugerido') ? 'sugerido_familysearch' : 'confirmado');
        loaded.push({
          id: idx.id >= 0 && row[idx.id] ? row[idx.id] : slugify(name),
          name,
          gender: idx.gender >= 0 && row[idx.gender] ? row[idx.gender].toUpperCase().slice(0, 1) : 'U',
          spelling: idx.spelling >= 0 && row[idx.spelling] ? row[idx.spelling] : 'auto',
          birth: idx.birth >= 0 ? row[idx.birth] || '' : '',
          death: idx.death >= 0 ? row[idx.death] || '' : '',
          location: idx.location >= 0 ? row[idx.location] || '' : '',
          fatherId: idx.fatherId >= 0 && row[idx.fatherId] ? row[idx.fatherId] : null,
          motherId: idx.motherId >= 0 && row[idx.motherId] ? row[idx.motherId] : null,
          spouseId: idx.spouseId >= 0 && row[idx.spouseId] ? row[idx.spouseId] : null,
          spouseIds: idx.spouseId >= 0 && row[idx.spouseId] ? [row[idx.spouseId]] : [],
          status_confirmacao: statusNorm,
          uncertain: statusNorm !== 'confirmado',
          fonte: idx.fonte >= 0 ? row[idx.fonte] || 'Google Sheets' : 'Google Sheets',
          familysearch_id: idx.fsId >= 0 && row[idx.fsId] ? row[idx.fsId] : null,
          photo: idx.photo >= 0 && row[idx.photo] ? row[idx.photo] : null,
          notes: idx.notes >= 0 ? row[idx.notes] || '' : ''
        });
      }
      if (loaded.length > 0) {
        members = loaded;
        recomputeGenerationsAndDivergences();
        saveLocal();
        renderAll();
        if (!silent) showToast(`CSV sincronizado! ${members.length} familiares carregados.`);
      }
    } catch (_) {
      if (!silent) showToast('Erro ao carregar o CSV. Verifique se está publicado na web.', true);
    }
  }

  // =========================================================================
  // WELCOME SCREEN
  // =========================================================================
  function populateSelect(sel, filterFn, selectedValue = '') {
    sel.innerHTML = '<option value="">Não informado</option>';
    const sorted = [...members].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    sorted.forEach((m) => {
      if (filterFn && !filterFn(m)) return;
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = m.birth ? `${m.name} (${m.birth})` : m.name;
      if (m.id === selectedValue) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderWelcomePeople() {
    const query = normalizeStr($('welcome-name-input').value);
    const priorityIds = [
      'joao_vitor', 'heloise_silva', 'raimundo_carvalho', 'osmarina',
      'izaias_raimundo', 'terezinha_vieira', 'antonia_carvalho',
      'maria_vieira_da_silva', 'constantino_cardoso_silva',
      'ana_maria_morais', 'raimundo_domingos', 'maria_raimunda_moraes'
    ];

    let list = query
      ? members.filter((m) => normalizeStr(m.name).includes(query) || normalizeStr(m.location).includes(query))
      : [...members].sort((a, b) => {
          const ia = priorityIds.indexOf(a.id);
          const ib = priorityIds.indexOf(b.id);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return b.generation - a.generation;
        });

    $('welcome-count').textContent = `${list.length} familiar(es)`;
    const grid = $('welcome-people-grid');
    grid.innerHTML = '';

    if (list.length === 0) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;font-size:0.85rem;color:var(--ink-muted);">Nome ainda não cadastrado. Complete os campos acima e clique em Entrar para se adicionar à árvore.</p>';
      return;
    }

    list.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'person-pick';
      const avatarHtml = m.photo
        ? `<img class="avatar-sm" src="${escapeHtml(m.photo)}" alt="${escapeHtml(m.name)}" />`
        : `<span class="avatar-sm">${escapeHtml(initials(m.name))}</span>`;
      btn.innerHTML = `
        ${avatarHtml}
        <div class="person-pick-meta">
          <p class="person-pick-name">${escapeHtml(m.name)}</p>
          <p class="person-pick-sub">Gen ${m.generation} &middot; ${escapeHtml(m.birth || m.location || 'Família Morais/Moraes')}</p>
        </div>
      `;
      btn.addEventListener('click', () => enterAs(m.id));
      grid.appendChild(btn);
    });
  }

  function handleWelcomeTyping() {
    const raw = $('welcome-name-input').value.trim();
    const norm = normalizeStr(raw);
    const hint = $('welcome-match-hint');
    const newBox = $('welcome-new-box');
    const btn = $('btn-welcome-enter');

    if (!norm) {
      hint.textContent = '';
      newBox.classList.add('hidden');
      btn.textContent = 'Entrar na História';
      renderWelcomePeople();
      return;
    }

    const match = members.find((m) => normalizeStr(m.name) === norm)
      || (norm.length >= 4 ? members.find((m) => normalizeStr(m.name).includes(norm)) : null);

    if (match) {
      hint.textContent = `Encontrado na árvore: ${match.name} (Geração ${match.generation})`;
      newBox.classList.add('hidden');
      btn.textContent = `Entrar como ${match.name.split(' ')[0]}`;
    } else {
      hint.textContent = `Novo nome na família: "${raw}" será adicionado à árvore.`;
      newBox.classList.remove('hidden');
      btn.textContent = `Cadastrar e Entrar`;
    }
    renderWelcomePeople();
  }

  function enterAs(id) {
    if (!members.some((m) => m.id === id)) return;
    referenceId = id;
    try { localStorage.setItem(STORAGE_KEYS.REF, id); } catch (_) {}
    $('welcome-screen').classList.add('hidden');
    $('app-shell').classList.remove('hidden');
    renderAll();
  }

  function openWelcome() {
    $('app-shell').classList.add('hidden');
    $('welcome-screen').classList.remove('hidden');
    $('welcome-name-input').value = '';
    populateSelect($('welcome-father'), (m) => m.gender !== 'F');
    populateSelect($('welcome-mother'), (m) => m.gender !== 'M');
    populateSelect($('welcome-spouse'));
    handleWelcomeTyping();
  }

  // =========================================================================
  // RENDERIZAÇÃO PRINCIPAL
  // =========================================================================
  function renderAll() {
    const ref = members.find((m) => m.id === referenceId) || members.find((m) => m.id === 'joao_vitor') || members[0];
    if (ref) {
      referenceId = ref.id;
      $('active-person-label').textContent = ref.name;
    }
    updateSyncBadge();
    renderHeroStats();
    populateBranchFilter();
    renderStoryView();
    if (currentView === 'tree') renderTreeView();
    renderInsightsView();
  }

  function renderHeroStats() {
    const maxG = members.reduce((mx, m) => Math.max(mx, m.generation || 0), 0);
    const moraisCount = members.filter((m) => m.spelling === 'Morais').length;
    const moraesCount = members.filter((m) => m.spelling === 'Moraes').length;
    const withPhoto = members.filter((m) => Boolean(m.photo)).length;
    const pending = members.filter((m) => m.uncertain).length;
    $('hero-stats').innerHTML = `
      <div class="stat-tile"><div class="stat-value">${members.length}</div><div class="stat-label">Familiares na história</div></div>
      <div class="stat-tile"><div class="stat-value">${maxG + 1}</div><div class="stat-label">Níveis desde 1646 (Gen 0–${maxG})</div></div>
      <div class="stat-tile"><div class="stat-value">${moraisCount} / ${moraesCount}</div><div class="stat-label">Grafias Morais / Moraes</div></div>
      <div class="stat-tile"><div class="stat-value">${withPhoto} &middot; ${pending}</div><div class="stat-label">Com foto &middot; Em revisão</div></div>
    `;
  }

  function populateBranchFilter() {
    const sel = $('story-branch-filter');
    const prev = sel.value;
    const branches = Array.from(new Set(members.map((m) => m.branch).filter(Boolean))).sort();
    sel.innerHTML = '<option value="all">Todos os ramos</option>';
    branches.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      if (b === prev) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function spellingBadgeHtml(sp) {
    if (sp === 'Morais') return '<span class="badge badge-morais">Morais</span>';
    if (sp === 'Moraes') return '<span class="badge badge-moraes">Moraes</span>';
    if (sp === 'Ambos') return '<span class="badge badge-morais">Morais / Moraes</span>';
    return '';
  }

  function renderStoryView() {
    const q = normalizeStr($('story-search').value);
    const branchFilter = $('story-branch-filter').value;
    const spellFilter = $('story-spelling-filter').value;

    const filtered = members.filter((m) => {
      if (q) {
        const hay = normalizeStr(`${m.name} ${m.location} ${m.birth} ${m.death} ${m.notes} ${m.familysearch_id || ''} ${m.branch || ''}`);
        if (!hay.includes(q)) return false;
      }
      if (branchFilter !== 'all' && m.branch !== branchFilter) return false;
      if (spellFilter === 'Morais' && m.spelling !== 'Morais') return false;
      if (spellFilter === 'Moraes' && m.spelling !== 'Moraes') return false;
      if (spellFilter === 'divergencia' && !m.cartorio_divergencia) return false;
      if (spellFilter === 'uncertain' && !m.uncertain) return false;
      return true;
    });

    const byGen = new Map();
    filtered.forEach((m) => {
      if (!byGen.has(m.generation)) byGen.set(m.generation, []);
      byGen.get(m.generation).push(m);
    });
    const gens = Array.from(byGen.keys()).sort((a, b) => a - b);

    // Strip de salto rápido por geração
    const jumpStrip = $('chapter-jump-strip');
    jumpStrip.innerHTML = '';
    gens.forEach((g) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'jump-chip';
      chip.textContent = g === 0 ? `Ancestral 0 (${byGen.get(g).length})` : `Gen ${g} (${byGen.get(g).length})`;
      chip.addEventListener('click', () => {
        const sec = document.getElementById(`chapter-gen-${g}`);
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      jumpStrip.appendChild(chip);
    });

    const container = $('timeline-container');
    container.innerHTML = '';

    if (gens.length === 0) {
      container.innerHTML = '<div class="chapter-card"><p style="margin:0;color:var(--ink-muted);">Nenhum familiar encontrado com esse filtro. Tente limpar a busca.</p></div>';
      return;
    }

    const byId = new Map(members.map((m) => [m.id, m]));

    gens.forEach((g) => {
      const list = byGen.get(g);
      const meta = CHAPTER_STORIES[g] || {
        kicker: `Geração ${g}`,
        title: `Geração ${g} da Família`,
        story: 'Familiares posicionados nesta geração da linha do tempo.'
      };

      const sec = document.createElement('section');
      sec.className = 'chapter-section';
      sec.id = `chapter-gen-${g}`;

      sec.innerHTML = `
        <div class="chapter-dot" aria-hidden="true"></div>
        <div class="chapter-card">
          <div class="chapter-header">
            <div>
              <p class="chapter-kicker">${meta.kicker}</p>
              <h3 class="chapter-title">${escapeHtml(meta.title)}</h3>
            </div>
            <span class="badge badge-outro">${list.length} familiar(es)</span>
          </div>
          <p class="chapter-story">${meta.story}</p>
          <div class="members-grid" id="grid-gen-${g}"></div>
        </div>
      `;

      const grid = sec.querySelector(`#grid-gen-${g}`);
      list.forEach((m) => {
        const card = document.createElement('article');
        card.className = 'member-card'
          + (m.id === referenceId ? ' is-ref' : '')
          + (m.uncertain ? ' is-uncertain' : '');
        card.id = `card-${m.id}`;

        const kin = getKinshipLabel(m, referenceId);
        const dates = [m.birth ? `Nasc. ${m.birth}` : '', m.death ? `Fal. ${m.death}` : ''].filter(Boolean).join(' · ');
        const loc = m.location || '';
        const father = m.fatherId ? byId.get(m.fatherId) : null;
        const mother = m.motherId ? byId.get(m.motherId) : null;
        const spouses = getSpouseIds(m).map((id) => byId.get(id)).filter(Boolean);
        const children = members.filter((c) => c.fatherId === m.id || c.motherId === m.id);

        const avatarEl = m.photo
          ? `<img class="avatar-md has-photo" src="${escapeHtml(m.photo)}" alt="Foto de ${escapeHtml(m.name)}" data-photo="${escapeHtml(m.photo)}" data-caption="${escapeHtml(m.name)}" />`
          : `<div class="avatar-md">${escapeHtml(initials(m.name))}</div>`;

        const relRows = [];
        if (father || mother) {
          const pLinks = [father, mother].filter(Boolean)
            .map((p) => `<button type="button" class="rel-link" data-jump="${escapeHtml(p.id)}">${escapeHtml(p.name)}</button>`)
            .join(' &amp; ');
          relRows.push(`<div><strong>Pais:</strong> ${pLinks}</div>`);
        }
        if (spouses.length > 0) {
          const sLinks = spouses
            .map((s) => `<button type="button" class="rel-link" data-jump="${escapeHtml(s.id)}">${escapeHtml(s.name)}</button>`)
            .join('; ');
          relRows.push(`<div><strong>Casamento:</strong> ${sLinks}</div>`);
        }
        if (children.length > 0) {
          const preview = children.slice(0, 4)
            .map((c) => `<button type="button" class="rel-link" data-jump="${escapeHtml(c.id)}">${escapeHtml(c.name.split(' ')[0])}</button>`)
            .join(', ');
          const extra = children.length > 4 ? ` (+${children.length - 4})` : '';
          relRows.push(`<div><strong>Filhos (${children.length}):</strong> ${preview}${extra}</div>`);
        }

        card.innerHTML = `
          <div class="member-top">
            ${avatarEl}
            <div class="member-head">
              <div class="member-badges">
                <span class="badge badge-kinship">${escapeHtml(kin)}</span>
                ${spellingBadgeHtml(m.spelling)}
                ${m.dualLineageNote ? '<span class="badge badge-dual">Duplo laço</span>' : ''}
                ${m.uncertain ? '<span class="badge badge-warn">A confirmar</span>' : ''}
              </div>
              <h4 class="member-name">${escapeHtml(m.name)}</h4>
              <p class="member-dates">${escapeHtml([dates, loc].filter(Boolean).join(' • ') || 'Sem data ou local registrado')}</p>
            </div>
          </div>
          ${relRows.length > 0 ? `<div class="member-relations">${relRows.join('')}</div>` : ''}
          ${m.notes ? `<p class="member-notes" title="${escapeHtml(m.notes)}">${escapeHtml(m.notes)}</p>` : ''}
          <div class="member-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-edit="${escapeHtml(m.id)}">Ver / Editar</button>
            <button type="button" class="btn btn-ghost btn-sm" data-add-child="${escapeHtml(m.id)}">+ Filho(a)</button>
          </div>
        `;

        card.querySelectorAll('[data-jump]').forEach((btn) => {
          btn.addEventListener('click', () => jumpToMemberCard(btn.getAttribute('data-jump')));
        });
        const img = card.querySelector('.avatar-md.has-photo');
        if (img) {
          img.addEventListener('click', () => openLightbox(img.getAttribute('data-photo'), img.getAttribute('data-caption')));
        }
        card.querySelector('[data-edit]').addEventListener('click', () => openEditor(m.id));
        card.querySelector('[data-add-child]').addEventListener('click', () => openNewPersonFromParent(m));

        grid.appendChild(card);
      });

      container.appendChild(sec);
    });
  }

  function jumpToMemberCard(id) {
    if ($('story-search').value || $('story-branch-filter').value !== 'all' || $('story-spelling-filter').value !== 'all') {
      $('story-search').value = '';
      $('story-branch-filter').value = 'all';
      $('story-spelling-filter').value = 'all';
      renderStoryView();
    }
    const el = document.getElementById(`card-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('is-highlighted');
    setTimeout(() => el.classList.remove('is-highlighted'), 2200);
  }

  // =========================================================================
  // VISÃO 2: ÁRVORE VISUAL INTERATIVA (SVG)
  // =========================================================================
  function renderTreeView() {
    const CARD_W = 236;
    const CARD_H = 106;
    const GAP_X = 24;
    const GAP_Y = 82;
    const PAD_X = 30;
    const PAD_Y = 44;

    const byGen = new Map();
    members.forEach((m) => {
      if (!byGen.has(m.generation)) byGen.set(m.generation, []);
      byGen.get(m.generation).push(m);
    });
    const gens = Array.from(byGen.keys()).sort((a, b) => a - b);

    // Agrupar casais lado a lado dentro de cada geração
    const rows = new Map();
    const pos = new Map();
    gens.forEach((g, rowIdx) => {
      const list = byGen.get(g);
      const ordered = [];
      const used = new Set();
      list.forEach((m) => {
        if (used.has(m.id)) return;
        ordered.push(m);
        used.add(m.id);
        getSpouseIds(m).forEach((sid) => {
          if (!used.has(sid)) {
            const sp = list.find((x) => x.id === sid);
            if (sp) { ordered.push(sp); used.add(sid); }
          }
        });
      });
      rows.set(g, ordered);
      const y = PAD_Y + rowIdx * (CARD_H + GAP_Y);
      ordered.forEach((m, colIdx) => {
        pos.set(m.id, { x: PAD_X + colIdx * (CARD_W + GAP_X), y });
      });
    });

    // Centralizar filhos sob os pais mantendo sem sobreposição
    for (let pass = 0; pass < 3; pass++) {
      gens.forEach((g) => {
        const row = rows.get(g);
        row.forEach((m) => {
          const fp = m.fatherId ? pos.get(m.fatherId) : null;
          const mp = m.motherId ? pos.get(m.motherId) : null;
          const cur = pos.get(m.id);
          if (fp && mp) cur.x = (fp.x + mp.x) / 2;
          else if (fp) cur.x = fp.x;
          else if (mp) cur.x = mp.x;
        });
        row.sort((a, b) => pos.get(a.id).x - pos.get(b.id).x);
        for (let i = 1; i < row.length; i++) {
          const prev = pos.get(row[i - 1].id);
          const curr = pos.get(row[i].id);
          if (curr.x < prev.x + CARD_W + GAP_X) {
            curr.x = prev.x + CARD_W + GAP_X;
          }
        }
      });
    }

    let minX = Infinity, maxX = 0, maxY = 0;
    pos.forEach((pt) => {
      if (pt.x < minX) minX = pt.x;
      if (pt.x + CARD_W > maxX) maxX = pt.x + CARD_W;
      if (pt.y + CARD_H > maxY) maxY = pt.y + CARD_H;
    });
    if (minX < PAD_X) {
      const shift = PAD_X - minX;
      pos.forEach((pt) => { pt.x += shift; });
      maxX += shift;
    }

    const totalW = Math.max(960, maxX + 80);
    const totalH = Math.max(600, maxY + 80);

    const stage = $('tree-stage');
    stage.style.width = `${totalW}px`;
    stage.style.height = `${totalH}px`;
    stage.style.transform = `scale(${zoomFactor})`;
    $('zoom-label').textContent = `${Math.round(zoomFactor * 100)}%`;

    const svg = $('tree-svg');
    svg.setAttribute('width', totalW);
    svg.setAttribute('height', totalH);
    const svgParts = [];

    // Linhas de casamento
    const drawnPairs = new Set();
    members.forEach((m) => {
      const p1 = pos.get(m.id);
      if (!p1) return;
      getSpouseIds(m).forEach((sid) => {
        const key = [m.id, sid].sort().join('|');
        if (drawnPairs.has(key)) return;
        drawnPairs.add(key);
        const p2 = pos.get(sid);
        if (!p2) return;
        const x1 = p1.x + CARD_W / 2;
        const y1 = p1.y + CARD_H / 2;
        const x2 = p2.x + CARD_W / 2;
        const y2 = p2.y + CARD_H / 2;
        svgParts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b45309" stroke-width="2" stroke-dasharray="5,4" opacity="0.7" />`);
      });
    });

    // Linhas pai/mãe -> filho
    members.forEach((m) => {
      const childPos = pos.get(m.id);
      if (!childPos) return;
      const fp = m.fatherId ? pos.get(m.fatherId) : null;
      const mp = m.motherId ? pos.get(m.motherId) : null;
      if (!fp && !mp) return;
      const sx = (fp && mp) ? ((fp.x + mp.x) / 2 + CARD_W / 2) : ((fp || mp).x + CARD_W / 2);
      const sy = (fp && mp) ? (Math.max(fp.y, mp.y) + CARD_H) : ((fp || mp).y + CARD_H);
      const tx = childPos.x + CARD_W / 2;
      const ty = childPos.y;
      const midY = sy + (ty - sy) * 0.5;
      svgParts.push(`<path d="M ${sx} ${sy} C ${sx} ${midY}, ${tx} ${midY}, ${tx} ${ty}" fill="none" stroke="#1d3b2f" stroke-width="1.8" opacity="0.48" />`);
    });
    svg.innerHTML = svgParts.join('');

    const nodesEl = $('tree-nodes');
    nodesEl.innerHTML = '';

    // Faixas de geração
    gens.forEach((g, rowIdx) => {
      const band = document.createElement('div');
      band.className = 'tree-gen-band';
      band.style.top = `${PAD_Y + rowIdx * (CARD_H + GAP_Y) - 26}px`;
      band.innerHTML = `<span class="tree-gen-tag">${g === 0 ? 'Ancestral 0 (séc. XVII)' : 'Geração ' + g}</span>`;
      nodesEl.appendChild(band);
    });

    // Nós
    members.forEach((m) => {
      const pt = pos.get(m.id);
      if (!pt) return;
      const node = document.createElement('div');
      node.className = 'tree-node'
        + (m.id === referenceId ? ' is-ref' : '')
        + (m.uncertain ? ' is-uncertain' : '');
      node.style.left = `${pt.x}px`;
      node.style.top = `${pt.y}px`;
      node.id = `tree-node-${m.id}`;

      const kin = getKinshipLabel(m, referenceId);
      const av = m.photo
        ? `<img class="avatar-sm" src="${escapeHtml(m.photo)}" alt="${escapeHtml(m.name)}" />`
        : `<span class="avatar-sm">${escapeHtml(initials(m.name))}</span>`;

      node.innerHTML = `
        <div class="tree-node-top">
          ${av}
          <div style="min-width:0;">
            <p class="tree-node-name">${escapeHtml(m.name)}</p>
            <p class="tree-node-sub">${escapeHtml(m.birth || m.location || '')}</p>
          </div>
        </div>
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;">
          <span class="badge badge-kinship" style="font-size:0.66rem;">${escapeHtml(kin)}</span>
          ${spellingBadgeHtml(m.spelling)}
        </div>
      `;
      node.addEventListener('click', () => openEditor(m.id));
      nodesEl.appendChild(node);
    });
  }

  function centerTreeOnRef() {
    const node = document.getElementById(`tree-node-${referenceId}`);
    const shell = $('tree-stage-shell');
    if (!node || !shell) return;
    const left = parseFloat(node.style.left) * zoomFactor - shell.clientWidth / 2 + 120;
    const top = parseFloat(node.style.top) * zoomFactor - shell.clientHeight / 2 + 50;
    shell.scrollTo({ left: Math.max(0, left), top: Math.max(0, top), behavior: 'smooth' });
  }

  // =========================================================================
  // VISÃO 3: CURIOSIDADES & AUDITORIA
  // =========================================================================
  function renderInsightsView() {
    const shiftsEl = $('spelling-shifts-list');
    const divergent = members.filter((m) => m.cartorio_divergencia);
    shiftsEl.innerHTML = divergent.length === 0
      ? '<li>Nenhuma alternância detectada.</li>'
      : divergent.map((m) => `<li><strong>${escapeHtml(m.name)}</strong> (${escapeHtml(m.spelling)}, Gen ${m.generation})</li>`).join('');

    const pendingEl = $('pending-review-list');
    const pending = members.filter((m) => m.uncertain);
    pendingEl.innerHTML = pending.length === 0
      ? '<p style="font-size:0.86rem;color:var(--forest);font-weight:700;">Todos os registros atuais estão confirmados!</p>'
      : pending.map((m) => `
          <div class="changelog-item" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <strong>${escapeHtml(m.name)}</strong>
              <div style="color:var(--ink-muted);font-size:0.78rem;">${escapeHtml(m.notes || 'Aguardando confirmação familiar.')}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-review="${escapeHtml(m.id)}">Revisar</button>
          </div>
        `).join('');

    pendingEl.querySelectorAll('[data-review]').forEach((btn) => {
      btn.addEventListener('click', () => openEditor(btn.getAttribute('data-review')));
    });

    const logEl = $('session-changelog');
    if (sessionLog.length === 0) {
      logEl.innerHTML = '<p style="font-size:0.84rem;color:var(--ink-muted);">Nenhuma edição feita ainda nesta sessão.</p>';
    } else {
      logEl.innerHTML = sessionLog.slice(0, 12).map((l) => `
        <div class="changelog-item">
          <strong>${escapeHtml(l.action)}: ${escapeHtml(l.personName)}</strong>
          <div style="color:var(--ink-muted);font-size:0.76rem;">Por ${escapeHtml(l.by)} em ${escapeHtml(l.at)}</div>
        </div>
      `).join('');
    }
  }

  // =========================================================================
  // EDITOR (ADICIONAR / EDITAR / EXCLUIR)
  // =========================================================================
  function setPhotoPreview(photoVal, fallbackName) {
    pendingPhotoData = photoVal || null;
    const img = $('edit-photo-preview');
    const ph = $('edit-photo-placeholder');
    $('edit-photo-url').value = (photoVal && !photoVal.startsWith('data:')) ? photoVal : '';
    if (photoVal) {
      img.src = photoVal;
      img.classList.remove('hidden');
      ph.classList.add('hidden');
    } else {
      img.classList.add('hidden');
      ph.classList.remove('hidden');
      ph.textContent = initials(fallbackName || '?');
    }
  }

  function openEditor(id) {
    const m = members.find((x) => x.id === id);
    if (!m) return;
    isCreating = false;
    editingId = id;

    $('editor-title').textContent = 'Editar Familiar';
    $('editor-kinship-subtitle').textContent = `Parentesco com você: ${getKinshipLabel(m, referenceId)} • Geração ${m.generation}`;
    $('btn-delete-person').classList.remove('hidden');

    $('edit-name').value = m.name || '';
    $('edit-gender').value = m.gender || 'U';
    $('edit-spelling').value = m.spelling || 'Outro';
    $('edit-birth').value = m.birth || '';
    $('edit-death').value = m.death || '';
    $('edit-location').value = m.location || '';
    $('edit-status').value = m.status_confirmacao || (m.uncertain ? 'a_confirmar' : 'confirmado');
    $('edit-fsid').value = m.familysearch_id || '';
    $('edit-source').value = m.fonte || '';
    $('edit-notes').value = m.notes || '';
    $('edit-photo-file').value = '';

    const allSpouses = getSpouseIds(m);
    const sp1 = m.spouseId || allSpouses[0] || '';
    const sp2 = allSpouses.find((sid) => sid !== sp1) || '';

    populateSelect($('edit-father'), (x) => x.id !== id && x.gender !== 'F', m.fatherId || '');
    populateSelect($('edit-mother'), (x) => x.id !== id && x.gender !== 'M', m.motherId || '');
    populateSelect($('edit-spouse'), (x) => x.id !== id, sp1);
    populateSelect($('edit-spouse2'), (x) => x.id !== id, sp2);

    setPhotoPreview(m.photo, m.name);
    $('editor-overlay').classList.remove('hidden');
  }

  function openNewPersonFromParent(parentMember = null) {
    isCreating = true;
    editingId = null;

    $('editor-title').textContent = parentMember
      ? `Novo filho(a) de ${parentMember.name.split(' ')[0]}`
      : 'Adicionar Novo Familiar';
    $('editor-kinship-subtitle').textContent = 'Preencha os dados conhecidos; o parentesco e a geração são calculados na hora.';
    $('btn-delete-person').classList.add('hidden');

    $('editor-form').reset();
    $('edit-location').value = parentMember && parentMember.location ? parentMember.location : 'Viçosa do Ceará, CE';
    $('edit-status').value = 'confirmado';
    $('edit-source').value = 'Colaboração Familiar';

    let preFather = '';
    let preMother = '';
    if (parentMember) {
      if (parentMember.gender === 'M') {
        preFather = parentMember.id;
        preMother = parentMember.spouseId || '';
      } else if (parentMember.gender === 'F') {
        preMother = parentMember.id;
        preFather = parentMember.spouseId || '';
      }
    }

    populateSelect($('edit-father'), (x) => x.gender !== 'F', preFather);
    populateSelect($('edit-mother'), (x) => x.gender !== 'M', preMother);
    populateSelect($('edit-spouse'));
    populateSelect($('edit-spouse2'));

    setPhotoPreview(null, '+');
    $('editor-overlay').classList.remove('hidden');
  }

  function closeEditor() {
    $('editor-overlay').classList.add('hidden');
  }

  function handlePhotoFileSelect(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 320;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) { h = Math.round((h * maxSide) / w); w = maxSide; }
          else { w = Math.round((w * maxSide) / h); h = maxSide; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/jpeg', 0.8);
        setPhotoPreview(compressed, $('edit-name').value);
        showToast('Foto pronta! Clique em Salvar Alterações.');
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  async function saveEditor() {
    const name = $('edit-name').value.trim();
    if (!name) {
      showToast('Informe o nome completo.', true);
      $('edit-name').focus();
      return;
    }

    const sp1 = $('edit-spouse').value || null;
    const sp2 = $('edit-spouse2').value || null;
    const spouseIds = Array.from(new Set([sp1, sp2].filter(Boolean)));
    const urlPhoto = $('edit-photo-url').value.trim();
    const finalPhoto = urlPhoto || pendingPhotoData || null;
    const status = $('edit-status').value;

    let target;
    if (isCreating) {
      let id = slugify(name);
      if (members.some((m) => m.id === id)) id = `${id}_${Date.now().toString().slice(-4)}`;
      target = {
        id,
        name,
        gender: $('edit-gender').value,
        spelling: $('edit-spelling').value,
        birth: $('edit-birth').value.trim(),
        death: $('edit-death').value.trim(),
        location: $('edit-location').value.trim(),
        fatherId: $('edit-father').value || null,
        motherId: $('edit-mother').value || null,
        spouseId: sp1,
        spouseIds,
        branch: 'Colaboração Familiar',
        status_confirmacao: status,
        uncertain: status !== 'confirmado',
        nivel_confianca: status === 'confirmado' ? 'alto' : 'medio',
        fonte: $('edit-source').value.trim() || 'Colaboração Familiar',
        familysearch_id: $('edit-fsid').value.trim() || null,
        photo: finalPhoto,
        notes: $('edit-notes').value.trim()
      };
      members.push(target);
      addLog('ADICIONOU', target.name);
    } else {
      target = members.find((m) => m.id === editingId);
      if (!target) return;
      target.name = name;
      target.gender = $('edit-gender').value;
      target.spelling = $('edit-spelling').value;
      target.birth = $('edit-birth').value.trim();
      target.death = $('edit-death').value.trim();
      target.location = $('edit-location').value.trim();
      target.fatherId = $('edit-father').value || null;
      target.motherId = $('edit-mother').value || null;
      target.spouseId = sp1;
      target.spouseIds = spouseIds;
      target.status_confirmacao = status;
      target.uncertain = status !== 'confirmado';
      target.fonte = $('edit-source').value.trim() || target.fonte || 'Família';
      target.familysearch_id = $('edit-fsid').value.trim() || null;
      target.photo = finalPhoto;
      target.notes = $('edit-notes').value.trim();
      addLog('EDITOU', target.name);
    }

    // Garantir simetria básica nos cônjuges
    spouseIds.forEach((sid) => {
      const sp = members.find((x) => x.id === sid);
      if (sp) {
        if (!sp.spouseId) sp.spouseId = target.id;
        if (!Array.isArray(sp.spouseIds)) sp.spouseIds = [];
        if (!sp.spouseIds.includes(target.id)) sp.spouseIds.push(target.id);
      }
    });

    recomputeGenerationsAndDivergences();
    saveLocal();
    closeEditor();
    renderAll();

    if (apiUrl) {
      await pushToApi({ action: 'upsert', member: target });
      showToast(`"${target.name}" salvo e enviado para a planilha da família!`);
    } else {
      showToast(`"${target.name}" salvo!`);
    }
  }

  function showConfirm(title, message, onYes) {
    $('confirm-title').textContent = title;
    $('confirm-message').textContent = message;
    $('confirm-overlay').classList.remove('hidden');
    const close = () => $('confirm-overlay').classList.add('hidden');
    $('btn-confirm-no').onclick = close;
    $('btn-confirm-yes').onclick = () => { close(); onYes(); };
  }

  function deleteEditingPerson() {
    if (!editingId || members.length <= 1) return;
    const person = members.find((m) => m.id === editingId);
    if (!person) return;
    showConfirm('Excluir familiar', `Deseja remover "${person.name}" da árvore? Os vínculos com ele serão desfeitos.`, async () => {
      members.forEach((m) => {
        if (m.fatherId === person.id) m.fatherId = null;
        if (m.motherId === person.id) m.motherId = null;
        if (m.spouseId === person.id) m.spouseId = null;
        if (Array.isArray(m.spouseIds)) m.spouseIds = m.spouseIds.filter((s) => s !== person.id);
      });
      members = members.filter((m) => m.id !== person.id);
      if (referenceId === person.id) referenceId = members[0].id;
      addLog('REMOVEU', person.name);
      recomputeGenerationsAndDivergences();
      saveLocal();
      closeEditor();
      renderAll();
      if (apiUrl) await pushToApi({ action: 'delete', id: person.id });
      showToast(`"${person.name}" removido.`);
    });
  }

  // =========================================================================
  // EXPORTAÇÃO, WHATSAPP E SINCRONIZAÇÃO
  // =========================================================================
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    const cols = ['id', 'nome', 'sexo', 'grafia', 'nascimento', 'falecimento', 'local', 'pai_id', 'mae_id', 'conjuge_id', 'status_confirmacao', 'fonte', 'familysearch_id', 'foto_perfil', 'observacoes'];
    const esc = (v) => {
      const s = v == null ? '' : String(v);
      return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [cols.join(',')];
    members.forEach((m) => {
      lines.push([
        m.id, m.name, m.gender || 'U', m.spelling || 'Outro', m.birth || '', m.death || '',
        m.location || '', m.fatherId || '', m.motherId || '', m.spouseId || '',
        m.status_confirmacao || 'confirmado', m.fonte || '', m.familysearch_id || '',
        (m.photo && !m.photo.startsWith('data:')) ? m.photo : '', m.notes || ''
      ].map(esc).join(','));
    });
    downloadFile('familia_morais_moraes_atualizado.csv', '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8;');
    showToast('CSV exportado!');
  }

  function shareChangesOnWhatsApp() {
    const ref = members.find((m) => m.id === referenceId);
    const header = `Atualização na Árvore da Família Morais / Moraes (por ${ref ? ref.name : 'Familiar'}):\n`;
    const body = sessionLog.length > 0
      ? sessionLog.slice(0, 15).map((l) => `- ${l.action}: ${l.personName} (${l.at})`).join('\n')
      : `- Consultei a árvore com ${members.length} familiares e gostaria de sugerir uma atualização.`;
    const url = `https://wa.me/?text=${encodeURIComponent(header + body)}`;
    window.open(url, '_blank', 'noopener');
  }

  // =========================================================================
  // INICIALIZAÇÃO E EVENTOS
  // =========================================================================
  async function boot() {
    // Ler parâmetros de URL (?api=... ou ?csv=...)
    const params = new URLSearchParams(window.location.search);
    const paramApi = params.get('api');
    const paramCsv = params.get('csv');
    apiUrl = paramApi || localStorage.getItem(STORAGE_KEYS.API) || DEFAULT_API_URL;
    csvUrl = paramCsv || localStorage.getItem(STORAGE_KEYS.CSV) || '';
    if (paramApi) localStorage.setItem(STORAGE_KEYS.API, paramApi);
    if (paramCsv) localStorage.setItem(STORAGE_KEYS.CSV, paramCsv);

    try {
      const savedLog = localStorage.getItem(STORAGE_KEYS.LOG);
      if (savedLog) sessionLog = JSON.parse(savedLog);
    } catch (_) {}

    // Carregar base oficial do site
    try {
      const res = await fetch('dados/familia.json');
      officialSeed = await res.json();
    } catch (_) {
      officialSeed = [];
    }

    // Usar dados locais salvos ou base oficial
    let loadedLocal = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DATA);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) loadedLocal = parsed;
      }
    } catch (_) {}

    members = loadedLocal || JSON.parse(JSON.stringify(officialSeed));
    recomputeGenerationsAndDivergences();

    const savedRef = localStorage.getItem(STORAGE_KEYS.REF);
    if (savedRef && members.some((m) => m.id === savedRef)) {
      referenceId = savedRef;
    }

    populateSelect($('welcome-father'), (m) => m.gender !== 'F');
    populateSelect($('welcome-mother'), (m) => m.gender !== 'M');
    populateSelect($('welcome-spouse'));
    renderWelcomePeople();
    updateSyncBadge();

    if (apiUrl) await syncFromApi(true);
    else if (csvUrl) await syncFromCsv(csvUrl, true);
  }

  // Eventos Welcome
  $('welcome-name-input').addEventListener('input', handleWelcomeTyping);
  $('welcome-name-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('btn-welcome-enter').click(); });
  $('btn-welcome-enter').addEventListener('click', async () => {
    const raw = $('welcome-name-input').value.trim();
    if (!raw) { showToast('Digite seu nome ou escolha alguém da lista.', true); return; }
    const norm = normalizeStr(raw);
    const existing = members.find((m) => normalizeStr(m.name) === norm)
      || (norm.length >= 4 ? members.find((m) => normalizeStr(m.name).includes(norm)) : null);
    if (existing) { enterAs(existing.id); return; }

    let id = slugify(raw);
    if (members.some((m) => m.id === id)) id = `${id}_${Date.now().toString().slice(-4)}`;
    const sp = $('welcome-spouse').value || null;
    const newMember = {
      id,
      name: raw,
      gender: $('welcome-gender').value,
      spelling: 'auto',
      birth: $('welcome-birth').value.trim(),
      death: '',
      location: $('welcome-location').value.trim() || 'Viçosa do Ceará, CE',
      fatherId: $('welcome-father').value || null,
      motherId: $('welcome-mother').value || null,
      spouseId: sp,
      spouseIds: sp ? [sp] : [],
      branch: 'Colaboração Familiar',
      status_confirmacao: 'confirmado',
      uncertain: false,
      nivel_confianca: 'alto',
      fonte: 'Cadastro do próprio familiar no site',
      familysearch_id: null,
      photo: null,
      notes: 'Cadastrado na tela de boas-vindas.'
    };
    members.push(newMember);
    addLog('CADASTROU-SE', newMember.name);
    recomputeGenerationsAndDivergences();
    saveLocal();
    if (apiUrl) await pushToApi({ action: 'upsert', member: newMember });
    enterAs(newMember.id);
    showToast(`Bem-vindo(a) à árvore, ${newMember.name}!`);
  });

  $('btn-enter-joao').addEventListener('click', () => {
    const jv = members.find((m) => m.id === 'joao_vitor') || members[0];
    if (jv) enterAs(jv.id);
  });
  $('btn-welcome-sync').addEventListener('click', () => $('sync-overlay').classList.remove('hidden'));
  $('btn-switch-person').addEventListener('click', openWelcome);

  // Navegação por abas
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentView = tab.getAttribute('data-view');
      document.querySelectorAll('.nav-tab').forEach((t) => t.classList.toggle('active', t === tab));
      $('view-story').classList.toggle('hidden', currentView !== 'story');
      $('view-tree').classList.toggle('hidden', currentView !== 'tree');
      $('view-insights').classList.toggle('hidden', currentView !== 'insights');
      if (currentView === 'tree') {
        renderTreeView();
        setTimeout(centerTreeOnRef, 40);
      }
      if (currentView === 'insights') renderInsightsView();
    });
  });

  // Filtros História
  $('story-search').addEventListener('input', renderStoryView);
  $('story-branch-filter').addEventListener('change', renderStoryView);
  $('story-spelling-filter').addEventListener('change', renderStoryView);

  // Controles Árvore Visual
  $('btn-tree-center').addEventListener('click', centerTreeOnRef);
  $('btn-zoom-in').addEventListener('click', () => { zoomFactor = Math.min(1.5, +(zoomFactor + 0.1).toFixed(2)); renderTreeView(); });
  $('btn-zoom-out').addEventListener('click', () => { zoomFactor = Math.max(0.45, +(zoomFactor - 0.1).toFixed(2)); renderTreeView(); });
  $('btn-zoom-reset').addEventListener('click', () => { zoomFactor = 1; renderTreeView(); });

  // Editor
  $('btn-add-person').addEventListener('click', () => openNewPersonFromParent(null));
  $('btn-close-editor').addEventListener('click', closeEditor);
  $('btn-cancel-editor').addEventListener('click', closeEditor);
  $('btn-save-person').addEventListener('click', saveEditor);
  $('btn-delete-person').addEventListener('click', deleteEditingPerson);
  $('edit-photo-file').addEventListener('change', (e) => handlePhotoFileSelect(e.target.files[0]));
  $('edit-photo-url').addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (val) setPhotoPreview(val, $('edit-name').value);
  });
  $('btn-clear-photo').addEventListener('click', () => {
    $('edit-photo-file').value = '';
    setPhotoPreview(null, $('edit-name').value);
  });

  // Modal Sincronização
  $('btn-open-sync').addEventListener('click', () => $('sync-overlay').classList.remove('hidden'));
  $('btn-insights-sync').addEventListener('click', () => $('sync-overlay').classList.remove('hidden'));
  $('btn-close-sync').addEventListener('click', () => $('sync-overlay').classList.add('hidden'));

  $('btn-connect-api').addEventListener('click', async () => {
    const val = $('sync-api-url').value.trim();
    if (!val) { showToast('Cole a URL do App da Web (/exec) do Google Apps Script.', true); return; }
    apiUrl = val;
    localStorage.setItem(STORAGE_KEYS.API, apiUrl);
    updateSyncBadge();
    await syncFromApi(false);
  });

  $('btn-seed-api').addEventListener('click', () => {
    const val = $('sync-api-url').value.trim() || apiUrl;
    if (!val) { showToast('Informe primeiro a URL do App da Web (/exec).', true); return; }
    apiUrl = val;
    localStorage.setItem(STORAGE_KEYS.API, apiUrl);
    updateSyncBadge();
    showConfirm('Enviar base para a planilha', `Isso enviará os ${members.length} familiares atuais para a aba Familia da sua planilha compartilhada. Continuar?`, async () => {
      await pushToApi({ action: 'seed', members });
      showToast(`Base com ${members.length} familiares enviada para a planilha!`);
    });
  });

  $('btn-copy-family-link').addEventListener('click', async () => {
    const val = $('sync-api-url').value.trim() || apiUrl;
    if (!val) { showToast('Cole primeiro a URL do App da Web.', true); return; }
    const base = window.location.href.split('?')[0];
    const full = `${base}?api=${encodeURIComponent(val)}`;
    try {
      await navigator.clipboard.writeText(full);
      showToast('Link da família já conectado copiado!');
    } catch (_) {
      prompt('Copie o link abaixo para enviar aos familiares:', full);
    }
  });

  $('btn-disconnect-api').addEventListener('click', () => {
    apiUrl = '';
    localStorage.removeItem(STORAGE_KEYS.API);
    updateSyncBadge();
    showToast('Planilha desconectada (modo local).');
  });

  $('btn-load-csv').addEventListener('click', async () => {
    const val = $('sync-csv-url').value.trim();
    if (!val) { showToast('Cole a URL CSV publicada do Google Sheets.', true); return; }
    csvUrl = val;
    localStorage.setItem(STORAGE_KEYS.CSV, csvUrl);
    updateSyncBadge();
    await syncFromCsv(csvUrl, false);
  });

  $('btn-share-whatsapp').addEventListener('click', shareChangesOnWhatsApp);
  $('btn-modal-whatsapp').addEventListener('click', shareChangesOnWhatsApp);
  $('btn-export-json').addEventListener('click', () => {
    downloadFile('familia_morais_moraes.json', JSON.stringify(members, null, 2), 'application/json');
    showToast('JSON exportado!');
  });
  $('btn-export-csv').addEventListener('click', exportCsv);

  $('input-import-json').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const arr = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.membros) ? parsed.membros : null);
        if (!arr || arr.length === 0) throw new Error('inválido');
        members = arr;
        recomputeGenerationsAndDivergences();
        saveLocal();
        renderAll();
        showToast(`JSON importado com ${members.length} familiares!`);
      } catch (_) {
        showToast('Arquivo JSON inválido.', true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  $('btn-reset-official').addEventListener('click', () => {
    showConfirm('Restaurar base oficial', 'Isso substituirá alterações locais pela base oficial publicada (91 familiares). Continuar?', () => {
      members = JSON.parse(JSON.stringify(officialSeed));
      recomputeGenerationsAndDivergences();
      saveLocal();
      renderAll();
      showToast('Base oficial restaurada!');
    });
  });

  // Lightbox
  function openLightbox(src, caption) {
    $('lightbox-img').src = src;
    $('lightbox-caption').textContent = caption || '';
    $('lightbox-overlay').classList.remove('hidden');
  }
  $('btn-close-lightbox').addEventListener('click', () => $('lightbox-overlay').classList.add('hidden'));
  $('lightbox-overlay').addEventListener('click', (e) => {
    if (e.target === $('lightbox-overlay')) $('lightbox-overlay').classList.add('hidden');
  });

  document.addEventListener('DOMContentLoaded', boot);
})();

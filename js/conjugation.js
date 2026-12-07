(function (global) {
  const ToroLex = (global.ToroLex = global.ToroLex || {});

  const PRONOUNS_CASTILIAN = ['Yo', 'Tú', 'Él / Ella / Usted', 'Nosotros/as', 'Vosotros/as', 'Ellos / Ellas / Ustedes'];
  const PRONOUNS_LATAM = ['Yo', 'Tú', 'Él / Ella / Usted', 'Nosotros/as', 'Ustedes', 'Ellos / Ellas / Ustedes'];
  const REFL_PRONOUNS = ['me', 'te', 'se', 'nos', 'os', 'se'];

  // Auxiliary HABER conjugations for all compound tenses
  const HABER = {
    presente: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
    imperfecto: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
    indefinido: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'],
    futuro: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'],
    condicional: ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'],
    subjPresente: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
    subjImpRa: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'],
    subjImpSe: ['hubiese', 'hubieses', 'hubiese', 'hubiésemos', 'hubieseis', 'hubiesen'],
    subjFuturo: ['hubiere', 'hubieres', 'hubiere', 'hubiéremos', 'hubiereis', 'hubieren']
  };

  // Curated irregular verb data (fully accurate RAE Castilian forms)
  // Fields: pres (6), imp (6), pret (6), futStem, subjPres (6), subjImpStem, ger, part, impTu, impVos, type
  const IRREGULARS = {
    ser: {
      type: 'irregular',
      pres: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
      imp: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
      pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      subjPres: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
      subjImpStem: 'fue',
      ger: 'siendo', part: 'sido', impTu: 'sé', impVos: 'sed'
    },
    estar: {
      type: 'irregular',
      pres: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      pret: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
      subjPres: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
      subjImpStem: 'estuvie',
      ger: 'estando', part: 'estado', impTu: 'está'
    },
    ir: {
      type: 'irregular',
      pres: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
      imp: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
      pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      subjPres: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
      subjImpStem: 'fue',
      ger: 'yendo', part: 'ido', impTu: 've', impNos: 'vamos', impVos: 'id'
    },
    haber: {
      type: 'irregular',
      pres: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
      pret: ['hube', 'hubiste', 'hubo', 'hubimos', 'hubisteis', 'hubieron'],
      futStem: 'habr',
      subjPres: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
      subjImpStem: 'hubie',
      ger: 'habiendo', part: 'habido', impTu: 'he'
    },
    tener: {
      type: 'irregular',
      pres: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
      pret: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
      futStem: 'tendr',
      subjPres: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'],
      subjImpStem: 'tuvie',
      ger: 'teniendo', part: 'tenido', impTu: 'ten'
    },
    hacer: {
      type: 'irregular',
      pres: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
      pret: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
      futStem: 'har',
      subjPres: ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'],
      subjImpStem: 'hicie',
      ger: 'haciendo', part: 'hecho', impTu: 'haz'
    },
    poder: {
      type: 'irregular',
      pres: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
      pret: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
      futStem: 'podr',
      subjPres: ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'],
      subjImpStem: 'pudie',
      ger: 'pudiendo', part: 'podido', impTu: 'puede'
    },
    decir: {
      type: 'irregular',
      pres: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
      pret: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
      futStem: 'dir',
      subjPres: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'],
      subjImpStem: 'dije',
      ger: 'diciendo', part: 'dicho', impTu: 'di'
    },
    venir: {
      type: 'irregular',
      pres: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
      pret: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
      futStem: 'vendr',
      subjPres: ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'],
      subjImpStem: 'vinie',
      ger: 'viniendo', part: 'venido', impTu: 'ven'
    },
    ver: {
      type: 'irregular',
      pres: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
      imp: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
      pret: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
      subjPres: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'],
      subjImpStem: 'vie',
      ger: 'viendo', part: 'visto', impTu: 've'
    },
    dar: {
      type: 'irregular',
      pres: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
      pret: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
      subjPres: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
      subjImpStem: 'die',
      ger: 'dando', part: 'dado', impTu: 'da'
    },
    saber: {
      type: 'irregular',
      pres: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
      pret: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
      futStem: 'sabr',
      subjPres: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
      subjImpStem: 'supie',
      ger: 'sabiendo', part: 'sabido', impTu: 'sabe'
    },
    querer: {
      type: 'irregular',
      pres: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
      pret: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
      futStem: 'querr',
      subjPres: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'],
      subjImpStem: 'quisie',
      ger: 'queriendo', part: 'querido', impTu: 'quiere'
    },
    poner: {
      type: 'irregular',
      pres: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
      pret: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
      futStem: 'pondr',
      subjPres: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'],
      subjImpStem: 'pusie',
      ger: 'poniendo', part: 'puesto', impTu: 'pon'
    },
    salir: {
      type: 'irregular',
      pres: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
      futStem: 'saldr',
      subjPres: ['salga', 'salgas', 'salga', 'salgamos', 'salgáis', 'salgan'],
      ger: 'saliendo', part: 'salido', impTu: 'sal'
    },
    traer: {
      type: 'irregular',
      pres: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
      pret: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'],
      subjPres: ['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan'],
      subjImpStem: 'traje',
      ger: 'trayendo', part: 'traído', impTu: 'trae'
    },
    caer: {
      type: 'irregular',
      pres: ['caigo', 'caes', 'cae', 'caemos', 'caéis', 'caen'],
      pret: ['caí', 'caíste', 'cayó', 'caímos', 'caísteis', 'cayeron'],
      subjPres: ['caiga', 'caigas', 'caiga', 'caigamos', 'caigáis', 'caigan'],
      subjImpStem: 'caye',
      ger: 'cayendo', part: 'caído', impTu: 'cae'
    },
    'oír': {
      type: 'irregular',
      pres: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
      pret: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
      subjPres: ['oiga', 'oigas', 'oiga', 'oigamos', 'oigáis', 'oigan'],
      subjImpStem: 'oye',
      ger: 'oyendo', part: 'oído', impTu: 'oye'
    },
    caber: {
      type: 'irregular',
      pres: ['quepo', 'cabes', 'cabe', 'cabemos', 'cabéis', 'caben'],
      pret: ['cupe', 'cupiste', 'cupo', 'cupimos', 'cupisteis', 'cupieron'],
      futStem: 'cabr',
      subjPres: ['quepa', 'quepas', 'quepa', 'quepamos', 'quepáis', 'quepan'],
      subjImpStem: 'cupie',
      ger: 'cabiendo', part: 'cabido', impTu: 'cabe'
    },
    valer: {
      type: 'irregular',
      pres: ['valgo', 'vales', 'vale', 'valemos', 'valéis', 'valen'],
      futStem: 'valdr',
      subjPres: ['valga', 'valgas', 'valga', 'valgamos', 'valgáis', 'valgan'],
      ger: 'valiendo', part: 'valido', impTu: 'vale'
    },
    andar: {
      type: 'irregular',
      pret: ['anduve', 'anduviste', 'anduvo', 'anduvimos', 'anduvisteis', 'anduvieron'],
      subjImpStem: 'anduvie'
    },
    jugar: {
      type: 'stem-changing',
      pres: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
      pret: ['jugué', 'jugaste', 'jugó', 'jugamos', 'jugasteis', 'jugaron'],
      subjPres: ['juegue', 'juegues', 'juegue', 'juguemos', 'juguéis', 'jueguen'],
      impTu: 'juega'
    },
    'reír': {
      type: 'irregular',
      pres: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'],
      pret: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
      subjPres: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'],
      subjImpStem: 'rie',
      ger: 'riendo', part: 'reído', impTu: 'ríe'
    },
    'sonreír': {
      type: 'irregular',
      pres: ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'],
      pret: ['sonreí', 'sonreíste', 'sonrio', 'sonreímos', 'sonreísteis', 'sonrieron'],
      subjPres: ['sonría', 'sonrías', 'sonría', 'sonriamos', 'sonriais', 'sonrían'],
      subjImpStem: 'sonrie',
      ger: 'sonriendo', part: 'sonreído', impTu: 'sonríe'
    },
    abrir: { type: 'irregular', part: 'abierto' },
    cubrir: { type: 'irregular', part: 'cubierto' },
    descubrir: { type: 'irregular', part: 'descubierto' },
    escribir: { type: 'irregular', part: 'escrito' },
    describir: { type: 'irregular', part: 'descrito' },
    romper: { type: 'irregular', part: 'roto' },
    volver: { type: 'stem-changing', stem: ['o', 'ue'], part: 'vuelto' },
    devolver: { type: 'stem-changing', stem: ['o', 'ue'], part: 'devuelto' },
    resolver: { type: 'stem-changing', stem: ['o', 'ue'], part: 'resuelto' },
    morir: { type: 'stem-changing', stem: ['o', 'ue'], pretStem: ['o', 'u'], ger: 'muriendo', part: 'muerto' },
    dormir: { type: 'stem-changing', stem: ['o', 'ue'], pretStem: ['o', 'u'], ger: 'durmiendo' }
  };

  // Prefixed irregular compounds (inherit conjugation from root)
  const COMPOUND_ROOTS = [
    ['mantener', 'tener'], ['obtener', 'tener'], ['contener', 'tener'], ['detener', 'tener'], ['sostener', 'tener'], ['entretener', 'tener'],
    ['deshacer', 'hacer'], ['rehacer', 'hacer'], ['satisfacer', 'hacer'],
    ['suponer', 'poner'], ['proponer', 'poner'], ['disponer', 'poner'], ['exponer', 'poner'], ['imponer', 'poner'], ['componer', 'poner'], ['oponer', 'poner'],
    ['prevenir', 'venir'], ['convenir', 'venir'], ['intervenir', 'venir'], ['provenir', 'venir'],
    ['predecir', 'decir'], ['contradecir', 'decir'], ['bendecir', 'decir'],
    ['distraer', 'traer'], ['atraer', 'traer'], ['extraer', 'traer'],
    ['prever', 'ver'], ['sobresalir', 'salir']
  ];

  // Common stem-changing verbs
  const STEM_E_IE = new Set([
    'pensar', 'cerrar', 'comenzar', 'empezar', 'despertar', 'sentar', 'entender', 'perder',
    'encender', 'defender', 'atender', 'recomendar', 'negar', 'regar', 'fregar', 'temblar',
    'calentar', 'acertar', 'atravesar', 'confesar', 'gobernar', 'manifestar', 'merendar',
    'nevar', 'quebrar', 'sembrar', 'tropezar', 'ascender', 'descender', 'extender', 'tender'
  ]);
  const STEM_O_UE = new Set([
    'contar', 'costar', 'encontrar', 'recordar', 'mostrar', 'probar', 'soñar', 'almorzar',
    'acostar', 'acordar', 'colgar', 'volar', 'sonar', 'rogar', 'apostar', 'aprobar',
    'comprobar', 'consolar', 'demostrar', 'esforzar', 'forzar', 'renovar', 'soltar', 'tostar',
    'mover', 'doler', 'llover', 'morder', 'oler', 'promover', 'soler', 'torcer', 'envolver'
  ]);
  const STEM_IR_E_IE_I = new Set([
    'sentir', 'mentir', 'preferir', 'divertir', 'convertir', 'sugerir', 'referir',
    'advertir', 'consentir', 'digerir', 'herir', 'hervir', 'invertir', 'requerir', 'transferir'
  ]);
  const STEM_IR_E_I = new Set([
    'pedir', 'servir', 'repetir', 'seguir', 'conseguir', 'elegir', 'vestir', 'despedir',
    'medir', 'competir', 'impedir', 'corregir', 'perseguir', 'proseguir', 'rendir', 'teñir'
  ]);
  const DUCIR_VERBS = new Set(['conducir', 'producir', 'traducir', 'introducir', 'reducir', 'deducir', 'inducir', 'seducir']);
  const ZCO_VERBS = new Set(['conocer', 'parecer', 'aparecer', 'desaparecer', 'ofrecer', 'merecer', 'agradecer', 'crecer', 'obedecer', 'permanecer', 'pertenecer', 'reconocer', 'establecer', 'nacer', 'padecer', 'fallecer', 'florecer', 'enriquecer']);

  function replaceLastVowel(stem, fromChar, toStr) {
    const idx = stem.lastIndexOf(fromChar);
    if (idx === -1) return stem;
    return stem.slice(0, idx) + toStr + stem.slice(idx + 1);
  }

  function addEncliticAccent(base, pronoun) {
    // Simple accurate accentuation for reflexive imperatives (levanta + te -> levántate, siente + se -> siéntese)
    const stripped = base.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (base !== stripped) return base + pronoun; // already accented
    const vowels = [];
    for (let i = 0; i < base.length; i++) {
      if ('aeiouáéíóú'.includes(base[i])) vowels.push(i);
    }
    if (vowels.length >= 2) {
      const targetIdx = vowels[vowels.length - 2];
      const map = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
      const ch = base[targetIdx];
      if (map[ch]) {
        return base.slice(0, targetIdx) + map[ch] + base.slice(targetIdx + 1) + pronoun;
      }
    }
    return base + pronoun;
  }

  function applyReflexiveToArray(forms, isReflexive) {
    if (!isReflexive) return forms;
    return forms.map((f, i) => `${REFL_PRONOUNS[i]} ${f}`);
  }

  function buildSubjImp(stem3pl, isRa) {
    const ends = isRa
      ? ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran']
      : ['se', 'ses', 'se', 'semos', 'seis', 'sen'];
    // Accent the vowel before -ramos / -semos
    const accentedStem = stem3pl.replace(/([aei])([^aei]*)$/, (_, v, rest) => {
      const map = { a: 'á', e: 'é', i: 'í' };
      return (map[v] || v) + rest;
    });
    return ends.map((e, idx) => (idx === 3 ? accentedStem : stem3pl) + e);
  }

  function buildSubjFut(stem3pl) {
    const accentedStem = stem3pl.replace(/([aei])([^aei]*)$/, (_, v, rest) => {
      const map = { a: 'á', e: 'é', i: 'í' };
      return (map[v] || v) + rest;
    });
    return ['re', 'res', 're', 'remos', 'reis', 'ren'].map((e, idx) => (idx === 3 ? accentedStem : stem3pl) + e);
  }

  function conjugateBase(infinitive) {
    const raw = (infinitive || '').trim().toLowerCase();
    if (!raw || raw.includes(' ')) return null;

    let isReflexive = false;
    let base = raw;
    if (/(ar|er|ir|ír)se$/.test(raw)) {
      isReflexive = true;
      base = raw.slice(0, -2);
    }

    if (!/(ar|er|ir|ír)$/.test(base) || base.length < 2) {
      return null;
    }

    const ending = base.endsWith('ar') ? 'ar' : (base.endsWith('er') ? 'er' : 'ir');
    const stem = base.slice(0, -2);
    let classification = 'regular';

    // Check compound roots
    let irr = IRREGULARS[base] || null;
    if (!irr) {
      for (const [comp, root] of COMPOUND_ROOTS) {
        if (base === comp && IRREGULARS[root]) {
          const prefix = comp.slice(0, comp.length - root.length);
          const r = IRREGULARS[root];
          irr = {
            type: r.type,
            pres: r.pres ? r.pres.map((x) => prefix + x) : undefined,
            imp: r.imp ? r.imp.map((x) => prefix + x) : undefined,
            pret: r.pret ? r.pret.map((x) => prefix + x) : undefined,
            futStem: r.futStem ? prefix + r.futStem : undefined,
            subjPres: r.subjPres ? r.subjPres.map((x) => prefix + x) : undefined,
            subjImpStem: r.subjImpStem ? prefix + r.subjImpStem : undefined,
            ger: r.ger ? prefix + r.ger : undefined,
            part: r.part ? prefix + r.part : undefined,
            impTu: r.impTu ? prefix + r.impTu : undefined
          };
          break;
        }
      }
    }

    // 1. Presente de Indicativo
    let pres;
    if (irr && irr.pres) {
      pres = [...irr.pres];
      classification = irr.type || 'irregular';
    } else {
      const ends = ending === 'ar'
        ? ['o', 'as', 'a', 'amos', 'áis', 'an']
        : (ending === 'er' ? ['o', 'es', 'e', 'emos', 'éis', 'en'] : ['o', 'es', 'e', 'imos', 'ís', 'en']);
      let bootStem = stem;
      if (STEM_E_IE.has(base) || STEM_IR_E_IE_I.has(base)) {
        bootStem = replaceLastVowel(stem, 'e', 'ie');
        classification = 'stem-changing';
      } else if (STEM_O_UE.has(base) || (irr && irr.stem && irr.stem[0] === 'o')) {
        bootStem = replaceLastVowel(stem, 'o', 'ue');
        if (base === 'oler') bootStem = 'huel';
        classification = 'stem-changing';
      } else if (STEM_IR_E_I.has(base)) {
        bootStem = replaceLastVowel(stem, 'e', 'i');
        classification = 'stem-changing';
      }

      pres = ends.map((e, i) => {
        const s = (i === 3 || i === 4) ? stem : bootStem;
        return s + e;
      });

      // Orthographic / yo-irregular adjustments
      if (DUCIR_VERBS.has(base) || ZCO_VERBS.has(base)) {
        pres[0] = stem.slice(0, -1) + 'zco';
        classification = 'irregular';
      } else if (base.endsWith('ger') || base.endsWith('gir')) {
        pres[0] = bootStem.slice(0, -1) + 'jo';
        if (classification === 'regular') classification = 'spelling-changing';
      } else if (base.endsWith('guir')) {
        pres[0] = bootStem.slice(0, -1) + 'o';
        if (classification === 'regular') classification = 'spelling-changing';
      } else if (base.endsWith('cer') && /[bcdfghjklmnñpqrstvwxyz]cer$/.test(base)) {
        pres[0] = bootStem.slice(0, -1) + 'zo';
        if (classification === 'regular') classification = 'spelling-changing';
      } else if (base.endsWith('uir') && !base.endsWith('guir')) {
        pres = [stem + 'yo', stem + 'yes', stem + 'ye', stem + 'imos', stem + 'ís', stem + 'yen'];
        classification = 'spelling-changing';
      }
    }

    // 2. Pretérito Imperfecto
    let imp;
    if (irr && irr.imp) {
      imp = [...irr.imp];
    } else if (ending === 'ar') {
      imp = ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'].map((e) => stem + e);
    } else {
      imp = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((e) => stem + e);
    }

    // 3. Pretérito Indefinido
    let pret;
    if (irr && irr.pret) {
      pret = [...irr.pret];
    } else if (DUCIR_VERBS.has(base)) {
      const ds = stem.slice(0, -1) + 'j';
      pret = [ds + 'e', ds + 'iste', ds + 'o', ds + 'imos', ds + 'isteis', ds + 'eron'];
      classification = 'irregular';
    } else if (ending === 'ar') {
      let yoStem = stem;
      if (base.endsWith('car')) { yoStem = stem.slice(0, -1) + 'qu'; if (classification === 'regular') classification = 'spelling-changing'; }
      else if (base.endsWith('gar')) { yoStem = stem + 'u'; if (classification === 'regular') classification = 'spelling-changing'; }
      else if (base.endsWith('zar')) { yoStem = stem.slice(0, -1) + 'c'; if (classification === 'regular') classification = 'spelling-changing'; }
      pret = [yoStem + 'é', stem + 'aste', stem + 'ó', stem + 'amos', stem + 'asteis', stem + 'aron'];
    } else {
      let s3 = stem;
      if (STEM_IR_E_IE_I.has(base) || STEM_IR_E_I.has(base)) {
        s3 = replaceLastVowel(stem, 'e', 'i');
      } else if (irr && irr.pretStem) {
        s3 = replaceLastVowel(stem, irr.pretStem[0], irr.pretStem[1]);
      }
      if ((base.endsWith('uir') && !base.endsWith('guir')) || base.endsWith('eer') || base === 'proveer') {
        pret = [stem + 'í', stem + 'íste', stem + 'yó', stem + 'ímos', stem + 'ísteis', stem + 'yeron'];
        if (base.endsWith('uir')) {
          pret[1] = stem + 'iste'; pret[3] = stem + 'imos'; pret[4] = stem + 'isteis';
        }
        if (classification === 'regular') classification = 'spelling-changing';
      } else {
        pret = [stem + 'í', stem + 'iste', s3 + 'ió', stem + 'imos', stem + 'isteis', s3 + 'ieron'];
      }
    }

    // 4. Futuro Simple & Condicional Simple
    const futStem = (irr && irr.futStem) ? irr.futStem : base;
    const fut = ['é', 'ás', 'á', 'emos', 'éis', 'án'].map((e) => futStem + e);
    const cond = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((e) => futStem + e);

    // 5. Presente de Subjuntivo
    let subjPres;
    if (irr && irr.subjPres) {
      subjPres = [...irr.subjPres];
    } else {
      let spStem = pres[0].slice(0, -1); // yo stem
      if (ending === 'ar') {
        if (base.endsWith('car')) spStem = spStem.slice(0, -1) + 'qu';
        else if (base.endsWith('gar')) spStem = spStem + 'u';
        else if (base.endsWith('zar')) spStem = spStem.slice(0, -1) + 'c';
      }
      const spEnds = ending === 'ar'
        ? ['e', 'es', 'e', 'emos', 'éis', 'en']
        : ['a', 'as', 'a', 'amos', 'áis', 'an'];
      let nosStem = spStem;
      if (STEM_E_IE.has(base) || STEM_O_UE.has(base)) {
        nosStem = stem;
        if (base.endsWith('car')) nosStem = stem.slice(0, -1) + 'qu';
        else if (base.endsWith('gar')) nosStem = stem + 'u';
        else if (base.endsWith('zar')) nosStem = stem.slice(0, -1) + 'c';
      } else if (STEM_IR_E_IE_I.has(base)) {
        nosStem = replaceLastVowel(stem, 'e', 'i');
      } else if (irr && irr.pretStem) {
        nosStem = replaceLastVowel(stem, irr.pretStem[0], irr.pretStem[1]);
      } else if (base.endsWith('volver')) {
        nosStem = stem;
      }
      subjPres = spEnds.map((e, i) => ((i === 3 || i === 4) ? nosStem : spStem) + e);
    }

    // 6. Imperfecto & Futuro de Subjuntivo (derived from 3rd person plural pretérito minus -ron)
    const subjImpStem = (irr && irr.subjImpStem) ? irr.subjImpStem : pret[5].replace(/ron$/, '');
    const subjImpRa = buildSubjImp(subjImpStem, true);
    const subjImpSe = buildSubjImp(subjImpStem, false);
    const subjFut = buildSubjFut(subjImpStem);

    // 7. Non-finite forms
    let gerundio = (irr && irr.ger) ? irr.ger : (ending === 'ar' ? stem + 'ando' : stem + 'iendo');
    if (!(irr && irr.ger)) {
      if (STEM_IR_E_IE_I.has(base) || STEM_IR_E_I.has(base)) {
        gerundio = replaceLastVowel(stem, 'e', 'i') + 'iendo';
      } else if ((base.endsWith('uir') && !base.endsWith('guir')) || base.endsWith('eer')) {
        gerundio = stem + 'yendo';
      }
    }
    const participio = (irr && irr.part) ? irr.part : (ending === 'ar' ? stem + 'ado' : stem + 'ido');

    // 8. Imperative
    const impTuBase = (irr && irr.impTu) ? irr.impTu : pres[2];
    const impUstedBase = subjPres[2];
    const impNosBase = (irr && irr.impNos) ? irr.impNos : subjPres[3];
    const impVosBase = (irr && irr.impVos) ? irr.impVos : (base.slice(0, -1) + 'd');
    const impUstedesBase = subjPres[5];

    let impAff;
    if (isReflexive) {
      const nosRefl = impNosBase.replace(/s$/, '') + 'nos';
      const vosRefl = (base === 'ir') ? 'idos' : (impVosBase.replace(/d$/, '') + 'os');
      impAff = [
        '—',
        addEncliticAccent(impTuBase, 'te'),
        addEncliticAccent(impUstedBase, 'se'),
        addEncliticAccent(nosRefl.slice(0, -3), 'nos'),
        vosRefl,
        addEncliticAccent(impUstedesBase, 'se')
      ];
    } else {
      impAff = ['—', impTuBase, impUstedBase, impNosBase, impVosBase, impUstedesBase];
    }

    const impNeg = [
      '—',
      `no ${isReflexive ? 'te ' : ''}${subjPres[1]}`,
      `no ${isReflexive ? 'se ' : ''}${subjPres[2]}`,
      `no ${isReflexive ? 'nos ' : ''}${subjPres[3]}`,
      `no ${isReflexive ? 'os ' : ''}${subjPres[4]}`,
      `no ${isReflexive ? 'se ' : ''}${subjPres[5]}`
    ];

    // Compound tenses helper
    const makeCompound = (auxArr) => auxArr.map((a, i) => `${isReflexive ? REFL_PRONOUNS[i] + ' ' : ''}${a} ${participio}`);

    return {
      infinitive: raw,
      baseInfinitive: base,
      isReflexive,
      classification: (irr && irr.type) ? irr.type : classification,
      nonFinite: {
        infinitivo: raw,
        infinitivoCompuesto: `${isReflexive ? 'haberse' : 'haber'} ${participio}`,
        gerundio: isReflexive ? addEncliticAccent(gerundio, 'se') : gerundio,
        gerundioCompuesto: `${isReflexive ? 'habiéndose' : 'habiendo'} ${participio}`,
        participio
      },
      indicative: {
        presente: applyReflexiveToArray(pres, isReflexive),
        preteritoPerfectoCompuesto: makeCompound(HABER.presente),
        preteritoImperfecto: applyReflexiveToArray(imp, isReflexive),
        preteritoIndefinido: applyReflexiveToArray(pret, isReflexive),
        preteritoPluscuamperfecto: makeCompound(HABER.imperfecto),
        preteritoAnterior: makeCompound(HABER.indefinido),
        futuroSimple: applyReflexiveToArray(fut, isReflexive),
        futuroCompuesto: makeCompound(HABER.futuro),
        condicionalSimple: applyReflexiveToArray(cond, isReflexive),
        condicionalCompuesto: makeCompound(HABER.condicional)
      },
      subjunctive: {
        presente: applyReflexiveToArray(subjPres, isReflexive),
        preteritoPerfecto: makeCompound(HABER.subjPresente),
        preteritoImperfectoRa: applyReflexiveToArray(subjImpRa, isReflexive),
        preteritoImperfectoSe: applyReflexiveToArray(subjImpSe, isReflexive),
        pluscuamperfectoRa: makeCompound(HABER.subjImpRa),
        pluscuamperfectoSe: makeCompound(HABER.subjImpSe),
        futuroSimple: applyReflexiveToArray(subjFut, isReflexive),
        futuroCompuesto: makeCompound(HABER.subjFuturo)
      },
      imperative: {
        afirmativo: impAff,
        negativo: impNeg
      }
    };
  }

  ToroLex.conjugator = {
    PRONOUNS_CASTILIAN,
    PRONOUNS_LATAM,
    TENSE_LABELS: {
      indicative: [
        { key: 'presente', label: 'Presente' },
        { key: 'preteritoPerfectoCompuesto', label: 'Pretérito perfecto compuesto' },
        { key: 'preteritoImperfecto', label: 'Pretérito imperfecto' },
        { key: 'preteritoIndefinido', label: 'Pretérito indefinido' },
        { key: 'preteritoPluscuamperfecto', label: 'Pretérito pluscuamperfecto' },
        { key: 'preteritoAnterior', label: 'Pretérito anterior' },
        { key: 'futuroSimple', label: 'Futuro simple' },
        { key: 'futuroCompuesto', label: 'Futuro compuesto' },
        { key: 'condicionalSimple', label: 'Condicional simple' },
        { key: 'condicionalCompuesto', label: 'Condicional compuesto' }
      ],
      subjunctive: [
        { key: 'presente', label: 'Presente' },
        { key: 'preteritoPerfecto', label: 'Pretérito perfecto' },
        { key: 'preteritoImperfectoRa', label: 'Pretérito imperfecto (-ra / -se)', altKey: 'preteritoImperfectoSe' },
        { key: 'pluscuamperfectoRa', label: 'Pluscuamperfecto (-ra / -se)', altKey: 'pluscuamperfectoSe' },
        { key: 'futuroSimple', label: 'Futuro simple' },
        { key: 'futuroCompuesto', label: 'Futuro compuesto' }
      ],
      imperative: [
        { key: 'afirmativo', label: 'Imperativo afirmativo' },
        { key: 'negativo', label: 'Imperativo negativo' }
      ]
    },
    conjugate(infinitive, customOverride) {
      if (customOverride && customOverride.indicative) {
        return customOverride;
      }
      return conjugateBase(infinitive);
    }
  };
})(window);

(function (global) {
  const ToroLex = (global.ToroLex = global.ToroLex || {});

  // Optional demonstration dataset — never loaded automatically as user content.
  // Users can load it with one click and remove it cleanly at any time.
  ToroLex.demoData = {
    async load() {
      const db = ToroLex.db;
      const fMain = await db.saveFolder({
        id: 'demo_fld_b1',
        name: 'B1 — Spanish Classes',
        description: 'Weekly Spanish B1 class sessions and shared vocabulary notes.',
        icon: '🎓',
        parentId: null,
        isDemo: true
      });
      await db.saveFolder({
        id: 'demo_fld_personal',
        name: 'Personal Vocabulary',
        description: 'Expressions gathered outside class from reading and conversation.',
        icon: '✨',
        parentId: null,
        isDemo: true
      });

      const s1 = await db.saveSession({
        id: 'demo_ses_01',
        number: 1,
        title: 'Daily Routines & Habits',
        topic: 'Daily routines',
        date: '2026-11-15',
        description: 'Reflexive verbs, morning schedules, and idiomatic time expressions.',
        icon: '☀️',
        folderId: fMain.id,
        sections: [
          { id: 'demo_sec_1a', title: 'Vocabulary collected by Taha', order: 0 },
          { id: 'demo_sec_1b', title: 'Vocabulary collected by Friend', order: 1 },
          { id: 'demo_sec_1c', title: "Teacher's expressions", order: 2 }
        ],
        isDemo: true
      });

      const s2 = await db.saveSession({
        id: 'demo_ses_02',
        number: 2,
        title: 'Relationships & Communication',
        topic: 'Relationships and communication',
        date: '2026-11-22',
        description: 'Expressing opinions, disagreements, empathy, and social dynamics.',
        icon: '💬',
        folderId: fMain.id,
        sections: [
          { id: 'demo_sec_2a', title: 'Vocabulary collected by Taha', order: 0 },
          { id: 'demo_sec_2b', title: 'Vocabulary collected by Friend', order: 1 },
          { id: 'demo_sec_2c', title: "Teacher's expressions", order: 2 }
        ],
        isDemo: true
      });

      const entries = [
        {
          id: 'demo_voc_01', word: 'madrugar', meaning: 'to wake up early', partOfSpeech: 'verb',
          explanation: 'Very common in Spain to describe getting up at dawn or earlier than usual.',
          exampleEs: 'Entre semana siempre madrugo para estudiar antes de clase.',
          exampleEn: 'On weekdays I always get up early to study before class.',
          synonyms: ['levantarse temprano'], antonyms: ['trasnochar'], related: ['la madrugada'],
          contributor: 'Taha', verbMeta: { irregularity: 'spelling-changing', reflexive: false },
          primarySessionId: s1.id, primarySectionId: 'demo_sec_1a'
        },
        {
          id: 'demo_voc_02', word: 'acostarse', meaning: 'to go to bed', partOfSpeech: 'verb',
          explanation: 'Stem-changing reflexive verb (o → ue).',
          exampleEs: 'Anoche nos acostamos tarde después de repasar los apuntes.',
          exampleEn: 'Last night we went to bed late after reviewing the notes.',
          synonyms: ['irse a la cama'], antonyms: ['levantarse', 'despertarse'], related: ['el descanso'],
          contributor: 'Friend', verbMeta: { irregularity: 'stem-changing', reflexive: true },
          primarySessionId: s1.id, primarySectionId: 'demo_sec_1b'
        },
        {
          id: 'demo_voc_03', word: 'la costumbre', meaning: 'habit, custom', partOfSpeech: 'noun',
          explanation: 'Feminine noun despite ending in -e; frequently used with "tener la costumbre de".',
          exampleEs: 'Tengo la costumbre de leer diez páginas en español cada noche.',
          exampleEn: 'I have the habit of reading ten pages in Spanish every night.',
          synonyms: ['el hábito', 'la rutina'], antonyms: [], related: ['acostumbrarse'],
          contributor: 'Taha', nounMeta: { gender: 'feminine', article: 'la', singular: 'costumbre', plural: 'costumbres' },
          primarySessionId: s1.id, primarySectionId: 'demo_sec_1a'
        },
        {
          id: 'demo_voc_04', word: 'pegar ojo', meaning: 'to get some sleep / sleep a wink', partOfSpeech: 'idiom',
          explanation: 'Almost always used in the negative ("no pegar ojo") to mean not sleeping at all.',
          exampleEs: 'Con el ruido de la calle no pude pegar ojo en toda la noche.',
          exampleEn: 'With the street noise I could not sleep a wink all night.',
          synonyms: ['conciliar el sueño'], antonyms: ['desvelarse'], related: ['el insomnio'],
          contributor: 'Teacher',
          primarySessionId: s1.id, primarySectionId: 'demo_sec_1c'
        },
        {
          id: 'demo_voc_05', word: 'volver', meaning: 'to return, to come back', partOfSpeech: 'verb',
          explanation: 'Stem-changing verb (o → ue) with irregular past participle "vuelto". Also forms "volver a + infinitive" (to do again).',
          exampleEs: 'Hemos vuelto a practicar el subjuntivo hoy.',
          exampleEn: 'We practiced the subjunctive again today.',
          synonyms: ['regresar'], antonyms: ['marcharse', 'irse'], related: ['la vuelta'],
          contributor: 'Friend', verbMeta: { irregularity: 'stem-changing', reflexive: false },
          primarySessionId: s1.id, primarySectionId: 'demo_sec_1b'
        },
        {
          id: 'demo_voc_06', word: 'entenderse', meaning: 'to get along / understand each other', partOfSpeech: 'verb',
          explanation: 'Reciprocal reflexive use of entender (e → ie).',
          exampleEs: 'Aunque pensamos distinto, nos entendemos muy bien.',
          exampleEn: 'Even though we think differently, we get along very well.',
          synonyms: ['llevarse bien', 'comprenderse'], antonyms: ['chocar'], related: ['el entendimiento'],
          contributor: 'Taha', verbMeta: { irregularity: 'stem-changing', reflexive: true },
          primarySessionId: s2.id, primarySectionId: 'demo_sec_2a'
        },
        {
          id: 'demo_voc_07', word: 'la confianza', meaning: 'trust, confidence, closeness', partOfSpeech: 'noun',
          explanation: 'Describes both trust in someone and informal closeness ("tener confianza").',
          exampleEs: 'La confianza se construye poco a poco con hechos.',
          exampleEn: 'Trust is built little by little through actions.',
          synonyms: ['la seguridad', 'la cercanía'], antonyms: ['la desconfianza'], related: ['confiar'],
          contributor: 'Friend', nounMeta: { gender: 'feminine', article: 'la', singular: 'confianza', plural: 'confianzas' },
          primarySessionId: s2.id, primarySectionId: 'demo_sec_2b'
        },
        {
          id: 'demo_voc_08', word: 'sincero', meaning: 'sincere, honest', partOfSpeech: 'adjective',
          explanation: 'Describes frankness and genuine intent in conversation.',
          exampleEs: 'Agradezco una opinión sincera aunque sea difícil de escuchar.',
          exampleEn: 'I appreciate an honest opinion even when it is hard to hear.',
          synonyms: ['honesto', 'franco'], antonyms: ['falso', 'hipócrita'], related: ['la sinceridad'],
          contributor: 'Taha', adjMeta: { masculine: 'sincero', feminine: 'sincera', singular: 'sincero/a', plural: 'sinceros/as' },
          primarySessionId: s2.id, primarySectionId: 'demo_sec_2a'
        },
        {
          id: 'demo_voc_09', word: 'dar la razón', meaning: 'to agree that someone is right', partOfSpeech: 'expression',
          explanation: 'Used with an indirect object pronoun (darle la razón a alguien).',
          exampleEs: 'Después de ver los datos, tuve que darle la razón.',
          exampleEn: 'After seeing the data, I had to admit she was right.',
          synonyms: ['estar de acuerdo'], antonyms: ['llevar la contraria'], related: ['la razón'],
          contributor: 'Teacher',
          primarySessionId: s2.id, primarySectionId: 'demo_sec_2c'
        },
        {
          id: 'demo_voc_10', word: 'ponerse', meaning: 'to become (mood/state), to put on', partOfSpeech: 'verb',
          explanation: 'Irregular verb (pongo, puse, puesto) widely used for sudden emotional changes.',
          exampleEs: 'Se puso muy contento cuando aprobó el examen B1.',
          exampleEn: 'He became very happy when he passed the B1 exam.',
          synonyms: ['volverse'], antonyms: ['quitarse'], related: ['la postura'],
          contributor: 'Friend', verbMeta: { irregularity: 'irregular', reflexive: true },
          primarySessionId: s2.id, primarySectionId: 'demo_sec_2b',
          occurrences: [
            { sessionId: s2.id, sectionId: 'demo_sec_2b', contributor: 'Friend', addedAt: db.nowISO() },
            { sessionId: s1.id, sectionId: 'demo_sec_1b', contributor: 'Friend', addedAt: db.nowISO() }
          ]
        }
      ];

      for (const e of entries) {
        await db.saveVocabulary({ ...e, isDemo: true });
      }
    }
  };
})(window);

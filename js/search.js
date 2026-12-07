(function (global) {
  const ToroLex = (global.ToroLex = global.ToroLex || {});

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function matches(haystack, needleNorm) {
    if (!needleNorm) return true;
    return normalizeText(haystack).includes(needleNorm);
  }

  ToroLex.search = {
    normalizeText,

    globalSearch(query, data) {
      const q = normalizeText(query);
      if (!q) return [];

      const { folders = [], sessions = [], vocabulary = [] } = data;
      const folderMap = new Map(folders.map((f) => [f.id, f]));
      const sessionMap = new Map(sessions.map((s) => [s.id, s]));
      const results = [];

      // 1. Sessions (including direct session number match!)
      const numMatch = q.match(/^(?:session\s*|sesion\s*|s)?0*(\d+)$/i);
      for (const s of sessions) {
        const numStr = String(s.number || '');
        const padded = numStr.padStart(2, '0');
        let score = 0;
        if (numMatch && Number(numMatch[1]) === Number(s.number)) score = 120;
        else if (normalizeText(s.title).startsWith(q)) score = 95;
        else if (matches(s.title, q) || matches(s.topic, q) || matches(s.description, q) || matches(padded, q) || matches(s.date, q)) score = 70;
        else if (s.folderId && folderMap.get(s.folderId) && matches(folderMap.get(s.folderId).name, q)) score = 50;

        if (score > 0) {
          results.push({
            type: 'session',
            id: s.id,
            score,
            title: `Session ${padded} — ${s.title}`,
            subtitle: `${s.topic || ''}${s.date ? ' • ' + s.date : ''}`,
            item: s
          });
        }
      }

      // 2. Folders
      for (const f of folders) {
        let score = 0;
        if (normalizeText(f.name).startsWith(q)) score = 90;
        else if (matches(f.name, q) || matches(f.description, q)) score = 60;
        if (score > 0) {
          results.push({
            type: 'folder',
            id: f.id,
            score,
            title: f.name,
            subtitle: f.description || '',
            item: f
          });
        }
      }

      // 3. Vocabulary & Verbs
      for (const v of vocabulary) {
        let score = 0;
        const wordNorm = normalizeText(v.word);
        const meaningNorm = normalizeText(v.meaning);
        if (wordNorm === q) score = 130;
        else if (wordNorm.startsWith(q)) score = 105;
        else if (meaningNorm.startsWith(q)) score = 92;
        else if (wordNorm.includes(q)) score = 85;
        else if (meaningNorm.includes(q)) score = 75;
        else if (
          matches(v.explanation, q) ||
          matches(v.exampleEs, q) ||
          matches(v.exampleEn, q) ||
          (v.synonyms || []).some((x) => matches(x, q)) ||
          (v.antonyms || []).some((x) => matches(x, q)) ||
          (v.related || []).some((x) => matches(x, q)) ||
          matches(v.notes, q) ||
          matches(v.contributor, q)
        ) {
          score = 55;
        }

        if (score > 0) {
          const originSess = v.primarySessionId ? sessionMap.get(v.primarySessionId) : null;
          results.push({
            type: v.partOfSpeech === 'verb' ? 'verb' : 'word',
            id: v.id,
            score,
            title: v.word,
            subtitle: `${v.meaning || ''}${originSess ? ' • S' + String(originSess.number).padStart(2, '0') + ' ' + originSess.title : ''}`,
            item: v
          });
        }
      }

      results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
      return results.slice(0, 60);
    },

    filterVocabulary(vocabulary, sessions, filters) {
      const q = normalizeText(filters.query || '');
      const sessionMap = new Map(sessions.map((s) => [s.id, s]));

      return vocabulary.filter((v) => {
        if (filters.pos && filters.pos !== 'all' && v.partOfSpeech !== filters.pos) return false;
        if (filters.verbFilter === 'verbs' && v.partOfSpeech !== 'verb') return false;
        if (filters.verbFilter === 'non-verbs' && v.partOfSpeech === 'verb') return false;

        const occIds = (v.occurrences || []).map((o) => o.sessionId);
        if (v.primarySessionId && !occIds.includes(v.primarySessionId)) occIds.push(v.primarySessionId);

        if (filters.sessionId && filters.sessionId !== 'all' && !occIds.includes(filters.sessionId)) return false;

        if (filters.folderId && filters.folderId !== 'all') {
          const inFolder = occIds.some((sid) => {
            const s = sessionMap.get(sid);
            return s && s.folderId === filters.folderId;
          });
          if (!inFolder) return false;
        }

        if (filters.date && filters.date.trim()) {
          const dateMatch = occIds.some((sid) => {
            const s = sessionMap.get(sid);
            return s && s.date === filters.date.trim();
          });
          if (!dateMatch) return false;
        }

        if (filters.contributor && filters.contributor !== 'all') {
          const cNorm = normalizeText(filters.contributor);
          const hasC = normalizeText(v.contributor) === cNorm ||
            (v.occurrences || []).some((o) => normalizeText(o.contributor) === cNorm);
          if (!hasC) return false;
        }

        if (q) {
          const blob = [
            v.word, v.meaning, v.explanation, v.exampleEs, v.exampleEn,
            (v.synonyms || []).join(' '), (v.antonyms || []).join(' '), (v.related || []).join(' '),
            v.notes, v.contributor
          ].join(' ');
          if (!matches(blob, q)) return false;
        }
        return true;
      });
    }
  };
})(window);

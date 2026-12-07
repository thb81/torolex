(function (global) {
  const ToroLex = (global.ToroLex = global.ToroLex || {});

  const PACKAGE_FORMAT = 'torolex-package';
  const SCHEMA_VERSION = '1.0.0';

  // Pure-JS Uncompressed ZIP builder & reader (zero external dependencies)
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (let j = 0; j < 8; j++) {
        crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
      }
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function createZipBlob(files) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = encoder.encode(file.name);
      const dataBytes = typeof file.content === 'string' ? encoder.encode(file.content) : file.content;
      const crc = crc32(dataBytes);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); // store (no compression)
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
  }

  function extractJsonFromZipBuffer(buffer) {
    const bytes = new Uint8Array(buffer);
    const dv = new DataView(buffer);
    const decoder = new TextDecoder();
    let offset = 0;
    while (offset + 30 < bytes.length) {
      if (dv.getUint32(offset, true) !== 0x04034b50) break;
      const compression = dv.getUint16(offset + 8, true);
      const compSize = dv.getUint32(offset + 18, true);
      const nameLen = dv.getUint16(offset + 26, true);
      const extraLen = dv.getUint16(offset + 28, true);
      const name = decoder.decode(bytes.slice(offset + 30, offset + 30 + nameLen));
      const dataStart = offset + 30 + nameLen + extraLen;
      const dataEnd = dataStart + compSize;
      if ((name.endsWith('.torolex') || name.endsWith('.json')) && compression === 0) {
        return decoder.decode(bytes.slice(dataStart, dataEnd));
      }
      offset = dataEnd;
    }
    throw new Error('No uncompressed .torolex or .json package found inside ZIP archive.');
  }

  function buildPackage(scope, data, options = {}) {
    const { folders, sessions, vocabulary } = data;
    let outFolders = [];
    let outSessions = [];
    let outVocab = [];

    if (scope === 'full') {
      outFolders = folders;
      outSessions = sessions;
      outVocab = vocabulary;
    } else if (scope === 'folder') {
      const targetId = options.folderId;
      const folderIds = new Set([targetId]);
      // Include child folders recursively
      let changed = true;
      while (changed) {
        changed = false;
        for (const f of folders) {
          if (f.parentId && folderIds.has(f.parentId) && !folderIds.has(f.id)) {
            folderIds.add(f.id);
            changed = true;
          }
        }
      }
      outFolders = folders.filter((f) => folderIds.has(f.id));
      outSessions = sessions.filter((s) => folderIds.has(s.folderId));
      const sessIds = new Set(outSessions.map((s) => s.id));
      outVocab = vocabulary.filter((v) =>
        sessIds.has(v.primarySessionId) || (v.occurrences || []).some((o) => sessIds.has(o.sessionId))
      );
    } else if (scope === 'sessions') {
      const sessIds = new Set(options.sessionIds || []);
      outSessions = sessions.filter((s) => sessIds.has(s.id));
      const fIds = new Set(outSessions.map((s) => s.folderId).filter(Boolean));
      outFolders = folders.filter((f) => fIds.has(f.id));
      outVocab = vocabulary.filter((v) =>
        sessIds.has(v.primarySessionId) || (v.occurrences || []).some((o) => sessIds.has(o.sessionId))
      );
    }

    return {
      format: PACKAGE_FORMAT,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      metadata: {
        app: 'ToroLex',
        scope,
        folderCount: outFolders.length,
        sessionCount: outSessions.length,
        vocabularyCount: outVocab.length
      },
      folders: outFolders,
      sessions: outSessions,
      vocabulary: outVocab
    };
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  function validateAndAnalyze(rawText, existingData) {
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      return { valid: false, error: 'Invalid JSON syntax: ' + err.message };
    }

    if (!parsed || typeof parsed !== 'object') {
      return { valid: false, error: 'Package must be a JSON object.' };
    }
    if (parsed.format !== PACKAGE_FORMAT) {
      return { valid: false, error: `Unrecognized package format. Expected "${PACKAGE_FORMAT}".` };
    }
    if (!parsed.schemaVersion || !String(parsed.schemaVersion).startsWith('1.')) {
      return { valid: false, error: `Incompatible schema version "${parsed.schemaVersion || 'missing'}". Supported: 1.x.` };
    }

    const impFolders = Array.isArray(parsed.folders) ? parsed.folders : [];
    const impSessions = Array.isArray(parsed.sessions) ? parsed.sessions : [];
    const impVocab = Array.isArray(parsed.vocabulary) ? parsed.vocabulary : [];

    // Detect duplicates & conflicts
    const norm = ToroLex.search.normalizeText;
    const existingWordsByNorm = new Map(existingData.vocabulary.map((v) => [norm(v.word), v]));
    const existingSessionsById = new Map(existingData.sessions.map((s) => [s.id, s]));

    const duplicateWords = [];
    const newWords = [];
    for (const v of impVocab) {
      if (!v || !v.word) continue;
      const match = existingWordsByNorm.get(norm(v.word));
      if (match) duplicateWords.push({ imported: v, existing: match });
      else newWords.push(v);
    }

    const sessionConflicts = impSessions.filter((s) => existingSessionsById.has(s.id));

    return {
      valid: true,
      pkg: parsed,
      summary: {
        schemaVersion: parsed.schemaVersion,
        exportedAt: parsed.exportedAt || '',
        folders: impFolders,
        sessions: impSessions,
        vocabularyCount: impVocab.length,
        newWordsCount: newWords.length,
        duplicateWords,
        sessionConflicts
      }
    };
  }

  async function executeImport(pkg, existingData, options) {
    const db = ToroLex.db;
    const norm = ToroLex.search.normalizeText;
    let targetFolderId = options.destinationFolderId || null;

    if (targetFolderId === '__NEW__' && options.newFolderName) {
      const created = await db.saveFolder({ name: options.newFolderName, icon: '📂' });
      targetFolderId = created.id;
    }

    // 1. Import folders (if preserving package folders when targetFolderId === '__KEEP__')
    const folderIdMap = new Map();
    let foldersImported = 0;
    if (targetFolderId === '__KEEP__') {
      for (const f of (pkg.folders || [])) {
        const existing = existingData.folders.find((ef) => ef.id === f.id || norm(ef.name) === norm(f.name));
        if (existing) {
          folderIdMap.set(f.id, existing.id);
        } else {
          const saved = await db.saveFolder({ ...f, id: f.id || db.generateId('fld') });
          folderIdMap.set(f.id, saved.id);
          foldersImported++;
        }
      }
    }

    // 2. Import sessions
    const sessionIdMap = new Map();
    let sessionsImported = 0;
    for (const s of (pkg.sessions || [])) {
      const destFolder = targetFolderId === '__KEEP__'
        ? (folderIdMap.get(s.folderId) || null)
        : (targetFolderId || null);
      const saved = await db.saveSession({
        ...s,
        id: s.id || db.generateId('ses'),
        folderId: destFolder
      });
      sessionIdMap.set(s.id, saved.id);
      sessionsImported++;
    }

    // 3. Import vocabulary with duplicate strategy (merge | skip | overwrite)
    const strategy = options.duplicateStrategy || 'merge';
    const existingByNorm = new Map(existingData.vocabulary.map((v) => [norm(v.word), v]));
    let wordsAdded = 0;
    let wordsMerged = 0;
    let wordsSkipped = 0;

    for (const v of (pkg.vocabulary || [])) {
      if (!v || !v.word) continue;
      const mappedPrimary = sessionIdMap.get(v.primarySessionId) || v.primarySessionId || (sessionsImported === 1 ? Array.from(sessionIdMap.values())[0] : null);
      const mappedOcc = (Array.isArray(v.occurrences) ? v.occurrences : []).map((o) => ({
        ...o,
        sessionId: sessionIdMap.get(o.sessionId) || o.sessionId
      }));
      if (mappedPrimary && !mappedOcc.some((o) => o.sessionId === mappedPrimary)) {
        mappedOcc.unshift({
          sessionId: mappedPrimary,
          sectionId: v.primarySectionId || null,
          contributor: v.contributor || '',
          addedAt: db.nowISO()
        });
      }

      const existing = existingByNorm.get(norm(v.word));
      if (!existing) {
        await db.saveVocabulary({
          ...v,
          id: v.id || db.generateId('voc'),
          primarySessionId: mappedPrimary,
          occurrences: mappedOcc
        });
        wordsAdded++;
      } else if (strategy === 'skip') {
        wordsSkipped++;
      } else if (strategy === 'merge') {
        // Preserve existing record, link new session occurrences without creating duplicate word
        const combinedOcc = [...(existing.occurrences || [])];
        for (const mo of mappedOcc) {
          if (mo.sessionId && !combinedOcc.some((co) => co.sessionId === mo.sessionId)) {
            combinedOcc.push(mo);
          }
        }
        await db.saveVocabulary({
          ...existing,
          meaning: existing.meaning || v.meaning,
          explanation: existing.explanation || v.explanation,
          exampleEs: existing.exampleEs || v.exampleEs,
          exampleEn: existing.exampleEn || v.exampleEn,
          occurrences: combinedOcc
        });
        wordsMerged++;
      } else if (strategy === 'overwrite') {
        const combinedOcc = [...(existing.occurrences || [])];
        for (const mo of mappedOcc) {
          if (mo.sessionId && !combinedOcc.some((co) => co.sessionId === mo.sessionId)) {
            combinedOcc.push(mo);
          }
        }
        await db.saveVocabulary({
          ...existing,
          ...v,
          id: existing.id,
          primarySessionId: existing.primarySessionId || mappedPrimary,
          occurrences: combinedOcc
        });
        wordsMerged++;
      }
    }

    return { foldersImported, sessionsImported, wordsAdded, wordsMerged, wordsSkipped };
  }

  const MASTER_AI_PROMPT = `You are a Spanish lexicographer and structured data assistant preparing an official import package for **ToroLex** (Schema Version ${SCHEMA_VERSION}).

INSTRUCTIONS:
1. Analyze every Spanish word, verb, noun, adjective, adverb, idiom, or multi-word expression I paste below.
2. NEVER silently omit any entry from my list. Preserve every single item.
3. Identify the accurate grammatical category (partOfSpeech) for each entry using ONLY one of:
   "noun", "verb", "adjective", "adverb", "pronoun", "preposition", "conjunction", "expression", "idiom", "phrasal", "other".
4. Provide accurate English meanings and concise usage explanations when helpful.
5. Write one natural Spanish example sentence (exampleEs) and its accurate English translation (exampleEn) for each entry.
6. Provide genuine Spanish synonyms and antonyms ONLY when accurate equivalents exist—never invent forced synonyms or antonyms (leave arrays empty [] if none apply).
7. For nouns, populate nounMeta { gender ("masculine"|"feminine"|"both"), article ("el"|"la"|"los"|"las"), singular, plural } when applicable.
8. For adjectives, populate adjMeta { masculine, feminine, singular, plural } when applicable.
9. For verbs:
   - Use the infinitive form in "word".
   - Set verbMeta { irregularity: "regular"|"irregular"|"stem-changing"|"spelling-changing", reflexive: true|false }.
   - ToroLex has a built-in Castilian & Latin American conjugation engine; only supply customConjugation if the verb is defective or highly unusual. Never invent fake conjugations.
10. Preserve original speaker/contributor names (e.g., "Taha", "Friend", "Teacher") in the "contributor" field.
11. If the input contains multiple contributors or thematic groups, create corresponding custom sections inside the session's "sections" array and link each word's "primarySectionId" to its matching section ID.
12. Use any session title, session number, topic, date (YYYY-MM-DD), or folder name I provide. If omitted, infer a clean descriptive title and use today's date.
13. Return ONLY valid, raw JSON matching the exact ToroLex schema below (no markdown commentary outside the JSON). Instruct me to save it as a ".torolex" file or paste it directly into ToroLex -> Import / Export.

OFFICIAL TOROLEX SCHEMA (v${SCHEMA_VERSION}):
{
  "format": "torolex-package",
  "schemaVersion": "${SCHEMA_VERSION}",
  "exportedAt": "2026-12-06T12:00:00.000Z",
  "metadata": { "app": "ToroLex", "scope": "sessions" },
  "folders": [
    { "id": "fld_01", "name": "B1 — Spanish Classes", "description": "", "icon": "📚", "parentId": null }
  ],
  "sessions": [
    {
      "id": "ses_01",
      "number": 1,
      "title": "Session Title",
      "topic": "Main Topic",
      "date": "2026-12-06",
      "description": "",
      "icon": "📖",
      "folderId": "fld_01",
      "sections": [
        { "id": "sec_1", "title": "Vocabulary collected by Student 1", "order": 0 },
        { "id": "sec_2", "title": "Teacher's Expressions", "order": 1 }
      ]
    }
  ],
  "vocabulary": [
    {
      "id": "voc_01",
      "word": "ponerse de acuerdo",
      "meaning": "to reach an agreement / to agree",
      "partOfSpeech": "expression",
      "explanation": "Used when two or more people align on a plan or decision.",
      "exampleEs": "Al final nos pusimos de acuerdo sobre la fecha del viaje.",
      "exampleEn": "In the end we agreed on the date of the trip.",
      "synonyms": ["acordar", "convenir"],
      "antonyms": ["discrepar"],
      "related": ["el acuerdo"],
      "pronunciation": "",
      "notes": "",
      "contributor": "Teacher",
      "nounMeta": { "gender": "", "article": "", "singular": "", "plural": "" },
      "adjMeta": { "masculine": "", "feminine": "", "singular": "", "plural": "" },
      "verbMeta": { "irregularity": "auto", "reflexive": false, "customConjugation": null },
      "primarySessionId": "ses_01",
      "primarySectionId": "sec_2",
      "occurrences": [
        { "sessionId": "ses_01", "sectionId": "sec_2", "contributor": "Teacher" }
      ]
    }
  ]
}

--- PASTE YOUR VOCABULARY LIST & SESSION DETAILS BELOW ---
`;

  ToroLex.io = {
    PACKAGE_FORMAT,
    SCHEMA_VERSION,
    MASTER_AI_PROMPT,
    buildPackage,
    validateAndAnalyze,
    executeImport,
    extractJsonFromZipBuffer,

    exportTorolex(scope, data, options, filename) {
      const pkg = buildPackage(scope, data, options);
      const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' });
      triggerDownload(blob, filename || `torolex-${scope}-${new Date().toISOString().slice(0, 10)}.torolex`);
    },

    exportZipBackup(data) {
      const pkg = buildPackage('full', data);
      const readme = `ToroLex Full Backup Archive\nExported: ${pkg.exportedAt}\nSchema: ${SCHEMA_VERSION}\nSessions: ${pkg.sessions.length}\nVocabulary: ${pkg.vocabulary.length}\n\nImport this .zip directly into ToroLex -> Import / Export.`;
      const zipBlob = createZipBlob([
        { name: 'torolex-backup.torolex', content: JSON.stringify(pkg, null, 2) },
        { name: 'README.txt', content: readme }
      ]);
      triggerDownload(zipBlob, `ToroLex-Backup-${new Date().toISOString().slice(0, 10)}.zip`);
    }
  };
})(window);

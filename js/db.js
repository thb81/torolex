(function (global) {
  const ToroLex = (global.ToroLex = global.ToroLex || {});

  const DB_NAME = 'ToroLexDB';
  const DB_VERSION = 1;
  const STORES = ['folders', 'sessions', 'vocabulary', 'settings'];

  const DEFAULT_SETTINGS = {
    id: 'user_settings',
    username: 'student',
    displayName: 'Spanish Student',
    avatar: '',
    theme: 'dark',
    accent: 'burgundy',
    language: 'en',
    spanishVariety: 'castilian',
    introEnabled: true,
    reducedMotion: false,
    defaultVocabView: 'cards',
    lastConjugationMood: 'indicative',
    lastConjugationTenses: ['presente']
  };

  function generateId(prefix) {
    const rand = Math.random().toString(36).slice(2, 9);
    return `${prefix}_${Date.now().toString(36)}_${rand}`;
  }

  function nowISO() {
    return new Date().toISOString();
  }

  // Fallback in-memory storage if IndexedDB is blocked in a restricted preview iframe
  const memoryStore = {
    folders: new Map(),
    sessions: new Map(),
    vocabulary: new Map(),
    settings: new Map([['user_settings', { ...DEFAULT_SETTINGS }]])
  };

  let dbInstance = null;
  let usingMemoryFallback = false;

  function openDB() {
    if (dbInstance) return Promise.resolve(dbInstance);
    if (usingMemoryFallback) return Promise.resolve(null);

    return new Promise((resolve) => {
      try {
        if (!global.indexedDB) {
          usingMemoryFallback = true;
          resolve(null);
          return;
        }
        const req = global.indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (event) => {
          const db = event.target.result;
          // Schema v1 creation & future-safe migration scaffold
          if (!db.objectStoreNames.contains('folders')) {
            const fs = db.createObjectStore('folders', { keyPath: 'id' });
            fs.createIndex('parentId', 'parentId', { unique: false });
          }
          if (!db.objectStoreNames.contains('sessions')) {
            const ss = db.createObjectStore('sessions', { keyPath: 'id' });
            ss.createIndex('folderId', 'folderId', { unique: false });
            ss.createIndex('date', 'date', { unique: false });
          }
          if (!db.objectStoreNames.contains('vocabulary')) {
            const vs = db.createObjectStore('vocabulary', { keyPath: 'id' });
            vs.createIndex('word', 'word', { unique: false });
            vs.createIndex('partOfSpeech', 'partOfSpeech', { unique: false });
            vs.createIndex('primarySessionId', 'primarySessionId', { unique: false });
          }
          if (!db.objectStoreNames.contains('settings')) {
            db.createObjectStore('settings', { keyPath: 'id' });
          }
        };
        req.onsuccess = () => {
          dbInstance = req.result;
          resolve(dbInstance);
        };
        req.onerror = () => {
          usingMemoryFallback = true;
          resolve(null);
        };
      } catch (e) {
        usingMemoryFallback = true;
        resolve(null);
      }
    });
  }

  async function txGetAll(storeName) {
    const db = await openDB();
    if (!db) return Array.from(memoryStore[storeName].values());
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function txGet(storeName, id) {
    const db = await openDB();
    if (!db) return memoryStore[storeName].get(id) || null;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function txPut(storeName, value) {
    const db = await openDB();
    if (!db) {
      memoryStore[storeName].set(value.id, value);
      return value;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve(value);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function txDelete(storeName, id) {
    const db = await openDB();
    if (!db) {
      memoryStore[storeName].delete(id);
      return;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function txClear(storeName) {
    const db = await openDB();
    if (!db) {
      memoryStore[storeName].clear();
      return;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  ToroLex.db = {
    SCHEMA_VERSION: DB_VERSION,
    DEFAULT_SETTINGS,
    generateId,
    nowISO,

    async init() {
      await openDB();
      let settings = await txGet('settings', 'user_settings');
      if (!settings) {
        settings = { ...DEFAULT_SETTINGS };
        await txPut('settings', settings);
      }
      return { settings, usingMemoryFallback };
    },

    async getAllData() {
      const [folders, sessions, vocabulary, settingsRec] = await Promise.all([
        txGetAll('folders'),
        txGetAll('sessions'),
        txGetAll('vocabulary'),
        txGet('settings', 'user_settings')
      ]);
      const settings = { ...DEFAULT_SETTINGS, ...(settingsRec || {}) };
      folders.sort((a, b) => (a.order || 0) - (b.order || 0));
      return { folders, sessions, vocabulary, settings };
    },

    async saveSettings(patch) {
      const current = (await txGet('settings', 'user_settings')) || { ...DEFAULT_SETTINGS };
      const updated = { ...DEFAULT_SETTINGS, ...current, ...patch, id: 'user_settings' };
      await txPut('settings', updated);
      return updated;
    },

    // Folders
    async saveFolder(folderData) {
      const existing = folderData.id ? await txGet('folders', folderData.id) : null;
      const folder = {
        id: existing ? existing.id : (folderData.id || generateId('fld')),
        name: (folderData.name || 'Untitled Folder').trim(),
        description: folderData.description || '',
        icon: folderData.icon || '📁',
        coverImage: folderData.coverImage || '',
        parentId: folderData.parentId || null,
        order: folderData.order !== undefined ? folderData.order : (existing ? existing.order : Date.now()),
        isDemo: Boolean(folderData.isDemo),
        createdAt: existing ? existing.createdAt : (folderData.createdAt || nowISO()),
        updatedAt: nowISO()
      };
      await txPut('folders', folder);
      return folder;
    },

    async deleteFolderSafe(folderId, options = { mode: 'move', targetFolderId: null }) {
      const [allFolders, allSessions, allVocab] = await Promise.all([
        txGetAll('folders'),
        txGetAll('sessions'),
        txGetAll('vocabulary')
      ]);
      // Re-parent child folders safely
      for (const f of allFolders) {
        if (f.parentId === folderId) {
          f.parentId = options.mode === 'move' ? (options.targetFolderId || null) : null;
          f.updatedAt = nowISO();
          await txPut('folders', f);
        }
      }
      const affectedSessions = allSessions.filter((s) => s.folderId === folderId);
      if (options.mode === 'delete_sessions') {
        for (const s of affectedSessions) {
          await this.deleteSessionSafe(s.id, { deleteExclusiveWords: false });
        }
      } else {
        for (const s of affectedSessions) {
          s.folderId = options.targetFolderId || null;
          s.updatedAt = nowISO();
          await txPut('sessions', s);
        }
      }
      await txDelete('folders', folderId);
    },

    // Sessions
    async saveSession(sessionData) {
      const existing = sessionData.id ? await txGet('sessions', sessionData.id) : null;
      const session = {
        id: existing ? existing.id : (sessionData.id || generateId('ses')),
        number: sessionData.number !== undefined && sessionData.number !== '' ? Number(sessionData.number) : 1,
        title: (sessionData.title || 'Untitled Session').trim(),
        topic: sessionData.topic || '',
        date: sessionData.date || new Date().toISOString().slice(0, 10),
        description: sessionData.description || '',
        icon: sessionData.icon || '📖',
        coverImage: sessionData.coverImage || '',
        folderId: sessionData.folderId || null,
        sections: Array.isArray(sessionData.sections) ? sessionData.sections : (existing ? existing.sections : []),
        isDemo: Boolean(sessionData.isDemo),
        createdAt: existing ? existing.createdAt : (sessionData.createdAt || nowISO()),
        updatedAt: nowISO()
      };
      await txPut('sessions', session);
      return session;
    },

    async deleteSessionSafe(sessionId, options = { deleteExclusiveWords: false }) {
      const allVocab = await txGetAll('vocabulary');
      for (const v of allVocab) {
        const occ = Array.isArray(v.occurrences) ? v.occurrences : [];
        const remaining = occ.filter((o) => o.sessionId !== sessionId);
        const wasLinked = occ.length !== remaining.length || v.primarySessionId === sessionId;
        if (!wasLinked) continue;

        if (remaining.length === 0 && options.deleteExclusiveWords) {
          await txDelete('vocabulary', v.id);
        } else {
          v.occurrences = remaining;
          if (v.primarySessionId === sessionId) {
            v.primarySessionId = remaining[0] ? remaining[0].sessionId : null;
            v.primarySectionId = remaining[0] ? remaining[0].sectionId : null;
          }
          v.updatedAt = nowISO();
          await txPut('vocabulary', v);
        }
      }
      await txDelete('sessions', sessionId);
    },

    // Vocabulary
    async saveVocabulary(entryData) {
      const existing = entryData.id ? await txGet('vocabulary', entryData.id) : null;
      let occurrences = Array.isArray(entryData.occurrences)
        ? entryData.occurrences
        : (existing && Array.isArray(existing.occurrences) ? [...existing.occurrences] : []);

      const primarySessionId = entryData.primarySessionId !== undefined
        ? entryData.primarySessionId
        : (existing ? existing.primarySessionId : null);
      const primarySectionId = entryData.primarySectionId !== undefined
        ? entryData.primarySectionId
        : (existing ? existing.primarySectionId : null);

      if (primarySessionId && !occurrences.some((o) => o.sessionId === primarySessionId)) {
        occurrences.unshift({
          sessionId: primarySessionId,
          sectionId: primarySectionId || null,
          contributor: entryData.contributor || '',
          addedAt: nowISO()
        });
      }

      const entry = {
        id: existing ? existing.id : (entryData.id || generateId('voc')),
        word: (entryData.word || '').trim(),
        meaning: (entryData.meaning || '').trim(),
        partOfSpeech: entryData.partOfSpeech || 'noun',
        explanation: (entryData.explanation || '').trim(),
        exampleEs: (entryData.exampleEs || '').trim(),
        exampleEn: (entryData.exampleEn || '').trim(),
        synonyms: Array.isArray(entryData.synonyms) ? entryData.synonyms.filter(Boolean) : [],
        antonyms: Array.isArray(entryData.antonyms) ? entryData.antonyms.filter(Boolean) : [],
        related: Array.isArray(entryData.related) ? entryData.related.filter(Boolean) : [],
        pronunciation: (entryData.pronunciation || '').trim(),
        notes: (entryData.notes || '').trim(),
        contributor: (entryData.contributor || '').trim(),
        // Grammar-specific optional metadata
        nounMeta: entryData.nounMeta || (existing ? existing.nounMeta : { gender: '', article: '', singular: '', plural: '' }),
        adjMeta: entryData.adjMeta || (existing ? existing.adjMeta : { masculine: '', feminine: '', singular: '', plural: '' }),
        verbMeta: entryData.verbMeta || (existing ? existing.verbMeta : { irregularity: 'auto', reflexive: false, customConjugation: null }),
        // Relational references
        primarySessionId: primarySessionId || null,
        primarySectionId: primarySectionId || null,
        occurrences,
        isDemo: Boolean(entryData.isDemo),
        createdAt: existing ? existing.createdAt : (entryData.createdAt || nowISO()),
        updatedAt: nowISO()
      };
      await txPut('vocabulary', entry);
      return entry;
    },

    async deleteVocabulary(id) {
      await txDelete('vocabulary', id);
    },

    async linkVocabularyToSession(vocabId, sessionId, sectionId, contributor) {
      const entry = await txGet('vocabulary', vocabId);
      if (!entry) return null;
      entry.occurrences = Array.isArray(entry.occurrences) ? entry.occurrences : [];
      const existingIdx = entry.occurrences.findIndex((o) => o.sessionId === sessionId);
      if (existingIdx >= 0) {
        entry.occurrences[existingIdx].sectionId = sectionId || null;
        if (contributor) entry.occurrences[existingIdx].contributor = contributor;
      } else {
        entry.occurrences.push({
          sessionId,
          sectionId: sectionId || null,
          contributor: contributor || entry.contributor || '',
          addedAt: nowISO()
        });
      }
      if (!entry.primarySessionId) {
        entry.primarySessionId = sessionId;
        entry.primarySectionId = sectionId || null;
      }
      entry.updatedAt = nowISO();
      await txPut('vocabulary', entry);
      return entry;
    },

    async moveVocabularyOccurrence(vocabId, fromSessionId, toSessionId, toSectionId) {
      const entry = await txGet('vocabulary', vocabId);
      if (!entry) return null;
      entry.occurrences = Array.isArray(entry.occurrences) ? entry.occurrences : [];
      const idx = entry.occurrences.findIndex((o) => o.sessionId === fromSessionId);
      if (idx >= 0) {
        entry.occurrences[idx].sessionId = toSessionId;
        entry.occurrences[idx].sectionId = toSectionId || null;
      } else {
        entry.occurrences.push({
          sessionId: toSessionId,
          sectionId: toSectionId || null,
          contributor: entry.contributor || '',
          addedAt: nowISO()
        });
      }
      if (entry.primarySessionId === fromSessionId || !entry.primarySessionId) {
        entry.primarySessionId = toSessionId;
        entry.primarySectionId = toSectionId || null;
      }
      entry.updatedAt = nowISO();
      await txPut('vocabulary', entry);
      return entry;
    },

    async removeDemoData() {
      const { folders, sessions, vocabulary } = await this.getAllData();
      for (const v of vocabulary) if (v.isDemo) await txDelete('vocabulary', v.id);
      for (const s of sessions) if (s.isDemo) await txDelete('sessions', s.id);
      for (const f of folders) if (f.isDemo) await txDelete('folders', f.id);
    },

    async clearAllData() {
      await Promise.all([
        txClear('folders'),
        txClear('sessions'),
        txClear('vocabulary')
      ]);
    },

    async getStorageStats() {
      const data = await this.getAllData();
      const approxBytes = new Blob([JSON.stringify(data)]).size;
      let quota = null;
      let usage = null;
      try {
        if (navigator.storage && navigator.storage.estimate) {
          const est = await navigator.storage.estimate();
          quota = est.quota || null;
          usage = est.usage || null;
        }
      } catch (_) {}
      return {
        folders: data.folders.length,
        sessions: data.sessions.length,
        vocabulary: data.vocabulary.length,
        approxBytes,
        usage,
        quota,
        engine: usingMemoryFallback ? 'In-Memory Fallback' : 'IndexedDB (ToroLexDB v1)'
      };
    }
  };
})(window);

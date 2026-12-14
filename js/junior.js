const IRASUTOYA = {
      piggyBank: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjCC1SlWaYikwCmoV7cDhhBuKO_YRD44l82P8rui9HpIFTPz3fKbSXlnpgl1GVsyiEAW4lB13HtFqKYFgBCP1QTn-neW2cCJ4VaifjOwu_NrB3lkRHAM0nbG8tzTY9pw84DMNKNlzlXkm8/s1600/money_chokinbako.png',
      gacha: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiA9oZIa94RWLeH8WVKe6g10__VWdjDBBN2iIL3AxxMPRRmgAzMszD8etOHHZPibikgju9pNpU54Vab6WEPrpTxWkS0iehMID593TOXsghhhnJ-m_suciJvRZ1TA3FPd5AN5dWVgUoSGu4D/s800/gachagacha.png',
      chores: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYNUUqsiPFzay-8-4xWNBHD8jyB55_pirTwVNMNetcNZ4821KLRFrvoQYSOXRCw05rN2uDZxAenBs8UH1snxaukJ-vERFHngiQB8g7t1VEzgliQNHk336_skFlez6B5PmGAFHtA-EZ4S9C/s800/job_kaji_daikou_woman.png',
      trophy: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjelDFvGbdwDbGfnV23rLDNnQCEYvnwKxTCnw_ChQeSQgE3xLBQrKNwTtRovU-5ikmk6OvNe-diVdDdzmiiXH9kugFGuC-e_J6FHqnMe39qS77Sbb7nFQICB61rFZe3jSXdML09Y8CFyCQ/s800/trophy_girl.png',
      cookie: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEga2MR-l2GyTnkgGAMRVWlw68d2NR_Ou8pPaJebb4WUiSX77ZQ_HPTZkH7PIbL8XVbjvzZq3PgmGlKUaWCBoiwEwY2HRMw9Dqna3pdVT2OK8rwSOvp7C6F6Hiuk04IjD5ALot_jFw_skO0w/s800/sweets_cookie.png',
      shiba: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhjKld93ujSJ-vKCx8FIpy1nGimFgtoWpToBiPLl5aZVW9_W-Eig0bmpD8mpbTKIrw4NfKnhzHqIQE4KA6kReMfm-NjlMG8GPnzrVbBaMGdyEcb-U_vev81rtg0CWCDjU2orYSwrGpHsFoZ/s800/dog_shibainu_black.png',
      cat: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgh9T8iIULZyWTH12dBhJiLlqWJ5jHe9DVdEZ72cJJuA7ru5B5lpJew5VvqmbF_KbYdxABcMxh9YcNr7vUL3CRZpW75EMkPGjowjOaK8R7ivS0eJje_nYNTB2H2eBZTIGf5jsz3MtBHPWo/s800/pet_cat_kedukuroi.png',
      rabbit: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg1CS-oBw0jH1r20CnTnJeQ9mnnlqLWoflL8S5DNKW7ccIgZrFgYI36A3BuLBFJncnp8a2VLya8ixKrWMa8XeE_G4cM4hD0tIUVkh4Ewh1GjAM12RN366YtSjTJevwnxLdur_F9WtB3uWWS/s800/eto_remake_usagi.png',
      panda: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhEddhUhGe1_y-bxYir6PtmNG7FwCfOHQgOMJtoSPs-p6NGwsp-uuV2YrAofSaEUyEgSGWHcDi18xmLIVO5vgJjGN-HCwJVvFyvb6eUXaWS9f1E2MlNbVe6OBt6HtSLJb1rQr4FcJ-2LEk/s1600/shoes_06.png',
      penguin: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhBohIVB1DSIumfV3ft3dvPqmjTqpesB7uHZGxAL3kCWqwzzS74M0MUuk6J_PMDLIjh9N2uOvP-vttfHyPiNZBPN41yx3iOZ24PyligpHirPRDCa13zoboyb84smEOnH77WlY0dpZ4ob64a/s800/yumekawa_animal_penguin.png',
      dino: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgcKSEHQqWOlsSsmzCywbWik8J26JLMi3HaklQA6_MKsUIIt09DdkIVDUhEnVFG8hzMRPUEy2rIkgTLoMWp6F6P4sSYPlbuSyEJ7glK6u-vkGYjAS6VyO3TB7ilhqPcgQkF9mZKzb28ZEI/s1600/Triceratops.png'
    };

    const CHARACTER_SPECIES = [
      { id: 'shiba', name: 'しば犬', emoji: '🐶', unlockedByDefault: true },
      { id: 'cat', name: 'ねこ', emoji: '🐱', unlockedByDefault: true },
      { id: 'rabbit', name: 'うさぎ', emoji: '🐰', unlockedByDefault: true },
      { id: 'panda', name: 'パンダ', emoji: '🐼', gachaId: 'char_panda' },
      { id: 'penguin', name: 'ペンギン', emoji: '🐧', gachaId: 'char_penguin' },
      { id: 'dino', name: 'トリケラ', emoji: '🦕', gachaId: 'char_dino' }
    ];

    function irasutoImg(url, alt, fallbackEmoji, cls) {
      return `<img src="${url}" referrerpolicy="no-referrer" onerror="this.classList.add('hidden');this.nextElementSibling.classList.remove('hidden');" alt="${escapeHtml(alt)}" class="${cls}" /><span class="hidden text-3xl leading-none">${fallbackEmoji}</span>`;
    }

    const SoundFX = (() => {
      let ctx = null;
      let muted = false;
      function getCtx() {
        if (muted) return null;
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
        return ctx;
      }
      function tone(freq, duration, type = 'sine', gainVal = 0.12, delay = 0) {
        const c = getCtx();
        if (!c) return;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, c.currentTime + delay);
        gain.gain.setValueAtTime(gainVal, c.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(c.currentTime + delay);
        osc.stop(c.currentTime + delay + duration);
      }
      return {
        toggleMute: () => { muted = !muted; return muted; },
        playClick: () => tone(620, 0.06, 'triangle', 0.08),
        playError: () => { tone(220, 0.12, 'sawtooth', 0.08); tone(180, 0.16, 'sawtooth', 0.08, 0.1); },
        playPop: () => { tone(440, 0.07, 'sine', 0.1); tone(660, 0.08, 'sine', 0.09, 0.04); },
        playCoin: () => { tone(987.77, 0.09, 'sine', 0.14); tone(1318.51, 0.22, 'sine', 0.15, 0.08); },
        playGachaTick: () => tone(240, 0.05, 'square', 0.05),
        playClash: () => { tone(160, 0.1, 'sawtooth', 0.12); tone(320, 0.1, 'square', 0.1, 0.05); },
        playLevelUp: () => [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => tone(f, 0.14, 'triangle', 0.12, idx * 0.08)),
        playGachaOpen: (rarity) => {
          const notes = rarity === 'SSR' || rarity === 'SR'
            ? [523.25, 659.25, 783.99, 1046.50, 1318.51]
            : [440, 554.37, 659.25];
          notes.forEach((f, idx) => tone(f, 0.18, 'triangle', 0.14, idx * 0.07));
        }
      };
    })();

    function spawnFlyingCoins(sourceEl, targetId, count = 5) {
      const targetEl = document.getElementById(targetId);
      if (!sourceEl || !targetEl) return;
      const srcRect = sourceEl.getBoundingClientRect();
      const dstRect = targetEl.getBoundingClientRect();
      for (let i = 0; i < count; i++) {
        const coin = document.createElement('div');
        coin.className = 'flying-coin';
        coin.textContent = i % 2 === 0 ? '🪙' : '✨';
        const startX = srcRect.left + srcRect.width / 2 + (Math.random() * 24 - 12);
        const startY = srcRect.top + srcRect.height / 2;
        coin.style.left = startX + 'px';
        coin.style.top = startY + 'px';
        document.body.appendChild(coin);
        const dx = dstRect.left + dstRect.width / 2 - startX;
        const dy = dstRect.top + dstRect.height / 2 - startY;
        requestAnimationFrame(() => {
          setTimeout(() => {
            coin.style.transform = `translate(${dx}px, ${dy}px) scale(0.5) rotate(360deg)`;
            coin.style.opacity = '0';
          }, i * 55);
        });
        setTimeout(() => coin.remove(), 750 + i * 55);
      }
    }

    const STORAGE_KEY = 'pair_cents_junior_v1';

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    const INITIAL_STATE = {
      mode: 'child',
      parentPin: '1234',
      activeParentId: 'p_mama',
      activeChildId: 'c_haru',
      familyCode: 'FAM-5284',
      parents: [
        { id: 'p_mama', name: 'ママ', avatar: '👩', role: '母' },
        { id: 'p_papa', name: 'パパ', avatar: '👨', role: '父' }
      ],
      children: [
        { id: 'c_haru', name: 'ハル', species: 'shiba', level: 2, xp: 65, monthlyBudget: 3000, balance: 2150, points: 180, activeLogDays: 14 },
        { id: 'c_mei', name: 'メイ', species: 'cat', level: 1, xp: 40, monthlyBudget: 1500, balance: 980, points: 120, activeLogDays: 11 }
      ],
      activeTab: 'home',
      hiraganaMode: false,
      voiceReadAloud: true,
      quickPresets: [
        { id: 'qp1', icon: '🍭', label: 'だがし', category: 'お菓子', amount: 100, type: 'expense', method: '現金' },
        { id: 'qp2', icon: '🍦', label: 'アイス', category: 'お菓子', amount: 150, type: 'expense', method: '現金' },
        { id: 'qp3', icon: '✏️', label: 'ノート', category: '文房具', amount: 200, type: 'expense', method: '現金' }
      ],
      gachaTickets: 5,
      gachaFever: 40,
      zeroSpendCheckedToday: false,
      gachaStage: 'idle',
      pendingRewards: [],
      activeSkin: 'default',
      character: {
        equippedHat: 'crown',
        equippedAcc: 'glasses',
        equippedPet: 'chick',
        equippedTitle: 'title_rookie'
      },
      unlockedItems: ['crown', 'glasses', 'chick', 'ribbon', 'skin_default', 'skin_sakura', 'title_rookie'],
      wishlists: [
        { id: 'w1', title: 'Switch 新作ゲーム', target: 6000 },
        { id: 'w2', title: 'サッカーボール', target: 2500 },
        { id: 'w3', title: '人気マンガ全巻セット', target: 1800 }
      ],
      ledgerFilter: 'all',
      battleMode: 'family',
      selectedContenders: ['me', 'p_mama'],
      transactions: [
        { id: 't1', childId: 'c_haru', type: 'income', category: 'おこづかい', amount: 3000, method: '現金', note: '11月分のおこづかい', date: '2026-11-01' },
        { id: 't2', childId: 'c_haru', type: 'expense', category: 'お菓子', amount: 240, method: '現金', note: 'クッキーとグミ', date: '2026-11-05' },
        { id: 't3', childId: 'c_haru', type: 'expense', category: '文房具', amount: 380, method: '現金', note: 'カラーペンセット', date: '2026-11-12' },
        { id: 't4', childId: 'c_haru', type: 'expense', category: '本・マンガ', amount: 520, method: 'ICカード', note: '冒険マンガ 3巻', date: '2026-11-19' },
        { id: 't5', childId: 'c_haru', type: 'income', category: 'お手伝い換金', amount: 290, method: '現金', note: 'ポイント交換分', date: '2026-11-22' },
        { id: 't6', childId: 'c_mei', type: 'expense', category: 'お菓子', amount: 450, method: '現金', note: 'いちごチョコ', date: '2026-11-18' }
      ],
      chores: [
        { id: 'c1', title: 'お皿あらい', points: 50, status: 'available', approvedBy: null },
        { id: 'c2', title: '部屋のかたづけ', points: 80, status: 'pending', approvedBy: null },
        { id: 'c3', title: 'お風呂そうじ', points: 100, status: 'available', approvedBy: null },
        { id: 'c4', title: '宿題を19時までに終える', points: 40, status: 'approved', approvedBy: 'ママ' }
      ]
    };

    const GACHA_CATALOG = [
      // App Skins / Backgrounds
      { id: 'skin_default', slot: 'skin', skinClass: '', previewBg: 'from-amber-100 to-orange-100', name: 'クラシック', rarity: 'N', icon: '🎨', color: 'bg-amber-100 text-amber-800 border-amber-300' },
      { id: 'skin_sakura', slot: 'skin', skinClass: 'skin-sakura', previewBg: 'from-pink-100 to-rose-200', name: 'さくらピンク', rarity: 'SR', icon: '🌸', color: 'bg-pink-100 text-pink-800 border-pink-300' },
      { id: 'skin_sky', slot: 'skin', skinClass: 'skin-sky', previewBg: 'from-sky-100 to-blue-200', name: 'そらブルー', rarity: 'R', icon: '☁️', color: 'bg-sky-100 text-sky-800 border-sky-300' },
      { id: 'skin_forest', slot: 'skin', skinClass: 'skin-forest', previewBg: 'from-emerald-100 to-teal-200', name: 'もりグリーン', rarity: 'R', icon: '🌲', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
      { id: 'skin_space', slot: 'skin', skinClass: 'skin-space', previewBg: 'from-slate-800 to-indigo-950', name: 'うちゅうナイト', rarity: 'SSR', icon: '🌌', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
      // Collectible Gacha Characters
      { id: 'char_panda', slot: 'char', speciesId: 'panda', name: 'パンダ', rarity: 'R', icon: '🐼', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
      { id: 'char_penguin', slot: 'char', speciesId: 'penguin', name: 'ゆめペンギン', rarity: 'SR', icon: '🐧', color: 'bg-sky-100 text-sky-800 border-sky-300' },
      { id: 'char_dino', slot: 'char', speciesId: 'dino', name: 'トリケラ恐竜', rarity: 'SSR', icon: '🦕', color: 'bg-purple-100 text-purple-800 border-purple-300' },
      // Hats & Accessories & Pets & Titles
      { id: 'crown', slot: 'hat', name: 'おうさまクラウン', rarity: 'SR', icon: '👑', color: 'bg-amber-100 text-amber-800 border-amber-300' },
      { id: 'strawhat', slot: 'hat', name: 'むぎわら帽子', rarity: 'R', icon: '👒', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
      { id: 'cap', slot: 'hat', name: 'ぼうけんキャップ', rarity: 'N', icon: '🧢', color: 'bg-sky-100 text-sky-800 border-sky-300' },
      { id: 'glasses', slot: 'acc', name: 'きらきらメガネ', rarity: 'R', icon: '🕶️', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
      { id: 'ribbon', slot: 'acc', name: 'レッドリボン', rarity: 'N', icon: '🎀', color: 'bg-rose-100 text-rose-800 border-rose-300' },
      { id: 'scarf', slot: 'acc', name: 'ぬくぬくマフラー', rarity: 'SR', icon: '🧣', color: 'bg-amber-100 text-amber-800 border-amber-300' },
      { id: 'chick', slot: 'pet', name: 'ぴよぴよヒヨコ', rarity: 'N', icon: '🐥', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
      { id: 'dragon', slot: 'pet', name: 'ミニドラゴン', rarity: 'SSR', icon: '🐉', color: 'bg-purple-100 text-purple-800 border-purple-300' },
      { id: 'hamster', slot: 'pet', name: 'まるハムスター', rarity: 'R', icon: '🐹', color: 'bg-orange-100 text-orange-800 border-orange-300' },
      { id: 'title_rookie', slot: 'title', name: '見習い節約家', rarity: 'N', icon: '🌱', color: 'bg-slate-100 text-slate-800 border-slate-300' },
      { id: 'title_king', slot: 'title', name: '節約マスター', rarity: 'SSR', icon: '🏆', color: 'bg-purple-100 text-purple-800 border-purple-300' }
    ];

    const CATEGORY_META = {
      'お菓子': { icon: '🍪', img: IRASUTOYA.cookie, color: '#F59E0B' },
      '文房具': { icon: '✏️', color: '#3B82F6' },
      'ゲーム': { icon: '🎮', color: '#8B5CF6' },
      '本・マンガ': { icon: '📚', color: '#10B981' },
      'おこづかい': { icon: '🐷', img: IRASUTOYA.piggyBank, color: '#14B8A6' },
      'お手伝い換金': { icon: '✨', img: IRASUTOYA.chores, color: '#6366F1' },
      'その他': { icon: '🛍️', color: '#EC4899' }
    };

    const CHAR_QUOTES = [
      'その調子！節約マスターだね！',
      '今日もゼロ円チャレンジしよう！',
      '経験値を貯めてレベルアップだ！',
      'ガチャでレアキャラや背景を当てよう♪',
      'ほしい物1位のためにコツコツ貯金！'
    ];

    let state = loadState();
    let expenseChartInstance = null;
    const chatSessions = {};

    const CHAT_QUICK_MEMOS = {
      'お菓子': ['クッキー', 'グミ', 'アイス', 'ジュース'],
      '文房具': ['ノート', '消しゴム', 'カラーペン'],
      'ゲーム': ['ガチャ・課金', 'カード'],
      '本・マンガ': ['マンガ', '雑誌'],
      'おこづかい': ['今月のおこづかい', 'お年玉・ごほうび'],
      'お手伝い換金': ['お手伝いのごほうび'],
      'その他': ['お買い物', 'プレゼント']
    };

    function getChatTime() {
      const now = new Date();
      return String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }

    function txt(kanji, hira) {
      return state.hiraganaMode ? hira : kanji;
    }

    function speakJapanese(text, force = false) {
      if (!force && !state.voiceReadAloud) return;
      try {
        if (!('speechSynthesis' in window)) return;
        const cleaned = String(text || '')
          .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}♪✨🎉💸💰🍪✏️🎮📚🐷🛍️💵💳⭐✅↩]/gu, '')
          .replace(/\n+/g, '。')
          .trim();
        if (!cleaned) return;
        window.speechSynthesis.cancel();
        const uttr = new SpeechSynthesisUtterance(cleaned);
        uttr.lang = 'ja-JP';
        uttr.rate = 1.05;
        uttr.pitch = 1.15;
        window.speechSynthesis.speak(uttr);
      } catch (e) {}
    }

    function formatKidScale(remaining) {
      if (remaining <= 0) {
        return txt('🎉 目標達成！もう買えるよ！', '🎉 もくひょう たっせい！もう かえるよ！');
      }
      const choreCount = Math.ceil(remaining / 50);
      const snackCount = Math.ceil(remaining / 200);
      return txt(
        `🍽️ お皿あらい(50pt) あと${choreCount}回 ／ 🍪 お菓子(¥200) あと${snackCount}回がまん`,
        `🍽️ おさらあらい(50pt) あと${choreCount}かい ／ 🍪 おかし(¥200) あと${snackCount}かい がまん`
      );
    }

    function parseVoiceSentence(rawText) {
      const normalized = String(rawText || '')
        .replace(/[０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0))
        .replace(/[,，円えん]/g, ' ')
        .trim();
      const numMatch = normalized.match(/(\d+)/);
      const amount = numMatch ? parseInt(numMatch[1], 10) : null;

      let type = null;
      if (/もらった|おこづかい|お小遣い|お年玉|換金|かんきん|収入|しゅうにゅう|お手伝い|おてつだい/.test(rawText)) {
        type = 'income';
      } else if (/使った|つかった|買った|かった|払った|はらった|支出|ししゅつ/.test(rawText)) {
        type = 'expense';
      }

      let category = null;
      if (/お菓子|おかし|チョコ|アイス|グミ|クッキー|ジュース|だがし|駄菓子|パン/.test(rawText)) category = 'お菓子';
      else if (/文房具|ぶんぼうぐ|ペン|ノート|消しゴム|けしごむ|えんぴつ|鉛筆/.test(rawText)) category = '文房具';
      else if (/ゲーム|ガチャ|カード|スイッチ/.test(rawText)) category = 'ゲーム';
      else if (/本|ほん|マンガ|まんが|漫画|雑誌/.test(rawText)) category = '本・マンガ';
      else if (/おこづかい|お小遣い|お年玉/.test(rawText)) { category = 'おこづかい'; if (!type) type = 'income'; }
      else if (/お手伝い|おてつだい|換金/.test(rawText)) { category = 'お手伝い換金'; if (!type) type = 'income'; }

      const method = /IC|カード|スイカ|パスモ|電子/.test(rawText) ? 'ICカード' : '現金';
      return { raw: rawText.trim(), amount, type, category, method };
    }

    let activeRecognition = null;

    function createInitialChatSession(child) {
      return {
        step: 'type',
        coinTotal: 0,
        draft: { type: null, category: null, amount: null, method: '現金', note: '' },
        messages: [
          {
            id: 'm_init_' + Date.now(),
            sender: 'bot',
            text: `${child.name}、こんにちは！${txt('今日のおこづかいをトークで記帳しよう♪', 'きょうの おこづかいを トークで かこう♪')}\nつかった？それとも、もらった？`,
            time: getChatTime()
          }
        ]
      };
    }

    function getChatSession(child) {
      if (!chatSessions[child.id]) {
        chatSessions[child.id] = createInitialChatSession(child);
      }
      return chatSessions[child.id];
    }

    function resetChatSession(child, keepHistory = false) {
      const prev = chatSessions[child.id];
      if (keepHistory && prev) {
        prev.step = 'type';
        prev.coinTotal = 0;
        prev.draft = { type: null, category: null, amount: null, method: '現金', note: '' };
        const msgText = txt('つづけて記帳するね！こんどは「つかった」？「もらった」？', 'つづけて かくね！こんどは「つかった」？「もらった」？');
        prev.messages.push({
          id: 'm_next_' + Date.now(),
          sender: 'bot',
          text: msgText,
          time: getChatTime()
        });
        speakJapanese(msgText);
      } else {
        chatSessions[child.id] = createInitialChatSession(child);
      }
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          return { ...INITIAL_STATE, ...parsed, gachaStage: 'idle', pendingRewards: [] };
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(INITIAL_STATE));
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function getActiveChild() {
      return state.children.find(c => c.id === state.activeChildId) || state.children[0];
    }

    function getActiveParent() {
      return state.parents.find(p => p.id === state.activeParentId) || state.parents[0];
    }

    function gainXp(amount, reason) {
      const child = getActiveChild();
      child.xp = (child.xp || 0) + amount;
      let leveledUp = false;
      while (child.xp >= 100) {
        child.xp -= 100;
        child.level = (child.level || 1) + 1;
        state.gachaTickets += 1;
        leveledUp = true;
      }
      if (leveledUp) {
        setTimeout(() => {
          SoundFX.playLevelUp();
          if (typeof confetti === 'function') confetti({ particleCount: 100, spread: 80, origin: { y: 0.55 } });
          openModal(`
            <div class="text-center space-y-3">
              <div class="text-5xl animate-bounce">🆙</div>
              <h3 class="text-xl font-extrabold text-amber-600">LEVEL UP!</h3>
              <p class="text-sm font-extrabold text-slate-800">${escapeHtml(child.name)} が <strong>Lv.${child.level}</strong> にレベルアップ！</p>
              <p class="text-xs text-slate-500">${escapeHtml(reason)}で経験値獲得！ごほうび「ガチャ券 +1枚」をプレゼント！</p>
              <button type="button" id="closeLvModal" class="btn-3d w-full py-2.5 rounded-2xl bg-amber-400 border-b-4 border-amber-600 text-white font-extrabold text-sm">やったー！</button>
            </div>
          `);
          document.getElementById('closeLvModal').addEventListener('click', () => { closeModal(); render(); });
        }, 420);
      }
    }

    function getMetrics() {
      const child = getActiveChild();
      const childTxs = state.transactions.filter(t => t.childId === child.id);
      const monthlySpent = childTxs.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount || 0), 0);
      const budget = Math.max(0, Number(child.monthlyBudget || 0));
      const savingsAmount = budget - monthlySpent;
      const savingsRate = budget > 0 ? Math.round((savingsAmount / budget) * 100) : 0;
      const spentRate = budget > 0 ? Math.min(100, Math.round((monthlySpent / budget) * 100)) : 100;
      const pendingChoresCount = state.chores.filter(c => c.status === 'pending').length;
      return { child, childTxs, monthlySpent, budget, savingsAmount, savingsRate, spentRate, pendingChoresCount };
    }

    function applySkinClass() {
      document.body.classList.remove('skin-sakura', 'skin-sky', 'skin-forest', 'skin-space');
      const skinItem = GACHA_CATALOG.find(i => i.id === 'skin_' + state.activeSkin);
      if (skinItem && skinItem.skinClass) document.body.classList.add(skinItem.skinClass);
    }

    function showToast(msg, tone = 'amber') {
      const container = document.getElementById('toastContainer');
      const colors = {
        amber: 'bg-amber-500 text-white border-b-4 border-amber-700',
        emerald: 'bg-emerald-500 text-white border-b-4 border-emerald-700',
        rose: 'bg-rose-500 text-white border-b-4 border-rose-700',
        indigo: 'bg-indigo-600 text-white border-b-4 border-indigo-800'
      };
      const el = document.createElement('div');
      el.className = `px-4 py-2.5 rounded-2xl shadow-xl text-xs font-extrabold flex items-center gap-2 animate-pop ${colors[tone] || colors.amber}`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-8px)';
        setTimeout(() => el.remove(), 250);
      }, 2300);
    }

    function openModal(html) {
      const overlay = document.getElementById('modalOverlay');
      const card = document.getElementById('modalCard');
      card.innerHTML = html;
      overlay.classList.remove('hidden');
      lucide.createIcons();
    }

    function closeModal() {
      document.getElementById('modalOverlay').classList.add('hidden');
    }

    function openSkinPickerModal() {
      SoundFX.playClick();
      const skinItems = GACHA_CATALOG.filter(i => i.slot === 'skin');
      openModal(`
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-extrabold">🎨 背景・アプリスキン変更</h3>
            <button type="button" id="closeSkinModal" class="text-slate-400 hover:text-slate-700 font-bold">✕</button>
          </div>
          <p class="text-xs text-slate-500">ガチャで解放したスキンを選ぶと、アプリの背景が切り替わります！</p>
          <div class="grid grid-cols-2 gap-2.5">
            ${skinItems.map(sk => {
              const unlocked = state.unlockedItems.includes(sk.id);
              const isCurrent = state.activeSkin === sk.id.replace('skin_', '');
              return `
                <button type="button" data-pick-skin="${sk.id}" ${!unlocked ? 'disabled' : ''} class="pick-skin-btn p-3 rounded-2xl border-2 text-left transition ${!unlocked ? 'bg-slate-50 border-slate-100 opacity-50 cursor-not-allowed' : isCurrent ? 'border-amber-500 ring-2 ring-amber-200 bg-amber-50' : 'border-slate-200 hover:border-amber-300 bg-white'}">
                  <div class="w-full h-10 rounded-xl bg-gradient-to-r ${sk.previewBg} mb-2 flex items-center justify-center text-xl border border-black/5">
                    ${unlocked ? sk.icon : '🔒'}
                  </div>
                  <p class="text-xs font-extrabold truncate">${unlocked ? escapeHtml(sk.name) : '？？？'}</p>
                  <p class="text-[10px] font-bold ${isCurrent ? 'text-amber-600' : 'text-slate-400'}">${isCurrent ? '適用中 ✓' : unlocked ? 'タップで変更' : 'ガチャで解放'}</p>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `);
      document.getElementById('closeSkinModal').addEventListener('click', closeModal);
      document.querySelectorAll('.pick-skin-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = GACHA_CATALOG.find(i => i.id === btn.dataset.pickSkin);
          if (!item || !state.unlockedItems.includes(item.id)) return;
          SoundFX.playPop();
          state.activeSkin = item.id.replace('skin_', '');
          closeModal();
          showToast(`背景を「${item.name}」に変更しました！`);
          render();
        });
      });
    }

    function renderParentAdBanner() {
      if (state.mode !== 'parent') return '';
      return `
        <section class="rounded-2xl p-3 bg-gradient-to-r from-slate-800 to-indigo-900 text-white border border-indigo-400/40 shadow-sm">
          <div class="flex items-center justify-between mb-1">
            <span class="px-2 py-0.5 rounded bg-amber-400 text-slate-900 text-[9px] font-extrabold">PR・親モード限定広告</span>
            <span class="text-[10px] text-indigo-200">子ども画面には非表示</span>
          </div>
          <div class="flex items-center justify-between gap-2">
            <div>
              <p class="text-xs font-extrabold">🎓 親子ではじめるジュニアNISA＆学習タブレット</p>
              <p class="text-[10px] text-indigo-100">教育資金づくりと家庭学習をサポート（収益化枠デモ）</p>
            </div>
            <button type="button" class="ad-demo-btn px-2.5 py-1.5 rounded-xl bg-white text-indigo-900 text-[10px] font-extrabold shrink-0">詳細</button>
          </div>
        </section>
      `;
    }

    function renderCharacterStage(child, savingsRate) {
      const speciesMeta = CHARACTER_SPECIES.find(s => s.id === child.species) || CHARACTER_SPECIES[0];
      const speciesImg = IRASUTOYA[child.species] || IRASUTOYA.shiba;
      const hatItem = GACHA_CATALOG.find(i => i.id === state.character.equippedHat);
      const accItem = GACHA_CATALOG.find(i => i.id === state.character.equippedAcc);
      const petItem = GACHA_CATALOG.find(i => i.id === state.character.equippedPet);
      const titleItem = GACHA_CATALOG.find(i => i.id === state.character.equippedTitle);
      const isHappy = savingsRate >= 50;
      const isWorried = savingsRate < 20;

      return `
        <div class="relative flex flex-col items-center justify-center py-1">
          <div id="charBubble" class="hidden mb-2 px-3.5 py-1.5 rounded-2xl bg-white border-2 border-amber-300 text-xs font-extrabold text-amber-900 shadow-sm animate-pop"></div>

          <button type="button" id="charInteractiveBtn" class="relative focus:outline-none cursor-pointer" title="タップして応援してもらおう！">
            <div id="charSvg" class="w-32 h-32 rounded-full bg-white/95 border-4 border-amber-200 shadow-inner flex items-center justify-center p-3 ${isHappy ? 'animate-happy' : 'animate-float'}">
              ${irasutoImg(speciesImg, child.name, speciesMeta.emoji, 'w-full h-full object-contain drop-shadow-sm')}
            </div>
            ${isHappy ? `<span class="absolute -top-1 -left-2 text-2xl animate-pulse">💖</span>` : ''}
            ${isWorried ? `<span class="absolute -top-1 -right-2 text-2xl animate-bounce">💦</span>` : ''}
            ${petItem ? `<span class="absolute -bottom-1 -right-2 w-10 h-10 rounded-full bg-white border-2 border-amber-200 shadow flex items-center justify-center text-xl animate-bounce">${petItem.icon}</span>` : ''}
          </button>

          <!-- Level & XP Bar -->
          <div class="w-full max-w-[240px] mt-2 bg-white/90 rounded-xl px-2.5 py-1.5 border border-amber-200 text-slate-800">
            <div class="flex items-center justify-between text-[10px] font-extrabold mb-1">
              <span class="text-amber-700">⭐ Lv.${child.level || 1}</span>
              <span class="text-slate-500">EXP ${child.xp || 0} / 100</span>
            </div>
            <div class="w-full h-2 bg-amber-100 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-amber-400 to-rose-400 rounded-full transition-all duration-500" style="width: ${Math.min(100, child.xp || 0)}%"></div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-1.5 mt-2">
            ${titleItem ? `<span class="px-2 py-0.5 rounded-full bg-purple-100 border border-purple-200 text-[10px] font-extrabold text-purple-900">${titleItem.icon} ${escapeHtml(titleItem.name)}</span>` : ''}
            ${hatItem ? `<span class="px-2 py-0.5 rounded-full bg-white border border-amber-200 text-[10px] font-bold text-amber-900">${hatItem.icon} ${escapeHtml(hatItem.name)}</span>` : ''}
            ${accItem ? `<span class="px-2 py-0.5 rounded-full bg-white border border-amber-200 text-[10px] font-bold text-amber-900">${accItem.icon} ${escapeHtml(accItem.name)}</span>` : ''}
          </div>
        </div>
      `;
    }

    function renderHome() {
      const m = getMetrics();
      const child = m.child;
      const budgetBarColor = m.spentRate >= 90 ? 'bg-rose-500' : m.spentRate >= 70 ? 'bg-amber-500' : 'bg-emerald-500';
      const topWish = state.wishlists[0];
      const topWishPct = topWish ? Math.min(100, Math.round((child.balance / Math.max(1, topWish.target)) * 100)) : 0;
      const activeSkinObj = GACHA_CATALOG.find(i => i.id === 'skin_' + state.activeSkin) || GACHA_CATALOG[0];

      return `
        <section class="theme-card bg-gradient-to-b ${activeSkinObj.previewBg} rounded-3xl p-4 border-2 border-amber-200 shadow-sm">
          <div class="flex items-center justify-between mb-1 gap-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <select id="activeChildSelect" class="px-2.5 py-0.5 rounded-full bg-white border border-amber-300 text-amber-900 text-xs font-extrabold">
                ${state.children.map(c => `<option value="${c.id}" ${c.id === child.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
              </select>
              <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">🔥 ${child.activeLogDays}日</span>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" id="homeSkinBtn" class="btn-3d text-[11px] font-extrabold text-indigo-800 bg-white px-2 py-1 rounded-full border border-indigo-200 border-b-2">🎨 背景</button>
              <button type="button" id="editCharBtn" class="btn-3d text-[11px] font-extrabold text-amber-800 bg-white px-2 py-1 rounded-full border border-amber-300 border-b-2 flex items-center gap-1">
                <i data-lucide="wand-2" class="w-3 h-3"></i> キャラ
              </button>
            </div>
          </div>
          ${renderCharacterStage(child, m.savingsRate)}
          <div class="grid grid-cols-3 gap-2 mt-2 text-center">
            <div id="balanceBox" class="theme-card bg-white rounded-2xl p-2.5 border-2 border-amber-100 shadow-xs">
              <p class="theme-text-muted text-[10px] text-slate-500 font-bold">${txt('おこづかい残高', 'いまの おかね')}</p>
              <p id="balanceValue" class="text-base font-extrabold">¥${child.balance.toLocaleString()}</p>
            </div>
            <div id="pointsBox" class="theme-card bg-white rounded-2xl p-2.5 border-2 border-amber-100 shadow-xs">
              <p class="theme-text-muted text-[10px] text-slate-500 font-bold">${txt('お手伝いPt', 'おてつだいPt')}</p>
              <p class="text-base font-extrabold text-indigo-500">${child.points.toLocaleString()} pt</p>
            </div>
            <div id="ticketBox" class="theme-card bg-white rounded-2xl p-2.5 border-2 border-amber-100 shadow-xs">
              <p class="theme-text-muted text-[10px] text-slate-500 font-bold">${txt('ガチャ券', 'ガチャけん')}</p>
              <p class="text-base font-extrabold text-rose-500">${state.gachaTickets} ${txt('枚', 'まい')}</p>
            </div>
          </div>
        </section>

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center p-1 shrink-0">
                ${irasutoImg(IRASUTOYA.piggyBank, '貯金箱', '🐷', 'w-full h-full object-contain')}
              </div>
              <div>
                <h2 class="text-sm font-extrabold">今月の節約＆予算</h2>
                <p class="theme-text-muted text-[10px] text-slate-500">節約額 ＝ 月に使える金額 − 使った金額</p>
              </div>
            </div>
            <span class="text-xs font-extrabold px-2.5 py-1 rounded-full shrink-0 ${m.savingsRate >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
              節約率 ${m.savingsRate}%
            </span>
          </div>

          <div>
            <div class="flex justify-between text-xs font-bold mb-1.5">
              <span class="theme-text-muted text-slate-600">使った金額: ¥${m.monthlySpent.toLocaleString()}</span>
              <span>上限: ¥${m.budget.toLocaleString()}</span>
            </div>
            <div class="w-full h-4 bg-amber-50 rounded-full overflow-hidden border border-amber-100 p-0.5">
              <div class="h-full ${budgetBarColor} transition-all duration-700 rounded-full" style="width: ${m.spentRate}%"></div>
            </div>
            <div class="flex justify-between items-center mt-2 text-xs">
              <span class="font-extrabold ${m.savingsAmount >= 0 ? 'text-emerald-600' : 'text-rose-600'}">
                ${m.savingsAmount >= 0 ? `あと ¥${m.savingsAmount.toLocaleString()} 節約中！` : `¥${Math.abs(m.savingsAmount).toLocaleString()} オーバー`}
              </span>
              <span class="text-[11px] text-slate-400">${state.mode === 'parent' ? '親モードで変更可' : '※親が上限を設定'}</span>
            </div>
          </div>
        </section>

        <section class="grid grid-cols-2 gap-3">
          <button type="button" id="quickLogBtn" class="btn-3d bg-amber-400 hover:bg-amber-500 border-b-4 border-amber-600 text-white rounded-2xl p-3.5 shadow-sm flex flex-col items-start gap-1">
            <div class="flex items-center gap-1.5 font-extrabold text-sm"><i data-lucide="plus-circle" class="w-4 h-4"></i> 記帳する</div>
            <span class="text-[11px] text-amber-50 font-bold">ガチャ券+1 &amp; +25EXP</span>
          </button>
          <button type="button" id="zeroSpendBtn" ${state.zeroSpendCheckedToday ? 'disabled' : ''} class="btn-3d ${state.zeroSpendCheckedToday ? 'bg-emerald-100 text-emerald-700 border-b-4 border-emerald-200 cursor-default' : 'bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 text-white'} rounded-2xl p-3.5 shadow-sm flex flex-col items-start gap-1">
            <div class="flex items-center gap-1.5 font-extrabold text-sm"><i data-lucide="check-circle-2" class="w-4 h-4"></i> ${state.zeroSpendCheckedToday ? '今日クリア済' : '今日ゼロ円！'}</div>
            <span class="text-[11px] font-bold ${state.zeroSpendCheckedToday ? 'text-emerald-600' : 'text-emerald-50'}">${state.zeroSpendCheckedToday ? '明日もがんばろう' : 'ガチャ券+1 &amp; +35EXP'}</span>
          </button>
        </section>

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold flex items-center gap-1.5">
              <i data-lucide="star" class="w-4 h-4 text-amber-400"></i> ほしい物ランキング（全${state.wishlists.length}件）
            </span>
            <button type="button" id="manageWishBtn" class="text-[11px] font-extrabold text-indigo-600 hover:underline">順位を編集</button>
          </div>
          ${topWish ? `
            <div class="p-2.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-slate-800">
              <div class="flex justify-between text-xs font-extrabold mb-1">
                <span>🥇 1位：${escapeHtml(topWish.title)}</span>
                <span class="text-amber-600">${topWishPct}%</span>
              </div>
              <div class="w-full h-2.5 bg-amber-100 rounded-full overflow-hidden">
                <div class="h-full bg-amber-400 rounded-full transition-all duration-700" style="width: ${topWishPct}%"></div>
              </div>
              <p class="text-[10px] text-slate-500 mt-1">${txt('目標', 'もくひょう')} ¥${topWish.target.toLocaleString()} まであと ¥${Math.max(0, topWish.target - child.balance).toLocaleString()}</p>
              <p class="text-[10px] font-bold text-indigo-600 mt-1 bg-white/80 rounded-lg px-2 py-1 border border-amber-200/70">${formatKidScale(Math.max(0, topWish.target - child.balance))}</p>
            </div>
          ` : '<p class="text-xs text-slate-400">まだほしい物がありません</p>'}
          <div class="flex justify-end">
            <button type="button" id="resetDemoBtn" class="text-[10px] text-slate-400 hover:text-rose-500 underline">データ初期化</button>
          </div>
        </section>

        ${renderParentAdBanner()}
      `;
    }

    function renderLedger() {
      const m = getMetrics();
      const child = m.child;
      const filtered = m.childTxs.filter(t => state.ledgerFilter === 'all' || t.type === state.ledgerFilter);
      const session = getChatSession(child);
      const speciesMeta = CHARACTER_SPECIES.find(s => s.id === child.species) || CHARACTER_SPECIES[0];
      const speciesImg = IRASUTOYA[child.species] || IRASUTOYA.shiba;

      const expenseCategories = [
        { name: 'お菓子', hira: 'おかし', icon: '🍪' },
        { name: '文房具', hira: 'ぶんぼうぐ', icon: '✏️' },
        { name: 'ゲーム', hira: 'ゲーム', icon: '🎮' },
        { name: '本・マンガ', hira: 'ほん・マンガ', icon: '📚' },
        { name: 'その他', hira: 'そのほか', icon: '🛍️' }
      ];
      const incomeCategories = [
        { name: 'おこづかい', hira: 'おこづかい', icon: '🐷' },
        { name: 'お手伝い換金', hira: 'おてつだい', icon: '✨' },
        { name: 'その他', hira: 'そのほか', icon: '🛍️' }
      ];

      let quickRepliesHtml = '';
      if (session.step === 'type') {
        quickRepliesHtml = `
          <div class="w-full flex flex-wrap gap-1.5 items-center">
            <button type="button" data-chat-type="expense" class="chat-type-btn btn-3d px-3.5 py-2 rounded-full bg-rose-500 hover:bg-rose-600 border-b-2 border-rose-700 text-white text-xs font-extrabold shadow-xs">💸 ${txt('つかった（支出）', 'つかった')}</button>
            <button type="button" data-chat-type="income" class="chat-type-btn btn-3d px-3.5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 border-b-2 border-emerald-700 text-white text-xs font-extrabold shadow-xs">💰 ${txt('もらった（収入）', 'もらった')}</button>
          </div>
          <div class="w-full pt-1.5 mt-1 border-t border-slate-200/80 flex flex-wrap items-center gap-1.5">
            <span class="text-[10px] font-extrabold text-amber-700">⭐ ${txt('いつものワンタップ：', 'いつもの：')}</span>
            ${(state.quickPresets || []).map(qp => `
              <button type="button" data-preset-id="${qp.id}" class="chat-preset-btn btn-3d px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300 border-b-2 text-amber-900 text-[11px] font-extrabold">
                ${qp.icon} ${escapeHtml(qp.label)} ¥${qp.amount}
              </button>
            `).join('')}
            <button type="button" id="addPresetModalBtn" class="px-2 py-1 rounded-full bg-white hover:bg-slate-100 border border-dashed border-slate-300 text-slate-500 text-[10px] font-bold">+ ${txt('追加', 'ついか')}</button>
          </div>
        `;
      } else if (session.step === 'category') {
        const cats = session.draft.type === 'income' ? incomeCategories : expenseCategories;
        quickRepliesHtml = cats.map(c => `
          <button type="button" data-chat-cat="${escapeHtml(c.name)}" class="chat-cat-btn btn-3d px-3 py-1.5 rounded-full bg-white hover:bg-amber-50 border border-amber-300 border-b-2 text-slate-800 text-xs font-extrabold shadow-xs">${c.icon} ${escapeHtml(txt(c.name, c.hira))}</button>
        `).join('') + `<button type="button" id="chatBackBtn" class="px-2.5 py-1.5 rounded-full bg-slate-200/90 hover:bg-slate-300 text-slate-700 text-[11px] font-bold">↩ もどる</button>`;
      } else if (session.step === 'amount') {
        const presets = session.draft.type === 'income' ? [100, 300, 500, 1000, 3000] : [100, 200, 300, 500, 1000];
        const coinTotal = session.coinTotal || 0;
        quickRepliesHtml = `
          <div class="w-full flex flex-wrap gap-1.5 items-center">
            ${presets.map(amt => `
              <button type="button" data-chat-amt="${amt}" class="chat-amt-btn btn-3d px-2.5 py-1 rounded-full bg-white hover:bg-amber-50 border border-amber-300 border-b-2 text-slate-800 text-xs font-extrabold shadow-xs">¥${amt.toLocaleString()}</button>
            `).join('')}
            <button type="button" id="chatBackBtn" class="px-2.5 py-1 rounded-full bg-slate-200/90 hover:bg-slate-300 text-slate-700 text-[11px] font-bold">↩ もどる</button>
          </div>
          <!-- Tactile Japanese Coin Counter -->
          <div class="w-full mt-1.5 p-2 rounded-2xl bg-amber-50/90 border border-amber-200 space-y-1.5">
            <div class="flex items-center justify-between text-[10px] font-extrabold text-amber-900">
              <span>🪙 ${txt('コインをタップして足し算しよう！', 'コインをおして たしざんしよう！')}</span>
              <span class="text-xs text-rose-600">${txt('合計', 'ごうけい')}: ¥${coinTotal.toLocaleString()}</span>
            </div>
            <div class="flex items-center justify-between gap-1">
              <button type="button" data-coin-add="10" class="coin-add-btn btn-3d flex-1 py-1.5 rounded-xl bg-amber-700/85 text-white border-b-2 border-amber-900 text-[11px] font-extrabold">10円</button>
              <button type="button" data-coin-add="50" class="coin-add-btn btn-3d flex-1 py-1.5 rounded-xl bg-slate-300 text-slate-800 border-b-2 border-slate-500 text-[11px] font-extrabold">50円</button>
              <button type="button" data-coin-add="100" class="coin-add-btn btn-3d flex-1 py-1.5 rounded-xl bg-slate-200 text-slate-800 border-b-2 border-slate-400 text-[11px] font-extrabold">100円</button>
              <button type="button" data-coin-add="500" class="coin-add-btn btn-3d flex-1 py-1.5 rounded-xl bg-amber-300 text-amber-950 border-b-2 border-amber-500 text-[11px] font-extrabold">500円</button>
              <button type="button" data-coin-add="1000" class="coin-add-btn btn-3d flex-1 py-1.5 rounded-xl bg-sky-200 text-sky-900 border-b-2 border-sky-400 text-[10px] font-extrabold">1000円</button>
            </div>
            ${coinTotal > 0 ? `
              <div class="flex gap-1.5 pt-0.5">
                <button type="button" id="coinResetBtn" class="px-3 py-1 rounded-xl bg-white border border-slate-300 text-slate-600 text-[11px] font-bold">クリア</button>
                <button type="button" id="coinConfirmBtn" class="btn-3d flex-1 py-1 rounded-xl bg-[#06C755] border-b-2 border-emerald-700 text-white text-xs font-extrabold">¥${coinTotal.toLocaleString()} で${txt('決定', 'けってい')}！</button>
              </div>
            ` : ''}
          </div>
        `;
      } else if (session.step === 'method') {
        quickRepliesHtml = `
          <button type="button" data-chat-method="現金" class="chat-method-btn btn-3d px-3.5 py-1.5 rounded-full bg-white hover:bg-amber-50 border border-amber-300 border-b-2 text-slate-800 text-xs font-extrabold shadow-xs">💵 ${txt('現金', 'げんきん')}</button>
          <button type="button" data-chat-method="ICカード" class="chat-method-btn btn-3d px-3.5 py-1.5 rounded-full bg-white hover:bg-amber-50 border border-amber-300 border-b-2 text-slate-800 text-xs font-extrabold shadow-xs">💳 ICカード</button>
          <button type="button" id="chatBackBtn" class="px-2.5 py-1.5 rounded-full bg-slate-200/90 hover:bg-slate-300 text-slate-700 text-[11px] font-bold">↩ もどる</button>
        `;
      } else if (session.step === 'memo') {
        const memoChips = CHAT_QUICK_MEMOS[session.draft.category] || CHAT_QUICK_MEMOS['その他'];
        quickRepliesHtml = `
          <button type="button" id="chatSkipMemoBtn" class="btn-3d px-3 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 border-b-2 border-emerald-700 text-white text-xs font-extrabold shadow-xs">✅ ${txt('メモなしで登録', 'メモなしで かく')}</button>
          ${memoChips.map(memo => `<button type="button" data-chat-memo="${escapeHtml(memo)}" class="chat-memo-btn px-2.5 py-1.5 rounded-full bg-white hover:bg-amber-50 border border-slate-200 text-slate-700 text-[11px] font-bold shadow-xs">${escapeHtml(memo)}</button>`).join('')}
          <button type="button" id="chatBackBtn" class="px-2.5 py-1.5 rounded-full bg-slate-200/90 hover:bg-slate-300 text-slate-700 text-[11px] font-bold">↩ もどる</button>
        `;
      } else if (session.step === 'done') {
        quickRepliesHtml = `
          <button type="button" id="chatContinueBtn" class="btn-3d px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-500 border-b-2 border-amber-600 text-white text-xs font-extrabold shadow-xs">➕ ${txt('つづけて記帳する', 'つづけて かく')}</button>
        `;
      }

      const inputDisabled = session.step !== 'amount' && session.step !== 'memo';
      const inputType = session.step === 'amount' ? 'number' : 'text';
      const inputPlaceholder = session.step === 'amount'
        ? txt('金額を入力（例: 250）', 'いくら？（れい: 250）')
        : session.step === 'memo'
          ? txt('メモを入力して送信（例: チョコ）', 'メモをかいてね（れい: チョコ）')
          : txt('上のボタンか🎤マイクで話してね', 'うえのボタンか 🎤マイクではなしてね');
      const submitLabel = session.step === 'memo' ? txt('登録', 'かく') : txt('送信', 'おくる');

      return `
        <section class="theme-card rounded-3xl overflow-hidden border-2 border-amber-200 shadow-sm flex flex-col">
          <!-- LINE-like Talk Header -->
          <div class="bg-[#2C3E50] text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-9 h-9 rounded-full bg-white border-2 border-emerald-300 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                ${irasutoImg(speciesImg, speciesMeta.name, speciesMeta.emoji, 'w-full h-full object-contain')}
              </div>
              <div class="min-w-0">
                <h2 class="text-xs font-extrabold truncate flex items-center gap-1.5">
                  ${escapeHtml(child.name)} ${txt('の記帳トーク', 'の おこづかいトーク')}
                  <span class="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
                </h2>
                <p class="text-[10px] text-slate-300 truncate">${escapeHtml(speciesMeta.name)}${txt('とトークで記帳（+1枚 & +25EXP）', 'と おはなししながら かこう！')}</p>
              </div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" id="chatVoiceToggleBtn" class="px-2 py-1 rounded-full text-[10px] font-extrabold transition ${state.voiceReadAloud ? 'bg-emerald-500 text-white' : 'bg-white/15 text-slate-300'}" title="音声よみあげ ON/OFF">
                ${state.voiceReadAloud ? '🔊 よむ' : '🔇 オフ'}
              </button>
              <button type="button" id="chatResetBtn" class="px-2 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold transition" title="トークをやり直す">
                やり直す
              </button>
            </div>
          </div>

          <!-- LINE-like Scrollable Chat Area -->
          <div id="chatMessageList" class="line-chat-bg px-3 py-3 space-y-3 h-72 overflow-y-auto scroll-smooth">
            <div class="flex justify-center">
              <span class="px-3 py-0.5 rounded-full bg-slate-900/25 text-white text-[10px] font-bold">きょう</span>
            </div>

            ${session.messages.map(msg => {
              if (msg.sender === 'bot') {
                return `
                  <div class="flex items-start gap-2 animate-pop">
                    <div class="w-8 h-8 rounded-full bg-white border border-white/80 shadow-xs flex items-center justify-center p-0.5 shrink-0 overflow-hidden mt-0.5">
                      ${irasutoImg(speciesImg, speciesMeta.name, speciesMeta.emoji, 'w-full h-full object-contain')}
                    </div>
                    <div class="max-w-[80%] space-y-0.5">
                      <p class="text-[10px] font-bold text-white/95 drop-shadow-xs pl-1">${escapeHtml(speciesMeta.name)}</p>
                      <div class="flex items-end gap-1.5">
                        <div class="bubble-left px-3 py-2 text-xs font-bold leading-relaxed">
                          <div class="flex items-start justify-between gap-2">
                            <div class="whitespace-pre-line">${escapeHtml(msg.text)}</div>
                            <button type="button" data-speak-text="${escapeHtml(msg.text)}" class="speak-msg-btn text-slate-400 hover:text-amber-600 shrink-0 mt-0.5" title="よみあげる">🔊</button>
                          </div>
                          ${msg.receipt ? `
                            <div class="mt-2 p-2.5 rounded-xl ${msg.receipt.undone ? 'bg-slate-100 border-slate-200 opacity-75' : 'bg-amber-50 border-amber-200'} border space-y-1 text-[11px]">
                              <div class="flex items-center justify-between font-extrabold">
                                <span>${msg.receipt.icon} ${escapeHtml(msg.receipt.category)}</span>
                                <span class="${msg.receipt.undone ? 'line-through text-slate-400' : msg.receipt.type === 'expense' ? 'text-rose-500' : 'text-emerald-600'}">${msg.receipt.type === 'expense' ? '-' : '+'}¥${Number(msg.receipt.amount).toLocaleString()}</span>
                              </div>
                              <p class="text-[10px] text-slate-500">${txt('支払い', 'はらいかた')}：${escapeHtml(msg.receipt.method)} ／ メモ：${escapeHtml(msg.receipt.note)}</p>
                              <div class="pt-1 border-t border-amber-200/80 flex items-center justify-between text-[10px] font-extrabold text-amber-700">
                                <span>🎁 ${txt('ガチャ券+1 & +25EXP', 'ガチャけん+1 & +25EXP')}</span>
                                <span>${txt('残高', 'のこり')} ¥${Number(msg.receipt.balanceAfter).toLocaleString()}</span>
                              </div>
                              <div class="pt-1 flex justify-end">
                                ${msg.receipt.undone
                                  ? `<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-500 text-[10px] font-extrabold">とりけしずみ</span>`
                                  : `<button type="button" data-undo-tx="${msg.receipt.txId}" data-undo-msg="${msg.id}" class="undo-receipt-btn px-2.5 py-1 rounded-full bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 text-[10px] font-extrabold transition">↩ まちがえた（とりけす）</button>`
                                }
                              </div>
                            </div>
                          ` : ''}
                        </div>
                        <span class="text-[9px] text-white/90 font-bold shrink-0 pb-0.5">${escapeHtml(msg.time)}</span>
                      </div>
                    </div>
                  </div>
                `;
              }
              return `
                <div class="flex items-end justify-end gap-1.5 animate-pop">
                  <div class="flex flex-col items-end leading-tight pb-0.5 shrink-0">
                    <span class="text-[9px] text-white/95 font-extrabold">${txt('既読', 'よんだよ')}</span>
                    <span class="text-[9px] text-white/85 font-bold">${escapeHtml(msg.time)}</span>
                  </div>
                  <div class="bubble-right max-w-[74%] px-3 py-2 text-xs font-extrabold leading-relaxed whitespace-pre-line">${escapeHtml(msg.text)}</div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Quick Reply Bar -->
          <div class="bg-slate-50 border-t border-slate-200/80 px-3 py-2 flex flex-wrap gap-1.5 items-center">
            ${quickRepliesHtml}
          </div>

          <!-- Bottom Input Bar with Mic Voice Input -->
          <form id="chatInputForm" class="bg-white border-t border-slate-200 px-2.5 py-2 flex items-center gap-1.5">
            <button
              type="button"
              id="chatMicBtn"
              class="btn-3d w-9 h-9 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0 transition"
              title="声で記帳する（音声入力）"
            >
              <i data-lucide="mic" class="w-4 h-4"></i>
            </button>
            <input
              type="${inputType}"
              id="chatTextInput"
              ${session.step === 'amount' ? 'min="1" max="100000" inputmode="numeric"' : 'maxlength="40"'}
              ${inputDisabled ? 'disabled' : ''}
              placeholder="${inputPlaceholder}"
              class="flex-1 min-w-0 px-3 py-2 rounded-full bg-slate-100 text-slate-800 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              id="chatSendBtn"
              ${inputDisabled ? 'disabled' : ''}
              class="btn-3d px-3 py-2 rounded-full text-xs font-extrabold shrink-0 flex items-center gap-1 transition ${inputDisabled ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#06C755] hover:bg-[#05b34c] text-white shadow-xs'}"
            >
              <i data-lucide="send" class="w-3.5 h-3.5"></i> ${submitLabel}
            </button>
          </form>
        </section>

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-extrabold">🎯 ${txt('ほしい物ランキング（順位設定）', 'ほしいもの ランキング')}</h2>
            <button type="button" id="addWishModalBtn" class="btn-3d px-2.5 py-1 rounded-xl bg-indigo-500 border-b-2 border-indigo-700 text-white text-[11px] font-extrabold">+ ${txt('追加', 'ついか')}</button>
          </div>
          <div class="space-y-2">
            ${state.wishlists.map((w, idx) => {
              const pct = Math.min(100, Math.round((child.balance / Math.max(1, w.target)) * 100));
              const remaining = Math.max(0, w.target - child.balance);
              const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}位`;
              return `
                <div class="p-2.5 rounded-2xl bg-amber-50/60 border border-amber-200 text-slate-800 space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold truncate">${medal} ${escapeHtml(w.title)}</span>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" data-wish-up="${w.id}" ${idx === 0 ? 'disabled' : ''} class="wish-up-btn px-1.5 py-0.5 rounded bg-white border text-[10px] font-bold ${idx === 0 ? 'opacity-30' : ''}">↑</button>
                      <button type="button" data-wish-down="${w.id}" ${idx === state.wishlists.length - 1 ? 'disabled' : ''} class="wish-down-btn px-1.5 py-0.5 rounded bg-white border text-[10px] font-bold ${idx === state.wishlists.length - 1 ? 'opacity-30' : ''}">↓</button>
                      <button type="button" data-wish-del="${w.id}" class="wish-del-btn px-1.5 py-0.5 rounded bg-white border text-rose-500 text-[10px] font-bold">×</button>
                    </div>
                  </div>
                  <div class="flex justify-between text-[10px] font-bold text-slate-600">
                    <span>¥${child.balance.toLocaleString()} / ¥${w.target.toLocaleString()}</span>
                    <span class="text-indigo-600">${pct}%</span>
                  </div>
                  <div class="w-full h-2 bg-white rounded-full overflow-hidden">
                    <div class="h-full bg-indigo-500 rounded-full" style="width: ${pct}%"></div>
                  </div>
                  <p class="text-[10px] font-bold text-indigo-700">${formatKidScale(remaining)}</p>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm">
          <h2 class="text-sm font-extrabold mb-2 flex items-center gap-1.5"><i data-lucide="pie-chart" class="w-4 h-4 text-indigo-500"></i> ${txt('カテゴリ別支出グラフ', 'なにに つかったか グラフ')}</h2>
          <div class="relative h-52"><canvas id="expenseChart"></canvas></div>
        </section>

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-extrabold">${txt('おこづかい履歴', 'おこづかいの きろく')}</h2>
            <div class="flex gap-1">
              <button type="button" data-filter="all" class="filter-btn px-2.5 py-1 rounded-full text-[11px] font-bold ${state.ledgerFilter === 'all' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600'}">すべて</button>
              <button type="button" data-filter="expense" class="filter-btn px-2.5 py-1 rounded-full text-[11px] font-bold ${state.ledgerFilter === 'expense' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}">${txt('支出', 'つかった')}</button>
              <button type="button" data-filter="income" class="filter-btn px-2.5 py-1 rounded-full text-[11px] font-bold ${state.ledgerFilter === 'income' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}">${txt('収入', 'もらった')}</button>
            </div>
          </div>
          <div class="divide-y divide-slate-100">
            ${filtered.length === 0 ? `<p class="text-xs text-slate-400 py-4 text-center">${txt('履歴がありません', 'まだ きろくが ないよ')}</p>` : filtered.map(t => {
              const meta = CATEGORY_META[t.category] || CATEGORY_META['その他'];
              return `
                <div class="py-2.5 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-lg shrink-0 p-1">
                      ${meta.img ? irasutoImg(meta.img, t.category, meta.icon, 'w-full h-full object-contain') : meta.icon}
                    </div>
                    <div class="min-w-0">
                      <p class="text-xs font-bold truncate">${escapeHtml(t.note || t.category)}</p>
                      <p class="theme-text-muted text-[10px] text-slate-400">${escapeHtml(t.date)} ・ ${escapeHtml(t.category)} ・ ${escapeHtml(t.method)}</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="text-sm font-extrabold ${t.type === 'expense' ? 'text-rose-500' : 'text-emerald-600'}">${t.type === 'expense' ? '-' : '+'}¥${Number(t.amount).toLocaleString()}</span>
                    <button type="button" data-del-tx="${t.id}" class="del-tx-btn text-slate-300 hover:text-rose-500 p-1" title="削除"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    function renderChores() {
      const isParent = state.mode === 'parent';
      const child = getActiveChild();
      const activeParent = getActiveParent();

      return `
        <section class="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-3xl p-4 border-b-4 border-indigo-700 shadow-sm flex items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <div class="w-14 h-14 bg-white/95 rounded-2xl p-1 flex items-center justify-center shrink-0">
              ${irasutoImg(IRASUTOYA.chores, 'お手伝い', '🧹', 'w-full h-full object-contain')}
            </div>
            <div>
              <p class="text-[11px] text-indigo-100 font-bold">${escapeHtml(child.name)} のお手伝いPt</p>
              <p class="text-2xl font-extrabold leading-tight">${child.points.toLocaleString()} pt</p>
              <p class="text-[10px] text-indigo-100">1 pt ＝ 1 円 で交換</p>
            </div>
          </div>
          <button type="button" id="exchangePtBtn" ${child.points < 50 ? 'disabled' : ''} class="btn-3d px-3 py-2.5 rounded-2xl text-xs font-extrabold shrink-0 ${child.points >= 50 ? 'bg-white text-indigo-700 border-b-4 border-indigo-200 hover:bg-indigo-50' : 'bg-indigo-400/50 text-indigo-200 cursor-not-allowed'}">50pt 換金</button>
        </section>

        ${isParent ? `
          <section class="bg-indigo-50 rounded-3xl p-4 border-2 border-indigo-200 text-slate-800 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-extrabold text-indigo-900 flex items-center gap-1.5"><i data-lucide="users" class="w-4 h-4 text-indigo-600"></i> 家族アカウント連携（父母Wサポート）</h3>
              <span class="px-2 py-0.5 rounded-full bg-white border border-indigo-200 text-[10px] font-extrabold text-indigo-700">家族コード: ${state.familyCode}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[11px] font-bold">操作中の親：</span>
              <div class="flex gap-1.5 flex-wrap">
                ${state.parents.map(p => `
                  <button type="button" data-parent-id="${p.id}" class="switch-parent-btn px-2.5 py-1 rounded-full text-xs font-extrabold border ${p.id === activeParent.id ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-white text-slate-700 border-slate-200'}">${p.avatar} ${escapeHtml(p.name)}</button>
                `).join('')}
              </div>
            </div>
            <div class="flex items-center justify-between text-[11px] bg-white/80 rounded-xl p-2 border border-indigo-100">
              <span>連携中の子ども：${state.children.map(c => escapeHtml(c.name)).join('・')}</span>
              <button type="button" id="addChildModalBtn" class="font-extrabold text-indigo-600 hover:underline">+ 子どもを追加</button>
            </div>
          </section>

          <section class="bg-amber-50 rounded-3xl p-4 border-2 border-amber-300 text-slate-800 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-sm font-extrabold text-amber-900 flex items-center gap-1.5"><i data-lucide="shield-check" class="w-4 h-4 text-amber-600"></i> ${escapeHtml(child.name)} の月間上限</span>
              <button type="button" id="changePinBtn" class="text-[10px] font-bold text-amber-800 underline">PIN変更 (現在:${state.parentPin})</button>
            </div>
            <div class="flex items-center gap-2">
              <input type="number" id="parentBudgetInput" value="${child.monthlyBudget}" min="500" max="50000" step="100" class="flex-1 px-3 py-2 rounded-xl border-2 border-amber-300 bg-white text-sm font-extrabold" />
              <button type="button" id="saveBudgetBtn" class="btn-3d px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 border-b-4 border-amber-700 text-white text-xs font-extrabold">決定</button>
            </div>
          </section>

          <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-2">
            <h3 class="text-xs font-extrabold">あたらしいお手伝いを追加</h3>
            <form id="addChoreForm" class="flex gap-2">
              <input type="text" id="newChoreTitle" required placeholder="例: ゴミ出し" class="flex-1 px-3 py-2 rounded-xl border-2 border-slate-200 text-slate-800 text-xs" />
              <input type="number" id="newChorePts" required min="10" max="1000" step="10" placeholder="pt" class="w-20 px-2 py-2 rounded-xl border-2 border-slate-200 text-slate-800 text-xs font-bold" />
              <button type="submit" class="btn-3d px-3 py-2 rounded-xl bg-indigo-600 border-b-4 border-indigo-800 text-white text-xs font-extrabold">追加</button>
            </form>
          </section>
        ` : ''}

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-extrabold">お手伝いクエスト一覧</h2>
            <span class="theme-text-muted text-[11px] text-slate-500">${isParent ? `${escapeHtml(activeParent.name)}として承認可` : '承認で+30EXP！'}</span>
          </div>
          <div class="space-y-2.5">
            ${state.chores.map(c => {
              let actionBtn = '';
              if (c.status === 'available') {
                actionBtn = isParent
                  ? `<span class="text-[11px] font-bold text-slate-400">未実施</span>`
                  : `<button type="button" data-chore-req="${c.id}" class="chore-req-btn btn-3d px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 border-b-4 border-amber-600 text-white text-xs font-extrabold">やったよ！</button>`;
              } else if (c.status === 'pending') {
                actionBtn = isParent
                  ? `<button type="button" data-chore-approve="${c.id}" class="chore-approve-btn btn-3d px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 text-white text-xs font-extrabold">承認する</button>`
                  : `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-[11px] font-extrabold">確認待ち</span>`;
              } else {
                actionBtn = `<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-extrabold">達成済 (${escapeHtml(c.approvedBy || '親')})</span>`;
              }
              return `
                <div class="flex items-center justify-between p-3 rounded-2xl bg-amber-50/50 border-2 border-amber-100 text-slate-800">
                  <div>
                    <p class="text-xs font-extrabold">${escapeHtml(c.title)}</p>
                    <p class="text-[11px] font-extrabold text-indigo-600">+${c.points} pt</p>
                  </div>
                  <div>${actionBtn}</div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        ${renderParentAdBanner()}
      `;
    }

    function renderGacha() {
      const stage = state.gachaStage;
      const child = getActiveChild();
      return `
        <section class="bg-gradient-to-br from-rose-50 via-amber-50 to-white text-slate-800 rounded-3xl p-5 border-2 border-rose-200 shadow-sm text-center space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 rounded-full bg-white border-2 border-rose-200 text-rose-600 text-xs font-extrabold">所持ガチャ券：${state.gachaTickets} 枚</span>
            <span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">フィーバー ${state.gachaFever}%</span>
          </div>

          <div class="w-full h-2 bg-rose-100 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all duration-500" style="width: ${state.gachaFever}%"></div>
          </div>
          <p class="text-[10px] text-slate-500">限定キャラ（パンダ/ペンギン/恐竜）＆アプリ背景スキンも当たる！</p>

          <div id="gachaCapsule" class="py-1 flex flex-col items-center justify-center">
            ${stage === 'ready' ? `
              <button type="button" id="openCapsuleBtn" class="w-32 h-32 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-white border-4 border-slate-800 flex items-center justify-center shadow-xl animate-bounce cursor-pointer">
                <span class="text-xl font-extrabold text-slate-800">OPEN! (${state.pendingRewards.length}個)</span>
              </button>
              <p class="text-xs font-extrabold text-rose-600 mt-2 animate-pulse">👆 カプセルをタップして開けよう！</p>
            ` : `
              <div class="w-36 h-36 flex items-center justify-center ${stage === 'shaking' ? 'animate-gacha-shake' : ''}">
                ${irasutoImg(IRASUTOYA.gacha, 'ガチャガチャ', '🎰', 'w-full h-full object-contain drop-shadow-sm')}
              </div>
            `}
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <button type="button" id="pullGachaBtn" ${state.gachaTickets < 1 || stage !== 'idle' ? 'disabled' : ''} class="btn-3d py-3 rounded-2xl font-extrabold text-xs shadow-md ${state.gachaTickets >= 1 && stage === 'idle' ? 'bg-rose-500 hover:bg-rose-600 border-b-4 border-rose-700 text-white' : 'bg-slate-200 text-slate-400 border-b-4 border-slate-300 cursor-not-allowed'}">
              1回引く (券1枚)
            </button>
            <button type="button" id="pullGacha5Btn" ${state.gachaTickets < 5 || stage !== 'idle' ? 'disabled' : ''} class="btn-3d py-3 rounded-2xl font-extrabold text-xs shadow-md ${state.gachaTickets >= 5 && stage === 'idle' ? 'bg-gradient-to-r from-amber-400 to-rose-500 border-b-4 border-rose-700 text-white' : 'bg-slate-200 text-slate-400 border-b-4 border-slate-300 cursor-not-allowed'}">
              🌟 5連 (R以上確定)
            </button>
          </div>
        </section>

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-extrabold">図鑑・キャラ・背景スキン（${state.unlockedItems.length} / ${GACHA_CATALOG.length}）</h2>
            <span class="text-[11px] font-bold text-slate-400">タップで適用</span>
          </div>
          <div class="grid grid-cols-3 gap-2">
            ${GACHA_CATALOG.map(item => {
              const unlocked = state.unlockedItems.includes(item.id);
              const isEquipped =
                (item.slot === 'skin' && state.activeSkin === item.id.replace('skin_', '')) ||
                (item.slot === 'char' && child.species === item.speciesId) ||
                state.character.equippedHat === item.id ||
                state.character.equippedAcc === item.id ||
                state.character.equippedPet === item.id ||
                state.character.equippedTitle === item.id;
              const slotLabel = item.slot === 'skin' ? '背景' : item.slot === 'char' ? 'キャラ' : item.slot === 'title' ? '称号' : item.slot === 'pet' ? 'ペット' : 'そうび';
              return `
                <button type="button" data-equip-id="${item.id}" ${!unlocked ? 'disabled' : ''} class="btn-3d equip-btn p-2 rounded-2xl border-2 text-center ${!unlocked ? 'bg-slate-50 border-slate-100 opacity-50 cursor-not-allowed text-slate-500' : isEquipped ? 'bg-amber-50 border-amber-400 border-b-4 border-b-amber-500 text-slate-800' : 'bg-white border-slate-200 border-b-4 hover:border-amber-300 text-slate-800'}">
                  <div class="text-2xl mb-0.5">${unlocked ? item.icon : '🔒'}</div>
                  <p class="text-[10px] font-extrabold truncate">${unlocked ? escapeHtml(item.name) : '？？？'}</p>
                  <div class="flex items-center justify-center gap-1 mt-1">
                    <span class="px-1 py-0.2 rounded text-[8px] font-extrabold ${item.color}">${item.rarity}</span>
                    <span class="text-[8px] font-bold text-slate-400">${slotLabel}</span>
                  </div>
                  ${isEquipped ? '<p class="text-[9px] font-extrabold text-amber-600 mt-0.5">適用中✓</p>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }

    function getBattleList() {
      const m = getMetrics();
      const child = m.child;
      const myImg = IRASUTOYA[child.species] || IRASUTOYA.shiba;
      const myEmoji = (CHARACTER_SPECIES.find(s => s.id === child.species) || {}).emoji || '🐶';

      const familyCompetitors = [
        { id: 'me', name: `${child.name}（あなた）`, isMe: true, rate: Math.max(0, m.savingsRate), saved: m.savingsAmount, days: child.activeLogDays, img: myImg, emoji: myEmoji },
        { id: 'p_mama', name: 'ママ', isMe: false, rate: 48, saved: 7200, days: 21, emoji: '👩' },
        { id: 'p_papa', name: 'パパ', isMe: false, rate: 34, saved: 5100, days: 18, emoji: '👨' },
        { id: 'c_mei', name: '妹（メイ）', isMe: false, rate: 25, saved: 300, days: 11, img: IRASUTOYA.cat, emoji: '🐱' }
      ].sort((a, b) => b.rate - a.rate);

      const teamCompetitors = [
        { id: 't_my', name: 'わが家チーム', isMe: true, rate: Math.max(0, Math.round((m.savingsRate + 41) / 2)), saved: m.savingsAmount + 6150, days: 19, img: myImg, emoji: myEmoji },
        { id: 't_takashi', name: 'タカシ家の節約隊', isMe: false, rate: 44, saved: 8800, days: 20, emoji: '🚀' },
        { id: 't_sakura', name: 'サクラ＆お友だち', isMe: false, rate: 31, saved: 4200, days: 16, img: IRASUTOYA.rabbit, emoji: '🐰' }
      ].sort((a, b) => b.rate - a.rate);

      return state.battleMode === 'family' ? familyCompetitors : teamCompetitors;
    }

    function renderBattle() {
      const m = getMetrics();
      const list = getBattleList();

      return `
        <section class="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-3xl p-4 border-b-4 border-emerald-700 shadow-sm flex items-center gap-3">
          <div class="w-16 h-16 bg-white/95 rounded-2xl p-1 flex items-center justify-center shrink-0">
            ${irasutoImg(IRASUTOYA.trophy, '優勝トロフィー', '🏆', 'w-full h-full object-contain')}
          </div>
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <h2 class="text-sm font-extrabold">今月の節約バトル！</h2>
              <span class="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">残り 3日</span>
            </div>
            <p class="text-[11px] text-emerald-50">
              2人（2チーム）を選んで<strong>「🔥 バトル開始！」</strong>を押すと対戦アニメ＆EXP獲得！
            </p>
          </div>
        </section>

        <div class="grid grid-cols-2 gap-2 bg-amber-100/70 p-1 rounded-2xl">
          <button type="button" data-battle-mode="family" class="battle-mode-btn py-2 rounded-xl text-xs font-extrabold transition ${state.battleMode === 'family' ? 'bg-white text-slate-800 shadow-xs' : 'text-amber-900/70'}">家族バトル</button>
          <button type="button" data-battle-mode="team" class="battle-mode-btn py-2 rounded-xl text-xs font-extrabold transition ${state.battleMode === 'team' ? 'bg-white text-slate-800 shadow-xs' : 'text-amber-900/70'}">友達チーム戦</button>
        </div>

        <section class="theme-card bg-white rounded-2xl p-3 border-2 border-rose-200 flex items-center justify-between gap-2">
          <div class="text-xs font-extrabold">
            選択中 (${state.selectedContenders.length}/2)：
            <span class="text-rose-500">${state.selectedContenders.map(id => escapeHtml((list.find(x => x.id === id) || {}).name || '')).filter(Boolean).join(' VS ') || '2つ選んでね'}</span>
          </div>
          <button type="button" id="startVsBattleBtn" ${state.selectedContenders.length !== 2 ? 'disabled' : ''} class="btn-3d px-3.5 py-2 rounded-xl text-xs font-extrabold shrink-0 ${state.selectedContenders.length === 2 ? 'bg-rose-500 hover:bg-rose-600 border-b-4 border-rose-700 text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
            🔥 バトル開始！
          </button>
        </section>

        <section class="theme-card bg-white rounded-3xl p-4 border-2 border-amber-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between text-[11px] font-extrabold text-slate-500">
            <span>START 0%（タップで対戦相手を選択）</span>
            <span>GOAL 100% 🏁</span>
          </div>
          <div class="space-y-3">
            ${list.map((row, idx) => {
              const pos = Math.min(90, Math.max(5, row.rate));
              const isSelected = state.selectedContenders.includes(row.id);
              const runnerEl = row.img
                ? `<div class="w-7 h-7 rounded-full bg-white border border-amber-300 flex items-center justify-center overflow-hidden"><img src="${row.img}" referrerpolicy="no-referrer" onerror="this.classList.add('hidden');this.nextElementSibling.classList.remove('hidden');" alt="${escapeHtml(row.name)}" class="w-full h-full object-contain" /><span class="hidden text-base">${row.emoji}</span></div>`
                : `<span class="text-xl">${row.emoji}</span>`;
              return `
                <button type="button" data-contender-id="${row.id}" class="contender-pick-btn w-full text-left p-2.5 rounded-2xl border-2 transition ${isSelected ? 'bg-rose-50/90 border-rose-400 ring-2 ring-rose-200 text-slate-800' : row.isMe ? 'bg-amber-50/80 border-amber-300 text-slate-800' : 'bg-slate-50 border-slate-100 text-slate-800'}">
                  <div class="flex items-center justify-between text-xs mb-1.5">
                    <span class="font-extrabold">${isSelected ? '⚔️ ' : ''}${idx + 1}位 ${escapeHtml(row.name)}</span>
                    <span class="font-extrabold text-emerald-600">${row.rate}%（¥${row.saved.toLocaleString()}）</span>
                  </div>
                  <div class="relative h-8 bg-slate-200/70 rounded-full overflow-hidden flex items-center px-1">
                    <div class="h-full ${row.isMe ? 'bg-amber-400' : 'bg-emerald-400'} rounded-full transition-all duration-1000" style="width: ${pos}%"></div>
                    <div class="race-runner absolute transition-all duration-1000" data-target="${pos}" style="left: 2%">${runnerEl}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <section class="theme-card bg-white rounded-2xl p-3.5 border-2 border-amber-100 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i data-lucide="shield-alert" class="w-4 h-4 text-amber-500"></i>
            <div>
              <p class="text-xs font-extrabold">ランキング参加条件（不正防止）</p>
              <p class="theme-text-muted text-[10px] text-slate-500">今月の記帳・ゼロ円打卡：${m.child.activeLogDays} / 15日</p>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold ${m.child.activeLogDays >= 15 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}">
            ${m.child.activeLogDays >= 15 ? '達成 ✓' : `あと ${15 - m.child.activeLogDays}日`}
          </span>
        </section>
      `;
    }

    function mountExpenseChart() {
      const canvas = document.getElementById('expenseChart');
      if (!canvas) return;
      if (expenseChartInstance) { expenseChartInstance.destroy(); expenseChartInstance = null; }
      const m = getMetrics();
      const totals = {};
      m.childTxs.filter(t => t.type === 'expense').forEach(t => {
        totals[t.category] = (totals[t.category] || 0) + Number(t.amount || 0);
      });
      const labels = Object.keys(totals);
      const data = Object.values(totals);
      if (labels.length === 0) { labels.push('支出なし'); data.push(1); }
      const colors = labels.map(l => (CATEGORY_META[l] ? CATEGORY_META[l].color : '#CBD5E1'));

      expenseChartInstance = new Chart(canvas.getContext('2d'), {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#FFFFFF' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11 } } } } }
      });
    }

    function render() {
      applySkinClass();
      const child = getActiveChild();
      const activeParent = getActiveParent();
      const childBtn = document.getElementById('modeChildBtn');
      const parentBtn = document.getElementById('modeParentBtn');
      const subtitle = document.getElementById('headerSubtitle');

      const hiraBtn = document.getElementById('hiraganaToggleBtn');
      if (hiraBtn) {
        hiraBtn.textContent = state.hiraganaMode ? 'あ ON' : 'あ';
        hiraBtn.className = state.hiraganaMode
          ? 'h-7 px-2 rounded-full bg-emerald-500 text-white border border-emerald-600 flex items-center justify-center text-[11px] font-extrabold transition shadow-xs'
          : 'h-7 px-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 flex items-center justify-center text-[11px] font-extrabold text-amber-800 transition';
      }
      childBtn.textContent = txt('子ども', 'こども');
      parentBtn.textContent = txt('🔒 親', '🔒 おや');
      const nlHome = document.getElementById('navLabelHome');
      const nlLedger = document.getElementById('navLabelLedger');
      const nlChores = document.getElementById('navLabelChores');
      const nlGacha = document.getElementById('navLabelGacha');
      const nlBattle = document.getElementById('navLabelBattle');
      if (nlHome) nlHome.textContent = 'ホーム';
      if (nlLedger) nlLedger.textContent = txt('記帳・履歴', 'きちょう');
      if (nlChores) nlChores.textContent = txt('お手伝い', 'おてつだい');
      if (nlGacha) nlGacha.textContent = 'ガチャ';
      if (nlBattle) nlBattle.textContent = txt('対戦', 'たいせん');

      if (state.mode === 'child') {
        childBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold transition-all bg-amber-500 text-white shadow-sm';
        parentBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold transition-all text-amber-900';
        subtitle.textContent = `${txt('子どもモード', 'こどもモード')}（${child.name} Lv.${child.level || 1}）`;
      } else {
        parentBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold transition-all bg-indigo-600 text-white shadow-sm';
        childBtn.className = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold transition-all text-amber-900';
        subtitle.textContent = `${txt('親モード', 'おやモード')}（${activeParent.name}・広告表示中）`;
      }

      const m = getMetrics();
      document.getElementById('gachaTicketBadge').textContent = state.gachaTickets;
      const choreBadge = document.getElementById('choreBadge');
      if (state.mode === 'parent' && m.pendingChoresCount > 0) choreBadge.classList.remove('hidden');
      else choreBadge.classList.add('hidden');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        const isActive = btn.dataset.tab === state.activeTab;
        btn.className = `nav-btn flex flex-col items-center justify-center py-1.5 rounded-2xl transition relative ${isActive ? 'text-amber-600 bg-amber-50 font-extrabold' : 'text-slate-500 hover:bg-amber-50/50 font-bold'}`;
      });

      const main = document.getElementById('mainContent');
      if (state.activeTab === 'home') main.innerHTML = renderHome();
      else if (state.activeTab === 'ledger') {
        main.innerHTML = renderLedger();
        mountExpenseChart();
        requestAnimationFrame(() => {
          const chatList = document.getElementById('chatMessageList');
          if (chatList) chatList.scrollTop = chatList.scrollHeight;
        });
      }
      else if (state.activeTab === 'chores') main.innerHTML = renderChores();
      else if (state.activeTab === 'gacha') main.innerHTML = renderGacha();
      else if (state.activeTab === 'battle') {
        main.innerHTML = renderBattle();
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.querySelectorAll('.race-runner').forEach(el => { el.style.left = `calc(${el.dataset.target}% - 14px)`; });
          }, 60);
        });
      }

      lucide.createIcons();
      bindViewEvents();
      saveState();
    }

    function openPinModal() {
      SoundFX.playClick();
      openModal(`
        <div class="text-center space-y-3">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center"><i data-lucide="lock" class="w-6 h-6"></i></div>
          <h3 class="text-base font-extrabold">親モード・パスワード入力</h3>
          <p class="text-xs text-slate-500">4桁の暗証番号を入力してください（初期PIN: <strong>${state.parentPin}</strong>）</p>
          <form id="pinForm" class="space-y-3">
            <input type="password" id="pinInput" maxlength="4" inputmode="numeric" required placeholder="••••" class="w-full text-center tracking-[0.5em] text-xl font-extrabold px-4 py-2.5 rounded-2xl border-2 border-indigo-200 focus:outline-none focus:border-indigo-500" />
            <div class="flex gap-2">
              <button type="button" id="closePinModal" class="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
              <button type="submit" class="btn-3d flex-1 py-2.5 rounded-xl bg-indigo-600 border-b-4 border-indigo-800 text-white text-xs font-extrabold">ロック解除</button>
            </div>
          </form>
        </div>
      `);
      document.getElementById('pinInput').focus();
      document.getElementById('closePinModal').addEventListener('click', closeModal);
      document.getElementById('pinForm').addEventListener('submit', e => {
        e.preventDefault();
        if (document.getElementById('pinInput').value.trim() === state.parentPin) {
          SoundFX.playPop();
          state.mode = 'parent';
          closeModal();
          showToast('親モードに切り替えました', 'indigo');
          render();
        } else {
          SoundFX.playError();
          showToast('パスワードが違います！', 'rose');
        }
      });
    }

    function openAddWishModal() {
      SoundFX.playClick();
      openModal(`
        <h3 class="text-base font-extrabold mb-3">ほしい物を追加</h3>
        <form id="wishAddForm" class="space-y-3">
          <div><label class="block text-xs font-bold text-slate-600 mb-1">ほしい物</label><input type="text" id="wishTitleInput" required maxlength="30" placeholder="例: 自転車" class="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold" /></div>
          <div><label class="block text-xs font-bold text-slate-600 mb-1">目標金額 (円)</label><input type="number" id="wishTargetInput" required min="100" max="200000" placeholder="15000" class="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold" /></div>
          <div class="flex gap-2 pt-2">
            <button type="button" id="closeWishModal" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
            <button type="submit" class="btn-3d flex-1 py-2 rounded-xl bg-indigo-600 border-b-4 border-indigo-800 text-white text-xs font-extrabold">追加する</button>
          </div>
        </form>
      `);
      document.getElementById('closeWishModal').addEventListener('click', closeModal);
      document.getElementById('wishAddForm').addEventListener('submit', e => {
        e.preventDefault();
        SoundFX.playPop();
        state.wishlists.push({
          id: 'w_' + Date.now(),
          title: document.getElementById('wishTitleInput').value.trim(),
          target: Math.max(100, parseInt(document.getElementById('wishTargetInput').value, 10) || 1000)
        });
        closeModal();
        showToast('ほしい物を追加しました！', 'indigo');
        render();
      });
    }

    function runGachaRoll(count) {
      if (state.gachaTickets < count || state.gachaStage !== 'idle') return;
      state.gachaTickets -= count;
      state.gachaStage = 'shaking';
      render();

      let ticks = 0;
      const tickTimer = setInterval(() => {
        SoundFX.playGachaTick();
        ticks += 1;
        if (ticks >= 5) clearInterval(tickTimer);
      }, 130);

      setTimeout(() => {
        const rewards = [];
        for (let i = 0; i < count; i++) {
          state.gachaFever = Math.min(100, state.gachaFever + 20);
          let pool = GACHA_CATALOG;
          if (state.gachaFever >= 100) {
            pool = GACHA_CATALOG.filter(x => x.rarity === 'SR' || x.rarity === 'SSR');
            state.gachaFever = 0;
          } else if (count === 5 && i === 4) {
            pool = GACHA_CATALOG.filter(x => x.rarity !== 'N');
          }
          rewards.push(pool[Math.floor(Math.random() * pool.length)]);
        }
        state.pendingRewards = rewards;
        state.gachaStage = 'ready';
        SoundFX.playPop();
        render();
      }, 750);
    }

    function bindViewEvents() {
      const homeSkinBtn = document.getElementById('homeSkinBtn');
      if (homeSkinBtn) homeSkinBtn.addEventListener('click', openSkinPickerModal);

      const activeChildSelect = document.getElementById('activeChildSelect');
      if (activeChildSelect) {
        activeChildSelect.addEventListener('change', e => {
          SoundFX.playClick();
          state.activeChildId = e.target.value;
          render();
        });
      }

      const charInteractiveBtn = document.getElementById('charInteractiveBtn');
      if (charInteractiveBtn) {
        charInteractiveBtn.addEventListener('click', () => {
          SoundFX.playPop();
          const wrap = document.getElementById('charSvg');
          const bubble = document.getElementById('charBubble');
          wrap.classList.remove('animate-jelly');
          void wrap.offsetWidth;
          wrap.classList.add('animate-jelly');
          bubble.textContent = CHAR_QUOTES[Math.floor(Math.random() * CHAR_QUOTES.length)];
          bubble.classList.remove('hidden');
        });
      }

      const quickLogBtn = document.getElementById('quickLogBtn');
      if (quickLogBtn) quickLogBtn.addEventListener('click', () => { SoundFX.playClick(); state.activeTab = 'ledger'; render(); });

      const manageWishBtn = document.getElementById('manageWishBtn');
      if (manageWishBtn) manageWishBtn.addEventListener('click', () => { SoundFX.playClick(); state.activeTab = 'ledger'; render(); });

      const zeroSpendBtn = document.getElementById('zeroSpendBtn');
      if (zeroSpendBtn) {
        zeroSpendBtn.addEventListener('click', () => {
          if (state.zeroSpendCheckedToday) return;
          SoundFX.playCoin();
          spawnFlyingCoins(zeroSpendBtn, 'ticketBox', 6);
          state.zeroSpendCheckedToday = true;
          getActiveChild().activeLogDays += 1;
          state.gachaTickets += 1;
          gainXp(35, 'ゼロ円チャレンジ');
          showToast('ゼロ円達成！ガチャ券+1 & +35EXP！', 'emerald');
          if (typeof confetti === 'function') confetti({ particleCount: 55, spread: 65, origin: { y: 0.7 } });
          setTimeout(render, 280);
        });
      }

      const resetDemoBtn = document.getElementById('resetDemoBtn');
      if (resetDemoBtn) {
        resetDemoBtn.addEventListener('click', () => {
          SoundFX.playClick();
          state = JSON.parse(JSON.stringify(INITIAL_STATE));
          Object.keys(chatSessions).forEach(k => delete chatSessions[k]);
          showToast('デモデータを初期化しました');
          render();
        });
      }

      const editCharBtn = document.getElementById('editCharBtn');
      if (editCharBtn) {
        editCharBtn.addEventListener('click', () => {
          const child = getActiveChild();
          SoundFX.playClick();
          openModal(`
            <h3 class="text-base font-extrabold mb-3">キャラクター設定</h3>
            <form id="charForm" class="space-y-3">
              <div><label class="block text-xs font-bold text-slate-600 mb-1">なまえ</label><input type="text" id="charNameInput" value="${escapeHtml(child.name)}" maxlength="12" required class="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold" /></div>
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1">キャラクターを選ぶ（ガチャで増えるよ！）</label>
                <div class="grid grid-cols-3 gap-2">
                  ${CHARACTER_SPECIES.map(sp => {
                    const unlocked = sp.unlockedByDefault || state.unlockedItems.includes(sp.gachaId);
                    return `
                      <label class="${unlocked ? 'cursor-pointer' : 'opacity-45 cursor-not-allowed'}">
                        <input type="radio" name="species" value="${sp.id}" ${child.species === sp.id ? 'checked' : ''} ${!unlocked ? 'disabled' : ''} class="peer sr-only" />
                        <div class="p-2 text-center rounded-xl border-2 border-slate-200 peer-checked:bg-amber-100 peer-checked:border-amber-400 text-[11px] font-bold">
                          <div class="w-10 h-10 mx-auto mb-1 flex items-center justify-center">
                            ${unlocked ? irasutoImg(IRASUTOYA[sp.id], sp.name, sp.emoji, 'w-full h-full object-contain') : '<span class="text-2xl">🔒</span>'}
                          </div>
                          ${unlocked ? sp.name : 'ガチャ解放'}
                        </div>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
              <div class="flex gap-2 pt-2">
                <button type="button" id="closeCharModal" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
                <button type="submit" class="btn-3d flex-1 py-2 rounded-xl bg-amber-500 border-b-4 border-amber-700 text-white text-xs font-extrabold">ほぞん</button>
              </div>
            </form>
          `);
          document.getElementById('closeCharModal').addEventListener('click', closeModal);
          document.getElementById('charForm').addEventListener('submit', e => {
            e.preventDefault();
            SoundFX.playPop();
            child.name = document.getElementById('charNameInput').value.trim() || 'ハル';
            const picked = document.querySelector('input[name="species"]:checked');
            if (picked) child.species = picked.value;
            closeModal();
            showToast('キャラクターを更新しました！');
            render();
          });
        });
      }

      const commitChatTransaction = (noteText, sourceEl, overrideUserLabel = null) => {
        const child = getActiveChild();
        const session = getChatSession(child);
        const { type, category, amount, method } = session.draft;
        if (!type || !category || !amount || amount <= 0) return;
        const cleanNote = (noteText || '').trim();
        const displayUserMsg = overrideUserLabel || (cleanNote ? cleanNote : txt('メモなしで登録！', 'メモなしで かくよ！'));
        const finalNote = cleanNote || category;

        session.messages.push({
          id: 'm_u_' + Date.now(),
          sender: 'user',
          text: displayUserMsg,
          time: getChatTime()
        });

        SoundFX.playCoin();
        if (sourceEl) spawnFlyingCoins(sourceEl, 'gachaTicketBadge', 5);

        const txId = 'tx_' + Date.now();
        state.transactions.unshift({
          id: txId,
          childId: child.id,
          type,
          category,
          amount,
          method: method || '現金',
          note: finalNote,
          date: new Date().toISOString().slice(0, 10)
        });
        if (type === 'expense') child.balance = Math.max(0, child.balance - amount);
        else child.balance += amount;

        state.gachaTickets += 1;
        child.activeLogDays += 1;

        const meta = CATEGORY_META[category] || CATEGORY_META['その他'];
        const botDoneText = type === 'expense'
          ? txt('記帳できたよ！えらいね🎉\nしっかり記録して節約上手を目指そう！', 'かけたよ！えらいね🎉\nしっかり きろくして せつやく じょうずに なろう！')
          : txt('やったー！収入を記帳したよ🎉\nほしい物に向かってコツコツ貯めよう！', 'やったー！もらった おかねを かいたよ🎉\nほしいものに むかって コツコツ ためよう！');

        session.messages.push({
          id: 'm_b_' + (Date.now() + 1),
          sender: 'bot',
          text: botDoneText,
          time: getChatTime(),
          receipt: {
            txId,
            undone: false,
            type,
            category,
            icon: meta.icon,
            amount,
            method: method || '現金',
            note: finalNote,
            balanceAfter: child.balance
          }
        });
        session.step = 'done';
        session.coinTotal = 0;

        speakJapanese(botDoneText);
        gainXp(25, 'おこづかい記帳');
        showToast(txt('記帳完了！ガチャ券+1 & +25EXP！', 'かけたよ！ガチャけん+1 & +25EXP！'), 'amber');
        setTimeout(render, 220);
      };

      const chatVoiceToggleBtn = document.getElementById('chatVoiceToggleBtn');
      if (chatVoiceToggleBtn) {
        chatVoiceToggleBtn.addEventListener('click', () => {
          SoundFX.playClick();
          state.voiceReadAloud = !state.voiceReadAloud;
          if (!state.voiceReadAloud && 'speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          } else if (state.voiceReadAloud) {
            speakJapanese('よみあげを オンにしたよ！', true);
          }
          render();
        });
      }

      document.querySelectorAll('.speak-msg-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playClick();
          speakJapanese(btn.dataset.speakText, true);
        });
      });

      document.querySelectorAll('.undo-receipt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playClick();
          const txId = btn.dataset.undoTx;
          const msgId = btn.dataset.undoMsg;
          const child = getActiveChild();
          const session = getChatSession(child);
          const tx = state.transactions.find(t => t.id === txId);
          if (tx) {
            if (tx.type === 'expense') child.balance += Number(tx.amount);
            else child.balance = Math.max(0, child.balance - Number(tx.amount));
            state.transactions = state.transactions.filter(t => t.id !== txId);
          }
          const targetMsg = session.messages.find(m => m.id === msgId);
          if (targetMsg && targetMsg.receipt) targetMsg.receipt.undone = true;

          const undoReply = txt('だいじょうぶ！さっきの記帳をとりけしたよ✨ もういちどやり直せるよ！', 'だいじょうぶ！さっきの きろくを とりけしたよ✨ もういちど かけるよ！');
          session.messages.push({
            id: 'm_undo_' + Date.now(),
            sender: 'bot',
            text: undoReply,
            time: getChatTime()
          });
          session.step = 'type';
          session.coinTotal = 0;
          session.draft = { type: null, category: null, amount: null, method: '現金', note: '' };
          speakJapanese(undoReply);
          showToast('さっきの記帳をとりけしました', 'amber');
          render();
        });
      });

      document.querySelectorAll('.chat-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const qp = (state.quickPresets || []).find(p => p.id === btn.dataset.presetId);
          if (!qp) return;
          const session = getChatSession(getActiveChild());
          session.draft = {
            type: qp.type,
            category: qp.category,
            amount: qp.amount,
            method: qp.method || '現金',
            note: qp.label
          };
          commitChatTransaction(qp.label, btn, `⭐ いつもの：${qp.icon} ${qp.label}（¥${qp.amount}）`);
        });
      });

      const addPresetModalBtn = document.getElementById('addPresetModalBtn');
      if (addPresetModalBtn) {
        addPresetModalBtn.addEventListener('click', () => {
          SoundFX.playClick();
          openModal(`
            <h3 class="text-base font-extrabold mb-3">⭐ ${txt('いつものリストに追加', 'いつもの に ついか')}</h3>
            <form id="addPresetForm" class="space-y-3">
              <div><label class="block text-xs font-bold text-slate-600 mb-1">${txt('なまえ', 'なまえ')}</label><input type="text" id="presetLabelInput" required maxlength="14" placeholder="例: ジュース" class="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold" /></div>
              <div class="grid grid-cols-2 gap-2">
                <div><label class="block text-xs font-bold text-slate-600 mb-1">${txt('金額(円)', 'いくら(えん)')}</label><input type="number" id="presetAmtInput" required min="1" max="50000" placeholder="130" class="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold" /></div>
                <div><label class="block text-xs font-bold text-slate-600 mb-1">カテゴリ</label><select id="presetCatInput" class="w-full px-2 py-2 rounded-xl border-2 border-slate-200 text-xs font-bold bg-white"><option value="お菓子">🍪 お菓子</option><option value="文房具">✏️ 文房具</option><option value="ゲーム">🎮 ゲーム</option><option value="本・マンガ">📚 本・マンガ</option><option value="その他">🛍️ その他</option></select></div>
              </div>
              <div class="flex gap-2 pt-2">
                <button type="button" id="closePresetModal" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
                <button type="submit" class="btn-3d flex-1 py-2 rounded-xl bg-amber-500 border-b-4 border-amber-700 text-white text-xs font-extrabold">追加する</button>
              </div>
            </form>
          `);
          document.getElementById('closePresetModal').addEventListener('click', closeModal);
          document.getElementById('addPresetForm').addEventListener('submit', e => {
            e.preventDefault();
            const label = document.getElementById('presetLabelInput').value.trim();
            const amount = parseInt(document.getElementById('presetAmtInput').value, 10);
            const category = document.getElementById('presetCatInput').value;
            if (!label || !amount) return;
            const icon = (CATEGORY_META[category] || CATEGORY_META['その他']).icon;
            if (!Array.isArray(state.quickPresets)) state.quickPresets = [];
            state.quickPresets.push({ id: 'qp_' + Date.now(), icon, label, category, amount, type: 'expense', method: '現金' });
            SoundFX.playPop();
            closeModal();
            showToast(`「${label}」をいつものに追加しました！`, 'amber');
            render();
          });
        });
      }

      const handleVoiceTranscript = (spokenText, sourceEl) => {
        const parsed = parseVoiceSentence(spokenText);
        const child = getActiveChild();
        const session = getChatSession(child);
        if (!parsed.raw) return;

        // If full sentence has amount + (category or type), one-shot log!
        if (parsed.amount && (parsed.category || parsed.type)) {
          session.draft = {
            type: parsed.type || 'expense',
            category: parsed.category || (parsed.type === 'income' ? 'おこづかい' : 'その他'),
            amount: parsed.amount,
            method: parsed.method,
            note: parsed.raw
          };
          commitChatTransaction(parsed.raw, sourceEl, `🎤 「${parsed.raw}」`);
          return;
        }
        // Step-by-step fallback
        if (session.step === 'amount' && parsed.amount) {
          handleChatAmount(parsed.amount);
          return;
        }
        if (session.step === 'memo') {
          commitChatTransaction(parsed.raw, sourceEl, `🎤 「${parsed.raw}」`);
          return;
        }
        session.messages.push({ id: 'm_u_' + Date.now(), sender: 'user', text: `🎤 「${parsed.raw}」`, time: getChatTime() });
        const retryMsg = '「お菓子に200円使った」みたいに金額もいっしょに教えてくれるとすぐ記帳できるよ！';
        session.messages.push({ id: 'm_b_' + (Date.now() + 1), sender: 'bot', text: retryMsg, time: getChatTime() });
        speakJapanese(retryMsg);
        render();
      };

      const openVoiceFallbackModal = () => {
        openModal(`
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold">🎤 声・ひとこと記帳</h3>
              <button type="button" id="closeVoiceModal" class="text-slate-400 hover:text-slate-700 font-bold">✕</button>
            </div>
            <p class="text-[11px] text-slate-500">「お菓子に200円使った」のように話しかける（またはタップする）だけで自動記帳します！</p>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-sample-voice="お菓子に200円使った" class="sample-voice-btn px-2.5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold">「お菓子に200円使った」</button>
              <button type="button" data-sample-voice="文房具で350円買った" class="sample-voice-btn px-2.5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-[11px] font-bold">「文房具で350円買った」</button>
              <button type="button" data-sample-voice="おこづかい500円もらった" class="sample-voice-btn px-2.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 text-[11px] font-bold">「おこづかい500円もらった」</button>
            </div>
            <form id="voiceManualForm" class="flex gap-2">
              <input type="text" id="voiceManualInput" required placeholder="例: アイスを150円で買った" class="flex-1 px-3 py-2 rounded-xl border-2 border-slate-200 text-xs font-bold" />
              <button type="submit" class="btn-3d px-3 py-2 rounded-xl bg-[#06C755] border-b-2 border-emerald-700 text-white text-xs font-extrabold">記帳</button>
            </form>
          </div>
        `);
        document.getElementById('closeVoiceModal').addEventListener('click', closeModal);
        document.querySelectorAll('.sample-voice-btn').forEach(b => {
          b.addEventListener('click', () => { closeModal(); handleVoiceTranscript(b.dataset.sampleVoice, document.getElementById('chatMicBtn')); });
        });
        document.getElementById('voiceManualForm').addEventListener('submit', e => {
          e.preventDefault();
          const val = document.getElementById('voiceManualInput').value.trim();
          closeModal();
          if (val) handleVoiceTranscript(val, document.getElementById('chatMicBtn'));
        });
      };

      const chatMicBtn = document.getElementById('chatMicBtn');
      if (chatMicBtn) {
        chatMicBtn.addEventListener('click', () => {
          SoundFX.playClick();
          const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SpeechRec) {
            openVoiceFallbackModal();
            return;
          }
          try {
            if (activeRecognition) { activeRecognition.abort(); activeRecognition = null; }
            const rec = new SpeechRec();
            activeRecognition = rec;
            rec.lang = 'ja-JP';
            rec.interimResults = false;
            rec.maxAlternatives = 1;
            chatMicBtn.classList.add('bg-rose-500', 'text-white', 'animate-pulse');
            showToast('🎤 お話しください…（例：お菓子に200円使った）', 'indigo');
            rec.onresult = ev => {
              const transcript = ev.results?.[0]?.[0]?.transcript || '';
              chatMicBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
              activeRecognition = null;
              if (transcript) handleVoiceTranscript(transcript, chatMicBtn);
            };
            rec.onerror = () => {
              chatMicBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
              activeRecognition = null;
              openVoiceFallbackModal();
            };
            rec.onend = () => {
              chatMicBtn.classList.remove('bg-rose-500', 'text-white', 'animate-pulse');
              activeRecognition = null;
            };
            rec.start();
          } catch (e) {
            openVoiceFallbackModal();
          }
        });
      }

      const chatResetBtn = document.getElementById('chatResetBtn');
      if (chatResetBtn) {
        chatResetBtn.addEventListener('click', () => {
          SoundFX.playClick();
          resetChatSession(getActiveChild(), false);
          render();
        });
      }

      const chatContinueBtn = document.getElementById('chatContinueBtn');
      if (chatContinueBtn) {
        chatContinueBtn.addEventListener('click', () => {
          SoundFX.playPop();
          resetChatSession(getActiveChild(), true);
          render();
        });
      }

      const chatBackBtn = document.getElementById('chatBackBtn');
      if (chatBackBtn) {
        chatBackBtn.addEventListener('click', () => {
          SoundFX.playClick();
          const child = getActiveChild();
          const session = getChatSession(child);
          const prevMap = { category: 'type', amount: 'category', method: 'amount', memo: 'method' };
          const prevStep = prevMap[session.step];
          if (prevStep) {
            session.step = prevStep;
            session.coinTotal = 0;
            const backMsg = prevStep === 'type'
              ? 'ひとつ前に戻ったよ！つかった？もらった？'
              : prevStep === 'category'
                ? 'カテゴリを選びなおしてね！'
                : prevStep === 'amount'
                  ? '金額をもういちど教えてね！'
                  : '支払い方法を選びなおしてね！';
            session.messages.push({ id: 'm_back_' + Date.now(), sender: 'bot', text: backMsg, time: getChatTime() });
            speakJapanese(backMsg);
            render();
          }
        });
      }

      document.querySelectorAll('.chat-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playPop();
          const child = getActiveChild();
          const session = getChatSession(child);
          const type = btn.dataset.chatType;
          session.draft.type = type;
          session.messages.push({
            id: 'm_u_' + Date.now(),
            sender: 'user',
            text: type === 'expense' ? txt('💸 つかった（支出）', '💸 つかった') : txt('💰 もらった（収入）', '💰 もらった'),
            time: getChatTime()
          });
          const botQ = type === 'expense'
            ? txt('なににつかったの？カテゴリを選んでね！', 'なにに つかったの？えらんでね！')
            : txt('どこからもらったの？カテゴリを選んでね！', 'どこから もらったの？えらんでね！');
          session.messages.push({ id: 'm_b_' + (Date.now() + 1), sender: 'bot', text: botQ, time: getChatTime() });
          session.step = 'category';
          speakJapanese(botQ);
          render();
        });
      });

      document.querySelectorAll('.chat-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playPop();
          const child = getActiveChild();
          const session = getChatSession(child);
          const cat = btn.dataset.chatCat;
          const meta = CATEGORY_META[cat] || CATEGORY_META['その他'];
          session.draft.category = cat;
          session.coinTotal = 0;
          session.messages.push({ id: 'm_u_' + Date.now(), sender: 'user', text: `${meta.icon} ${cat}`, time: getChatTime() });
          const botQ = txt(`「${cat}」だね！いくらだった？コインか数字で教えてね！`, `「${cat}」だね！いくらだった？コインか すうじで おしえてね！`);
          session.messages.push({ id: 'm_b_' + (Date.now() + 1), sender: 'bot', text: botQ, time: getChatTime() });
          session.step = 'amount';
          speakJapanese(botQ);
          render();
        });
      });

      const handleChatAmount = (amt) => {
        if (!amt || amt <= 0) {
          SoundFX.playError();
          showToast('1円以上の金額を入力してね！', 'rose');
          return;
        }
        SoundFX.playPop();
        const child = getActiveChild();
        const session = getChatSession(child);
        session.draft.amount = amt;
        session.coinTotal = 0;
        session.messages.push({ id: 'm_u_' + Date.now(), sender: 'user', text: `¥${amt.toLocaleString()}`, time: getChatTime() });
        const botQ = session.draft.type === 'expense'
          ? `¥${amt.toLocaleString()} だね！どうやって払った？`
          : `¥${amt.toLocaleString()} だね！どうやって受け取った？`;
        session.messages.push({ id: 'm_b_' + (Date.now() + 1), sender: 'bot', text: botQ, time: getChatTime() });
        session.step = 'method';
        speakJapanese(botQ);
        render();
      };

      document.querySelectorAll('.chat-amt-btn').forEach(btn => {
        btn.addEventListener('click', () => handleChatAmount(parseInt(btn.dataset.chatAmt, 10)));
      });

      document.querySelectorAll('.coin-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playCoin();
          const session = getChatSession(getActiveChild());
          session.coinTotal = (session.coinTotal || 0) + parseInt(btn.dataset.coinAdd, 10);
          render();
        });
      });

      const coinResetBtn = document.getElementById('coinResetBtn');
      if (coinResetBtn) {
        coinResetBtn.addEventListener('click', () => {
          SoundFX.playClick();
          getChatSession(getActiveChild()).coinTotal = 0;
          render();
        });
      }

      const coinConfirmBtn = document.getElementById('coinConfirmBtn');
      if (coinConfirmBtn) {
        coinConfirmBtn.addEventListener('click', () => {
          const total = getChatSession(getActiveChild()).coinTotal || 0;
          if (total > 0) handleChatAmount(total);
        });
      }

      document.querySelectorAll('.chat-method-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playPop();
          const child = getActiveChild();
          const session = getChatSession(child);
          const method = btn.dataset.chatMethod;
          session.draft.method = method;
          session.messages.push({ id: 'm_u_' + Date.now(), sender: 'user', text: method === '現金' ? '💵 現金' : '💳 ICカード', time: getChatTime() });
          const botQ = txt('さいごにメモがあれば教えてね！（なくても「メモなしで登録」でOKだよ♪）', 'さいごに メモがあれば おしえてね！（なくても OKだよ♪）');
          session.messages.push({ id: 'm_b_' + (Date.now() + 1), sender: 'bot', text: botQ, time: getChatTime() });
          session.step = 'memo';
          speakJapanese(botQ);
          render();
        });
      });

      const chatSkipMemoBtn = document.getElementById('chatSkipMemoBtn');
      if (chatSkipMemoBtn) {
        chatSkipMemoBtn.addEventListener('click', () => commitChatTransaction('', chatSkipMemoBtn));
      }

      document.querySelectorAll('.chat-memo-btn').forEach(btn => {
        btn.addEventListener('click', () => commitChatTransaction(btn.dataset.chatMemo, btn));
      });

      const chatInputForm = document.getElementById('chatInputForm');
      if (chatInputForm) {
        chatInputForm.addEventListener('submit', e => {
          e.preventDefault();
          const input = document.getElementById('chatTextInput');
          if (!input || input.disabled) return;
          const session = getChatSession(getActiveChild());
          if (session.step === 'amount') {
            handleChatAmount(parseInt(input.value, 10));
          } else if (session.step === 'memo') {
            commitChatTransaction(input.value, document.getElementById('chatSendBtn'));
          }
        });
      }

      const addWishModalBtn = document.getElementById('addWishModalBtn');
      if (addWishModalBtn) addWishModalBtn.addEventListener('click', openAddWishModal);

      document.querySelectorAll('.wish-up-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = state.wishlists.findIndex(w => w.id === btn.dataset.wishUp);
          if (idx > 0) { SoundFX.playClick(); [state.wishlists[idx - 1], state.wishlists[idx]] = [state.wishlists[idx], state.wishlists[idx - 1]]; render(); }
        });
      });

      document.querySelectorAll('.wish-down-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = state.wishlists.findIndex(w => w.id === btn.dataset.wishDown);
          if (idx >= 0 && idx < state.wishlists.length - 1) { SoundFX.playClick(); [state.wishlists[idx + 1], state.wishlists[idx]] = [state.wishlists[idx], state.wishlists[idx + 1]]; render(); }
        });
      });

      document.querySelectorAll('.wish-del-btn').forEach(btn => {
        btn.addEventListener('click', () => { SoundFX.playClick(); state.wishlists = state.wishlists.filter(w => w.id !== btn.dataset.wishDel); render(); });
      });

      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => { SoundFX.playClick(); state.ledgerFilter = btn.dataset.filter; render(); });
      });

      document.querySelectorAll('.del-tx-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playClick();
          const id = btn.dataset.delTx;
          const tx = state.transactions.find(t => t.id === id);
          if (!tx) return;
          const child = state.children.find(c => c.id === tx.childId) || getActiveChild();
          if (tx.type === 'expense') child.balance += Number(tx.amount);
          else child.balance = Math.max(0, child.balance - Number(tx.amount));
          state.transactions = state.transactions.filter(t => t.id !== id);
          showToast('履歴を削除しました');
          render();
        });
      });

      const exchangePtBtn = document.getElementById('exchangePtBtn');
      if (exchangePtBtn) {
        exchangePtBtn.addEventListener('click', () => {
          const child = getActiveChild();
          if (child.points < 50) return;
          SoundFX.playCoin();
          child.points -= 50;
          child.balance += 50;
          state.transactions.unshift({
            id: 'tx_' + Date.now(), childId: child.id, type: 'income', category: 'お手伝い換金', amount: 50, method: '現金', note: 'お手伝い50pt交換', date: new Date().toISOString().slice(0, 10)
          });
          showToast('50pt を ¥50 に交換しました！', 'indigo');
          render();
        });
      }

      document.querySelectorAll('.switch-parent-btn').forEach(btn => {
        btn.addEventListener('click', () => { SoundFX.playClick(); state.activeParentId = btn.dataset.parentId; render(); });
      });

      const addChildModalBtn = document.getElementById('addChildModalBtn');
      if (addChildModalBtn) {
        addChildModalBtn.addEventListener('click', () => {
          SoundFX.playClick();
          openModal(`
            <h3 class="text-base font-extrabold mb-3">家族に子どもを追加</h3>
            <form id="addChildForm" class="space-y-3">
              <div><label class="block text-xs font-bold text-slate-600 mb-1">子どもの名前</label><input type="text" id="newChildName" required maxlength="10" placeholder="例: ケンタ" class="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold" /></div>
              <div><label class="block text-xs font-bold text-slate-600 mb-1">月の使える金額 (円)</label><input type="number" id="newChildBudget" required min="500" max="50000" value="2000" class="w-full px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-bold" /></div>
              <div class="flex gap-2 pt-2">
                <button type="button" id="closeNewChild" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
                <button type="submit" class="btn-3d flex-1 py-2 rounded-xl bg-indigo-600 border-b-4 border-indigo-800 text-white text-xs font-extrabold">連携する</button>
              </div>
            </form>
          `);
          document.getElementById('closeNewChild').addEventListener('click', closeModal);
          document.getElementById('addChildForm').addEventListener('submit', e => {
            e.preventDefault();
            SoundFX.playPop();
            const newId = 'c_' + Date.now();
            state.children.push({
              id: newId, name: document.getElementById('newChildName').value.trim(), species: 'rabbit', level: 1, xp: 0,
              monthlyBudget: parseInt(document.getElementById('newChildBudget').value, 10) || 2000, balance: 1000, points: 0, activeLogDays: 1
            });
            state.activeChildId = newId;
            closeModal();
            showToast('新しい子どもを家族連携しました！', 'indigo');
            render();
          });
        });
      }

      const changePinBtn = document.getElementById('changePinBtn');
      if (changePinBtn) {
        changePinBtn.addEventListener('click', () => {
          SoundFX.playClick();
          openModal(`
            <h3 class="text-base font-extrabold mb-3">親モードPINを変更</h3>
            <form id="newPinForm" class="space-y-3">
              <input type="text" id="newPinInput" maxlength="4" pattern="\\d{4}" required placeholder="4桁の数字" class="w-full text-center text-lg font-extrabold px-3 py-2 rounded-xl border-2 border-slate-200" />
              <div class="flex gap-2">
                <button type="button" id="closeNewPin" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
                <button type="submit" class="btn-3d flex-1 py-2 rounded-xl bg-amber-500 border-b-4 border-amber-700 text-white text-xs font-extrabold">変更</button>
              </div>
            </form>
          `);
          document.getElementById('closeNewPin').addEventListener('click', closeModal);
          document.getElementById('newPinForm').addEventListener('submit', e => {
            e.preventDefault();
            state.parentPin = document.getElementById('newPinInput').value.trim();
            closeModal();
            showToast('PINを変更しました！', 'indigo');
            render();
          });
        });
      }

      const saveBudgetBtn = document.getElementById('saveBudgetBtn');
      if (saveBudgetBtn) {
        saveBudgetBtn.addEventListener('click', () => {
          const val = parseInt(document.getElementById('parentBudgetInput').value, 10);
          if (!val || val < 500) return;
          SoundFX.playPop();
          getActiveChild().monthlyBudget = val;
          showToast(`月の使える金額を ¥${val.toLocaleString()} に更新しました`, 'indigo');
          render();
        });
      }

      const addChoreForm = document.getElementById('addChoreForm');
      if (addChoreForm) {
        addChoreForm.addEventListener('submit', e => {
          e.preventDefault();
          const title = document.getElementById('newChoreTitle').value.trim();
          const pts = parseInt(document.getElementById('newChorePts').value, 10);
          if (!title || !pts) return;
          SoundFX.playPop();
          state.chores.unshift({ id: 'c_' + Date.now(), title, points: pts, status: 'available', approvedBy: null });
          showToast('新しいお手伝いを追加しました！', 'indigo');
          render();
        });
      }

      document.querySelectorAll('.chore-req-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = state.chores.find(item => item.id === btn.dataset.choreReq);
          if (c) { SoundFX.playPop(); c.status = 'pending'; showToast('親に確認をおくりました！'); render(); }
        });
      });

      document.querySelectorAll('.chore-approve-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = state.chores.find(item => item.id === btn.dataset.choreApprove);
          if (c) {
            SoundFX.playLevelUp();
            c.status = 'approved';
            c.approvedBy = getActiveParent().name;
            getActiveChild().points += c.points;
            gainXp(30, 'お手伝い達成');
            showToast(`${c.approvedBy}が承認！+${c.points} pt & +30EXP`, 'emerald');
            if (typeof confetti === 'function') confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
            render();
          }
        });
      });

      const pullGachaBtn = document.getElementById('pullGachaBtn');
      if (pullGachaBtn) pullGachaBtn.addEventListener('click', () => runGachaRoll(1));

      const pullGacha5Btn = document.getElementById('pullGacha5Btn');
      if (pullGacha5Btn) pullGacha5Btn.addEventListener('click', () => runGachaRoll(5));

      const openCapsuleBtn = document.getElementById('openCapsuleBtn');
      if (openCapsuleBtn) {
        openCapsuleBtn.addEventListener('click', () => {
          const rewards = state.pendingRewards.length ? state.pendingRewards : [GACHA_CATALOG[0]];
          let hasHighRarity = false;
          const cardsHtml = rewards.map(reward => {
            const isNew = !state.unlockedItems.includes(reward.id);
            if (isNew) state.unlockedItems.push(reward.id);
            else getActiveChild().points += 10;
            if (reward.rarity === 'SSR' || reward.rarity === 'SR') hasHighRarity = true;
            return `
              <div class="p-2.5 rounded-2xl border-2 border-amber-200 bg-amber-50/40 text-center">
                <span class="inline-block px-2 py-0.5 rounded text-[9px] font-extrabold ${reward.color}">${reward.rarity}</span>
                <div class="text-3xl my-1">${reward.icon}</div>
                <p class="text-[11px] font-extrabold truncate">${escapeHtml(reward.name)}</p>
                <p class="text-[9px] text-slate-500">${isNew ? 'NEW!' : 'ダブリ(+10pt)'}</p>
              </div>
            `;
          }).join('');

          state.gachaStage = 'idle';
          state.pendingRewards = [];
          SoundFX.playGachaOpen(hasHighRarity ? 'SSR' : 'R');
          if (typeof confetti === 'function') confetti({ particleCount: hasHighRarity ? 120 : 60, spread: 80, origin: { y: 0.6 } });

          openModal(`
            <div class="text-center space-y-3">
              <h3 class="text-base font-extrabold">🎉 ガチャ結果（${rewards.length}個）</h3>
              <div class="grid ${rewards.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-2">${cardsHtml}</div>
              <button type="button" id="closeGachaModal" class="btn-3d w-full py-2.5 rounded-2xl bg-rose-500 border-b-4 border-rose-700 text-white font-extrabold text-sm">やったね！</button>
            </div>
          `);
          document.getElementById('closeGachaModal').addEventListener('click', () => { SoundFX.playClick(); closeModal(); render(); });
        });
      }

      document.querySelectorAll('.equip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = GACHA_CATALOG.find(i => i.id === btn.dataset.equipId);
          if (!item || !state.unlockedItems.includes(item.id)) return;
          SoundFX.playPop();
          if (item.slot === 'skin') state.activeSkin = item.id.replace('skin_', '');
          if (item.slot === 'char') getActiveChild().species = item.speciesId;
          if (item.slot === 'hat') state.character.equippedHat = state.character.equippedHat === item.id ? null : item.id;
          if (item.slot === 'acc') state.character.equippedAcc = state.character.equippedAcc === item.id ? null : item.id;
          if (item.slot === 'pet') state.character.equippedPet = state.character.equippedPet === item.id ? null : item.id;
          if (item.slot === 'title') state.character.equippedTitle = item.id;
          showToast(`${item.name} を適用しました！`);
          render();
        });
      });

      document.querySelectorAll('.battle-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playClick();
          state.battleMode = btn.dataset.battleMode;
          const list = getBattleList();
          state.selectedContenders = list.slice(0, 2).map(x => x.id);
          render();
        });
      });

      document.querySelectorAll('.contender-pick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          SoundFX.playClick();
          const id = btn.dataset.contenderId;
          if (state.selectedContenders.includes(id)) state.selectedContenders = state.selectedContenders.filter(x => x !== id);
          else {
            if (state.selectedContenders.length >= 2) state.selectedContenders.shift();
            state.selectedContenders.push(id);
          }
          render();
        });
      });

      const startVsBattleBtn = document.getElementById('startVsBattleBtn');
      if (startVsBattleBtn) {
        startVsBattleBtn.addEventListener('click', () => {
          if (state.selectedContenders.length !== 2) return;
          const list = getBattleList();
          const p1 = list.find(x => x.id === state.selectedContenders[0]);
          const p2 = list.find(x => x.id === state.selectedContenders[1]);
          if (!p1 || !p2) return;

          SoundFX.playClash();
          const winner = p1.rate >= p2.rate ? p1 : p2;
          const p1Share = Math.max(20, Math.min(80, Math.round((p1.rate / Math.max(1, p1.rate + p2.rate)) * 100)));

          openModal(`
            <div class="text-center space-y-4">
              <span class="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold">⚔️ 節約バトル演出！</span>
              <div class="flex items-center justify-around py-2">
                <div class="animate-clash-l flex flex-col items-center">
                  <div class="w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-300 flex items-center justify-center overflow-hidden p-1">
                    ${p1.img ? irasutoImg(p1.img, p1.name, p1.emoji, 'w-full h-full object-contain') : `<span class="text-3xl">${p1.emoji}</span>`}
                  </div>
                  <p class="text-xs font-extrabold mt-1">${escapeHtml(p1.name)}</p>
                  <p class="text-sm font-extrabold text-emerald-600">${p1.rate}%</p>
                </div>
                <span class="text-2xl font-extrabold text-rose-500 animate-pulse">VS</span>
                <div class="animate-clash-r flex flex-col items-center">
                  <div class="w-16 h-16 rounded-full bg-sky-50 border-2 border-sky-300 flex items-center justify-center overflow-hidden p-1">
                    ${p2.img ? irasutoImg(p2.img, p2.name, p2.emoji, 'w-full h-full object-contain') : `<span class="text-3xl">${p2.emoji}</span>`}
                  </div>
                  <p class="text-xs font-extrabold mt-1">${escapeHtml(p2.name)}</p>
                  <p class="text-sm font-extrabold text-emerald-600">${p2.rate}%</p>
                </div>
              </div>
              <div class="w-full h-4 bg-sky-400 rounded-full overflow-hidden flex border border-slate-200">
                <div id="vsTugBar" class="h-full bg-amber-400 transition-all duration-1000" style="width: 50%"></div>
              </div>
              <div id="vsWinnerBox" class="hidden p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 animate-pop">
                <p class="text-xs font-bold text-amber-800">🏆 勝者決定！（参加賞 +40EXP）</p>
                <p class="text-base font-extrabold text-slate-900">${escapeHtml(winner.name)} の勝利！</p>
              </div>
              <button type="button" id="closeVsModal" class="btn-3d w-full py-2.5 rounded-2xl bg-slate-800 text-white text-xs font-extrabold">とじる</button>
            </div>
          `);

          setTimeout(() => {
            const bar = document.getElementById('vsTugBar');
            const box = document.getElementById('vsWinnerBox');
            if (bar) bar.style.width = p1Share + '%';
            setTimeout(() => {
              if (box) box.classList.remove('hidden');
              SoundFX.playLevelUp();
              if (typeof confetti === 'function') confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
            }, 700);
          }, 250);

          document.getElementById('closeVsModal').addEventListener('click', () => {
            SoundFX.playClick();
            closeModal();
            gainXp(40, '節約バトル');
            render();
          });
        });
      }

      document.querySelectorAll('.ad-demo-btn').forEach(btn => {
        btn.addEventListener('click', () => { SoundFX.playClick(); showToast('親モード限定広告枠のデモリンクです', 'indigo'); });
      });
    }

    document.getElementById('hiraganaToggleBtn').addEventListener('click', () => {
      SoundFX.playPop();
      state.hiraganaMode = !state.hiraganaMode;
      showToast(state.hiraganaMode ? 'ひらがなモードを オンにしたよ！' : '通常モードに戻しました', 'emerald');
      render();
    });

    document.getElementById('skinPickerBtn').addEventListener('click', openSkinPickerModal);

    document.getElementById('soundToggleBtn').addEventListener('click', () => {
      const isMuted = SoundFX.toggleMute();
      const btn = document.getElementById('soundToggleBtn');
      btn.innerHTML = isMuted ? '<i data-lucide="volume-x" class="w-4 h-4 text-rose-500"></i>' : '<i data-lucide="volume-2" class="w-4 h-4"></i>';
      lucide.createIcons();
      if (!isMuted) SoundFX.playClick();
    });

    document.getElementById('modeChildBtn').addEventListener('click', () => { SoundFX.playClick(); state.mode = 'child'; render(); });
    document.getElementById('modeParentBtn').addEventListener('click', () => { if (state.mode === 'parent') return; openPinModal(); });

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => { SoundFX.playClick(); state.activeTab = btn.dataset.tab; render(); });
    });

    const clockEl = document.getElementById('statusClock');
    if (clockEl) {
      const d = new Date();
      clockEl.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }
    render();

/* ================= Pair Cents Cloud & Cross-Tab Sync Hook ================= */
(function initPairCentsSync() {
  if (typeof window === 'undefined' || !window.PairCentsDB) return;
  const APP_KEY = 'junior';
  const getFamilyId = () => {
    try {
      if (typeof state !== 'undefined') {
        return state.familyId || state.familyCode || (state.user && state.user.familyId) || window.PAIR_CENTS_CONFIG?.DEFAULT_FAMILY_ID || 'FAM-5284';
      }
    } catch (e) {}
    return window.PAIR_CENTS_CONFIG?.DEFAULT_FAMILY_ID || 'FAM-5284';
  };

  // Wrap saveState if defined
  if (typeof saveState === 'function') {
    const _origSaveState = saveState;
    saveState = function wrappedSaveState() {
      _origSaveState();
      try {
        if (typeof state !== 'undefined') {
          window.PairCentsDB.saveSnapshot(APP_KEY, getFamilyId(), state);
        }
      } catch (e) {}
    };
  }

  // Pull cloud snapshot on startup if Supabase is configured
  window.PairCentsDB.loadSnapshot(APP_KEY, getFamilyId()).then((remoteState) => {
    if (!remoteState || typeof state === 'undefined') return;
    try {
      Object.assign(state, remoteState);
      if (typeof render === 'function') render();
    } catch (e) {}
  });

  // Subscribe to live cloud updates
  window.PairCentsDB.subscribeSnapshot(APP_KEY, getFamilyId(), (remoteState) => {
    if (!remoteState || typeof state === 'undefined') return;
    try {
      Object.assign(state, remoteState);
      if (typeof render === 'function') render();
    } catch (e) {}
  });
})();


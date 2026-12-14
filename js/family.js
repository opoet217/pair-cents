const STORAGE_KEY = 'pair_cents_family_v1';

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
      }
      fallbackCopy(text);
      return Promise.resolve();
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove();
    }

    const CAT_COLORS = {
      'お菓子': '#F59E0B',
      'スイーツ・カフェ': '#F472B6',
      '推し活・グッズ': '#A855F7',
      '文房具': '#38BDF8',
      '文具・雑貨': '#38BDF8',
      'ゲーム': '#6366F1',
      'ゲーム・課金': '#6366F1',
      '本・マンガ': '#10B981',
      'おこづかい': '#14B8A6',
      'お小遣い・臨時': '#14B8A6',
      'その他': '#94A3B8'
    };

    const INITIAL_STATE = {
      familyId: 'FAM-5284',
      activeParent: 'ママ',
      parents: ['ママ', 'パパ'],
      activeTab: 'dashboard',
      selectedChildId: 'child_haru',
      ledgerFilter: 'all',
      children: [
        {
          id: 'child_haru',
          name: 'ハル',
          grade: '小2',
          appTier: '低学年版（Pair Cents Junior）',
          avatar: '🐶',
          accent: 'amber',
          guardMode: 'strict', // 'strict' (予算ロック+承認必須) | 'watch' (見守り)
          monthlyBudget: 1500,
          balance: 980,
          points: 180,
          streakDays: 14,
          transactions: [
            { id: 'th1', type: 'income', category: 'おこづかい', amount: 1500, method: '現金', note: '11月のおこづかい', date: '2026-11-01' },
            { id: 'th2', type: 'expense', category: 'お菓子', amount: 220, method: '現金', note: 'グミとクッキー', date: '2026-11-09' },
            { id: 'th3', type: 'expense', category: '文房具', amount: 300, method: '現金', note: 'カラーペン', date: '2026-11-18' }
          ],
          chores: [
            { id: 'ch_h1', title: '部屋のかたづけ', reward: 80, unit: 'pt', status: 'pending', approvedBy: null },
            { id: 'ch_h2', title: 'お皿あらい', reward: 50, unit: 'pt', status: 'available', approvedBy: null },
            { id: 'ch_h3', title: '宿題を19時までに終える', reward: 50, unit: 'yen', status: 'approved', approvedBy: 'ママ' }
          ]
        },
        {
          id: 'child_yui',
          name: 'ユイ',
          grade: '小5',
          appTier: '高学年版（Pair Cents Room）',
          avatar: '🏡',
          accent: 'emerald',
          guardMode: 'watch', // Upper grade: lighter watch mode by default
          monthlyBudget: 3500,
          balance: 2480,
          points: 120,
          streakDays: 6,
          transactions: [
            { id: 'ty1', type: 'income', category: 'お小遣い・臨時', amount: 3500, method: '現金', note: '11月のおこづかい', date: '2026-11-01' },
            { id: 'ty2', type: 'expense', category: 'スイーツ・カフェ', amount: 240, method: '現金', note: '放課後のタピオカ', date: '2026-11-08' },
            { id: 'ty3', type: 'expense', category: '推し活・グッズ', amount: 480, method: '現金', note: '推しアクキー', date: '2026-11-14' },
            { id: 'ty4', type: 'expense', category: '文具・雑貨', amount: 300, method: 'ICカード', note: 'カラーペン2本', date: '2026-11-21' }
          ],
          chores: [
            { id: 'ch_y1', title: 'お部屋のかたづけ', reward: 100, unit: 'yen', status: 'pending', approvedBy: null },
            { id: 'ch_y2', title: 'お風呂そうじ', reward: 80, unit: 'pt', status: 'available', approvedBy: null },
            { id: 'ch_y3', title: '洗濯物をたたむ', reward: 50, unit: 'yen', status: 'approved', approvedBy: 'パパ' }
          ]
        }
      ]
    };

    let state = loadState();
    let chartInstance = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return { ...INITIAL_STATE, ...JSON.parse(raw) };
      } catch (e) {}
      return JSON.parse(JSON.stringify(INITIAL_STATE));
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function getSelectedChild() {
      return state.children.find(c => c.id === state.selectedChildId) || state.children[0];
    }

    function getChildStats(child) {
      const spent = child.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
      const budget = Math.max(1, Number(child.monthlyBudget || 1000));
      const saved = budget - spent;
      const rate = Math.max(0, Math.round((saved / budget) * 100));
      const spentPct = Math.min(100, Math.round((spent / budget) * 100));
      const pendingChores = child.chores.filter(c => c.status === 'pending').length;
      return { spent, budget, saved, rate, spentPct, pendingChores };
    }

    function showToast(msg, tone = 'indigo') {
      const container = document.getElementById('toastContainer');
      const tones = {
        indigo: 'bg-indigo-600 text-white',
        emerald: 'bg-emerald-600 text-white',
        rose: 'bg-rose-500 text-white',
        slate: 'bg-slate-800 text-white'
      };
      const el = document.createElement('div');
      el.className = `px-3.5 py-2 rounded-2xl shadow-lg text-[11px] font-extrabold animate-pop text-center ${tones[tone] || tones.indigo}`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-6px)';
        setTimeout(() => el.remove(), 220);
      }, 2200);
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

    /* ================= VIEW 1: DASHBOARD ================= */
    function renderDashboard() {
      const child = getSelectedChild();
      const st = getChildStats(child);
      const recent = child.transactions.slice(0, 3);

      return `
        <!-- Selected Child Summary Card -->
        <section class="rounded-3xl p-4 bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-800 text-white shadow-md space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex items-center gap-1.5">
                <span class="text-lg">${child.avatar}</span>
                <span class="text-sm font-black">${escapeHtml(child.name)}（${escapeHtml(child.grade)}）</span>
              </div>
              <p class="text-[10px] text-indigo-200 font-bold mt-0.5">${escapeHtml(child.appTier)} ・ ID: ${escapeHtml(child.id)}</p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold ${child.guardMode === 'strict' ? 'bg-amber-400 text-slate-950' : 'bg-emerald-400/20 text-emerald-200 border border-emerald-300/40'}">
              ${child.guardMode === 'strict' ? '🔒 しっかり管理' : '👀 見守りモード'}
            </span>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="bg-white/10 rounded-2xl p-2">
              <p class="text-[9px] text-indigo-200 font-bold">おこづかい残高</p>
              <p class="text-sm font-black mt-0.5">¥${child.balance.toLocaleString()}</p>
            </div>
            <div class="bg-white/10 rounded-2xl p-2">
              <p class="text-[9px] text-indigo-200 font-bold">お手伝いPt</p>
              <p class="text-sm font-black text-amber-300 mt-0.5">${child.points} pt</p>
            </div>
            <div class="bg-white/10 rounded-2xl p-2">
              <p class="text-[9px] text-indigo-200 font-bold">今月の節約率</p>
              <p class="text-sm font-black text-emerald-300 mt-0.5">${st.rate}%</p>
            </div>
          </div>

          <div class="bg-black/20 rounded-2xl p-2.5 space-y-1.5">
            <div class="flex justify-between text-[10px] font-bold">
              <span>支出 ¥${st.spent.toLocaleString()}</span>
              <button type="button" id="editChildBudgetBtn" class="underline text-amber-300">月予算 ¥${st.budget.toLocaleString()} を変更 ✎</button>
            </div>
            <div class="w-full h-2 bg-white/15 rounded-full overflow-hidden">
              <div class="h-full bg-indigo-400 rounded-full" style="width: ${st.spentPct}%"></div>
            </div>
          </div>
        </section>

        <!-- Pending Chore Alert (if any) -->
        ${st.pendingChores > 0 ? `
          <button type="button" id="jumpToPendingChoresBtn" class="w-full p-3 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between text-left hover:bg-rose-100/70 transition">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center text-sm font-black">${st.pendingChores}</span>
              <div>
                <p class="text-xs font-black text-rose-900">${escapeHtml(child.name)}からのお手伝い承認待ち</p>
                <p class="text-[10px] text-rose-600 font-bold">タップして確認・承認する →</p>
              </div>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 text-rose-400"></i>
          </button>
        ` : ''}

        <!-- Spending Chart (Read-only) -->
        <section class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2">
          <div class="flex items-center justify-between">
            <h2 class="text-xs font-black text-slate-800">📊 ${escapeHtml(child.name)}の支出バランス（閲覧専用）</h2>
            <span class="text-[10px] font-extrabold text-slate-500">連続記帳 ${child.streakDays}日</span>
          </div>
          <div class="relative h-40"><canvas id="parentExpenseChart"></canvas></div>
        </section>

        <!-- Recent Ledger Preview (Read-only) -->
        <section class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2">
          <div class="flex items-center justify-between">
            <h2 class="text-xs font-black text-slate-800">📝 最近の記帳（閲覧のみ）</h2>
            <button type="button" id="jumpToLedgerBtn" class="text-[10px] font-extrabold text-indigo-600">すべて見る →</button>
          </div>
          <div class="divide-y divide-slate-100">
            ${recent.map(t => `
              <div class="py-1.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <p class="text-xs font-bold text-slate-800 truncate">${escapeHtml(t.note)}</p>
                  <p class="text-[10px] text-slate-400">${escapeHtml(t.date)} ・ ${escapeHtml(t.category)} ・ ${escapeHtml(t.method)}</p>
                </div>
                <span class="text-xs font-black shrink-0 ${t.type === 'expense' ? 'text-rose-500' : 'text-emerald-600'}">${t.type === 'expense' ? '-' : '+'}¥${Number(t.amount).toLocaleString()}</span>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Parent-Only Notice -->
        <section class="rounded-2xl p-3 bg-slate-100 border border-slate-200 text-[10px] text-slate-600 font-bold">
          🛡️ 保護者アプリでは<strong>子どものガチャ券や家具シールは操作できません</strong>。記帳の閲覧、月予算設定、お手伝いの追加・承認に専念できます。
        </section>
      `;
    }

    /* ================= VIEW 2: CHORES APPROVAL & CREATION ================= */
    function renderChores() {
      const child = getSelectedChild();
      const pending = child.chores.filter(c => c.status === 'pending');
      const others = child.chores.filter(c => c.status !== 'pending');

      return `
        <section class="bg-white rounded-2xl p-3.5 border border-indigo-200 shadow-xs space-y-2.5">
          <div class="flex items-center justify-between">
            <h2 class="text-xs font-black text-indigo-950">＋ ${escapeHtml(child.name)}へのお手伝いを追加</h2>
            <span class="text-[10px] font-bold text-slate-400">${escapeHtml(state.activeParent)}として登録</span>
          </div>
          <form id="parentAddChoreForm" class="space-y-2">
            <input type="text" id="pChoreTitle" required maxlength="24" placeholder="例: ゴミ出し、食器を運ぶ" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
            <div class="flex gap-1.5">
              <input type="number" id="pChoreReward" required min="10" max="5000" step="10" placeholder="報酬額" class="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
              <select id="pChoreUnit" class="px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-extrabold bg-white">
                <option value="pt">pt（ポイント）</option>
                <option value="yen">円（おこづかい）</option>
              </select>
              <button type="submit" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shrink-0">追加</button>
            </div>
          </form>
        </section>

        <!-- Pending Approvals -->
        <section class="bg-white rounded-2xl p-3.5 border border-rose-200 shadow-xs space-y-2">
          <h3 class="text-xs font-black text-rose-700">🔔 承認待ちのお手伝い（${pending.length}件）</h3>
          ${pending.length === 0 ? `<p class="text-[11px] text-slate-400 py-2 text-center">現在、承認待ちはありません</p>` : pending.map(c => `
            <div class="p-2.5 rounded-2xl bg-rose-50/70 border border-rose-200 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-extrabold text-slate-900 truncate">${escapeHtml(c.title)}</p>
                <span class="inline-block mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-black ${c.unit === 'yen' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}">
                  ${c.unit === 'yen' ? `+¥${c.reward} おこづかい` : `+${c.reward} pt`}
                </span>
              </div>
              <div class="flex gap-1 shrink-0">
                <button type="button" data-reject-chore="${c.id}" class="reject-chore-btn px-2 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-500 text-[10px] font-bold">戻す</button>
                <button type="button" data-approve-chore="${c.id}" class="approve-chore-btn px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-extrabold">承認する</button>
              </div>
            </div>
          `).join('')}
        </section>

        <!-- Active / Approved Chores -->
        <section class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2">
          <h3 class="text-xs font-black text-slate-800">📋 登録済みのお手伝い一覧</h3>
          <div class="space-y-1.5">
            ${others.map(c => `
              <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <p class="text-xs font-bold text-slate-800 truncate">${escapeHtml(c.title)}</p>
                  <p class="text-[10px] font-extrabold ${c.unit === 'yen' ? 'text-emerald-600' : 'text-indigo-600'}">${c.unit === 'yen' ? `+¥${c.reward}` : `+${c.reward} pt`}</p>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${c.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}">
                    ${c.status === 'approved' ? `承認済(${escapeHtml(c.approvedBy || state.activeParent)})` : '未実施'}
                  </span>
                  <button type="button" data-del-chore="${c.id}" class="del-chore-btn text-slate-300 hover:text-rose-500 p-1"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    /* ================= VIEW 3: READ-ONLY LEDGER ================= */
    function renderLedger() {
      const child = getSelectedChild();
      const list = child.transactions.filter(t => state.ledgerFilter === 'all' || t.type === state.ledgerFilter);

      return `
        <div class="p-2.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-[11px] font-extrabold text-indigo-800 flex items-center gap-2">
          <i data-lucide="eye" class="w-4 h-4 shrink-0"></i>
          <span>${escapeHtml(child.name)}（${escapeHtml(child.grade)}）の記帳履歴（閲覧専用）</span>
        </div>

        <section class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2.5">
          <div class="flex items-center justify-between">
            <h2 class="text-xs font-black text-slate-800">全 ${list.length} 件の記録</h2>
            <div class="flex gap-1">
              <button type="button" data-l-filter="all" class="l-filter-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.ledgerFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}">すべて</button>
              <button type="button" data-l-filter="expense" class="l-filter-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.ledgerFilter === 'expense' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-500'}">支出</button>
              <button type="button" data-l-filter="income" class="l-filter-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold ${state.ledgerFilter === 'income' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}">収入</button>
            </div>
          </div>

          <div class="divide-y divide-slate-100">
            ${list.length === 0 ? '<p class="text-xs text-slate-400 text-center py-6">履歴がありません</p>' : list.map(t => `
              <div class="py-2.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <p class="text-xs font-bold text-slate-800 truncate">${escapeHtml(t.note)}</p>
                  <p class="text-[10px] text-slate-400">${escapeHtml(t.date)} ・ ${escapeHtml(t.category)} ・ ${escapeHtml(t.method)}</p>
                </div>
                <span class="text-xs font-black shrink-0 ${t.type === 'expense' ? 'text-rose-500' : 'text-emerald-600'}">${t.type === 'expense' ? '-' : '+'}¥${Number(t.amount).toLocaleString()}</span>
              </div>
            `).join('')}
          </div>
        </section>
      `;
    }

    /* ================= VIEW 4: FAMILY & ID PAIRING ================= */
    function renderFamily() {
      return `
        <!-- Family ID Card -->
        <section class="rounded-3xl p-4 bg-gradient-to-r from-indigo-600 to-slate-800 text-white space-y-2.5 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-[10px] text-indigo-200 font-bold">家族連携 ID（子どもアプリに入力）</p>
              <p class="text-xl font-black tracking-widest mt-0.5">${escapeHtml(state.familyId)}</p>
            </div>
            <button type="button" id="copyFamBtn2" class="px-3 py-1.5 rounded-xl bg-white text-indigo-700 text-[11px] font-extrabold">コピー</button>
          </div>
          <p class="text-[10px] text-indigo-100">低学年版・高学年版どちらの子どもアプリでも、このIDを入れるだけで1つの保護者アプリに統合されます。</p>
        </section>

        <!-- Mom / Dad Switcher -->
        <section class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2">
          <h3 class="text-xs font-black text-slate-800">👨‍👩‍👧‍👦 操作中の保護者アカウント</h3>
          <div class="flex gap-2">
            ${state.parents.map(p => `
              <button type="button" data-parent-name="${p}" class="switch-parent-btn flex-1 py-2 rounded-xl text-xs font-extrabold border transition ${state.activeParent === p ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-slate-50 text-slate-700 border-slate-200'}">${p === 'ママ' ? '👩' : '👨'} ${p}</button>
            `).join('')}
          </div>
        </section>

        <!-- Linked Children & Per-Child Guard Level -->
        <section class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2.5">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-black text-slate-800">🔗 連携中の子ども（ID対応）</h3>
            <button type="button" id="openBindChildBtn" class="px-2.5 py-1 rounded-xl bg-indigo-600 text-white text-[10px] font-extrabold">＋ 子どもを連携</button>
          </div>
          <div class="space-y-2">
            ${state.children.map(c => `
              <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-xs font-black text-slate-900">${c.avatar} ${escapeHtml(c.name)}（${escapeHtml(c.grade)}）</p>
                    <p class="text-[10px] text-slate-500 font-bold">Child ID: <span class="font-mono text-indigo-700">${escapeHtml(c.id)}</span> ／ ${escapeHtml(c.appTier)}</p>
                  </div>
                </div>
                <div class="flex items-center justify-between pt-1.5 border-t border-slate-200/80">
                  <span class="text-[10px] font-bold text-slate-600">管理レベル：</span>
                  <div class="flex gap-1">
                    <button type="button" data-guard-child="${c.id}" data-guard-val="strict" class="guard-toggle-btn px-2 py-1 rounded-lg text-[10px] font-extrabold ${c.guardMode === 'strict' ? 'bg-amber-500 text-white' : 'bg-white border border-slate-200 text-slate-500'}">🔒 しっかり管理</button>
                    <button type="button" data-guard-child="${c.id}" data-guard-val="watch" class="guard-toggle-btn px-2 py-1 rounded-lg text-[10px] font-extrabold ${c.guardMode === 'watch' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-500'}">👀 見守り</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <div class="flex justify-end">
          <button type="button" id="resetParentDemoBtn" class="text-[10px] text-slate-400 hover:text-rose-500 underline">テストデータを初期化</button>
        </div>
      `;
    }

    function mountParentChart() {
      const canvas = document.getElementById('parentExpenseChart');
      if (!canvas) return;
      if (chartInstance) { chartInstance.destroy(); chartInstance = null; }
      const child = getSelectedChild();
      const totals = {};
      child.transactions.filter(t => t.type === 'expense').forEach(t => {
        totals[t.category] = (totals[t.category] || 0) + Number(t.amount || 0);
      });
      const labels = Object.keys(totals);
      const data = Object.values(totals);
      if (labels.length === 0) { labels.push('支出なし'); data.push(1); }
      const colors = labels.map(l => CAT_COLORS[l] || '#CBD5E1');

      chartInstance = new Chart(canvas.getContext('2d'), {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#FFFFFF' }] },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '60%',
          plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { size: 10, weight: 'bold' } } } }
        }
      });
    }

    function render() {
      document.getElementById('parentHeaderSub').textContent = `Family ID: ${state.familyId} ・ ${state.activeParent}`;
      const totalPending = state.children.reduce((sum, c) => sum + c.chores.filter(ch => ch.status === 'pending').length, 0);
      const badge = document.getElementById('pendingChoreBadge');
      if (totalPending > 0) { badge.textContent = totalPending; badge.classList.remove('hidden'); }
      else badge.classList.add('hidden');

      // Child Switcher Bar
      document.getElementById('childSwitcherBar').innerHTML = state.children.map(c => {
        const active = c.id === state.selectedChildId;
        const pCount = c.chores.filter(ch => ch.status === 'pending').length;
        return `
          <button type="button" data-pick-child="${c.id}" class="pick-child-btn shrink-0 px-3 py-1.5 rounded-full text-[11px] font-extrabold border flex items-center gap-1.5 transition ${active ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs' : 'bg-white text-slate-700 border-slate-200'}">
            <span>${c.avatar}</span>
            <span>${escapeHtml(c.name)}（${escapeHtml(c.grade)}）</span>
            ${pCount > 0 ? `<span class="px-1.5 rounded-full ${active ? 'bg-rose-400 text-white' : 'bg-rose-500 text-white'} text-[9px]">${pCount}</span>` : ''}
          </button>
        `;
      }).join('');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.tab === state.activeTab;
        btn.className = `nav-btn flex flex-col items-center justify-center py-1 rounded-xl transition relative ${active ? 'text-indigo-600 bg-indigo-50 font-extrabold' : 'text-slate-400 font-bold'}`;
      });

      const main = document.getElementById('mainContent');
      if (state.activeTab === 'dashboard') { main.innerHTML = renderDashboard(); mountParentChart(); }
      else if (state.activeTab === 'chores') main.innerHTML = renderChores();
      else if (state.activeTab === 'ledger') main.innerHTML = renderLedger();
      else if (state.activeTab === 'family') main.innerHTML = renderFamily();

      lucide.createIcons();
      bindEvents();
      saveState();
    }

    function bindEvents() {
      document.querySelectorAll('.pick-child-btn').forEach(btn => {
        btn.addEventListener('click', () => { state.selectedChildId = btn.dataset.pickChild; render(); });
      });

      const editChildBudgetBtn = document.getElementById('editChildBudgetBtn');
      if (editChildBudgetBtn) {
        editChildBudgetBtn.addEventListener('click', () => {
          const child = getSelectedChild();
          openModal(`
            <h3 class="text-sm font-black mb-2">⚙️ ${escapeHtml(child.name)}の月予算を変更</h3>
            <p class="text-[11px] text-slate-500 mb-3">子どもアプリ（${escapeHtml(child.id)}）へ自動反映されます。</p>
            <form id="pBudgetForm" class="space-y-3">
              <input type="number" id="pBudgetVal" min="500" max="50000" step="100" value="${child.monthlyBudget}" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-black" />
              <div class="flex gap-2">
                <button type="button" id="closePBudget" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
                <button type="submit" class="flex-1 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">保存</button>
              </div>
            </form>
          `);
          document.getElementById('closePBudget').addEventListener('click', closeModal);
          document.getElementById('pBudgetForm').addEventListener('submit', e => {
            e.preventDefault();
            const v = parseInt(document.getElementById('pBudgetVal').value, 10);
            if (v >= 500) { child.monthlyBudget = v; closeModal(); showToast(`${child.name}の予算を ¥${v.toLocaleString()} に更新しました`, 'emerald'); render(); }
          });
        });
      }

      const jumpToPendingChoresBtn = document.getElementById('jumpToPendingChoresBtn');
      if (jumpToPendingChoresBtn) jumpToPendingChoresBtn.addEventListener('click', () => { state.activeTab = 'chores'; render(); });
      const jumpToLedgerBtn = document.getElementById('jumpToLedgerBtn');
      if (jumpToLedgerBtn) jumpToLedgerBtn.addEventListener('click', () => { state.activeTab = 'ledger'; render(); });

      // Chores
      const parentAddChoreForm = document.getElementById('parentAddChoreForm');
      if (parentAddChoreForm) {
        parentAddChoreForm.addEventListener('submit', e => {
          e.preventDefault();
          const child = getSelectedChild();
          const title = document.getElementById('pChoreTitle').value.trim();
          const reward = parseInt(document.getElementById('pChoreReward').value, 10);
          const unit = document.getElementById('pChoreUnit').value;
          if (!title || !reward) return;
          child.chores.unshift({ id: 'ch_' + Date.now(), title, reward, unit, status: 'available', approvedBy: null });
          showToast(`${child.name}にお手伝い「${title}」を送信しました！`, 'emerald');
          render();
        });
      }
      document.querySelectorAll('.approve-chore-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const child = getSelectedChild();
          const ch = child.chores.find(c => c.id === btn.dataset.approveChore);
          if (!ch) return;
          ch.status = 'approved';
          ch.approvedBy = state.activeParent;
          if (ch.unit === 'yen') {
            child.balance += ch.reward;
            child.transactions.unshift({ id: 'tx_' + Date.now(), type: 'income', category: 'おこづかい', amount: ch.reward, method: '現金', note: `お手伝い(${state.activeParent}承認)：${ch.title}`, date: new Date().toISOString().slice(0, 10) });
            showToast(`${state.activeParent}が承認！${child.name}に ¥${ch.reward} を付与しました`, 'emerald');
          } else {
            child.points += ch.reward;
            showToast(`${state.activeParent}が承認！${child.name}に +${ch.reward}pt を付与しました`, 'emerald');
          }
          render();
        });
      });
      document.querySelectorAll('.reject-chore-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = getSelectedChild().chores.find(c => c.id === btn.dataset.rejectChore);
          if (ch) { ch.status = 'available'; showToast('未実施に戻しました', 'slate'); render(); }
        });
      });
      document.querySelectorAll('.del-chore-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const child = getSelectedChild();
          child.chores = child.chores.filter(c => c.id !== btn.dataset.delChore);
          showToast('お手伝いを削除しました', 'slate');
          render();
        });
      });

      // Ledger filter
      document.querySelectorAll('.l-filter-btn').forEach(btn => btn.addEventListener('click', () => { state.ledgerFilter = btn.dataset.lFilter; render(); }));

      // Family & ID pairing
      const copyFamBtn2 = document.getElementById('copyFamBtn2');
      if (copyFamBtn2) copyFamBtn2.addEventListener('click', () => copyText(state.familyId).then(() => showToast(`Family ID「${state.familyId}」をコピーしました`)));
      document.querySelectorAll('.switch-parent-btn').forEach(btn => btn.addEventListener('click', () => { state.activeParent = btn.dataset.parentName; showToast(`${state.activeParent}に切り替えました`); render(); }));
      document.querySelectorAll('.guard-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = state.children.find(x => x.id === btn.dataset.guardChild);
          if (c) { c.guardMode = btn.dataset.guardVal; showToast(`${c.name}の管理レベルを変更しました`); render(); }
        });
      });
      const openBindChildBtn = document.getElementById('openBindChildBtn');
      if (openBindChildBtn) {
        openBindChildBtn.addEventListener('click', () => {
          openModal(`
            <h3 class="text-sm font-black mb-3">🔗 新しい子どもをID連携</h3>
            <form id="bindChildForm" class="space-y-2.5">
              <input type="text" id="newCName" required maxlength="12" placeholder="なまえ（例: ソラ）" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
              <div class="grid grid-cols-2 gap-2">
                <select id="newCGrade" class="px-2 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white">
                  <option value="小1|低学年版（Pair Cents Junior）|🐶">小1（低学年版）</option>
                  <option value="小3|低学年版（Pair Cents Junior）|🐱">小3（低学年版）</option>
                  <option value="小4|高学年版（Pair Cents Room）|🏡">小4（高学年版）</option>
                  <option value="小6|高学年版（Pair Cents Room）|🏡">小6（高学年版）</option>
                </select>
                <input type="number" id="newCBudget" required min="500" max="50000" value="2000" placeholder="月予算" class="px-2 py-2 rounded-xl border border-slate-200 text-xs font-bold" />
              </div>
              <div class="flex gap-2 pt-1">
                <button type="button" id="closeBindM" class="flex-1 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold">キャンセル</button>
                <button type="submit" class="flex-1 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">ID発行＆連携</button>
              </div>
            </form>
          `);
          document.getElementById('closeBindM').addEventListener('click', closeModal);
          document.getElementById('bindChildForm').addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('newCName').value.trim();
            const [grade, appTier, avatar] = document.getElementById('newCGrade').value.split('|');
            const budget = parseInt(document.getElementById('newCBudget').value, 10) || 2000;
            const cid = 'child_' + Math.floor(1000 + Math.random() * 9000);
            state.children.push({
              id: cid, name, grade, appTier, avatar, accent: 'indigo',
              guardMode: appTier.includes('低学年') ? 'strict' : 'watch',
              monthlyBudget: budget, balance: budget, points: 0, streakDays: 1,
              transactions: [{ id: 'tx_' + Date.now(), type: 'income', category: 'おこづかい', amount: budget, method: '現金', note: '初回おこづかい', date: new Date().toISOString().slice(0, 10) }],
              chores: [{ id: 'ch_' + Date.now(), title: 'お部屋のかたづけ', reward: 50, unit: 'pt', status: 'available', approvedBy: null }]
            });
            state.selectedChildId = cid;
            closeModal();
            showToast(`${name}（ID: ${cid}）を家族連携しました！`, 'emerald');
            render();
          });
        });
      }
      const resetParentDemoBtn = document.getElementById('resetParentDemoBtn');
      if (resetParentDemoBtn) {
        resetParentDemoBtn.addEventListener('click', () => {
          state = JSON.parse(JSON.stringify(INITIAL_STATE));
          showToast('テストデータを初期化しました', 'slate');
          render();
        });
      }
    }

    document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => { state.activeTab = btn.dataset.tab; render(); }));
    document.getElementById('copyFamilyIdBtn').addEventListener('click', () => copyText(state.familyId).then(() => showToast(`Family ID「${state.familyId}」をコピーしました`)));
    const now = new Date();
    document.getElementById('statusClock').textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    render();

/* ================= Pair Cents Cloud & Cross-Tab Sync Hook ================= */
(function initPairCentsSync() {
  if (typeof window === 'undefined' || !window.PairCentsDB) return;
  const APP_KEY = 'family';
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


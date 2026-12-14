/* ==========================================================================
   Pair Cents Shared Data Layer (Supabase Realtime + localStorage Fallback)
   ========================================================================== */
(function () {
  // Detect Capacitor native runtime
  if (typeof window !== 'undefined' && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.classList.add('is-native-app');
    });
  }

  // Register lightweight PWA Service Worker when served over http(s)
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  let supabaseClient = null;
  let lastSavedHash = {};

  function getClient() {
    if (supabaseClient) return supabaseClient;
    const cfg = window.PAIR_CENTS_CONFIG || {};
    if (cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase && typeof window.supabase.createClient === 'function') {
      supabaseClient = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    }
    return supabaseClient;
  }

  function isCloudEnabled() {
    return Boolean(getClient());
  }

  async function saveSnapshot(appKey, familyId, stateObj) {
    const client = getClient();
    if (!client) return false;
    try {
      const payloadStr = JSON.stringify(stateObj);
      if (lastSavedHash[appKey] === payloadStr) return true;
      lastSavedHash[appKey] = payloadStr;

      const { error } = await client
        .from('app_snapshots')
        .upsert(
          {
            family_id: familyId,
            app_key: appKey,
            state_json: stateObj,
            updated_at: new Date().toISOString()
          },
          { onConflict: 'family_id,app_key' }
        );
      if (error) console.warn('[PairCentsDB] saveSnapshot error:', error.message);
      return !error;
    } catch (err) {
      console.warn('[PairCentsDB] saveSnapshot failed:', err);
      return false;
    }
  }

  async function loadSnapshot(appKey, familyId) {
    const client = getClient();
    if (!client) return null;
    try {
      const { data, error } = await client
        .from('app_snapshots')
        .select('state_json')
        .eq('family_id', familyId)
        .eq('app_key', appKey)
        .maybeSingle();
      if (error || !data || !data.state_json) return null;
      lastSavedHash[appKey] = JSON.stringify(data.state_json);
      return data.state_json;
    } catch (err) {
      console.warn('[PairCentsDB] loadSnapshot failed:', err);
      return null;
    }
  }

  function subscribeSnapshot(appKey, familyId, onUpdate) {
    const client = getClient();
    if (!client) return null;
    try {
      return client
        .channel(`pair_cents_${familyId}_${appKey}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'app_snapshots',
            filter: `family_id=eq.${familyId}`
          },
          (payload) => {
            const row = payload.new;
            if (!row || row.app_key !== appKey || !row.state_json) return;
            const incomingStr = JSON.stringify(row.state_json);
            if (incomingStr === lastSavedHash[appKey]) return;
            lastSavedHash[appKey] = incomingStr;
            if (typeof onUpdate === 'function') onUpdate(row.state_json);
          }
        )
        .subscribe();
    } catch (err) {
      console.warn('[PairCentsDB] subscribeSnapshot failed:', err);
      return null;
    }
  }

  window.PairCentsDB = {
    isCloudEnabled,
    saveSnapshot,
    loadSnapshot,
    subscribeSnapshot
  };
})();

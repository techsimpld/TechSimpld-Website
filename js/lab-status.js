/*
  TechSimpld - Live Lab Status Loader (js/lab-status.js)
  Fetches https://labstats.techsimpld.com/status.json with:
  - 5-minute browser localStorage cache (matches server Cache-Control: max-age=300)
  - Skeleton loading shimmer while fetching (respects prefers-reduced-motion)
  - Graceful fallback to stale cache or static HTML on error/timeout
*/

(() => {
  const ENDPOINT = 'https://labstats.techsimpld.com/status.json';
  const CACHE_KEY = 'ts-labstats-v1';
  const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
  const FETCH_TIMEOUT_MS = 6000;

  function formatRelative(isoString) {
    const ts = Date.parse(isoString);
    if (Number.isNaN(ts)) return '';
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return 'just now';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    return `${diffDays}d ago`;
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.data || typeof parsed.ts !== 'number') return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function writeCache(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
    } catch {
      // Ignore storage quota/privacy mode errors
    }
  }

  function setLed(el, isOk, okLabel, warnLabel) {
    if (!el) return;
    el.textContent = isOk ? okLabel : warnLabel;
    el.classList.toggle('status-led--amber', !isOk);
  }

  function renderStatus(chassis, data) {
    if (!data || !data.cluster) return;
    const c = data.cluster;

    const liveLabel = document.getElementById('rackLiveLabel');
    if (liveLabel) {
      liveLabel.textContent = 'LIVE · HOMELAB-01';
      liveLabel.classList.add('is-live');
    }

    const kickerLed = document.getElementById('heroClusterLed');
    if (kickerLed && typeof c.nodes_online === 'number' && typeof c.nodes_total === 'number') {
      const allUp = c.nodes_online === c.nodes_total;
      setLed(kickerLed, allUp, `${c.nodes_online} Nodes Online`, `${c.nodes_online}/${c.nodes_total} Online`);
    }

    const barMeta = chassis.querySelector('[data-lab-bar-meta]');
    if (barMeta) {
      const pve = c.pve_version ? `PVE ${c.pve_version}` : 'PVE';
      const ram = typeof c.ram_gib_total === 'number' ? `${c.ram_gib_total.toFixed(2)} GiB RAM` : '';
      const sto = typeof c.storage_tib_total === 'number' ? `${c.storage_tib_total.toFixed(2)} TiB` : '';
      barMeta.textContent = [pve, ram, sto].filter(Boolean).join(' · ');
    }

    if (Array.isArray(data.nodes)) {
      data.nodes.forEach((node) => {
        if (!node || !node.name) return;
        const row = chassis.querySelector(`[data-lab-node="${node.name}"]`);
        if (!row) return;
        const led = row.querySelector('[data-lab-node-led]');
        const meta = row.querySelector('[data-lab-node-meta]');
        const spec = row.querySelector('[data-lab-node-spec]');

        if (node.online) {
          setLed(led, true, 'Online', 'Offline');
          if (meta) {
            const parts = [];
            if (typeof node.cpu_used_pct === 'number') parts.push(`CPU ${node.cpu_used_pct}%`);
            if (typeof node.ram_used_pct === 'number') parts.push(`RAM ${node.ram_used_pct}%`);
            meta.textContent = parts.length ? parts.join(' · ') : 'Ceph OSD';
          }
          if (spec && typeof node.uptime_days === 'number') {
            spec.textContent = `OptiPlex 9020 · i7-4770 · 32 GB · Up ${node.uptime_days}d`;
          }
        } else {
          setLed(led, false, 'Online', 'Offline');
          if (meta) meta.textContent = 'Unreachable';
        }
      });
    }

    if (data.services) {
      const pbsLed = chassis.querySelector('[data-lab-pbs-led]');
      if (pbsLed && typeof data.services.pbs_online === 'boolean') {
        setLed(pbsLed, data.services.pbs_online, 'Online', 'Offline');
      }
    }

    const cephEl = chassis.querySelector('[data-lab-ceph]');
    if (cephEl && c.ceph_health) {
      cephEl.textContent = `Ceph ${c.ceph_health}`;
    }

    const footMeta = chassis.querySelector('[data-lab-foot-meta]');
    if (footMeta) {
      const parts = [];
      if (typeof c.vms_running === 'number') parts.push(`${c.vms_running} VMs`);
      if (typeof c.lxcs_running === 'number') parts.push(`${c.lxcs_running} LXCs`);
      if (typeof c.ram_used_pct === 'number') parts.push(`${c.ram_used_pct}% RAM`);
      const ago = data.updated_at ? formatRelative(data.updated_at) : '';
      if (ago) parts.push(`Updated ${ago}`);
      footMeta.textContent = parts.join(' · ');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const chassis = document.querySelector('.rack-chassis');
    if (!chassis) return;

    const cached = readCache();
    const isFresh = cached && (Date.now() - cached.ts) < CACHE_TTL_MS;

    if (cached && cached.data) {
      renderStatus(chassis, cached.data);
    }

    if (isFresh) return;

    if (!cached) {
      chassis.classList.add('is-loading');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    fetch(ENDPOINT, {
      method: 'GET',
      mode: 'cors',
      signal: controller.signal
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!data || data.schema_version !== 1 || !data.cluster) {
          throw new Error('Unexpected status schema');
        }
        writeCache(data);
        renderStatus(chassis, data);
      })
      .catch(() => {
        // Keep stale cache or static HTML fallback silently
      })
      .finally(() => {
        clearTimeout(timer);
        chassis.classList.remove('is-loading');
      });
  });
})();

/* ==========================================================================
   AMC-CE Web Wiki - Global Tooltip System & System Explanations
   ========================================================================== */

/**
 * Concise single-sentence explanations for AMC comps, modExtensions, and stats.
 * Used as hover/focus tooltips instead of verbose inline prose.
 */
export const FEATURE_TIPS = {
    'Dual Mode': 'Swaps in-place between Direct Fire and high-arc Indirect Artillery modes.',
    'Enclosed': 'Armored gunhouse protects the operator from bullets, blasts, flames, melee, and temperature.',
    'Open-Top Shield': 'Operator sits on rotating turret behind a directional gun shield that physically blocks incoming CE rounds.',
    'Suppression Immune': 'Operator cannot be pinned down or forced to hunker by CE suppression while manning this mount.',
    'FCS Compatible': 'Accepts installable Fire Control System modules to boost accuracy, range, and target tracking.',
    'CIWS': 'Active air defense verb intercepts incoming artillery shells, rockets, and drop pods.',
    'Cross-Map Shelling': 'Fires shells across world map tiles onto distant settlements or map grids.',
    'Airburst / Flak': 'Detonates shells mid-air by altitude or proximity fuse, spraying directional 3D shrapnel.',
    'Guided / VLS': 'Smart homing or vertical-launch projectiles steer mid-flight and can retarget nearby hostiles.',
    'Nuclear': '4-zone nuclear detonation: vaporization core, overpressure shockwave, T+1 thermal/EMP flash, and lingering fallout.',
    'Variable RPM': 'Player-selectable cyclic fire-rate tiers via gizmo.',
    'Selectable Burst': 'Player-selectable burst shot count tiers via gizmo.',
    'Multi-Barrel': 'Multiple parallel barrels; sequential mounts alternate recoil and firing per barrel.',
    'Preserve Ammo': 'Halts an active burst immediately when the target dies to avoid wasting shells.',
    'Spray Discipline': 'Sweeps bursts across nearby hostiles within a cone instead of overkilling one target.',
    'Mid-Burst Tracking': 'Continuously rotates and re-leads moving targets between shots inside a burst.',
    'Turret Clamping': 'Restricts firing unless barrel elevation and rotation stay within angular tolerance.',
    'Fire Arc': 'Restricts horizontal firing sweep to a defined directional sector.',
    'Stabilized Optics': 'Per-turret CompProperties_AccuracyOverride reduces sway, recoil, and shot spread.',
    'Night Vision': 'Weapon-mounted night optics reduce darkness aiming penalties.',
    'Low-Light Optics': 'High-magnification optics cut CE ambient lighting penalty until target enters pitch darkness.',
    'Elevated LoS': 'Transfers operator sightline origin to turret and ignores self-occlusion from nearby cover.',
    'Ammo Cook-Off': 'Internal magazine can detonate when a hit gets through the rack armour, or when fire reaches the ammunition of a damaged turret.',
};

export const STAT_TIPS = {
    'HP': 'Structure Max Hit Points.',
    'WORK': 'Work ticks required to construct.',
    'STEEL': 'Steel required in construction costList.',
    'COST': 'Full construction materials required (costList).',
    'PWR': 'Continuous electrical power draw in Watts (0 = unpowered).',
    'MAG': 'Internal magazine capacity before reloading (1 = single-shot breech, no magazine).',
    'RLD': 'Reload time and reload mode: Full Mag reloads the entire magazine at once; Each Rd reloads one shell at a time.',
    'CD': 'Cooldown in seconds between bursts.',
    'CYCLE': 'Total firing cycle: Warmup + Burst + Cooldown for magazine turrets, or Reload + Aiming (Warmup) for non-magazine turrets.',
    'SHELLING': 'Cross-map artillery shelling range in world map tiles.',
    'FRAGS': 'Shrapnel / airburst fragments spawned on detonation, with per-fragment damage and armor penetration.',
    'SIZE': 'Building footprint in map cells (width x height).',
    'TRAVERSE': 'Non-snap turret head rotation speed (degrees per second).',
    'SIGHTS': 'CE Sights Efficiency: scales aiming accuracy and zoom.',
    'SPREAD': 'Mechanical shot dispersion (lower is tighter).',
    'SWAY': 'Weapon sway factor affecting aim drift (lower is steadier).',
    'CE': 'Circular Error radius in cells for indirect/ballistic scatter.',
    'BARREL_H': 'Barrel trunnion height above ground in meters; sets projectile spawn height and open-top gunner head height.',
    'ACTUATOR': 'Mount actuator/bracing strength: speeds traverse acceleration and settles recoil jolt faster.',
    'HEAD_WT': 'Rotational inertia of turret head assembly; heavier heads accelerate and brake slower.',
    'CTRL_MODE': 'MachineActuated ignores pawn skill on recoil; DirectMechanical scales recoil control with pawn ShootingAccuracy.',
    'RACK_ARMOUR': 'A bullet or shell needs at least this much penetration to reach the ammunition. Anything weaker can never set the magazine off.',
    'COOKOFF_RISK': 'Chance of a cook-off if the turret is destroyed entirely by hits that reach the ammunition, with a full magazine. Each hit carries the share that matches the share of health it removes.',
    'BLAST_FIRE': 'Blast share: one explosion must deal at least this share of max HP to reach the ammunition. Fire sealing: how well the turret keeps fire from the ammunition at full health; it weakens as the turret is damaged.',
    'EMP': 'Unmanned electronics can be temporarily stunned by EMP.',
};

let tooltipEl = null;
let activeAnchor = null;

export function initTooltips() {
    tooltipEl = document.getElementById('amc-tooltip');
    if (!tooltipEl) return;

    const showFor = (target) => {
        const anchor = target?.closest?.('[data-tip]');
        if (!anchor) {
            hideTooltip();
            return;
        }
        const text = anchor.getAttribute('data-tip');
        if (!text) {
            hideTooltip();
            return;
        }
        activeAnchor = anchor;
        tooltipEl.textContent = text;
        tooltipEl.hidden = false;
        positionTooltip(anchor);
    };

    document.addEventListener('pointerover', (e) => {
        if (e.target.closest?.('[data-tip]')) {
            showFor(e.target);
        }
    });

    document.addEventListener('pointerout', (e) => {
        if (!activeAnchor) return;
        const related = e.relatedTarget;
        if (!related || !activeAnchor.contains(related)) {
            const next = related?.closest?.('[data-tip]');
            if (next) showFor(next);
            else hideTooltip();
        }
    });

    document.addEventListener('focusin', (e) => {
        if (e.target.closest?.('[data-tip]')) showFor(e.target);
    });

    document.addEventListener('focusout', () => hideTooltip());
    window.addEventListener('scroll', hideTooltip, { passive: true, capture: true });
    window.addEventListener('resize', hideTooltip, { passive: true });
}

export function hideTooltip() {
    activeAnchor = null;
    if (tooltipEl) tooltipEl.hidden = true;
}

function positionTooltip(anchor) {
    if (!tooltipEl) return;
    const rect = anchor.getBoundingClientRect();
    const pad = 8;

    tooltipEl.style.left = '0px';
    tooltipEl.style.top = '0px';
    const tipRect = tooltipEl.getBoundingClientRect();

    let left = rect.left + (rect.width - tipRect.width) / 2;
    left = Math.max(pad, Math.min(window.innerWidth - tipRect.width - pad, left));

    let top = rect.top - tipRect.height - 6;
    if (top < pad) {
        top = rect.bottom + 6;
    }
    if (top + tipRect.height > window.innerHeight - pad) {
        top = Math.max(pad, window.innerHeight - tipRect.height - pad);
    }

    tooltipEl.style.left = `${Math.round(left)}px`;
    tooltipEl.style.top = `${Math.round(top)}px`;
}

/* ==========================================================================
   AMC-CE Web Wiki - Data Loader & Formatting Helpers
   ========================================================================== */

let turretsData = [];
let metadata = {};

export async function loadTurretsData() {
    try {
        const response = await fetch('data/turrets_data.json');
        if (!response.ok) {
            throw new Error(`Failed to load turrets data (HTTP ${response.status})`);
        }
        const json = await response.json();
        turretsData = json.turrets || [];
        metadata = {
            generatedAt: json.generatedAt,
            totalTurrets: json.totalTurrets,
            categoryOrder: json.categoryOrder,
        };
        return { turrets: turretsData, metadata };
    } catch (error) {
        console.error('DataLoader Error:', error);
        return { turrets: [], metadata: { error: error.message } };
    }
}

export function getTurrets() {
    return turretsData;
}

export function getTurretById(id) {
    return turretsData.find(t => t.id === id || t.defName === id);
}

export function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function formatCompactNum(n) {
    if (!Number.isFinite(n)) return '0';
    if (n >= 10000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
    return n.toLocaleString();
}

export function formatSec(n) {
    if (!Number.isFinite(n)) return '0s';
    const rounded = Math.round(n * 100) / 100;
    return `${Number.isInteger(rounded) ? rounded : Number(rounded.toFixed(2))}s`;
}

const COST_SHORT_LABELS = {
    Steel: 'Steel',
    Plasteel: 'Plasteel',
    ComponentIndustrial: 'Comp',
    ComponentSpacer: 'Adv Comp',
    ReinforcedBarrel: 'Barrel',
    Uranium: 'Uranium',
    Chemfuel: 'Chemfuel',
};

const COST_FULL_LABELS = {
    Steel: 'Steel',
    Plasteel: 'Plasteel',
    ComponentIndustrial: 'Industrial Component',
    ComponentSpacer: 'Spacer Component',
    ReinforcedBarrel: 'Reinforced Barrel',
    Uranium: 'Uranium',
    Chemfuel: 'Chemfuel',
};

export function formatCostItemShort(defName) {
    if (COST_SHORT_LABELS[defName]) return COST_SHORT_LABELS[defName];
    return String(defName || '').replace(/([a-z])([A-Z])/g, '$1 $2');
}

export function formatCostItemFull(defName) {
    if (COST_FULL_LABELS[defName]) return COST_FULL_LABELS[defName];
    return String(defName || '').replace(/([a-z])([A-Z])/g, '$1 $2');
}

export function formatFragmentShortName(frag) {
    const raw = frag?.type || '';
    if (raw === 'Fragment_Large') return 'Large';
    if (raw === 'Fragment_Small') return 'Small';
    if (raw === 'Airburst_Fragment') return 'Airburst';
    if (raw === 'Airburst_Fragment_Large') return 'Large AB';
    return raw.replace(/^Fragment_/, '').replace(/_/g, ' ') || frag?.label || 'Frag';
}

export function formatFragmentCompact(frag) {
    const name = formatFragmentShortName(frag);
    const dmg = frag.damageAmountBase ? `${frag.damageAmountBase} dmg` : null;
    const ap = frag.armorPenetrationSharp ? `${frag.armorPenetrationSharp}mm` : null;
    const stats = [dmg, ap].filter(Boolean).join(' · ');
    return stats ? `${frag.count}× ${name} (${stats})` : `${frag.count}× ${name}`;
}

export function formatFragmentDetailed(frag) {
    const name = formatFragmentShortName(frag);
    const dmg = frag.damageAmountBase ? `${frag.damageAmountBase} dmg` : null;
    const sharp = frag.armorPenetrationSharp ? `${frag.armorPenetrationSharp}mm` : null;
    const blunt = frag.armorPenetrationBlunt ? `${Math.round(frag.armorPenetrationBlunt)} MPa` : null;
    const ap = [sharp, blunt].filter(Boolean).join(' / ');
    const stats = [dmg, ap].filter(Boolean).join(' · ');
    return stats ? `${frag.count}× ${name} (${stats})` : `${frag.count}× ${name}`;
}

export function getReloadInfo(modeData) {
    const mag = modeData?.magazineSize || 0;
    const rld = modeData?.reloadTime ?? 0;
    const oneAtATime = Boolean(modeData?.reloadOneAtATime);

    if (mag <= 1) {
        return {
            isMagazine: false,
            mag,
            rld,
            oneAtATime: true,
            magLabel: 'No Mag (1)',
            rldShort: `${formatSec(rld)}/rd`,
            modeTag: 'Each Rd',
            modeFull: 'Each Round (No Magazine)',
            fullReloadSec: rld,
            tip: `No internal magazine (single-shot breech). Reloads each round in ${formatSec(rld)}.`,
        };
    }

    if (oneAtATime) {
        const fullReloadSec = mag * rld;
        return {
            isMagazine: true,
            mag,
            rld,
            oneAtATime: true,
            magLabel: `${mag} rds`,
            rldShort: `${formatSec(rld)}/rd`,
            modeTag: 'Each Rd',
            modeFull: 'Each Round',
            fullReloadSec,
            tip: `Reloads each round individually: ${formatSec(rld)} per round (${formatSec(fullReloadSec)} to fill empty ${mag}-round magazine).`,
        };
    }

    return {
        isMagazine: true,
        mag,
        rld,
        oneAtATime: false,
        magLabel: `${mag} rds`,
        rldShort: `${formatSec(rld)}`,
        modeTag: 'Full Mag',
        modeFull: 'Full Magazine',
        fullReloadSec: rld,
        tip: `Reloads the entire ${mag}-round magazine at once in ${formatSec(rld)}.`,
    };
}

export function getCycleInfo(modeData, spec = {}) {
    const mag = modeData?.magazineSize || 0;
    const rld = modeData?.reloadTime ?? 0;
    const cd = modeData?.turretCooldown ?? 0;
    const verb = modeData?.verb || {};
    const wu = verb.warmupTime ?? 0;
    const bst = verb.burstShotCount || 1;
    const tbb = verb.ticksBetweenBurstShots || 0;
    const varRpm = spec?.variableRpm;

    // Non-magazine turrets (single-shot): total cycle = reload time + aiming time (warmup)
    if (mag <= 1) {
        const total = rld + wu;
        return {
            isNonMag: true,
            totalSec: total,
            summary: formatSec(total),
            formula: `${formatSec(rld)} rld + ${formatSec(wu)} aim`,
            detailFormula: `Reload (${formatSec(rld)}) + Aiming/Warmup (${formatSec(wu)}) = ${formatSec(total)}`,
            tiers: [],
            tip: `Non-magazine turret total firing cycle: ${formatSec(rld)} reload + ${formatSec(wu)} aiming (warmup) = ${formatSec(total)} per shot.`,
        };
    }

    // Rotary cannons with selectable RPM & burst counts (verb burstShotCount disabled)
    if (varRpm?.maxRPMs?.length && varRpm?.selectableBurstCounts?.length && bst <= 1) {
        const minB = Math.min(...varRpm.selectableBurstCounts);
        const maxB = Math.max(...varRpm.selectableBurstCounts);
        const minRpm = Math.min(...varRpm.maxRPMs);
        const maxRpm = Math.max(...varRpm.maxRPMs);
        const minDur = (minB - 1) * (60 / maxRpm);
        const maxDur = (maxB - 1) * (60 / minRpm);
        const minTotal = wu + minDur + cd;
        const maxTotal = wu + maxDur + cd;

        const tiers = [];
        for (const rpm of varRpm.maxRPMs) {
            for (const b of varRpm.selectableBurstCounts) {
                const dur = (b - 1) * (60 / rpm);
                const tot = wu + dur + cd;
                tiers.push({
                    label: `${b}× @ ${rpm} RPM`,
                    total: formatSec(tot),
                    breakdown: `${formatSec(wu)} + ${formatSec(dur)} + ${formatSec(cd)}`,
                });
            }
        }

        return {
            isNonMag: false,
            totalSec: minTotal,
            summary: `${formatSec(minTotal)}–${formatSec(maxTotal)}`,
            formula: `${formatSec(wu)} aim + ${minB}–${maxB}× bst + ${formatSec(cd)} CD`,
            detailFormula: `Warmup (${formatSec(wu)}) + Burst (${minB}–${maxB} shots @ ${minRpm}/${maxRpm} RPM) + Cooldown (${formatSec(cd)})`,
            tiers,
            tip: `Rotary burst cycle: ${formatSec(wu)} warmup + burst duration (${formatSec(minDur)}–${formatSec(maxDur)}) + ${formatSec(cd)} burst cooldown = ${formatSec(minTotal)}–${formatSec(maxTotal)}.`,
        };
    }

    // Multi-shot burst magazine turret
    const shotInterval = tbb / 60;
    if (bst > 1 && shotInterval > 0) {
        const burstDur = (bst - 1) * shotInterval;
        const total = wu + burstDur + cd;

        const tiers = [];
        if (varRpm?.selectableBurstCounts?.length) {
            for (const b of varRpm.selectableBurstCounts) {
                const dur = (b - 1) * shotInterval;
                const tot = wu + dur + cd;
                tiers.push({
                    label: `${b}× burst`,
                    total: formatSec(tot),
                    breakdown: `${formatSec(wu)} + ${b - 1}×${formatSec(shotInterval)} + ${formatSec(cd)}`,
                });
            }
        }

        return {
            isNonMag: false,
            totalSec: total,
            summary: formatSec(total),
            formula: `${formatSec(wu)} aim + ${bst}× (${formatSec(burstDur)}) + ${formatSec(cd)} CD`,
            detailFormula: `Warmup (${formatSec(wu)}) + ${bst}× Burst (${bst - 1} × ${formatSec(shotInterval)} = ${formatSec(burstDur)}) + Cooldown (${formatSec(cd)}) = ${formatSec(total)}`,
            tiers,
            tip: `Total burst cycle: ${formatSec(wu)} warmup + ${bst}-shot burst (${formatSec(burstDur)}) + ${formatSec(cd)} burst cooldown = ${formatSec(total)}.`,
        };
    }

    // Single-shot magazine turret
    const total = wu + cd;
    return {
        isNonMag: false,
        totalSec: total,
        summary: formatSec(total),
        formula: `${formatSec(wu)} aim + ${formatSec(cd)} CD`,
        detailFormula: `Warmup (${formatSec(wu)}) + Cooldown (${formatSec(cd)}) = ${formatSec(total)}`,
        tiers: [],
        tip: `Total firing cycle (magazine-fed): ${formatSec(wu)} warmup + ${formatSec(cd)} burst cooldown = ${formatSec(total)} per shot.`,
    };
}

export function getThumbnailHtml(imageUrl, caliber, title, extraClass = '') {
    const placeholder = `
        <div class="placeholder-thumb"${imageUrl ? ' hidden' : ''}>
            <span class="placeholder-caliber">${escapeHtml(caliber)}</span>
        </div>
    `;

    if (!imageUrl) return placeholder;

    return `
        <img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(title)} (North-facing AMC composite)"
             class="card-thumb-img ${extraClass}" loading="lazy"
             onerror="this.hidden=true;this.nextElementSibling.hidden=false">
        ${placeholder}
    `;
}

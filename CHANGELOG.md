# Changelog

Released: 2.0.9
Unreleased: 2.0.10

## 2.0.9 - 2026-12-31
- (Without CE) Fixed performance issues related to turret LOS. Thanks Gniarf-IC for the bug report.

## 2.0.8 - 2026-12-30
- (CE) Fixed 20x102mm NATO and 30x173mm NATO ammunition crafting recipes were not in AMC CNC Machine, and removed duplicate FCS module bills from the CNC Machine.
- CIWS turrets now can be toggled between prioritizing CIWS duty or ground target.
- Automated CIWS turrets now scale CIWS performance with the installed FCS module.
- Fixed missing texture for 3900 RPM gizmo. Thanks Gniarf-IC for the bug report.
- (Without CE) Fixed turrets in full-auto mode not stopping on a forced ground target when clicking Stop forced attack, Hold fire, or assigning a new target. Thanks Gniarf-IC for the bug report.
- (Without CE) Fixed direct-fire turrets LOS issues against edge of walls. Thanks Gniarf-IC for the bug report.
- Fixed automated leIG 18 and sIG 33 howitzers losing their upgraded 10-shell magazine capacity and loaded shells when switching to indirect fire mode, and mode swaps now drop excess shells instead of deleting them. Thanks Gniarf-IC for the bug report.

## 2.0.7 - 2026-12-29
- Added Save Our Ship 2 anti-ship combat support for long-range naval guns and heavy howitzers when unmanned or upgraded with turret automation, consuming real AMC ammunition and varying ship-combat warheads by shell type.
- (SOS2) Disabled indirect fire mode in space; turrets in indirect mode now automatically switch to direct fire when in space.
- Added True Levels multi-level compatibility; Turrets on upper levels now gain some bonuses, with an increased minimum-range per level.
- (True Levels) Without Combat Extended, shots fired from upper levels now follow a downward ballistic slope that clears low cover and reduces partial cover interception.
- (True Levels) Heavy artillery turrets (5x5 and larger) now require a reinforced constructed floor such as concrete, paved, metal, or stone tile when built on upper levels.

## 2.0.6 - 2026-12-28
- Improved mechanics of turret ammo cook-off, added armor values for each armored enclosed turrets and several adjustment to the cook-off chances, overall improving survivability of the turrets against flame damage and chance of ammo cook-off.
- CIWS turrets now pick incoming drop pods at random instead of all firing at the pod closest to landing, so several turrets spread over a large drop.
- Fixed drop pods shot down by a CIWS turret sometimes still landing their raider when playing without Combat Extended.

## 2.0.5 - 2026-12-27
- Changed turrets that has no internal magazine to get some internal ammunition storage when upgraded to automated turret; BS-3, Flak 41, etc.
- Redrawn texture for the 100mm BS-3 AT gun, and added the texture when it gets its automation upgrade.

## 2.0.4 - 2026-12-26
- Improved CIWS performance for the gatling turrets.
- Fixed CE-mode CIWS projectile graphics alignment.
- Added CE Aimbot 2.0 compatibility.

## 2.0.3 - 2026-12-26
- Fixed wrong angle of the fragment distribution in most HE shells that causes them to not release fragments.

## 2.0.2 - 2026-12-24
- Added compatibility with Better Architect Menu.
- Added "Automation upgrade" feature: you can upgrade a manned turret into an automated turret with some materials and FCS module. Upgraded turrets can still be controlled by a pawn.

## 2.0.1 - 2026-12-24
- Mortars and indirect turrets now lead moving targets.
- Improved nuclear explosion effect.
- Fixed Save Our Ship 2 compatibility; AMC turrets can be placed on ship hulls.
- Improved the Mechanoid Cruiser event; Increased HP, added mechanoid drops, increased salvo frequency, and added new attack type during engagement. Also the cruiser stays targetable until its shadow clears the colony.
- Added AMC crafting recipes in Vanilla Furniture Expanded - Production's large machining table and Vanilla Gravship Expanded's compact machining table.

## 2.0.0 - 2026-12-22
- Initial release of Absolutely More Cannons 2 for RimWorld 1.6 and 1.7, supporting both Combat Extended and Standalone modes.

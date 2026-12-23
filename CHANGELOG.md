# Changelog

Versions track the media kit, not the status of the projects described in it. Each entry summarises changes to the public package.

## 1.1.7 · 2026-12-23

- Refreshed the unchanged egress mirror from [Megamesh revision `42d7d3d`](https://github.com/paulfxyz/megamesh/blob/42d7d3d488a3ee97ca25131113a718ee5e078d93/egress.json): only the `last_verified` date and time changed, to `2026-12-23T09:32:08Z`.
- DNS rechecked on 23 December 2026: `A` is `151.243.225.214`, there is no `AAAA`, and `PTR` is `paulfleury.network`.
- Source-file change time `2026-12-23T09:32:44Z`; the 12-month freshness deadline is now `2027-12-23T09:32:44Z`. Network graphics, guide dates and provenance updated.
- Declaration time, the disclosed upstream-timestamp difference, portrait, biographies, statements and permissions are unchanged.

## 1.1.6 · 2026-12-16

- Refreshed the unchanged egress mirror from [Megamesh revision `58f828e`](https://github.com/paulfxyz/megamesh/blob/58f828ee01d49f4cf36f80799a71e23ba53e28b9/egress.json): `last_verified` now also carries the exact check time, `2026-12-16T22:18:40Z` (`at`, with `at_local` and `timezone`). DNS (A, AAAA, PTR) and the server audit were re-run at that time with no change.
- Source-file change time `2026-12-16T22:19:12Z`; the 12-month freshness deadline is now `2027-12-16T22:19:12Z`. The network guide shows the check time, `data/network.json` records it as `verification.checkedAt`, and `npm test` now compares it with the mirrored `last_verified` stamp.
- Declaration time, the disclosed upstream-timestamp difference, graphics design, portrait and permissions are unchanged.

## 1.1.5 · 2026-12-16

- Network graphics now lead with the DNS verification date (16 December 2026) instead of the October declaration date. The wide graphic's card reads "DNS last verified" with the declaration time as a smaller line underneath; the compact graphic reads "DNS verified" followed by the declaration time.
- The project-map graphic said "Reference map · October 2026"; it now says "Projects as of 12 OCT 2026", read from `data/profile.json`, because that is the date the project descriptions were last confirmed.
- The declaration time (18 October 2026, 18:27:19 WEST), the mirrored `egress.json` and the disclosed upstream-timestamp difference are unchanged.

## 1.1.4 · 2026-12-16

- Fixed stale dates in the network graphics and guide. The wide graphic's footer said "Dated snapshot / 18 OCT 2026" and the guide said the DNS check was from 18 October; both now show the actual DNS-check date (16 December 2026), taken from `verification.checkedOn`. The compact graphic gained the same line, and the header graphic shows the current kit version.
- The owner-confirmed declaration time (18 October 2026 at 18:27:19 WEST), the disclosed upstream-timestamp difference, the mirrored `egress.json` and its provenance are unchanged.
- `npm test` now fails if the README or the network guide omit the current DNS-check date, or if `Kit updated` disagrees with the latest changelog entry.
- The maintenance guide now points to the full quarterly upkeep routine in [Megamesh `docs/UPKEEP.md`](https://github.com/paulfxyz/megamesh/blob/main/docs/UPKEEP.md).

## 1.1.3 · 2026-12-16

- Refreshed the unchanged egress mirror again from [Megamesh revision `925ec71`](https://github.com/paulfxyz/megamesh/blob/925ec71fb32b3b51248bd10d7fd2290920eaf7fd/egress.json): the upstream `last_verified.cadence` now correctly says `quarterly` (it said monthly). DNS and server ports were rechecked the same day with no change.
- Source-file change time `2026-12-16T21:49:42Z`; the 12-month freshness deadline is now `2027-12-16T21:49:42Z`. Provenance hashes and copy time updated.
- The declaration time, the disclosed upstream-timestamp difference, portrait, biographies, graphics and permissions are unchanged.
- From now on the kit and its egress mirror are refreshed every quarter, not every month.

## 1.1.2 · 2026-12-16

- Monthly refresh of the egress reference. Rechecked public DNS (`A` still `151.243.225.214`, no `AAAA`, `PTR` still `paulfleury.network`; checked 2026-12-16) and the server's open ports, then copied the updated, unchanged [`egress.json`](https://github.com/paulfxyz/megamesh/blob/9c9362212f1762a2a99e2279be556bd90be1c9a9/egress.json) from Megamesh revision `9c93622`.
- The upstream file now carries a `last_verified` block and an extended `rationale` (fake logs). Its source-file change time is `2026-12-16T21:40:19Z`, so the 12-month freshness deadline is now `2027-12-16T21:40:19Z`.
- Provenance (permalink, blob and SHA-256 hashes, copy time) updated. The owner's confirmed declaration time (18 October 2026 at 18:27:19 WEST) and the disclosed difference from the upstream `since` value are unchanged.
- Portrait, personal statement, biographies, graphics and permissions are unchanged.

## 1.1.1 · 2026-10-18

- Refreshed the unchanged egress mirror to [Megamesh revision `c41b445`](https://github.com/paulfxyz/megamesh/blob/c41b445077e573d161a2f21eb93dcaf77d98c47c/egress.json), retaining its original MIT notice and all upstream fields.
- Preserved the owner's confirmed media-kit declaration time: **18 October 2026 at 18:27:19 WEST (17:27:19 UTC)**.
- Explicitly disclosed that the mirrored upstream `since` value is different, rather than silently adopting it or rewriting the copied source.
- Updated the guide, graphics, provenance, source-freshness deadline, and offline discrepancy checks. The compact graphic now has room for the timestamp note.
- Kept the portrait exports, personal statement, biographies, project selection, and media-permission terms unchanged.

## 1.1.0 · 2026-10-18

- Added an official VPN egress section for `paulfleury.network`, with current-address verification and narrowly scoped allowlisting guidance.
- Copied Megamesh's `egress.json` unchanged into the repository root, retaining its upstream source of truth and MIT license.
- Recorded the precise media-kit declaration start: 18 October 2026 at 18:27:19 WEST, equivalent to 17:27:19 UTC, with a prospective attribution notice concerning earlier third-party use.
- Added wide and compact network-reference graphics in PNG and WebP, plus machine-readable declaration and provenance data.
- Added offline checks for the mirror's content hash, effective-time consistency, exact-host CIDRs, and source-freshness deadline.
- Added a narrow operational sharing permission for the new network-reference materials; the portrait, personal statement, and other personal-media restrictions are unchanged.

## 1.0.2 · 2026-10-12

- Reorganised the README around professional identity and selected work, with the personal statement available separately in its approved form.
- Mirrored the website's six official contact and profile links across the README, media guide, professional data, and issue-routing guidance.
- Updated only the administrative contact address in the media permission; its rights grant and conditions are unchanged.
- Refined the header and social card around the work, increased graphic text sizes, and standardised the shareable media-kit address.
- Simplified the biographies and consolidated accuracy notes for editors, with a clearer description of Openline.
- Added a 16-pixel icon and favicon frame, a theme-aware README mark, and a separate infrastructure label on the project map.
- Added version, contact-directory, layout-overflow, portrait-sizing, and icon-container checks.
- Preserved all approved portrait exports, their 512-pixel cap, the personal statement, and the country history.

## 1.0.1 · 2026-10-12

- Expanded the life-and-work account with Paul's international background, including the non-chronological country list and six-month minimum.
- Added personal-background and first-person biography options, while keeping concise introductions available.
- Developed the project context, editorial guidance, portrait explanations, visual guidance, contribution notes, and maintenance documentation.
- Kept the approved personal statement body, portrait, resolution cap, and license terms unchanged.
- Documented the short link and additional media-kit entry points.

## 1.0.0 · 2026-10-12

- Initial public release of Paul Fleury's official media kit.
- One authorised portrait in 16 PNG, JPEG, and WebP exports, capped at 512 pixels with embedded metadata removed.
- Copy-ready biographies, life and work, a curated project index, and a short personal statement.
- PF marks, application-style icons, README header, project map, and social card.
- Limited editorial media permission for identity materials, with a separate MIT license for original functional build code.
- Reproducible exports, an asset manifest, automated checks, and a downloadable ZIP with SHA-256 verification.

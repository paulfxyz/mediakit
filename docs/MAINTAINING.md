# Maintaining the kit

The repository is both a public media package and a small reproducible build project. Its most important invariant is that the high-resolution original never enters the public tree or its Git history.

## Install and validate

```sh
npm ci
npm test
```

The checks verify local links, asset hashes and dimensions, image metadata, the complete portrait format matrix, and the absence of common private-file types and forbidden source-image names. They also verify version consistency, contact-directory links across the README and media guide, the npm publication block, and the absence of health fields in the machine-readable professional profile.

Network checks verify the exact mirror content hash, the recorded Git blob, single-host CIDRs, local-to-UTC effective-time conversion, and the upstream freshness deadline. These are offline consistency checks, not a fresh DNS lookup, continuous monitoring, or identity authentication.

Automated checks reduce accidental leakage; they do not replace review of everything being committed. Always inspect `git diff --cached` and the release archive before publishing.

## Updating the writing

Start by reading the current public version and pulling any owner edits before making changes. Preserve deliberate wording, repository metadata, and the distinction between a personal account and a claim independently supported by another source.

- **Personal history:** Use facts Paul has supplied or confirmed; do not fill gaps in dates, countries, cities, or lengths of stay.
- **Country list:** Keep it non-chronological and preserve the six-month minimum without inventing a more detailed itinerary.
- **Sensitive context:** Keep the personal statement concise and do not add diagnoses or more detailed health material by inference.
- **Project descriptions:** Check current first-party material and preserve the difference between a plan, experiment, released tool, and commercial service.
- **Cross-references:** When one account changes, check the README, biographies, media guide, and relevant project documentation for contradictions.
- **Contact directory:** Mirror the links actually listed in the website's Connect section in `data/profile.json`, the README, and the media guide. Do not infer an email from a public key or private context, or invent a preferred platform.

More words are not automatically more useful. Keep the README a clear entry point, the short biographies genuinely short, and the detailed account in the document intended for it.

## Rebuild public assets

```sh
npx playwright install chromium
npm run build
npm test
npm run pack
```

The public 512 × 512 PNG is the rebuild source. Rebuilding does not require the original, an external account, or an AI service.

If Chromium is already installed in a controlled environment, `PLAYWRIGHT_CHROMIUM_EXECUTABLE` may point to that executable. Otherwise, use the browser installed by Playwright.

## Update the egress reference

The root [`egress.json`](../egress.json) is an unchanged mirror of the [Megamesh source of truth](https://github.com/paulfxyz/megamesh/blob/main/egress.json). Keep attribution and local effective-time information in [`data/network.json`](../data/network.json), not by editing fields inside the copied source file.

- **Read the source first:** Identify the latest commit affecting `egress.json`, inspect the public file, and copy its exact bytes from that pinned revision. Preserve the upstream MIT notice in `LICENSES/MEGAMESH-MIT.txt`.
- **Review the addresses:** Recheck A, AAAA, and PTR records, and compare them with the source manifest. A mismatch is a reason to stop and ask, not to silently substitute a guessed address.
- **Keep provenance accurate:** Update the pinned permalink, commit, Git blob hash, SHA-256, source-file change time, copy time, and actual DNS-check date. Copying a file does not renew the upstream 12-month freshness window.
- **Keep time boundaries explicit:** The effective declaration time is distinct from first deployment, first use, source-file publication, or the latest DNS check. A new address needs a new, owner-approved association period; do not carry the old IP's start time onto a reassigned or replacement address.
- **Preserve the owner's confirmed time:** If the upstream `since` timestamp differs, copy it unchanged and disclose the difference beside the manifest links. Record it in `data/network.json`; do not silently replace the owner's declaration time, edit the mirror to hide a conflict, or claim the two timestamps agree.
- **Keep scope narrow:** Derive IPv4 `/32` rules only from the reviewed address. An IPv6 addition or a change to the number of public addresses intentionally requires a review of the guide, graphics, and validation.
- **Run the whole routine:** The full quarterly sequence (observe, upgrade, update data, mirror, verify, report) is [`docs/UPKEEP.md` in Megamesh](https://github.com/paulfxyz/megamesh/blob/main/docs/UPKEEP.md).
- **Refresh every date:** Set `verification.checkedOn`, rebuild the graphics (`npm run build`) so they print it, update the README's `Kit updated:` line and the guide's dated sentences; `npm test` fails when they lag.
- **Update the whole reference:** Synchronise the README, network guide, provenance data, and graphics. Preserve earlier versions as dated history rather than presenting a historical IP as currently authorised.
- **Leave access decisions outside the kit:** Updating these files does not authorise changing a partner's firewall, disabling authentication, changing DNS, or reconfiguring the VPN.

The mirror is not automatically synchronised, and this repository does not schedule DNS or identity monitoring. Use the [network guide](NETWORK.md) for the published verification and withdrawal conditions.

## Replace the approved portrait

Only do this after Paul's explicit approval of the exact new image and the intended publication. Keep its original outside the repository and outside any public hosting directory.

```sh
node scripts/build.mjs --portrait /absolute/path/outside-this-repository/approved-image.png
```

The importer refuses a source file inside the repository, rotates it according to orientation if needed, strips metadata, downsamples it to a 512 × 512 square, and generates the public derivatives only from that downsampled source. It does not copy or preserve the original in the kit.

Review the canonical square, circle, and 4:5 crop visually before a release. Do not replace the portrait silently or add alternative pictures "for choice".

## Release checklist

- **Approval:** Reconfirm any changed portrait, sensitive statement, or rights grant before publication.
- **Publication gate:** Publish only explicitly approved personal copy and portraits with confirmed reuse rights. Keep unapproved replacements outside the public repository and its history until they are cleared for release.
- **Facts:** Recheck LinkedIn, the public portfolio, the campaign, and affected project pages. Do not promote launch plans or draft metrics to verified facts.
- **Privacy:** Review all staged paths, metadata, image dimensions, archives, and commits. Never commit credentials, private communications, internal documents, or the original attachment.
- **Version:** Keep `package.json`, `data/profile.json`, the lockfile, and `CHANGELOG.md` in sync. Rebuild the artwork labels; the README's release badge reads the latest GitHub release.
- **Assets:** Run `npm run build`, `npm test`, and `npm run pack`. The graphics build checks card overflow, footer clearance, and portrait sizing; still inspect the artwork at its intended display size.
- **Package:** Inspect the ZIP listing; it must contain public files only. Publish the ZIP and its SHA-256 checksum together.
- **Network reference:** Confirm the root `egress.json` is included unchanged, its upstream version is still current, and the separate declaration and licensed graphics are present.
- **Website:** Keep the desktop menu, mobile drawer, and Connect entry pointed at the approved short link, `https://paulf.xyz/media`. The Connect label is `Mediakit`; the navigation can retain its existing visual treatment.
- **Owner metadata:** Preserve Paul's manual edits to the repository title, About description, homepage, and topics unless he requests a change. If About includes a kit version, synchronise that version with the release while retaining the rest of his wording.
- **Publication:** Push the approved release, check CI, and verify the public image and document links.

## Scope of the license

Original JavaScript in `scripts/` and the workflow in `.github/workflows/` are MIT-licensed. The portrait, core media assets, and biographical copy remain under the root `LICENSE`, even though software generated some of their formats.

The copied egress manifest retains its [original MIT license](../LICENSES/MEGAMESH-MIT.txt), while only the new network guide, declaration data, and network graphics have [operational sharing permission](../LICENSES/NETWORK-REFERENCE.txt). These exceptions do not widen portrait or general identity rights.

The project is not published to npm. `private: true` is intentional; `npm run pack` creates a media ZIP, not an npm package release.

## Public entry points

The shareable address is [paulf.xyz/media](https://paulf.xyz/media), with [paulfleury.com/pr](https://paulfleury.com/pr), [paulfleury.com/media](https://paulfleury.com/media), and [paulfleury.com/mediakit](https://paulfleury.com/mediakit) as additional entry points. Their destination is the public repository, not a particular release ZIP.

Treat redirect configuration and social-preview metadata as separate things to verify. A link can work in a browser while a preview crawler behaves differently, so check the redirect chain and the destination's title, description, and image after changing an entry point.

Keep hosting credentials, server configuration backups, and internal deployment notes outside this public repository. A reader should be able to rebuild the approved media assets without access to any of those materials.

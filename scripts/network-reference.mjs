// SPDX-License-Identifier: MIT
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { isIP } from "node:net";

// Offline consistency checks. This does not contact DNS or authenticate a person.
export async function loadNetworkReference(root) {
  const bytes = await fs.readFile(path.join(root, "egress.json"));
  const egress = JSON.parse(bytes);
  const network = JSON.parse(await fs.readFile(path.join(root, "data/network.json"), "utf8"));
  assert.equal(network.schemaVersion, "1.1");
  assert.equal(network.manifestFile, "egress.json");
  assert.equal(network.upstream.copyIsVerbatim, true);
  assert.equal(network.upstream.sourceOfTruth, egress.source_of_truth);
  assert.equal(network.owner, egress.owner);
  assert.equal(network.hostname, egress.hostname);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), network.upstream.sha256,
    "The egress mirror changed without a reviewed provenance update.");
  assert.equal(createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex"),
    network.upstream.gitBlobSha, "The mirror is not the recorded upstream Git blob.");
  assert.match(network.upstream.revision, /^[a-f0-9]{40}$/);
  assert.equal(network.upstream.permalink,
    `https://github.com/paulfxyz/megamesh/blob/${network.upstream.revision}/egress.json`);
  assert.equal(network.upstream.sourceOfTruth, "https://github.com/paulfxyz/megamesh/blob/main/egress.json");
  assert.equal(new URL(`https://${network.hostname}`).hostname, network.hostname);
  assert.equal(egress.ipv4.length, 1, "Review the graphic and guide when the address count changes.");
  assert.equal(egress.ipv6.length, 0, "Review IPv6 guidance before adding an IPv6 address.");
  for (const address of egress.ipv4) assert.equal(isIP(address), 4);
  assert.deepEqual(network.allowlisting.ipv4Cidrs, egress.ipv4.map(ip => `${ip}/32`));
  assert.deepEqual(network.allowlisting.ipv6Cidrs, []);
  assert.deepEqual(network.verification.forwardIpv4, egress.ipv4);
  assert.deepEqual(network.verification.publishedIpv6, egress.ipv6);
  assert.equal(network.verification.reverseHostname, network.hostname);
  assert.equal(network.allowlisting.authenticationRequired, true);
  assert.equal(network.allowlisting.reviewChangesBeforeApplying, true);
  assert.equal(network.allowlisting.dropOnPtrMismatch, true);
  assert.equal(network.declaration.isPersonalAuthentication, false);
  assert.equal(network.declaration.ownerConfirmed, true);
  assert.equal(network.allowlisting.upstreamStaleAfterMonths, 12);
  const staleAt = new Date(network.upstream.fileLastChangedAt);
  assert(!Number.isNaN(staleAt.getTime()), "Invalid upstream file timestamp.");
  staleAt.setUTCMonth(staleAt.getUTCMonth() + 12);
  assert.equal(staleAt.toISOString(), new Date(network.allowlisting.upstreamStaleAt).toISOString());
  assert(new Date(network.upstream.fileLastChangedAt) <= new Date(network.upstream.copiedAt));
  const effective = new Date(network.declaration.effectiveAt);
  assert(!Number.isNaN(effective.getTime()), "Invalid declaration timestamp.");
  assert.equal(effective.toISOString(), new Date(network.declaration.effectiveAtLocal).toISOString());
  assert.equal(network.declaration.timezone, "Europe/Lisbon");
  assert.equal(network.upstream.since, egress.since);
  assert.match(egress.since, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/,
    "Review source-date semantics if the upstream since format changes.");
  const upstreamEffective = new Date(egress.since);
  assert(!Number.isNaN(upstreamEffective.getTime()), "Invalid upstream since timestamp.");
  assert.equal(network.upstream.matchesDeclarationTime, upstreamEffective.getTime() === effective.getTime(),
    "The upstream timestamp comparison must not conceal a discrepancy.");
  if (!network.upstream.matchesDeclarationTime) {
    assert(network.upstream.timestampNotice.includes("declaration.effectiveAt"),
      "A timestamp discrepancy must identify the governing media-kit declaration.");
  }
  const localParts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone: network.declaration.timezone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(effective).map(p => [p.type, p.value]));
  const wallTime = `${localParts.year}-${localParts.month}-${localParts.day}T${localParts.hour}:${localParts.minute}:${localParts.second}`;
  assert.equal(wallTime, network.declaration.effectiveAtLocal.slice(0, 19));
  const shortDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: network.declaration.timezone, day: "2-digit", month: "short", year: "numeric",
  }).format(effective).toUpperCase();
  const checked = new Date(`${network.verification.checkedOn}T12:00:00Z`);
  assert(!Number.isNaN(checked.getTime()), "Invalid verification.checkedOn date.");
  const checkedShort = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "2-digit", month: "short", year: "numeric" }).format(checked).toUpperCase();
  const checkedLong = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).format(checked);
  const zone = network.declaration.effectiveAtLocal.endsWith("+01:00") ? "WEST" : "WET";
  const upstreamClock = new Intl.DateTimeFormat("en-GB", {
    timeZone: network.declaration.timezone, hour: "2-digit", minute: "2-digit",
    second: "2-digit", hourCycle: "h23",
  }).format(upstreamEffective).replace(/:00$/, "");
  const upstreamOffset = new Intl.DateTimeFormat("en-GB", {
    timeZone: network.declaration.timezone, timeZoneName: "longOffset",
  }).formatToParts(upstreamEffective).find(p => p.type === "timeZoneName").value;
  assert(["GMT", "GMT+01:00"].includes(upstreamOffset));
  const upstreamZone = upstreamOffset === "GMT+01:00" ? "WEST" : "WET";
  return {
    egress, network, shortDate, checkedShort, checkedLong,
    localTime: `${wallTime.slice(11)} ${zone}`,
    utcTime: `${effective.toISOString().slice(11, 19)} UTC`,
    upstreamLocalTime: `${upstreamClock} ${upstreamZone}`,
    upstreamUtcTime: `${upstreamEffective.toISOString().slice(11, 19).replace(/:00$/, "")} UTC`,
    ipv4: egress.ipv4[0],
    cidr: network.allowlisting.ipv4Cidrs[0],
  };
}

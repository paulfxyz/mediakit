# Official VPN egress and allowlisting

`paulfleury.network` is my official public hostname for the egress address of my personal WireGuard VPN. I publish this reference so companies, partners, and friends can identify the network address to allowlist when appropriate; the address and operational policy are published in [Megamesh's egress manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json).

<picture>
  <source media="(max-width: 640px)" srcset="../assets/graphics/paul-fleury-network-reference-compact.png">
  <img src="../assets/graphics/paul-fleury-network-reference.png" width="100%" alt="Paul Fleury's official VPN egress reference. Hostname paulfleury.network, IPv4 151.243.225.214, single-host allowlist 151.243.225.214/32. This media-kit declaration takes effect on Sunday 18 October 2026 at 18:27:19 WEST, or 17:27:19 UTC. The mirrored upstream timestamp differs, as explained below. DNS last checked 23 December 2026. Check forward and reverse DNS, scope access narrowly, and keep authentication. No retrospective attribution from the address alone.">
</picture>

## Public reference

The media kit contains an unchanged distribution copy of [`egress.json`](../egress.json), plus a separate [declaration and provenance record](../data/network.json). The upstream `source_of_truth` remains [Megamesh's manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json); this copy is a dated snapshot, not a live DNS feed or an automatic synchronisation service.

| Field | Published value |
|---|---|
| **Declared VPN operator** | Paul Fleury ([upstream manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json)) |
| **Official hostname** | `paulfleury.network` ([upstream manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json)) |
| **Public IPv4** | `151.243.225.214` ([upstream manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json), [forward DNS](https://dns.google/resolve?name=paulfleury.network&type=A)) |
| **Single-host CIDR** | `151.243.225.214/32`, derived from the one published IPv4 address ([upstream manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json)) |
| **Reverse DNS** | `151.243.225.214` points back to `paulfleury.network` in the 23 December 2026 check ([PTR record](https://dns.google/resolve?name=214.225.243.151.in-addr.arpa&type=PTR)) |
| **Last DNS check** | 23 December 2026, 09:32:08 UTC (`verification.checkedAt` in [`data/network.json`](../data/network.json)); the declaration time below is a separate date |
| **IPv6 for allowlisting** | None published in this snapshot; do not invent an IPv6 rule ([upstream manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json), [AAAA lookup](https://dns.google/resolve?name=paulfleury.network&type=AAAA)) |

The hostname is a DNS reference, not a promise of a public website or a contact inbox. Use the [official contact directory](MEDIA-GUIDE.md#official-contact-and-profiles) for questions or an address change.

## Effective time and earlier activity

**This media-kit designation takes effect on Sunday, 18 October 2026, at 18:27:19 WEST (Europe/Lisbon, UTC+01:00).** The identical UTC instant is `2026-10-18T17:27:19Z`, recorded in [the declaration data](../data/network.json).

Activity before that effective time must not be attributed to me solely because this address is associated with me now. I do not assume responsibility for prior third-party use, earlier allocations, or reputation inherited from previous users of the IP.

This is a prospective attribution notice, not a determination of legal responsibility or evidence of who generated an individual request. It does not assert that the server was first deployed, the address first allocated, or the VPN first used at the declaration time.

**Timestamp discrepancy:** The unchanged [upstream revision](https://github.com/paulfxyz/megamesh/blob/42d7d3d488a3ee97ca25131113a718ee5e078d93/egress.json) records `since: "2026-10-18T17:00:00+01:00"`, or **17:00 WEST (16:00 UTC)**. I confirm **18:27:19 WEST (17:27:19 UTC)** as the governing start time of this media-kit declaration; the upstream value is preserved as source data and does not replace that choice.

For this notice's effective time, use `declaration.effectiveAt` in [`data/network.json`](../data/network.json), which records the discrepancy rather than silently reconciling the two values. The copied manifest remains the upstream network-address reference; the DNS-check date, source-change time, and declaration time have different meanings.

## Allowlisting without over-trusting an IP

Use this as a convenient network-origin reference for a specific, authorised service. It is not a replacement for accounts, authentication, authorisation, or an agreed working relationship.

- **Check the current reference:** Compare the [local copy](../egress.json) with the [upstream source of truth](https://github.com/paulfxyz/megamesh/blob/main/egress.json), then resolve forward and reverse DNS. The upstream policy requires the PTR to keep matching the hostname ([published policy](https://github.com/paulfxyz/megamesh/blob/main/egress.json)).
- **Scope the rule:** For the published IPv4 snapshot, use only `151.243.225.214/32` as the source address for the intended service. Do not broaden it to the hosting provider's subnet or open additional services.
- **Keep authentication:** A connection leaving this VPN uses its public egress address, but the address alone does not prove that I personally initiated a request. The public Megamesh explanation likewise identifies a server, not a person ([Megamesh](https://megamesh.sh/)).
- **Keep the route in mind:** This reference concerns traffic that actually exits through this VPN. It does not mean all my traffic, every device, or every connection always uses this IP.
- **Review changes and expiry:** Stop using the entry if it is withdrawn, the address changes, the PTR no longer matches, or the upstream manifest has not changed for 12 months, as required by its [policy](https://github.com/paulfxyz/megamesh/blob/main/egress.json). A copied file or newly rebuilt graphic does not reset the upstream freshness clock.
- **Use contact for discrepancies:** If the manifest, DNS, or this copy disagree, verify the change through an [official contact route](MEDIA-GUIDE.md#official-contact-and-profiles) before granting or extending access. Do not silently trust a newly resolved or reassigned address.

The original `purpose`, `rationale`, and `since_note` fields are preserved verbatim as [upstream statements](https://github.com/paulfxyz/megamesh/blob/42d7d3d488a3ee97ca25131113a718ee5e078d93/egress.json). Copying them is not independent verification of traffic or earlier leasing history, and a different source IP does not, by itself, rule out my activity through another connection.

The manifest's `ports_open_to_public` field describes the VPN server's advertised ports ([upstream manifest](https://github.com/paulfxyz/megamesh/blob/main/egress.json)). It is not a request to open those ports on a company's or partner's systems.

## Check the current DNS

These commands perform read-only DNS lookups; they do not change a firewall or grant access. Compare the results with the current manifest rather than treating the example as a permanent assignment.

```sh
dig +short A paulfleury.network
dig +short AAAA paulfleury.network
dig +short -x 151.243.225.214
```

For the 23 December 2026 check, the forward IPv4 and reverse hostname agree, and no IPv6 address is published ([A record](https://dns.google/resolve?name=paulfleury.network&type=A), [PTR record](https://dns.google/resolve?name=214.225.243.151.in-addr.arpa&type=PTR), [AAAA lookup](https://dns.google/resolve?name=paulfleury.network&type=AAAA)). DNS agreement helps verify the published network reference; it does not authenticate a human or prove the origin of past traffic.

## Files, provenance, and reuse

The [copied manifest](../egress.json) is byte-for-byte identical to the [pinned Megamesh file](https://github.com/paulfxyz/megamesh/blob/42d7d3d488a3ee97ca25131113a718ee5e078d93/egress.json), under its original [MIT license](https://github.com/paulfxyz/megamesh/blob/42d7d3d488a3ee97ca25131113a718ee5e078d93/LICENSE). All upstream fields, including `source_of_truth`, `since`, `since_note`, `purpose`, `rationale`, verification commands, and policy, have been preserved.

- **Machine-readable mirror:** [`egress.json`](../egress.json), also available as [raw JSON](https://raw.githubusercontent.com/paulfxyz/mediakit/main/egress.json). Use it with the [effective-time and attribution notice](#effective-time-and-earlier-activity) and [authentication limits](#allowlisting-without-over-trusting-an-ip); its unchanged `purpose` field is not proof of personal identity or earlier traffic.
- **Declaration and provenance:** [`data/network.json`](../data/network.json), with the owner-confirmed effective time, the explicit upstream timestamp difference, pinned revision, content hash, DNS-check date, and freshness deadline.
- **Wide graphic:** [PNG](../assets/graphics/paul-fleury-network-reference.png) and [WebP](../assets/graphics/paul-fleury-network-reference.webp).
- **Compact graphic:** [PNG](../assets/graphics/paul-fleury-network-reference-compact.png) and [WebP](../assets/graphics/paul-fleury-network-reference-compact.webp), designed for narrower layouts.
- **Network-reference permission:** [Operational sharing terms](../LICENSES/NETWORK-REFERENCE.txt) for this guide, declaration data, and network graphics. Portraits and other media remain under the separate [media permission](../LICENSE).

The source file was last changed at `2026-12-23T09:32:44Z` in [revision `42d7d3d`](https://github.com/paulfxyz/megamesh/commit/42d7d3d488a3ee97ca25131113a718ee5e078d93). Under its 12-month policy, this snapshot must not be treated as current at or after `2027-12-23T09:32:44Z` without a refreshed upstream declaration, even if DNS still resolves ([published policy](https://github.com/paulfxyz/megamesh/blob/42d7d3d488a3ee97ca25131113a718ee5e078d93/egress.json)).

IP addresses can be reassigned, as the upstream policy explicitly notes ([egress policy](https://github.com/paulfxyz/megamesh/blob/main/egress.json)). Keep a record of the version and effective period you relied on; the kit does not provide historical identity attribution or a continuous network attestation.

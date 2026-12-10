# Lab 34 — Describe an IPsec site-to-site design

> Companion workbook for [Ipsec Vpns Remote Access And Site To Site](../lessons/CCNA-34-ipsec-vpns-remote-access-and-site-to-site.md). Read that lesson first.

## Topology

```
    [Site A firewall]===IPsec tunnel over Internet===[Site B firewall]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Site A | public IP, protected subnet 10.1.0.0/24 | — |
| Site B | public IP, protected subnet 10.2.0.0/24 | — |

## Build it

- [ ] On paper (conceptual, not CLI-graded for this topic at CCNA level), diagram Site A and Site B's firewalls connected across the public internet.
- [ ] Write out the Phase 1 (IKE) parameters both sides must agree on: encryption, hash, DH group, authentication method, lifetime.
- [ ] Write out the Phase 2 (IPsec SA) parameters: encryption/integrity for ESP, and the traffic selector (which subnets the tunnel protects).
- [ ] State whether this design uses tunnel mode or transport mode, and justify the choice.

## Verify it

- [ ] Explain, without configuring it, why Phase 1 must complete and match on both sides before Phase 2 can begin.
- [ ] Explain what would happen to traffic between 10.1.0.0/24 and 10.2.0.0/24 if the Phase 2 traffic selectors on each side didn't match.

## Troubleshooting challenge

**Symptom:** Phase 1 is reported as established but no traffic flows between the two sites.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Mismatched Phase 2 traffic selectors (the subnets each side says the tunnel should protect) are a common cause — Phase 1 only authenticates the two gateways, Phase 2 must separately agree on which traffic the tunnel actually carries.

</details>

## Stretch goal

Research how a remote-access VPN (one laptop to a gateway) differs operationally from this site-to-site design, specifically around how the 'remote' side authenticates.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 53 (adjacent topic)
- **Related lecture(s):** WAN Architectures / GRE Tunnels
- **Related lab(s):** GRE Tunnels (Day 53)
- **Alignment:** Partial match — not equivalent to IPsec

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

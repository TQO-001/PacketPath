# Lab 31 — Build standard and extended ACLs

> Companion workbook for [Ipv4 Acls Standard Extended Numbered And Named](../lessons/CCNA-31-ipv4-acls-standard-extended-numbered-and-named.md). Read that lesson first.

## Topology

```
    [Eng 10.1.1.0/24]---[Router]---[Server 10.1.1.50 blocked from HTTPS]---[Internet]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Router | standard + extended ACL applied | — |
| Server | 10.1.1.50/24 | — |

## Build it

- [ ] Write a named extended ACL permitting the Engineering subnet to reach any destination on port 443, denying the single host 10.1.1.50 from doing so, and permitting everything else.
- [ ] Apply it in the correct direction on the correct interface (closest to the source, since it's extended).
- [ ] Separately write a named standard ACL permitting only the Engineering subnet to Telnet/SSH into the router itself, and apply it to the VTY lines.
- [ ] Compute and double-check the wildcard mask for the /24 before applying either ACL.

## Verify it

- [ ] `show access-lists` — expect match counters incrementing against the correct entries as traffic is generated, confirming the ACL is actually being hit in the order you expect.
- [ ] Test from 10.1.1.50 specifically — expect its HTTPS traffic denied while the rest of the subnet succeeds.

## Troubleshooting challenge

**Symptom:** Every host in the subnet is blocked, including ones that should be permitted.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check ACL entry order — a broad deny placed before a specific permit will match first and block legitimate traffic; also check for a forgotten implicit deny if you only wrote deny statements with no final permit.

</details>

## Stretch goal

Convert the standard ACL from numbered to named format without changing its behaviour, and verify the VTY lines still reference it correctly.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 34–35
- **Related lecture(s):** Standard ACLs; Extended ACLs
- **Related lab(s):** Standard ACLs (Day 34); Extended ACLs (Day 35)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

# Lab 30 — Diagnose a DNS record problem

> Companion workbook for [Dns Records And Name Resolution Troubleshooting](../lessons/CCNA-30-dns-records-and-name-resolution-troubleshooting.md). Read that lesson first.

## Topology

```
    [Client]---[Resolver]---[Authoritative DNS: records for example.com]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| www.example.com | A record intentionally missing or wrong | — |
| mail.example.com | MX record present | — |

## Build it

- [ ] Set up a DNS server (or simulate with a hosts-file style exercise) authoritative for example.com with A, MX and NS records.
- [ ] Deliberately remove or corrupt the A record for www.example.com while leaving the MX record intact.
- [ ] From a client, attempt to browse to www.example.com by name, then attempt to send mail to someone@example.com.
- [ ] Diagnose which service fails and why, using nslookup or dig to query each record type explicitly.

## Verify it

- [ ] `nslookup www.example.com` — expect no answer or an error for the broken record, while `nslookup -type=mx example.com` still returns the intact MX record.
- [ ] Fix the A record and re-test — expect the web lookup to succeed while mail (unaffected the whole time) continues working.

## Troubleshooting challenge

**Symptom:** A user reports 'the whole domain is down' but mail delivery is still working.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Query each record type independently (A, MX, NS) rather than assuming one failure means the whole domain is broken — in this scenario only the A record was affected, so only name-based web access failed.

</details>

## Stretch goal

Add a CNAME aliasing 'web' to 'www' and verify the alias resolves correctly once the underlying A record is fixed.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 38
- **Related lecture(s):** DNS
- **Related lab(s):** DNS
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

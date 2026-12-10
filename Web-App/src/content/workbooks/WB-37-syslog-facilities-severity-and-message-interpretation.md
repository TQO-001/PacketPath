# Lab 37 — Centralise and filter syslog

> Companion workbook for [Syslog Facilities Severity And Message Interpretation](../lessons/CCNA-37-syslog-facilities-severity-and-message-interpretation.md). Read that lesson first.

## Topology

```
    [Switch/Router]---syslog (severity-filtered)---[Syslog server]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Device | logging host <server>, logging trap 4 | — |
| Syslog server | receiving and storing messages | — |

## Build it

- [ ] Configure the device to send syslog to a central server at severity 4 (warning) and above.
- [ ] Configure `service timestamps log datetime msec` and ensure NTP is configured so timestamps are meaningful.
- [ ] Generate events at different severities (e.g. an interface flap vs a routine config change) and confirm only the appropriate ones reach the server.
- [ ] Deliberately set the local buffered logging level higher (e.g. debugging) so you can compare what's kept locally versus centrally.

## Verify it

- [ ] `show logging` on the device — expect the configured trap level and host listed, and the buffer showing more detail locally than what was forwarded.
- [ ] On the syslog server, confirm messages below severity 4 (notice, informational, debugging) are absent, while warning/error/critical/alert/emergency messages are present.

## Troubleshooting challenge

**Symptom:** Messages appear on the syslog server with the wrong or missing timestamp.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check that `service timestamps log datetime msec` is configured and that NTP has actually synchronised (`show ntp status`) — without synchronised time, timestamps may show uptime instead of real date/time, making correlation across devices unreliable.

</details>

## Stretch goal

Deliberately cause a flapping interface and confirm the repeated messages are recognisable as a pattern, not just isolated events, in the centralised log.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 41
- **Related lecture(s):** Syslog
- **Related lab(s):** Syslog
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

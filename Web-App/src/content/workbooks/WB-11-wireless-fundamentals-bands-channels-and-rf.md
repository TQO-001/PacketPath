# Lab 11 — Plan non-overlapping Wi-Fi channels

> Companion workbook for [Wireless Fundamentals Bands Channels And Rf](../lessons/CCNA-11-wireless-fundamentals-bands-channels-and-rf.md). Read that lesson first.

## Topology

```
    [AP-1: ch1]     [AP-2: ch6]     [AP-3: ch11]
     coverage overlaps slightly at the edges, channels do not
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| AP-1 | Channel 1, 2.4 GHz | — |
| AP-2 | Channel 6, 2.4 GHz | — |
| AP-3 | Channel 11, 2.4 GHz | — |

## Build it

- [ ] On paper, sketch three overlapping coverage circles representing three APs covering one open floor.
- [ ] Assign channels 1, 6 and 11 so that any two overlapping APs never share a channel.
- [ ] Identify the security protocol you would configure on each AP (WPA2 vs WPA3) and justify the choice for a small office.
- [ ] List two likely sources of RF interference in a real office (microwave ovens, cordless phones, neighbouring Wi-Fi) and which band each mostly affects.

## Verify it

- [ ] Check your diagram: no two overlapping AP coverage areas share the same 2.4 GHz channel.
- [ ] Explain in one sentence why channels 1, 6 and 11 specifically are used rather than, say, 1, 4 and 8.

## Troubleshooting challenge

**Symptom:** Two adjacent APs are both set to channel 6 and users near the boundary see poor throughput.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Co-channel interference — reassign one AP to channel 1 or 11 so adjacent, overlapping APs never share a channel.

</details>

## Stretch goal

Repeat the exercise for 5 GHz, where many more non-overlapping channels exist, and explain why 5 GHz coverage is typically shorter range.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 55–58
- **Related lecture(s):** Wireless Fundamentals; Wireless Architectures; Wireless Security; Wireless Configuration
- **Related lab(s):** Wireless LANs (Day 58)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

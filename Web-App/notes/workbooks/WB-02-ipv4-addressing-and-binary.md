# Lab 02 — Binary and addressing drill

> Companion workbook for [Ipv4 Addressing And Binary](../lessons/CCNA-02-ipv4-addressing-and-binary.md). Read that lesson first.

## Topology

```
    [PC1]---[Switch]---[PC2]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| PC1 | 192.168.10.10/24 | 192.168.10.1 |
| PC2 | 192.168.10.20/24 | 192.168.10.1 |

## Build it

- [ ] Build two PCs on one switch, no router needed.
- [ ] Assign PC1 and PC2 static IPs from the table.
- [ ] On paper (not the simulator), convert 192.168.10.10 and 192.168.10.20 fully to 8-bit binary per octet.
- [ ] Convert the subnet mask 255.255.255.0 to binary and confirm it is 24 one-bits followed by 8 zero-bits.
- [ ] Repeat the conversion for three IPs of your own choosing before moving on.

## Verify it

- [ ] `ping 192.168.10.20` from PC1 — expect replies, confirming the addressing is consistent with your binary work.
- [ ] Manually recompute 192.168.10.10 in binary and check it against the lesson's place-value table (128 64 32 16 8 4 2 1).

## Troubleshooting challenge

**Symptom:** You convert 168 to binary and get 10101010 instead of 10101000.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Walk the place values again from 128 downward and check each subtraction step — a single wrong bit at the 8s or 2s place is the most common binary-conversion mistake.

</details>

## Stretch goal

Time yourself converting 10 random decimal numbers (0–255) to binary; repeat daily until you're under 20 seconds each.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 7–8
- **Related lecture(s):** IPv4 Addressing (Parts 1–2)
- **Related lab(s):** Configuring IPv4 Addresses (Day 8)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

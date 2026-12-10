# Lab 09 — Client-side IPv4 troubleshooting ladder

> Companion workbook for [Ipv4 Client Configuration And Reachability](../lessons/CCNA-09-ipv4-client-configuration-and-reachability.md). Read that lesson first.

## Topology

```
    [PC]---[Switch]---[Router]---[Server]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| PC | 192.168.1.50/24 (intentionally wrong mask) | 192.168.1.1 |
| Router Gi0/0 | 192.168.1.1/24 | — |

## Build it

- [ ] Build PC—Switch—Router—Server, with the server reachable through the router.
- [ ] Deliberately misconfigure the PC's subnet mask to something inconsistent with the rest of the /24 (e.g. /25 when the network uses /24).
- [ ] Work the reachability ladder in order: ping 127.0.0.1, ping the PC's own IP, ping the default gateway, ping the server, ping by name if DNS is set up.

## Verify it

- [ ] `ping 127.0.0.1` — expect success regardless of network state (this tests the IP stack itself).
- [ ] `ping <default gateway>` — expect failure or inconsistent results if the mask error has put the PC in the wrong logical subnet from the gateway's perspective.

## Troubleshooting challenge

**Symptom:** Pinging the loopback and the PC's own IP both work, but the gateway fails.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

That pattern isolates the fault to the local link or addressing — in this lab, check the subnet mask against the rest of the /24 before suspecting cabling or the router.

</details>

## Stretch goal

Repeat with the gateway address itself typed incorrectly instead of the mask, and notice how the symptom differs.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 8 and 12; DHCP context on Day 39
- **Related lecture(s):** IPv4 Addressing (Part 2); Life of a Packet; DHCP
- **Related lab(s):** Configuring IPv4 Addresses (Day 8); Life of a Packet (Day 12)
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

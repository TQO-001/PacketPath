# Lab 01 — Identify the network

> Companion workbook for [Understanding How Networks Work](../lessons/CCNA-01-understanding-how-networks-work.md). Read that lesson first.

## Topology

```
    [PC]---[Switch]---[Router]---[Cloud: Internet]
              |
           [Server]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| PC | DHCP | — |
| Server | 192.168.1.100/24 | 192.168.1.1 |
| Router Gi0/0 | 192.168.1.1/24 | — |

## Build it

- [ ] Build the topology above in Packet Tracer with one PC, one switch, one server and one router connected to a cloud icon (or a second router standing in for the internet).
- [ ] Cable PC and Server to the switch with copper straight-through links; cable the switch to the router.
- [ ] Leave every device at factory defaults — this lab is read-only investigation, not configuration.
- [ ] On the PC, open the Desktop > Command Prompt and run `ipconfig /all`.
- [ ] On the Server, check its configured IP, mask and gateway in the Desktop > IP Configuration tab.
- [ ] From the PC, ping the server's IP address.

## Verify it

- [ ] `ipconfig /all` on the PC — expect to see an IPv4 address in 192.168.1.0/24, a subnet mask, and (if DHCP is configured on the router) a default gateway.
- [ ] `ping 192.168.1.100` from the PC — expect 4/4 replies once addressing matches; expect `Request timed out` if the PC and server are on different subnets with no routing.

## Troubleshooting challenge

**Symptom:** The PC can't ping the server even though both show an IP address.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check whether the PC and server masks actually put them in the same /24 — a typo like 192.168.1.100/23 vs /24 is a common, easy-to-miss cause.

</details>

## Stretch goal

Add a second switch and a second PC on a different cable run, then trace the path a frame takes using Packet Tracer's Simulation mode.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 1
- **Related lecture(s):** Network Devices
- **Related lab(s):** Intro to Packet Tracer
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

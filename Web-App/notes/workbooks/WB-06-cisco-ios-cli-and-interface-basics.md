# Lab 06 — Cisco IOS CLI fundamentals

> Companion workbook for [Cisco Ios Cli And Interface Basics](../lessons/CCNA-06-cisco-ios-cli-and-interface-basics.md). Read that lesson first.

## Topology

```
    [PC]---console---[Switch]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Switch VLAN1 (mgmt) | 192.168.1.2/24 | — |
| PC | 192.168.1.10/24 | — |

## Build it

- [ ] Connect a PC to the switch's console port (blue cable in Packet Tracer) and open a terminal session.
- [ ] Move through user EXEC → privileged EXEC → global config → interface config, noting the prompt at each step.
- [ ] Set a hostname and an MOTD banner.
- [ ] Configure VLAN1's interface with the management IP from the table so the switch can later be reached over the network.
- [ ] Save the configuration.

## Verify it

- [ ] `show running-config` — expect to see your hostname, banner and interface VLAN1 configuration listed.
- [ ] `copy running-config startup-config` then reload the device (or check `show startup-config`) — expect your changes to persist.

## Troubleshooting challenge

**Symptom:** You configured the switch, it all looks right in `show running-config`, but after a power cycle your changes are gone.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

You changed the running config but never copied it to the startup config — `copy running-config startup-config` (or `write memory`) is required before any reload or power loss.

</details>

## Stretch goal

Add a second VTY line password and try connecting over Telnet/SSH from the PC instead of the console cable.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 4 and 9
- **Related lecture(s):** Intro to the CLI; Switch Interfaces
- **Related lab(s):** Basic Device Security (Day 4); Configuring Switch Interfaces (Day 9)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

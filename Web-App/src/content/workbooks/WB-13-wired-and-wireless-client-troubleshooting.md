# Lab 13 — Mixed wired/wireless client troubleshooting

> Companion workbook for [Wired And Wireless Client Troubleshooting](../lessons/CCNA-13-wired-and-wireless-client-troubleshooting.md). Read that lesson first.

## Topology

```
    [Wired PC]---[Switch]---[Router]
    [Wireless laptop]---[AP]---[Switch]---[Router]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Wired PC | DHCP | — |
| Wireless laptop | DHCP, SSID+PSK | — |

## Build it

- [ ] Build one wired PC and one wireless laptop, both ultimately reaching the same router.
- [ ] Deliberately set the laptop's configured PSK to not match the AP's actual passphrase.
- [ ] Attempt to connect the laptop and observe the result.
- [ ] Separately, deliberately misconfigure the wired PC's VLAN membership on its switch port so it lands in the wrong subnet.
- [ ] Diagnose each fault independently using the appropriate ladder (wireless auth vs wired addressing).

## Verify it

- [ ] Wireless: association fails or the laptop shows 'authentication problem' — expect this to resolve once the PSK matches exactly on both ends.
- [ ] Wired: `ipconfig` shows an address in the wrong subnet for its intended gateway — expect `ping <gateway>` to fail until the port is reassigned to the correct VLAN.

## Troubleshooting challenge

**Symptom:** The wireless laptop shows full signal bars but still can't get an IP address.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Full signal strength only confirms RF reachability, not successful authentication — check the security parameters (SSID, PSK/EAP method, encryption type) match between client and AP before suspecting DHCP.

</details>

## Stretch goal

Introduce a second fault (wrong DNS server) on top of the first and practise isolating two faults with one ladder each.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 2, 12, 30 and 55–58
- **Related lecture(s):** Connecting Devices; Life of a Packet; TCP & UDP / Wireshark; Wireless topics
- **Related lab(s):** Connecting Devices (Day 2); Life of a Packet (Day 12); Wireshark Demo (Day 30); Wireless LANs (Day 58)
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

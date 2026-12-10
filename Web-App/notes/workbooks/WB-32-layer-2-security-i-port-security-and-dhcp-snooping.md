# Lab 32 — Port security and DHCP snooping

> Companion workbook for [Layer 2 Security I Port Security And Dhcp Snooping](../lessons/CCNA-32-layer-2-security-i-port-security-and-dhcp-snooping.md). Read that lesson first.

## Topology

```
    [Trusted uplink]---[Access SW]---[User PC]
                              |---[Rogue DHCP server attempt]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Access port | port-security, max 2, violation shutdown | — |
| Uplink | ip dhcp snooping trust | — |

## Build it

- [ ] Enable DHCP snooping globally and trust only the uplink port.
- [ ] Configure an access port with port security, a maximum of 2 MAC addresses, and violation mode set to shutdown.
- [ ] Connect a legitimate PC and confirm it works normally.
- [ ] Simulate a second device plugged into the same port claiming to be a DHCP server (untrusted) and observe DHCP snooping drop its offers.
- [ ] Exceed the MAC address limit on the port and observe the violation action.

## Verify it

- [ ] `show port-security interface <port>` — expect the violation counter to increment and the port to go err-disabled once the MAC limit is exceeded.
- [ ] `show ip dhcp snooping binding` — expect only legitimate, snooped bindings from the trusted side, with offers from the untrusted rogue server dropped and logged.

## Troubleshooting challenge

**Symptom:** A legitimate second device plugged into the same port can't get an address, and the port is err-disabled.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check the port security MAC maximum — if it's set to 1 and a second legitimate device (or a phone-plus-PC chain) is plugged in, it will trip the same violation as an attack; raise the maximum deliberately for known multi-device ports.

</details>

## Stretch goal

Change the violation mode from shutdown to restrict and compare the difference in port behaviour and logging.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 49–50
- **Related lecture(s):** Port Security; DHCP Snooping
- **Related lab(s):** Port Security (Day 49); DHCP Snooping (Day 50)
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

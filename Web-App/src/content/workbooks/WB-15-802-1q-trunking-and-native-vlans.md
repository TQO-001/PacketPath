# Lab 15 — Build and verify an 802.1Q trunk

> Companion workbook for [802 1Q Trunking And Native Vlans](../lessons/CCNA-15-802-1q-trunking-and-native-vlans.md). Read that lesson first.

## Topology

```
    [SW1]===trunk(VLAN 10,20; native 99)===[SW2]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| SW1 Gi0/1 | trunk, allowed 10,20, native 99 | — |
| SW2 Gi0/1 | trunk, allowed 10,20, native 99 | — |

## Build it

- [ ] On both switches, create VLANs 10, 20 and 99.
- [ ] Configure the link between SW1 and SW2 as a trunk with `switchport mode trunk`.
- [ ] Restrict allowed VLANs to 10 and 20 with `switchport trunk allowed vlan 10,20`.
- [ ] Set VLAN 99 as the native VLAN on both ends with `switchport trunk native vlan 99`.
- [ ] Deliberately set the native VLAN differently on one side, then fix it.

## Verify it

- [ ] `show interfaces trunk` on both switches — expect the same allowed VLAN list and the same native VLAN on each end.
- [ ] Check `show cdp neighbors detail` (if available) or the device log for a native VLAN mismatch warning while the mismatch exists.

## Troubleshooting challenge

**Symptom:** Hosts in VLAN 10 on SW1 can't reach hosts in VLAN 10 on SW2.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check `show interfaces trunk` on both ends: a common cause is VLAN 10 missing from the allowed-VLAN list on one side, or the link not actually in trunk mode on both ends.

</details>

## Stretch goal

Add a third switch and extend the trunk, verifying all three agree on allowed VLANs and native VLAN.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 16–19
- **Related lecture(s):** VLANs (Parts 1–3); DTP & VTP
- **Related lab(s):** VLANs (Parts 1–2); DTP/VTP (Day 19)
- **Alignment:** Strong match for VLAN/trunk concepts

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

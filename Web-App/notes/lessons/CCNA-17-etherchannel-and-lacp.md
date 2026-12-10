# CCNA 200-301 v2.0 — Lesson 17: EtherChannel and LACP

> **Lesson 17** · Beginner · Switching and Network Access  
> **Learning approach:** Practical learning, from beginner to exam-ready.

EtherChannel bundles multiple physical links into one logical port-channel. LACP negotiates compatible links and helps prevent accidental, inconsistent bundling.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why EtherChannel is used.
2. Describe LACP and its active/passive modes.
3. Identify the requirements for compatible channel members.
4. Configure a Layer 2 LACP EtherChannel in an isolated lab.
5. Verify a port-channel and troubleshoot common mismatches.

---

## 1. Understanding EtherChannel and LACP

EtherChannel improves aggregate bandwidth and provides link redundancy, subject to platform and traffic-hashing limits. LACP is the standards-based negotiation protocol. Interfaces in a bundle must have compatible settings: speed/duplex, access or trunk mode, allowed VLANs, native VLAN, and Layer 3 settings as applicable. The port-channel is the logical interface; verify it rather than checking only the member links.

![EtherChannel bundle](../diagrams/etherchannel.svg)

*Two physical links form one logical Port-channel1.*

## 2. Let's work through an example

Two switches have two physical links between them. LACP bundles them as `Port-channel 1`. Spanning Tree sees the logical bundle as one link rather than two independent paths. A flow is generally assigned to a member based on a hash, not split packet-by-packet.

## 3. What is EtherChannel?

EtherChannel bundles multiple physical Ethernet links into one logical port-channel. It can increase aggregate bandwidth and provide link redundancy. The switch treats the bundle as one logical link for many Layer 2 and STP purposes.

Traffic is distributed across member links using a hashing algorithm based on selected fields. A single flow normally uses one member at a time; do not assume one TCP flow receives the total bandwidth of every link in the bundle.

## 4. LACP

LACP (Link Aggregation Control Protocol, IEEE 802.1AX; historically 802.3ad) negotiates a port-channel between compatible devices.

- **Active:** Actively sends LACP packets to negotiate.
- **Passive:** Responds to LACP packets but does not initiate.
- Active + active: can form a channel.
- Active + passive: can form a channel.
- Passive + passive: will not initiate negotiation.

Cisco also supports a static `on` mode on some platforms, but LACP is the standards-based negotiation method in this exam objective.

## 5. Compatibility requirements

Member interfaces should have matching speed, duplex, switchport mode, access VLAN or trunk settings, allowed VLANs and native VLAN where relevant. They must connect to the same partner system and be configured consistently. Platform restrictions vary.

![LACP mode compatibility](../diagrams/lacp-modes.svg)

*Which LACP mode pairs form an EtherChannel.*

## 6. Lab configuration — Layer 2 trunk EtherChannel

Configure the member links consistently at both ends. Example:

```text
interface range gigabitEthernet 1/0/23-24
 switchport mode trunk
 channel-group 1 mode active
 no shutdown

interface port-channel 1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
```

Repeat compatible configuration on the peer switch. Some platforms require channel-group creation before applying certain settings; follow the device's command reference and use a simulator compatible with the commands.

## 7. Verification

```text
show etherchannel summary
show interfaces port-channel 1
show lacp neighbor
show interfaces trunk
show spanning-tree
```

In `show etherchannel summary`, look for a Layer 2 port-channel and member ports marked as bundled/in use (commonly `P`). Suspended or individual ports indicate the bundle is not operating as expected.

## 8. Common faults

- LACP modes do not negotiate (passive/passive).
- Different VLAN or trunk settings.
- Different speed/duplex or incompatible media.
- Member links connect to unexpected peers.
- One side has a different channel-group or protocol.
- Port-channel configuration does not match member interface settings.

Do not repeatedly remove and recreate the channel without inspecting its state and logs. Capture the output first.

## 9. Cisco CLI / useful commands

```text
show etherchannel summary
show lacp neighbor
show interfaces port-channel 1
configure terminal
interface range gigabitEthernet 1/0/1-2
channel-group 1 mode active
```
Check device/platform command syntax first.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 10. Practical Lab 17 — EtherChannel and LACP

Now let's put the idea into practice.

In Packet Tracer or supported lab switches, create a two-link LACP bundle. Verify both members are bundled and the logical port-channel is up. Change one member’s trunk allowed list in the simulator and observe how the bundle reacts.

### Extended lab

Build two switches with two physical links between them. Configure LACP active on one side and passive on the other. Create the port-channel, verify the members bundle, then disconnect one member in the lab and observe that the logical channel remains up if another member is active. Restore the link. Test same-VLAN connectivity across the port-channel.

## 11. What can go wrong?

A suspended or individual port may indicate incompatible settings or LACP negotiation problems. Compare both ends, inspect `show etherchannel summary`, confirm member states and make sure the port-channel configuration matches the physical interfaces.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 12. Knowledge check — Lesson 17

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does EtherChannel bundle?

<details><summary>Reveal answer and explanation</summary>

Multiple physical links into one logical port-channel.

</details>

### Question 2

Which LACP mode initiates negotiation?

<details><summary>Reveal answer and explanation</summary>

Active.

</details>

### Question 3

Can active and passive form a channel?

<details><summary>Reveal answer and explanation</summary>

Yes.

</details>

### Question 4

Can passive and passive initiate a channel?

<details><summary>Reveal answer and explanation</summary>

No.

</details>

### Question 5

Name two settings that should match across members.

<details><summary>Reveal answer and explanation</summary>

Examples: speed, duplex, switchport mode, VLAN, allowed VLAN list or native VLAN.

</details>

### Question 6

Which command summarises the channel?

<details><summary>Reveal answer and explanation</summary>

`show etherchannel summary`.

</details>

## 13. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **EtherChannel and LACP**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

A read-only Python script can compare port-channel summaries from two devices and flag member state differences. Keep the first version based on saved text output.

## Recommended video

**Jeremy’s IT Lab — EtherChannel**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=EtherChannel+LACP+CCNA+configuration>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

EtherChannel combines several physical Ethernet links into one logical port-channel. This can increase aggregate capacity and provide redundancy if one member fails.

LACP negotiates the channel. Active initiates negotiation; passive responds. Active-active and active-passive can form a channel, but passive-passive will sit there waiting for someone else to make the first move. Networking's most awkward handshake.

The member links need compatible settings, including speed, duplex and VLAN/trunk configuration. We verify using `show etherchannel summary` and inspect LACP neighbours.

Remember: multiple links do not mean one single traffic flow automatically gets all their bandwidth. Load distribution uses hashing. Next, we'll move from switching to routing tables and how routers choose paths.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 17 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 23
- **Related lecture(s):** EtherChannel
- **Related lab(s):** EtherChannel
- **Alignment:** Strong match

Jeremy’s EtherChannel lab directly complements PacketPath WB-17. Pay particular attention to LACP negotiation, matching interface settings and verification of the port-channel.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

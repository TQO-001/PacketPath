# CCNA 200-301 v2.0 — Lesson 15: 802.1Q Trunking and Native VLANs

> **Lesson 15** · Beginner · Switching and Network Access  
> **Learning approach:** Practical learning, from beginner to exam-ready.

A trunk carries traffic for multiple VLANs between network devices. Understand tagging and verify that both ends agree.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why 802.1Q Trunking and Native VLANs matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding 802.1Q Trunking and Native VLANs

IEEE 802.1Q adds a VLAN tag to Ethernet frames so multiple VLANs can share one link. Trunks are common between switches and between switches and routers or firewalls. The allowed VLAN list controls which VLANs can cross the trunk. The native VLAN is sent untagged on a traditional 802.1Q trunk; native VLAN mismatch can cause confusing connectivity and security issues. Avoid dynamic trunk negotiation in production designs where explicit configuration is expected.

![802.1Q trunk](../diagrams/vlan-trunk.svg)

*A trunk carries VLAN 10 and 20 between two switches.*

## 2. Let's work through an example

Switch A and Switch B both have VLANs 10 and 20. Their inter-switch link is a trunk carrying both VLANs. A host in VLAN 10 on one switch can communicate with a host in VLAN 10 on the other, while VLAN 20 remains a separate broadcast domain.

## 3. Why trunks are needed

An access port normally carries traffic for one data VLAN. A trunk can carry traffic for multiple VLANs over one physical link, allowing those VLANs to span multiple switches.

```text
PC-A -- access VLAN 10 -- SW1 ===== trunk ===== SW2 -- access VLAN 10 -- PC-B
                                      |
                                VLAN 20 traffic too
```

Without trunks, each VLAN would need separate physical links between switches (or another design). Trunks make multi-VLAN connectivity practical.

## 4. 802.1Q tagging

IEEE 802.1Q inserts a VLAN tag into an Ethernet frame so the receiving switch knows which VLAN the frame belongs to. The tag contains a VLAN ID and priority information. On an 802.1Q trunk, most VLAN traffic is tagged.

The native VLAN is the VLAN whose frames are sent untagged on a typical Cisco 802.1Q trunk. Both ends of a trunk should have a matching native VLAN. Native VLAN mismatches can cause unexpected behaviour and warnings.

![802.1Q tag](../diagrams/dot1q-tag.svg)

*A 4-byte tag is inserted into the Ethernet frame with a 12-bit VLAN ID.*

## 5. Configure a trunk in an isolated lab

Example syntax for a Cisco switch that supports these commands:

```text
configure terminal
interface gigabitEthernet 1/0/24
 description Trunk to SW2
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 switchport trunk native vlan 999
end
```

Ensure VLAN 999 exists on both switches if you use it as a native VLAN. Platform requirements differ; some switch models require an encapsulation command, while many modern Catalyst switches use 802.1Q only.

Configure the matching trunk settings at the other end. Do not use a random native VLAN in a production environment; follow approved design documentation.

## 6. Verify trunk operation

```text
show interfaces trunk
show interfaces gigabitEthernet 1/0/24 switchport
show vlan brief
show spanning-tree vlan 10
```

Check operational mode, native VLAN, allowed VLANs and whether the VLANs are active and forwarding. A VLAN being allowed on a trunk does not guarantee that it is active or forwarding end-to-end.

## 7. Common trunk faults

- One side is access while the other is trunk.
- Allowed VLAN list omits the required VLAN.
- Native VLAN mismatch.
- VLAN does not exist or is not active.
- Physical link is down or has errors.
- STP is not forwarding for that VLAN.

Troubleshoot one layer at a time: physical state, trunk operation, VLAN existence/allow-list, STP state, then endpoint addressing and routing.

## 8. Cisco CLI / useful commands

```text
show interfaces trunk
show interfaces gigabitEthernet 1/0/24 switchport
configure terminal
interface gigabitEthernet 1/0/24
switchport mode trunk
switchport trunk allowed vlan 10,20
switchport trunk native vlan 99
```
Platform support and syntax vary; use lab switches.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 9. Practical Lab 15 — 802.1Q Trunking and Native VLANs

Now let's put the idea into practice.

Connect two switches in Packet Tracer. Create VLANs 10 and 20 on both, configure a trunk, allow both VLANs, and verify that same-VLAN hosts communicate across the link. Then deliberately mismatch the allowed list in the simulator and diagnose the failure.

### Extended lab

1. Create VLANs 10 and 20 on two lab switches.
2. Connect the switches with one link.
3. Configure the link as an 802.1Q trunk on both ends.
4. Allow VLANs 10 and 20.
5. Connect one PC in VLAN 10 to each switch.
6. Verify the trunk and test same-VLAN connectivity.
7. Repeat for VLAN 20.
8. In a controlled exercise only, introduce a native VLAN or allowed-list mismatch and observe the verification output. Restore the correct configuration afterwards.
9. Use CDP and LLDP output to compare actual neighbours with your diagram.

## 10. What can go wrong?

If VLANs exist but do not pass between switches, inspect trunk mode, allowed VLAN list, native VLAN, physical status and VLAN existence on both sides. Do not assume every VLAN is allowed by default.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 11. Knowledge check — Lesson 15

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Why use a trunk?

<details><summary>Reveal answer and explanation</summary>

To carry multiple VLANs over one link between network devices.

</details>

### Question 2

What does 802.1Q add to most trunked Ethernet frames?

<details><summary>Reveal answer and explanation</summary>

A VLAN tag identifying the VLAN (and priority information).

</details>

### Question 3

What is the native VLAN?

<details><summary>Reveal answer and explanation</summary>

The VLAN whose frames are sent untagged on a typical 802.1Q trunk.

</details>

### Question 4

What command shows trunk status?

<details><summary>Reveal answer and explanation</summary>

`show interfaces trunk`.

</details>

### Question 5

Name two causes of a VLAN failing across a trunk.

<details><summary>Reveal answer and explanation</summary>

VLAN not allowed, native VLAN mismatch, VLAN absent/inactive, or STP not forwarding.

</details>

## 12. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **802.1Q Trunking and Native VLANs**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

A Python documentation script could compare two captured `show interfaces trunk` outputs and report mismatched native/allowed VLAN settings. Start with static text files, not live connections.

## Recommended video

**Jeremy’s IT Lab — VLANs / Trunking**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=802.1Q+trunk+native+VLAN+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

Last lesson, we put endpoints into VLANs. But how do we carry several VLANs between two switches over one cable? We use a trunk.

An 802.1Q trunk tags Ethernet frames with a VLAN ID so the receiving switch knows which VLAN they belong to. The native VLAN is the exception: its traffic is normally sent untagged on a Cisco trunk, so both ends need matching native VLAN settings.

We verify with `show interfaces trunk`, then check that the VLAN exists, is allowed and is forwarding.

For topology discovery, CDP shows Cisco neighbours, while LLDP is the open-standard alternative. Both can help compare the live network against documentation.

A trunk being physically up does not mean every VLAN is working. Check the allowed list, native VLAN, VLAN database and spanning-tree state. Next, we'll make those VLANs communicate using Layer 3 routing.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 15 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 16–19
- **Related lecture(s):** VLANs (Parts 1–3); DTP & VTP
- **Related lab(s):** VLANs (Parts 1–2); DTP/VTP (Day 19)
- **Alignment:** Strong match for VLAN/trunk concepts

Jeremy’s VLAN and DTP/VTP material supports trunking. Use PacketPath WB-15 to practise the v2.0 focus on 802.1Q, native VLAN and allowed VLANs. Treat DTP/VTP as supplementary rather than the main v2.0 objective.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

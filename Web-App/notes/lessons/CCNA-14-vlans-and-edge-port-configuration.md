# CCNA 200-301 v2.0 — Lesson 14: VLANs and Edge-Port Configuration

> **Lesson 14** · Beginner · Switching and Network Access  
> **Learning approach:** Practical learning, from beginner to exam-ready.

A VLAN creates a separate Layer 2 broadcast domain. Edge-port configuration places a connected endpoint into the intended network and supports the endpoint’s needs.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain what a VLAN is and why it creates a separate Layer 2 broadcast domain.
2. Create, name, verify and remove VLANs in a lab.
3. Configure an access port and assign it to a VLAN.
4. Recognise endpoint needs such as desktops, printers, phones, APs, IoT and virtual hosts.
5. Understand PoE and switch virtual interfaces at an introductory level.

---

## 1. Understanding VLANs and Edge-Port Configuration

Access ports normally carry one data VLAN. Voice VLANs allow a phone and a downstream PC to share a physical switchport while separating their traffic logically. PoE supplies power to supported APs, phones and IoT endpoints over Ethernet. Edge endpoints include desktops, printers, phones, standalone/controller-based APs, virtualised hosts and network appliances. Port settings must match the endpoint and design. A VLAN does not automatically create routing between networks; Layer 3 routing is still required.

![VLANs split a switch](../diagrams/vlan-segments.svg)

*Ports in VLAN 10 and VLAN 20 on one switch form separate broadcast domains.*

## 2. Let's work through an example

A phone connected to a switch may tag voice traffic while the attached PC sends untagged data. The switchport can place the untagged traffic in a data VLAN and voice traffic in a voice VLAN.

## 3. What is a VLAN?

A Virtual LAN (VLAN) divides a switched Layer 2 network into separate logical broadcast domains. Devices in different VLANs do not communicate directly at Layer 2. Communication between VLANs requires a Layer 3 function such as a router or Layer 3 switch, subject to routing and security policy.

A VLAN is not simply a label on a diagram. It affects which ports receive broadcasts and which Layer 2 frames can reach each other.

Example:

```text
VLAN 10 — Engineering: PC-A, PC-B
VLAN 20 — Servers:     Server-A
VLAN 30 — Printers:    Printer-A
```

Even if all devices plug into the same physical switch, they can be in different VLANs.

## 4. VLAN IDs and the default VLAN

Ethernet VLAN tagging commonly uses IEEE 802.1Q. VLAN IDs are 12 bits; normal VLAN IDs are commonly 1–1005 on Cisco platforms, with extended VLAN IDs 1006–4094 (platform and configuration details can vary). VLAN 1 is the default VLAN on many Cisco switches. Best practice is not to treat VLAN 1 as a universal user or management VLAN.

## 5. Configure VLANs and access ports in a lab

These commands are for Packet Tracer, CML, or an isolated switch you are authorised to configure. Do not paste configuration into production equipment.

```text
enable
configure terminal
vlan 10
 name ENGINEERING
vlan 20
 name SERVERS
interface gigabitEthernet 1/0/1
 description Engineering workstation
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
end
show vlan brief
show interfaces switchport
show running-config interface gigabitEthernet 1/0/1
```

The exact interface names depend on the switch model. PortFast is intended for an edge port connected to an endpoint, not a switch-to-switch link. BPDU Guard is often paired with PortFast and is covered in the STP lesson.

## 6. Access ports and endpoint types

An access port carries traffic for one data VLAN (with special handling possible for voice VLANs). Common endpoints include:

- Desktop or engineering workstation.
- Printer.
- IoT appliance or building/industrial endpoint.
- Network appliance.
- Wireless access point.
- Virtualisation host.
- IP phone, sometimes with a data VLAN and a voice VLAN.

Do not assume every endpoint should be placed in the same VLAN. Follow the documented network design and security requirements.

![Voice VLAN port](../diagrams/voice-vlan.svg)

*Phone tags voice VLAN 20; PC behind it is untagged in data VLAN 10.*

## 7. Voice VLAN concept

An IP phone can connect to a switch port and provide a pass-through connection for a PC. The switch port can be configured with a data VLAN and a voice VLAN. The phone tags its voice traffic while the PC's traffic is handled in the data VLAN, depending on the phone and switch configuration.

Example lab configuration:

```text
interface gigabitEthernet 1/0/10
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 30
```

This is a conceptual example. Validate platform syntax and phone requirements before use.

## 8. Power over Ethernet (PoE)

PoE delivers electrical power over Ethernet cabling to supported devices, such as IP phones, wireless access points and cameras. Verify the switch supports the required PoE standard and power budget. A device can fail to start if the switch has insufficient available power, even if its data connection is otherwise correct.

Useful commands on supported switches:

```text
show power inline
show power inline gigabitEthernet 1/0/10
show interfaces status
```

## 9. Switch Virtual Interface (SVI) preview

An SVI is a logical Layer 3 interface associated with a VLAN, often used as the default gateway for that VLAN on a Layer 3 switch. An SVI is not the same as a physical switch port. We will configure inter-VLAN routing with SVIs in Lesson 08.

```text
interface vlan 10
 ip address 192.0.2.1 255.255.255.0
 no shutdown
```

The SVI's line protocol generally requires the VLAN to exist and at least one eligible Layer 2 port in that VLAN to be operational, depending on platform behaviour.

## 10. Verification commands

```text
show vlan brief
show interfaces status
show interfaces switchport
show mac address-table vlan 10
show power inline
```

If an endpoint cannot connect, check the physical link, port status, access VLAN, endpoint IP configuration, correct gateway and whether inter-VLAN routing is required.

## 11. Cisco CLI / useful commands

```text
show vlan brief
show interfaces switchport
show power inline
configure terminal
interface gigabitEthernet 1/0/10
switchport mode access
switchport access vlan 10
switchport voice vlan 20
spanning-tree portfast
```
Use only in a lab; verify platform syntax.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 12. Practical Lab 14 — VLANs and Edge-Port Configuration

Now let's put the idea into practice.

Create VLAN 10 Users and VLAN 20 Voice in Packet Tracer. Configure one PC access port and one phone-plus-PC port. Verify VLAN assignment and endpoint connectivity. For PoE, inspect status only unless you are in an approved lab.

### Extended lab

Create VLANs 10 and 20. Connect one test PC to an access port in VLAN 10 and another to a port in VLAN 20. Give both test PCs addressing appropriate to their separate subnets. Verify that each port appears in the expected VLAN. Observe that they do not communicate directly at Layer 2. Do not introduce a router yet; that is the point of the exercise.

## 13. What can go wrong?

Wrong VLAN causes address/communication symptoms. No power may be PoE budget, cable or endpoint compatibility. A phone can register incorrectly if voice VLAN/DHCP options or routing are wrong. Verify switchport mode and VLAN membership before changing the host IP.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 14. Knowledge check — Lesson 14

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does a VLAN divide?

<details><summary>Reveal answer and explanation</summary>

A switched Layer 2 network into separate broadcast domains.

</details>

### Question 2

Can two different VLANs communicate directly at Layer 2?

<details><summary>Reveal answer and explanation</summary>

No; inter-VLAN communication requires Layer 3 routing.

</details>

### Question 3

Which command verifies VLAN membership?

<details><summary>Reveal answer and explanation</summary>

`show vlan brief`.

</details>

### Question 4

What is an access port normally used for?

<details><summary>Reveal answer and explanation</summary>

Connecting an endpoint to a single data VLAN, with possible voice VLAN support.

</details>

### Question 5

What does PoE provide?

<details><summary>Reveal answer and explanation</summary>

Electrical power over Ethernet to compatible endpoints.

</details>

### Question 6

Is an SVI a physical port?

<details><summary>Reveal answer and explanation</summary>

No, it is a logical Layer 3 interface associated with a VLAN.

</details>

## 15. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **VLANs and Edge-Port Configuration**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can build an endpoint inventory from a CSV: hostname, MAC, switch, port, VLAN, endpoint type and PoE requirement. That is a safe documentation project.

## Recommended video

**Jeremy’s IT Lab — VLANs / Switch Interfaces**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=VLANs+access+ports+voice+VLAN+PoE+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

A VLAN is a way to divide one physical switched network into multiple logical Layer 2 networks. Devices in separate VLANs are in separate broadcast domains, even if they plug into the same switch.

An access port is commonly used for an endpoint such as a PC, printer or IoT device. We create the VLAN, assign the port to it, then verify the result with `show vlan brief` and `show interfaces switchport`.

Some ports have additional requirements. IP phones can use a voice VLAN alongside a data VLAN. Wireless access points and cameras may need Power over Ethernet, so we must check the switch's PoE capability and power budget.

The key idea: physical connection does not automatically mean same VLAN or same subnet. Next, we'll connect VLANs across switches using 802.1Q trunks.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 14 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 9 and 16–18; optional Day 46
- **Related lecture(s):** Switch Interfaces; VLANs (Parts 1–3); QoS / Voice VLAN
- **Related lab(s):** Configuring Switch Interfaces (Day 9); VLANs (Parts 1–2); Multilayer Switching (Day 18); Voice VLANs (Day 46, optional supplement)
- **Alignment:** Strong match

Use Days 16–18 for VLAN concepts and Day 9 for switchport configuration. Day 46’s Voice VLAN lab is supplementary; PacketPath emphasizes the v2.0 edge-port attributes and endpoint roles.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

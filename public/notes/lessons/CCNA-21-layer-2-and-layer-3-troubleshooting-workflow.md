# Lesson 21 — Layer 2 and Layer 3 Troubleshooting Workflow

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Switching and Network Access  
> **Exam domain:** Switching and Network Access  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** show commands, show logs, ping, extended ping, traceroute, capture

## Where this fits

This lesson turns isolated commands into a repeatable fault-isolation method. Start with scope, gather evidence, form a hypothesis and verify it.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Layer 2 and Layer 3 Troubleshooting Workflow in plain language.
- Describe the core behaviour: Define the symptom and affected scope: one endpoint, one VLAN, one switch, one site or multiple networks. Check physical state, interface counters, VLAN and trunk state, MAC learning, ARP/neighbor entries, IP interface state, routing table….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Define the symptom and affected scope: one endpoint, one VLAN, one switch, one site or multiple networks. Check physical state, interface counters, VLAN and trunk state, MAC learning, ARP/neighbor entries, IP interface state, routing table and logs. Use ping to test reachability, traceroute to see the path and packet captures to inspect protocol exchanges. Extended ping can vary source interface/address and packet size. A failed ping does not always prove a path is broken; ICMP may be filtered.

## 2. Visualise it

![Layer 2 and Layer 3 Troubleshooting Workflow diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A user in VLAN 10 cannot reach a server, but users in VLAN 20 can. Compare the affected port’s VLAN, trunk allowed list, SVI state, ACLs and route path. Scope helps focus the investigation.

## 4. Cisco CLI / useful commands

```text
show interfaces status
show interfaces counters errors
show vlan brief
show interfaces trunk
show mac address-table dynamic
show ip arp
show ip route
show logging
ping <destination>
traceroute <destination>
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a Packet Tracer topology and deliberately introduce one fault at a time: wrong access VLAN, shutdown interface, missing trunk VLAN or wrong gateway. Record symptom, evidence, hypothesis, fix and verification.

## 6. Troubleshooting

Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can turn saved show outputs into an incident summary with interface errors, VLANs, neighbours and routes. Keep the exercise offline and read-only.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Layer 2 and Layer 3 Troubleshooting Workflow?**

<details><summary>Reveal answer</summary>

Troubleshoot basic Layer 2/Layer 3 operations using show commands, logs, ping, traceroute and packet-capture evidence.

</details>

**2. Which commands or configuration evidence help you verify Layer 2 and Layer 3 Troubleshooting Workflow?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces status
show interfaces counters errors
show vlan brief
show interfaces trunk
show mac address-table dynamic
show ip arp
show ip route
show logging
ping <destination>
traceroute <destination>
```

</details>

**3. A fault occurs while working with Layer 2 and Layer 3 Troubleshooting Workflow. What should you investigate first?**

<details><summary>Reveal answer</summary>

Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Network Troubleshooting / Mega Lab**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+network+troubleshooting+show+ping+traceroute+Wireshark>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Layer 2 and Layer 3 Troubleshooting Workflow**.

This lesson turns isolated commands into a repeatable fault-isolation method. Start with scope, gather evidence, form a hypothesis and verify it.

The core idea is this: Define the symptom and affected scope: one endpoint, one VLAN, one switch, one site or multiple networks. Check physical state, interface counters, VLAN and trunk state, MAC learning, ARP/neighbor entries, IP interface state, routing table and logs. Use ping to test reachability, traceroute to see the path and packet captures to inspect protocol exchanges. Extended ping can vary source interface/address and packet size. A failed ping does not always prove a path is broken; ICMP may be filtered.

[DEMO — show the diagram and worked example]

Let's make that practical. A user in VLAN 10 cannot reach a server, but users in VLAN 20 can. Compare the affected port’s VLAN, trunk allowed list, SVI state, ACLs and route path. Scope helps focus the investigation.

For the lab, I'll follow this exercise: Use a Packet Tracer topology and deliberately introduce one fault at a time: wrong access VLAN, shutdown interface, missing trunk VLAN or wrong gateway. Record symptom, evidence, hypothesis, fix and verification. If something fails, I'll gather evidence before making changes: Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Troubleshoot basic Layer 2/Layer 3 operations using show commands, logs, ping, traceroute and packet-capture evidence. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

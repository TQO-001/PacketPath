# CCNA 200-301 v2.0 — Lesson 21: Layer 2 and Layer 3 Troubleshooting Workflow

> **Lesson 21** · Beginner · Switching and Network Access  
> **Learning approach:** Practical learning, from beginner to exam-ready.

This lesson turns isolated commands into a repeatable fault-isolation method. Start with scope, gather evidence, form a hypothesis and verify it.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Layer 2 and Layer 3 Troubleshooting Workflow matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Layer 2 and Layer 3 Troubleshooting Workflow

Define the symptom and affected scope: one endpoint, one VLAN, one switch, one site or multiple networks. Check physical state, interface counters, VLAN and trunk state, MAC learning, ARP/neighbor entries, IP interface state, routing table and logs. Use ping to test reachability, traceroute to see the path and packet captures to inspect protocol exchanges. Extended ping can vary source interface/address and packet size. A failed ping does not always prove a path is broken; ICMP may be filtered.

![Troubleshooting workflow](../diagrams/l2l3-workflow.svg)

*Define, scope, gather, hypothesise, test, verify.*

## 2. Let's work through an example

A user in VLAN 10 cannot reach a server, but users in VLAN 20 can. Compare the affected port’s VLAN, trunk allowed list, SVI state, ACLs and route path. Scope helps focus the investigation.

![Client troubleshooting ladder](../diagrams/troubleshoot-ladder.svg)

*Link, IP, gateway, DNS, application.*

## 3. Integrated lab E — Operations and troubleshooting

Given a fault report, work through a repeatable evidence-first process:

1. Define impact and scope. Is it one host, one VLAN, one switch, one site or one service?
2. Check physical link and interface counters.
3. Check VLAN, trunk and STP state.
4. Check IP address, mask/prefix, gateway and DNS.
5. Test local gateway, remote IP and name resolution separately.
6. Inspect route tables and next hops.
7. Review logs and packet captures where approved.
8. Record the evidence, hypothesis, test, result and resolution.

Useful commands include:

```text
show interfaces
show interfaces status
show logging
show vlan brief
show interfaces trunk
show spanning-tree
show ip interface brief
show ip route
ping <approved-target>
traceroute <approved-target>
```

For a client, use the Windows/macOS/Linux commands from Lesson 18.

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 21 — Layer 2 and Layer 3 Troubleshooting Workflow

Now let's put the idea into practice.

Use a Packet Tracer topology and deliberately introduce one fault at a time: wrong access VLAN, shutdown interface, missing trunk VLAN or wrong gateway. Record symptom, evidence, hypothesis, fix and verification.

## 6. What can go wrong?

Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 21

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

A host in one VLAN cannot reach another VLAN. Name four items to verify.

<details><summary>Reveal answer and explanation</summary>

Host IP/mask, VLAN assignment, default gateway, SVI state/routing, ACL/policy and return path.

</details>

### Question 2

A trunk is up but VLAN 20 does not pass. Name three possible causes.

<details><summary>Reveal answer and explanation</summary>

VLAN missing/inactive, not allowed on trunk, native VLAN mismatch, STP not forwarding.

</details>

### Question 3

A client can ping a public IP but cannot open a site by name. Which service should you investigate?

<details><summary>Reveal answer and explanation</summary>

DNS.

</details>

### Question 4

What is the main purpose of Layer 2 and Layer 3 Troubleshooting Workflow?

<details><summary>Reveal answer and explanation</summary>

Troubleshoot basic Layer 2/Layer 3 operations using show commands, logs, ping, traceroute and packet-capture evidence.

</details>

### Question 5

Which commands or configuration evidence help you verify Layer 2 and Layer 3 Troubleshooting Workflow?

<details><summary>Reveal answer and explanation</summary>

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

### Question 6

A fault occurs while working with Layer 2 and Layer 3 Troubleshooting Workflow. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Layer 2 and Layer 3 Troubleshooting Workflow**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can turn saved show outputs into an incident summary with interface errors, VLANs, neighbours and routes. Keep the exercise offline and read-only.

## Recommended video

**Jeremy’s IT Lab — Network Troubleshooting / Mega Lab**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+network+troubleshooting+show+ping+traceroute+Wireshark>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 21 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 2, 6, 9, 11–12 and 20–23
- **Related lecture(s):** Interface, switching, routing and packet-flow troubleshooting topics
- **Related lab(s):** Troubleshooting Static Routes (Day 11); Life of a Packet (Day 12); STP / Rapid STP / EtherChannel labs (Days 20–23)
- **Alignment:** Partial match

Jeremy has useful fault-finding labs, but the published outline does not show one integrated L2/L3 troubleshooting-workflow lab. Use PacketPath WB-21 as the primary workflow, including logs, ping, extended ping, traceroute and packet-capture interpretation.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

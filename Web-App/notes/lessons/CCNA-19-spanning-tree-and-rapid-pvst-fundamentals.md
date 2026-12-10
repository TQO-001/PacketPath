# CCNA 200-301 v2.0 — Lesson 19: Spanning Tree and Rapid PVST+ Fundamentals

> **Lesson 19** · Beginner · Switching and Network Access  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Redundant Layer 2 links can create loops. Spanning Tree keeps redundancy while preventing a forwarding loop.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Spanning Tree and Rapid PVST+ Fundamentals matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Spanning Tree and Rapid PVST+ Fundamentals

A Layer 2 loop can cause broadcast storms, duplicate frames and MAC table instability. Spanning Tree elects a root bridge using the lowest bridge ID (priority plus MAC address). Each non-root switch selects a root port toward the root. Each segment has a designated port that forwards toward that segment; redundant paths can be placed into a non-forwarding/discarding role. Rapid PVST+ runs a spanning-tree instance per VLAN with faster convergence behaviour than classic STP. Know root bridge, root port, designated port and alternate port roles.

![Spanning tree port roles](../diagrams/stp-roles.svg)

*Three switches in a triangle: root bridge, root ports, designated ports and one blocked alternate port.*

## 2. Let's work through an example

In a triangle of three switches, STP elects one root bridge and selects the best forwarding paths. One redundant link is not used for normal data forwarding, but it remains available if the active path fails.

## 3. Why Layer 2 loops are a problem

Ethernet frames do not have a Layer 2 TTL like IP packets. If redundant switch links create a loop, broadcasts and unknown unicasts can circulate repeatedly. This can cause broadcast storms, duplicate frames and MAC table instability.

We want physical redundancy, but we do not want every redundant path forwarding at the same time. Spanning Tree Protocol provides a loop-free logical topology by placing certain redundant ports into a non-forwarding role/state.

## 4. Rapid PVST+

Rapid PVST+ is Cisco's per-VLAN implementation of rapid spanning tree. Each VLAN has its own spanning-tree instance and can have a different root bridge and forwarding topology.

The root bridge is elected using the lowest Bridge ID. The Bridge ID includes a priority/system ID extension and a MAC address. If priorities tie, the lower MAC address wins. A lower configured priority is preferred.

![stpfabric](../diagrams/stpfabric.svg)

**

## 5. Important port roles

- **Root bridge:** The reference switch for that VLAN's spanning-tree topology.
- **Root port:** On each non-root switch, the port with the best path toward the root bridge.
- **Designated port:** The forwarding port selected for a network segment.
- **Alternate port:** A backup path toward the root; it is not forwarding user traffic while alternate.

Rapid STP uses states commonly described as discarding, learning and forwarding. Discarding combines older STP blocking/listening behaviour.

## 6. Root bridge selection and verification

In a lab, you can influence the root bridge using:

```text
spanning-tree vlan 10 root primary
spanning-tree vlan 10 root secondary
```

Or explicitly set a priority (must be an allowed value for the platform):

```text
spanning-tree vlan 10 priority 4096
```

Verification:

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree root
show spanning-tree interface gigabitEthernet 1/0/1 detail
```

## 7. Troubleshooting

Check the root bridge, port roles, port states, VLAN, path cost and received BPDUs. If a port is blocking/discarding, that may be correct protection rather than a fault. Avoid removing redundant links or disabling STP just to make a port forward.

## 8. Cisco CLI / useful commands

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 9. Practical Lab 19 — Spanning Tree and Rapid PVST+ Fundamentals

Now let's put the idea into practice.

Build a triangle of three switches in Packet Tracer. Observe the root bridge and port roles. Change bridge priority in the lab and observe root election changes.

### Extended lab

Build three switches in a triangle with redundant links. Create VLAN 10 on all switches. Observe the STP root and which link is not forwarding. Change the root priority on a lab switch and observe the topology change. Connect a lab switch to a PortFast/BPDU Guard edge port and observe the protective response. Restore the lab configuration.

## 10. What can go wrong?

Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 11. Knowledge check — Lesson 19

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What problem does STP prevent?

<details><summary>Reveal answer and explanation</summary>

Layer 2 loops and their effects.

</details>

### Question 2

How is the root bridge elected?

<details><summary>Reveal answer and explanation</summary>

Lowest Bridge ID; priority first, then MAC address if needed.

</details>

### Question 3

What is a root port?

<details><summary>Reveal answer and explanation</summary>

The best path from a non-root switch toward the root bridge.

</details>

### Question 4

What is the main purpose of Spanning Tree and Rapid PVST+ Fundamentals?

<details><summary>Reveal answer and explanation</summary>

Explain why STP exists and identify root bridge, root port and designated/alternate port roles in Rapid PVST+.

</details>

### Question 5

Which commands or configuration evidence help you verify Spanning Tree and Rapid PVST+ Fundamentals?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
```

</details>

### Question 6

A fault occurs while working with Spanning Tree and Rapid PVST+ Fundamentals. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

</details>

## 12. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Spanning Tree and Rapid PVST+ Fundamentals**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can compare saved `show spanning-tree` snapshots and alert when the root bridge changes unexpectedly. No automated topology change is needed.

## Recommended video

**Jeremy’s IT Lab — Spanning Tree Protocol / Rapid STP**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Rapid+PVST+spanning+tree+root+bridge+ports+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

Redundant switch links are useful, but connecting switches in a loop can create a Layer 2 disaster. Ethernet frames can circle indefinitely, broadcasts can multiply, and the MAC table can become unstable.

Spanning Tree prevents this by building a loop-free logical topology. Rapid PVST+ runs a spanning-tree instance per VLAN. Switches elect a root bridge, then select root, designated and alternate port roles.

PortFast is for edge ports connected to endpoints. BPDU Guard protects those ports if a BPDU appears. Root Guard and Loop Guard protect other parts of the topology in different ways.

Use `show spanning-tree` to see the root, roles and states. A port that is not forwarding may be doing exactly what it was designed to do. Don't disable STP to fix a topology you haven't understood. Next: EtherChannel and LACP.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 19 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 20–22
- **Related lecture(s):** Spanning Tree (Parts 1–2); Rapid STP
- **Related lab(s):** Analyzing STP (Day 20); Configuring STP (Day 21); Rapid STP (Day 22)
- **Alignment:** Strong match

Complete the analysis lab before the configuration labs. PacketPath WB-19 reinforces root bridge election, root-port and designated/alternate-port identification under Rapid PVST+.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

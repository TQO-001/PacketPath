# CCNA 200-301 v2.0 — Lesson 8: Hypervisors, Virtual Machines and Containers

> **Lesson 08** · Beginner · Network Infrastructure  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Virtualised systems create network interfaces and switches in software. Their traffic still needs the same Layer 2 and Layer 3 reasoning as physical hosts.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Hypervisors, Virtual Machines and Containers matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Hypervisors, Virtual Machines and Containers

A hypervisor allocates physical compute resources to virtual machines. Each VM may have one or more virtual network adapters attached to a virtual switch or bridge. A virtual switch forwards frames between VMs and physical uplinks. Containers share the host operating-system kernel but have isolated processes and network namespaces; container networking may use bridges, overlays, NAT or host networking. The key CCNA skill is recognising that a VM or container is still a network endpoint, even if it has no visible physical cable.

![Virtualisation stacks](../diagrams/hypervisor-stack.svg)

*A hypervisor hosts virtual machines each with an OS; containers share the host kernel.*

## 2. Let's work through an example

A virtualised server host may run several VMs connected through a virtual switch. The host’s physical NIC uplinks to an access or trunk port, depending on the design and VLAN needs. A misconfigured VLAN on the physical uplink can affect multiple VMs at once.

![Virtual switch](../diagrams/virtual-switch.svg)

*VM virtual NICs connect to a virtual switch which uplinks through the host's physical NIC.*

## 3. Hypervisors, virtual machines and containers

A hypervisor provides an environment to create and run virtual machines (VMs). A VM has virtual CPU, memory, storage and network interfaces and runs its own guest operating system. Type 1 hypervisors run directly on hardware; Type 2 hypervisors run on a host operating system.

Containers package applications and dependencies while sharing the host operating-system kernel. They are generally lighter than full VMs, but they are not identical to VMs and do not provide the same separate guest-kernel model.

Networking implications include virtual switches, port groups, VLAN tagging, virtual NICs, NAT/bridged modes and host firewall policies. A VM may have an IP configuration problem even when the physical host is connected.

## 4. Cisco CLI / useful commands

```text
show interfaces status
show vlan brief
show interfaces trunk
show mac address-table dynamic
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 08 — Hypervisors, Virtual Machines and Containers

Now let's put the idea into practice.

Draw a physical host, hypervisor, two VMs, a virtual switch and one physical uplink. Label which parts are virtual and which are physical. Inspect a local VM network setting if available; do not change a workplace hypervisor.

## 6. What can go wrong?

A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 8

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is a hypervisor?

<details><summary>Reveal answer and explanation</summary>

Software/firmware that creates and manages virtual machines.

</details>

### Question 2

How does a container differ from a full VM?

<details><summary>Reveal answer and explanation</summary>

A container shares the host kernel; a VM runs a guest OS with virtualised hardware.

</details>

### Question 3

What is the main purpose of Hypervisors, Virtual Machines and Containers?

<details><summary>Reveal answer and explanation</summary>

Explain the difference between a hypervisor, VM, virtual switch and container, and trace a VM’s traffic to a physical uplink.

</details>

### Question 4

Which commands or configuration evidence help you verify Hypervisors, Virtual Machines and Containers?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show interfaces status
show vlan brief
show interfaces trunk
show mac address-table dynamic
```

</details>

### Question 5

A fault occurs while working with Hypervisors, Virtual Machines and Containers. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Hypervisors, Virtual Machines and Containers**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can query the local host’s interfaces with standard OS tools; later, use a read-only inventory script to compare physical and virtual adapters.

## Recommended video

**Jeremy’s IT Lab — Network Devices / Virtual networking supplemental**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Hypervisors+virtual+machines+containers+explained>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Hypervisors, Virtual Machines and Containers**.

Virtualised systems create network interfaces and switches in software. Their traffic still needs the same Layer 2 and Layer 3 reasoning as physical hosts.

The core idea is this: A hypervisor allocates physical compute resources to virtual machines. Each VM may have one or more virtual network adapters attached to a virtual switch or bridge. A virtual switch forwards frames between VMs and physical uplinks. Containers share the host operating-system kernel but have isolated processes and network namespaces; container networking may use bridges, overlays, NAT or host networking. The key CCNA skill is recognising that a VM or container is still a network endpoint, even if it has no visible physical cable.

[DEMO — show the diagram and worked example]

Let's make that practical. A virtualised server host may run several VMs connected through a virtual switch. The host’s physical NIC uplinks to an access or trunk port, depending on the design and VLAN needs. A misconfigured VLAN on the physical uplink can affect multiple VMs at once.

For the lab, I'll follow this exercise: Draw a physical host, hypervisor, two VMs, a virtual switch and one physical uplink. Label which parts are virtual and which are physical. Inspect a local VM network setting if available; do not change a workplace hypervisor. If something fails, I'll gather evidence before making changes: A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain the difference between a hypervisor, VM, virtual switch and container, and trace a VM’s traffic to a physical uplink. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 08 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 54
- **Related lecture(s):** Virtualization & Cloud; Containers; VRF
- **Related lab(s):** Oracle VirtualBox
- **Alignment:** Strong match for VM basics; partial for containers

Use the VirtualBox lab to see a VM environment. PacketPath’s lesson and workbook focus on the v2.0 objective: hypervisors, VMs and containers. Do not spend excessive time on VRF unless studying it for broader knowledge.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

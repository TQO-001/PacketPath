# Lesson 08 — Hypervisors, Virtual Machines and Containers

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** hypervisor, VM, virtual switch, container

## Where this fits

Virtualised systems create network interfaces and switches in software. Their traffic still needs the same Layer 2 and Layer 3 reasoning as physical hosts.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Hypervisors, Virtual Machines and Containers in plain language.
- Describe the core behaviour: A hypervisor allocates physical compute resources to virtual machines. Each VM may have one or more virtual network adapters attached to a virtual switch or bridge. A virtual switch forwards frames between VMs and physical uplinks….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

A hypervisor allocates physical compute resources to virtual machines. Each VM may have one or more virtual network adapters attached to a virtual switch or bridge. A virtual switch forwards frames between VMs and physical uplinks. Containers share the host operating-system kernel but have isolated processes and network namespaces; container networking may use bridges, overlays, NAT or host networking. The key CCNA skill is recognising that a VM or container is still a network endpoint, even if it has no visible physical cable.

## 2. Visualise it

![Hypervisors, Virtual Machines and Containers diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A virtualised server host may run several VMs connected through a virtual switch. The host’s physical NIC uplinks to an access or trunk port, depending on the design and VLAN needs. A misconfigured VLAN on the physical uplink can affect multiple VMs at once.

## 4. Cisco CLI / useful commands

```text
show interfaces status
show vlan brief
show interfaces trunk
show mac address-table dynamic
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Draw a physical host, hypervisor, two VMs, a virtual switch and one physical uplink. Label which parts are virtual and which are physical. Inspect a local VM network setting if available; do not change a workplace hypervisor.

## 6. Troubleshooting

A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can query the local host’s interfaces with standard OS tools; later, use a read-only inventory script to compare physical and virtual adapters.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Hypervisors, Virtual Machines and Containers?**

<details><summary>Reveal answer</summary>

Explain the difference between a hypervisor, VM, virtual switch and container, and trace a VM’s traffic to a physical uplink.

</details>

**2. Which commands or configuration evidence help you verify Hypervisors, Virtual Machines and Containers?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces status
show vlan brief
show interfaces trunk
show mac address-table dynamic
```

</details>

**3. A fault occurs while working with Hypervisors, Virtual Machines and Containers. What should you investigate first?**

<details><summary>Reveal answer</summary>

A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Network Devices / Virtual networking supplemental**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Hypervisors+virtual+machines+containers+explained>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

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


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

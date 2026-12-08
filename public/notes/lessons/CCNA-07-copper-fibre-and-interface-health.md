# Lesson 07 — Copper, Fibre and Interface Health

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** copper, fibre, speed, duplex, collisions, errors, signal

## Where this fits

Physical-layer faults often look like network faults. Identify media types and learn to read counters before blaming IP addressing.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Copper, Fibre and Interface Health in plain language.
- Describe the core behaviour: Copper twisted-pair Ethernet uses electrical signalling and has distance limits based on the standard and cable category. Fibre uses light and is selected based on transceiver type, wavelength, distance and fibre type. Check connector….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Copper twisted-pair Ethernet uses electrical signalling and has distance limits based on the standard and cable category. Fibre uses light and is selected based on transceiver type, wavelength, distance and fibre type. Check connector cleanliness, polarity, optic compatibility and signal levels where supported. Speed and duplex settings must be compatible at both ends. Duplex mismatch can create late collisions and errors. Modern full-duplex switched Ethernet should not experience normal collisions. Counters such as CRC, input errors, runts, giants and drops help narrow the fault.

## 2. Visualise it

![Copper, Fibre and Interface Health diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A port is up but users report intermittent performance. `show interfaces` reveals increasing CRC/input errors. This points toward a physical issue such as a damaged cable, bad termination, dirty fibre connector or transceiver mismatch—not automatically a subnetting problem.

## 4. Cisco CLI / useful commands

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a simulator, inspect interface settings and status. With approved physical lab equipment, compare cable/optic labels and inspect interface counters before and after a controlled test. Do not disconnect live OT/production links.

## 6. Troubleshooting

| Evidence | Possible meaning | Next check |
|---|---|---|
| CRC/input errors rising | Signal/cable/duplex issue | Cable, optic, duplex |
| Interface down/down | No physical link | Peer, patching, power |
| Late collisions | Duplex mismatch / legacy issue | Both ends settings |
| Low optical receive power | Fibre path/optic issue | Cleanliness, bends, optic budget |

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can collect and compare interface counter snapshots in an approved lab. Do not automate changes; start with read-only monitoring.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Copper, Fibre and Interface Health?**

<details><summary>Reveal answer</summary>

Diagnose likely cable, optic, speed or duplex issues from interface evidence rather than guessing.

</details>

**2. Which commands or configuration evidence help you verify Copper, Fibre and Interface Health?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

</details>

**3. A fault occurs while working with Copper, Fibre and Interface Health. What should you investigate first?**

<details><summary>Reveal answer</summary>

Evidence Possible meaning Next check --- --- --- CRC/input errors rising Signal/cable/duplex issue Cable, optic, duplex Interface down/down No physical link Peer, patching, power Late collisions Duplex mismatch / legacy issue Both ends settings Low optical receive power Fibre path/optic issue Cleanliness, bends, optic budget.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Interfaces and Cables**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=CCNA+interfaces+and+cables+copper+fiber>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Copper, Fibre and Interface Health**.

Physical-layer faults often look like network faults. Identify media types and learn to read counters before blaming IP addressing.

The core idea is this: Copper twisted-pair Ethernet uses electrical signalling and has distance limits based on the standard and cable category. Fibre uses light and is selected based on transceiver type, wavelength, distance and fibre type. Check connector cleanliness, polarity, optic compatibility and signal levels where supported. Speed and duplex settings must be compatible at both ends. Duplex mismatch can create late collisions and errors. Modern full-duplex switched Ethernet should not experience normal collisions. Counters such as CRC, input errors, runts, giants and drops help narrow the fault.

[DEMO — show the diagram and worked example]

Let's make that practical. A port is up but users report intermittent performance. show interfaces reveals increasing CRC/input errors. This points toward a physical issue such as a damaged cable, bad termination, dirty fibre connector or transceiver mismatch—not automatically a subnetting problem.

For the lab, I'll follow this exercise: In a simulator, inspect interface settings and status. With approved physical lab equipment, compare cable/optic labels and inspect interface counters before and after a controlled test. Do not disconnect live OT/production links. If something fails, I'll gather evidence before making changes: Evidence Possible meaning Next check --- --- --- CRC/input errors rising Signal/cable/duplex issue Cable, optic, duplex Interface down/down No physical link Peer, patching, power Late collisions Duplex mismatch / legacy issue Both ends settings Low optical receive power Fibre path/optic issue Cleanliness, bends, optic budget.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Diagnose likely cable, optic, speed or duplex issues from interface evidence rather than guessing. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

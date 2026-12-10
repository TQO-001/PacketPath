# CCNA 200-301 v2.0 — Lesson 7: Copper, Fibre and Interface Health

> **Lesson 07** · Beginner · Network Infrastructure  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Physical-layer faults often look like network faults. Identify media types and learn to read counters before blaming IP addressing.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Copper, Fibre and Interface Health matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Copper, Fibre and Interface Health

Copper twisted-pair Ethernet uses electrical signalling and has distance limits based on the standard and cable category. Fibre uses light and is selected based on transceiver type, wavelength, distance and fibre type. Check connector cleanliness, polarity, optic compatibility and signal levels where supported. Speed and duplex settings must be compatible at both ends. Duplex mismatch can create late collisions and errors. Modern full-duplex switched Ethernet should not experience normal collisions. Counters such as CRC, input errors, runts, giants and drops help narrow the fault.

![Copper, fibre and interface health](../diagrams/media-health.svg)

*Copper limits, fibre types and error counters.*

## 2. Let's work through an example

A port is up but users report intermittent performance. `show interfaces` reveals increasing CRC/input errors. This points toward a physical issue such as a damaged cable, bad termination, dirty fibre connector or transceiver mismatch—not automatically a subnetting problem.

## 3. Copper and fibre media

| Media | Characteristics | Common considerations |
|---|---|---|
| Twisted-pair copper | Electrical signalling; common RJ-45 Ethernet | Cable category, length, termination, EMI, pinout and pair faults |
| Multimode fibre | Larger core; commonly used for shorter building/data-centre links | Transceiver type, fibre grade, polarity, connector cleanliness and distance |
| Single-mode fibre | Small core; suited to longer distances | Correct wavelength/transceiver, connector cleanliness, loss budget and distance |

The transceiver, cable type, connector and far-end interface must be compatible. Never assume that two fibre connectors fit together electrically or optically just because the plugs fit.

![Ethernet frame fields](../diagrams/ethernet-frame.svg)

*Destination MAC, source MAC, type, payload and FCS.*

## 4. Interface counters and common faults

A link can be physically up but still perform badly. Common symptoms include:

- CRC/input errors: often indicate corrupted frames, cabling, transceiver or physical signal issues.
- Runts/giants: frames outside expected size ranges; investigate encapsulation, errors or device behaviour.
- Collisions/late collisions: usually associated with legacy half-duplex or duplex mismatch scenarios; full-duplex Ethernet should not have collisions.
- Speed/duplex mismatch: can cause poor throughput, errors or intermittent communication.
- Interface down/down: check cable, power, transceiver, remote port and administrative state.
- Interface administratively down: the interface has been disabled in configuration.

Cisco commands:

```text
show interfaces
show interfaces gi1/0/1
show interfaces status
show controllers ethernet-controller
show logging
```

Inspect counters before and after a controlled test. A counter that is already high may be historical; a counter that continues increasing during the issue is more useful evidence.

## 5. Worked troubleshooting example

A workstation reports intermittent connectivity. The switch port is up at 1 Gbps, but its CRC counter increases during use.

A sensible investigation is to record the interface state and counters, inspect the patch lead and wall cabling using approved procedures, check both ends for compatible speed/duplex and transceivers if fibre is involved, and compare counters after a controlled test. Do not immediately clear counters or replace equipment before preserving evidence.

## 6. Cisco CLI / useful commands

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 7. Practical Lab 07 — Copper, Fibre and Interface Health

Now let's put the idea into practice.

In a simulator, inspect interface settings and status. With approved physical lab equipment, compare cable/optic labels and inspect interface counters before and after a controlled test. Do not disconnect live OT/production links.

## 8. What can go wrong?

| Evidence | Possible meaning | Next check |
|---|---|---|
| CRC/input errors rising | Signal/cable/duplex issue | Cable, optic, duplex |
| Interface down/down | No physical link | Peer, patching, power |
| Late collisions | Duplex mismatch / legacy issue | Both ends settings |
| Low optical receive power | Fibre path/optic issue | Cleanliness, bends, optic budget |

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 9. Knowledge check — Lesson 7

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Name two possible causes of CRC errors.

<details><summary>Reveal answer and explanation</summary>

Damaged/poor cabling, bad connectors, faulty transceivers or signal problems.

</details>

### Question 2

What is the main purpose of Copper, Fibre and Interface Health?

<details><summary>Reveal answer and explanation</summary>

Diagnose likely cable, optic, speed or duplex issues from interface evidence rather than guessing.

</details>

### Question 3

Which commands or configuration evidence help you verify Copper, Fibre and Interface Health?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

</details>

### Question 4

A fault occurs while working with Copper, Fibre and Interface Health. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Evidence Possible meaning Next check --- --- --- CRC/input errors rising Signal/cable/duplex issue Cable, optic, duplex Interface down/down No physical link Peer, patching, power Late collisions Duplex mismatch / legacy issue Both ends settings Low optical receive power Fibre path/optic issue Cleanliness, bends, optic budget.

</details>

## 10. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Copper, Fibre and Interface Health**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can collect and compare interface counter snapshots in an approved lab. Do not automate changes; start with read-only monitoring.

## Recommended video

**Jeremy’s IT Lab — Interfaces and Cables**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=CCNA+interfaces+and+cables+copper+fiber>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 07 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 2
- **Related lecture(s):** Interfaces and Cables
- **Related lab(s):** Connecting Devices
- **Alignment:** Strong match

The Day 2 lab is the direct physical-connectivity companion. PacketPath adds interface-health evidence such as speed/duplex and error counters; use WB-07 for that diagnostic practice.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

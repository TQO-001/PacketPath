# Lesson 06 — Cisco IOS CLI and Interface Basics

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** IOS modes, configuration, interfaces, show commands

## Where this fits

Cisco IOS has modes. Learn to move safely between them, inspect the device, and make a small change in an isolated lab.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Cisco IOS CLI and Interface Basics in plain language.
- Describe the core behaviour: User EXEC mode (>) offers limited commands. Privileged EXEC (#) provides operational commands. Global configuration ((config)#) changes device-wide settings. Interface configuration applies settings to one interface. Use show commands to….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

User EXEC mode (`>`) offers limited commands. Privileged EXEC (`#`) provides operational commands. Global configuration (`(config)#`) changes device-wide settings. Interface configuration applies settings to one interface. Use `show` commands to inspect before changing anything, and save a validated configuration deliberately. Interfaces have administrative and operational states: `shutdown` disables an interface; `no shutdown` enables it, but the link still needs a working cable, peer and compatible settings. Interface names vary by platform.

## 2. Visualise it

![Cisco IOS CLI and Interface Basics diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

`show ip interface brief` gives a quick status overview. `administratively down` usually means the interface is shut down. `down/down` commonly points to physical/link issues. `up/down` may indicate a Layer 2 or keepalive/protocol issue, depending on interface type.

## 4. Cisco CLI / useful commands

```text
enable
show version
show inventory
show ip interface brief
show interfaces status
show running-config
configure terminal
hostname LAB-SW1
end
copy running-config startup-config
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use Packet Tracer or an approved lab switch. Set a hostname, inspect interfaces, configure one unused lab port, then verify the result. Before each command, say which mode you are in and what the command will change.

## 6. Troubleshooting

If a command is rejected, check the current mode and interface identifier. If a link remains down after `no shutdown`, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is where your Python CLI work will eventually connect to network devices. For now, learn the command and expected output manually; later compare a captured output with parsed Python data.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Cisco IOS CLI and Interface Basics?**

<details><summary>Reveal answer</summary>

Move confidently between IOS modes, inspect device state, and distinguish administrative from operational interface status.

</details>

**2. Which commands or configuration evidence help you verify Cisco IOS CLI and Interface Basics?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
enable
show version
show inventory
show ip interface brief
show interfaces status
show running-config
configure terminal
hostname LAB-SW1
end
copy running-config startup-config
```

</details>

**3. A fault occurs while working with Cisco IOS CLI and Interface Basics. What should you investigate first?**

<details><summary>Reveal answer</summary>

If a command is rejected, check the current mode and interface identifier. If a link remains down after no shutdown, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Intro to the CLI**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+IOS+CLI+basics+and+interface+commands>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Cisco IOS CLI and Interface Basics**.

Cisco IOS has modes. Learn to move safely between them, inspect the device, and make a small change in an isolated lab.

The core idea is this: User EXEC mode (>) offers limited commands. Privileged EXEC (#) provides operational commands. Global configuration ((config)#) changes device-wide settings. Interface configuration applies settings to one interface. Use show commands to inspect before changing anything, and save a validated configuration deliberately. Interfaces have administrative and operational states: shutdown disables an interface; no shutdown enables it, but the link still needs a working cable, peer and compatible settings. Interface names vary by platform.

[DEMO — show the diagram and worked example]

Let's make that practical. show ip interface brief gives a quick status overview. administratively down usually means the interface is shut down. down/down commonly points to physical/link issues. up/down may indicate a Layer 2 or keepalive/protocol issue, depending on interface type.

For the lab, I'll follow this exercise: Use Packet Tracer or an approved lab switch. Set a hostname, inspect interfaces, configure one unused lab port, then verify the result. Before each command, say which mode you are in and what the command will change. If something fails, I'll gather evidence before making changes: If a command is rejected, check the current mode and interface identifier. If a link remains down after no shutdown, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Move confidently between IOS modes, inspect device state, and distinguish administrative from operational interface status. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

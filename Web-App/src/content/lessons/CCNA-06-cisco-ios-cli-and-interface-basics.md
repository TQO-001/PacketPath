# CCNA 200-301 v2.0 — Lesson 6: Cisco IOS CLI and Interface Basics

> **Lesson 06** · Beginner · Network Infrastructure  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Cisco IOS has modes. Learn to move safely between them, inspect the device, and make a small change in an isolated lab.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Cisco IOS CLI and Interface Basics matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Cisco IOS CLI and Interface Basics

User EXEC mode (`>`) offers limited commands. Privileged EXEC (`#`) provides operational commands. Global configuration (`(config)#`) changes device-wide settings. Interface configuration applies settings to one interface. Use `show` commands to inspect before changing anything, and save a validated configuration deliberately. Interfaces have administrative and operational states: `shutdown` disables an interface; `no shutdown` enables it, but the link still needs a working cable, peer and compatible settings. Interface names vary by platform.

![Cisco IOS CLI modes](../diagrams/cli-modes.svg)

*User EXEC, privileged EXEC, global configuration, interface configuration.*

## 2. Let's work through an example

`show ip interface brief` gives a quick status overview. `administratively down` usually means the interface is shut down. `down/down` commonly points to physical/link issues. `up/down` may indicate a Layer 2 or keepalive/protocol issue, depending on interface type.

![Reading interface status](../diagrams/interface-states.svg)

*Interface status and line protocol combinations and likely meaning.*

## 3. Cisco CLI / useful commands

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 4. Practical Lab 06 — Cisco IOS CLI and Interface Basics

Now let's put the idea into practice.

Use Packet Tracer or an approved lab switch. Set a hostname, inspect interfaces, configure one unused lab port, then verify the result. Before each command, say which mode you are in and what the command will change.

## 5. What can go wrong?

If a command is rejected, check the current mode and interface identifier. If a link remains down after `no shutdown`, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 6. Knowledge check — Lesson 6

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is the main purpose of Cisco IOS CLI and Interface Basics?

<details><summary>Reveal answer and explanation</summary>

Move confidently between IOS modes, inspect device state, and distinguish administrative from operational interface status.

</details>

### Question 2

Which commands or configuration evidence help you verify Cisco IOS CLI and Interface Basics?

<details><summary>Reveal answer and explanation</summary>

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

### Question 3

A fault occurs while working with Cisco IOS CLI and Interface Basics. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If a command is rejected, check the current mode and interface identifier. If a link remains down after no shutdown, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

</details>

## 7. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Cisco IOS CLI and Interface Basics**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

This is where your Python CLI work will eventually connect to network devices. For now, learn the command and expected output manually; later compare a captured output with parsed Python data.

## Recommended video

**Jeremy’s IT Lab — Intro to the CLI**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+IOS+CLI+basics+and+interface+commands>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 06 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 4 and 9
- **Related lecture(s):** Intro to the CLI; Switch Interfaces
- **Related lab(s):** Basic Device Security (Day 4); Configuring Switch Interfaces (Day 9)
- **Alignment:** Strong match

Jeremy’s Day 4 gives CLI-mode and basic device-security practice; Day 9 adds switch-interface configuration. PacketPath WB-06 ties these to modes, interface state and saving configurations.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

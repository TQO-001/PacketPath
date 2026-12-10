# CCNA 200-301 v2.0 — Lesson 37: Syslog: Facilities, Severity and Message Interpretation

> **Lesson 37** · Beginner · AI and Network Operations and Management  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Syslog centralises device events so administrators can detect patterns and investigate incidents across a network.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Syslog: Facilities, Severity and Message Interpretation matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Syslog: Facilities, Severity and Message Interpretation

A syslog message typically includes a timestamp, facility, severity, mnemonic and descriptive text. Severity ranges from 0 (emergency) through 7 (debugging); a lower number indicates a more severe condition. Facility identifies the source category that generated the message. Devices can log locally and forward messages to a central collector. Correct timestamps (for example through NTP) make correlation possible, even though NTP is not a listed v2.0 objective.

![Syslog severity levels](../diagrams/syslog-severity.svg)

*Levels 0 emergencies to 7 debugging.*

## 2. Let's work through an example

A switch logs an interface state change with a device ID, timestamp, severity and interface mnemonic. A central syslog collector groups events from many devices so a link flap across a topology can be investigated.

## 3. Syslog

Syslog centralises log messages from devices and applications. A message commonly contains a timestamp, device/process information, severity and message text. Cisco severity levels run from 0 (most severe) to 7 (debugging):

| Level | Name | General meaning |
|---:|---|---|
| 0 | Emergencies | System unusable |
| 1 | Alerts | Immediate action needed |
| 2 | Critical | Critical condition |
| 3 | Errors | Error condition |
| 4 | Warnings | Warning condition |
| 5 | Notifications | Normal but significant event |
| 6 | Informational | Informational message |
| 7 | Debugging | Debug-level detail |

A lower number is more severe. Facilities identify the source/category used to organise messages. The exact facility name depends on the platform and configuration.

IOS examples:

```text
show logging
logging host 192.0.2.50
logging trap informational
```

Use a test environment and approved logging destination. Avoid enabling verbose debugging on busy production devices without a controlled plan.

## 4. Cisco CLI / useful commands

```text
show logging
show clock
configure terminal
logging host 192.0.2.50
logging trap warnings
service timestamps log datetime msec
```
Example syntax may vary.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 37 — Syslog: Facilities, Severity and Message Interpretation

Now let's put the idea into practice.

Use a prepared sample syslog file. Identify timestamp, device, facility/severity and message content. Sort events chronologically and identify which event might explain a later connectivity symptom.

## 6. What can go wrong?

No logs received: check source interface, routing, collector reachability, UDP 514 policy and device severity threshold. Wrong chronology: check clock/time synchronisation. Excessive debug logging can be noisy and resource intensive.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 37

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Which syslog level is most severe: 0 or 7?

<details><summary>Reveal answer and explanation</summary>

Level 0.

</details>

### Question 2

What is the main purpose of Syslog: Facilities, Severity and Message Interpretation?

<details><summary>Reveal answer and explanation</summary>

Interpret syslog message content, severity and facility, and explain how central logging supports troubleshooting.

</details>

### Question 3

Which commands or configuration evidence help you verify Syslog: Facilities, Severity and Message Interpretation?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show logging
show clock
configure terminal
logging host 192.0.2.50
logging trap warnings
service timestamps log datetime msec
```
Example syntax may vary.

</details>

### Question 4

A fault occurs while working with Syslog: Facilities, Severity and Message Interpretation. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

No logs received: check source interface, routing, collector reachability, UDP 514 policy and device severity threshold. Wrong chronology: check clock/time synchronisation. Excessive debug logging can be noisy and resource intensive.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Syslog: Facilities, Severity and Message Interpretation**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

A Python script can parse a sample log file, count severity, and group events by interface or device. This is a good beginner automation exercise.

## Recommended video

**David Bombal — Python for Network Engineers playlist (log parsing/automation concepts)**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+syslog+severity+levels+facilities+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Syslog: Facilities, Severity and Message Interpretation**.

Syslog centralises device events so administrators can detect patterns and investigate incidents across a network.

The core idea is this: A syslog message typically includes a timestamp, facility, severity, mnemonic and descriptive text. Severity ranges from 0 (emergency) through 7 (debugging); a lower number indicates a more severe condition. Facility identifies the source category that generated the message. Devices can log locally and forward messages to a central collector. Correct timestamps (for example through NTP) make correlation possible, even though NTP is not a listed v2.0 objective.

[DEMO — show the diagram and worked example]

Let's make that practical. A switch logs an interface state change with a device ID, timestamp, severity and interface mnemonic. A central syslog collector groups events from many devices so a link flap across a topology can be investigated.

For the lab, I'll follow this exercise: Use a prepared sample syslog file. Identify timestamp, device, facility/severity and message content. Sort events chronologically and identify which event might explain a later connectivity symptom. If something fails, I'll gather evidence before making changes: No logs received: check source interface, routing, collector reachability, UDP 514 policy and device severity threshold. Wrong chronology: check clock/time synchronisation. Excessive debug logging can be noisy and resource intensive.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Interpret syslog message content, severity and facility, and explain how central logging supports troubleshooting. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 37 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 41
- **Related lecture(s):** Syslog
- **Related lab(s):** Syslog
- **Alignment:** Strong match

Direct match. PacketPath WB-37 adds focused interpretation of facility, severity, message content and event correlation.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

# Lesson 35 — Network Management: Device, Cloud, Controller and Automation

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** device-based, cloud-based, controller-based, automation, IaC

## Where this fits

Modern networks can be configured and monitored in several ways. Understand where decisions and configuration logic live.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Network Management: Device, Cloud, Controller and Automation in plain language.
- Describe the core behaviour: Device-based management uses each device’s local CLI or management interface. Cloud-based management uses a provider-hosted platform to manage devices over secure connectivity. Controller-based management uses a central controller to….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Device-based management uses each device’s local CLI or management interface. Cloud-based management uses a provider-hosted platform to manage devices over secure connectivity. Controller-based management uses a central controller to maintain network-wide intent and coordinate devices. Automation-based management uses software to perform repeatable tasks through APIs, SSH or other interfaces. Infrastructure as Code (IaC) expresses desired infrastructure state in version-controlled files so changes can be reviewed and reproduced. These approaches can coexist.

## 2. Visualise it

![Network Management: Device, Cloud, Controller and Automation diagram](../diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

An administrator configures one switch using CLI (device-based), while a controller pushes consistent wireless policy to many APs (controller-based). A Python or Ansible workflow can collect facts and apply reviewed configuration changes (automation-based).

## 4. Cisco CLI / useful commands

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

For a network you know, identify one device-based task, one controller/cloud task and one task that could be safely automated. Do not connect automation to production equipment without approval.

## 6. Troubleshooting

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This is the bridge between CCNA and your Python track: inventory collection, configuration templates and output parsing are stepping stones toward managed automation.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Network Management: Device, Cloud, Controller and Automation?**

<details><summary>Reveal answer</summary>

Compare device, cloud, controller and automation-based management, and explain infrastructure as code.

</details>

**2. Which commands or configuration evidence help you verify Network Management: Device, Cloud, Controller and Automation?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

</details>

**3. A fault occurs while working with Network Management: Device, Cloud, Controller and Automation. What should you investigate first?**

<details><summary>Reveal answer</summary>

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=network+management+approaches+controller+cloud+automation+IaC>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Network Management: Device, Cloud, Controller and Automation**.

Modern networks can be configured and monitored in several ways. Understand where decisions and configuration logic live.

The core idea is this: Device-based management uses each device’s local CLI or management interface. Cloud-based management uses a provider-hosted platform to manage devices over secure connectivity. Controller-based management uses a central controller to maintain network-wide intent and coordinate devices. Automation-based management uses software to perform repeatable tasks through APIs, SSH or other interfaces. Infrastructure as Code (IaC) expresses desired infrastructure state in version-controlled files so changes can be reviewed and reproduced. These approaches can coexist.

[DEMO — show the diagram and worked example]

Let's make that practical. An administrator configures one switch using CLI (device-based), while a controller pushes consistent wireless policy to many APs (controller-based). A Python or Ansible workflow can collect facts and apply reviewed configuration changes (automation-based).

For the lab, I'll follow this exercise: For a network you know, identify one device-based task, one controller/cloud task and one task that could be safely automated. Do not connect automation to production equipment without approval. If something fails, I'll gather evidence before making changes: Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Compare device, cloud, controller and automation-based management, and explain infrastructure as code. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

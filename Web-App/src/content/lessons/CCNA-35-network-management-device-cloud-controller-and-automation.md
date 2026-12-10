# CCNA 200-301 v2.0 — Lesson 35: Network Management: Device, Cloud, Controller and Automation

> **Lesson 35** · Beginner · AI and Network Operations and Management  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Modern networks can be configured and monitored in several ways. Understand where decisions and configuration logic live.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Network Management: Device, Cloud, Controller and Automation matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Network Management: Device, Cloud, Controller and Automation

Device-based management uses each device’s local CLI or management interface. Cloud-based management uses a provider-hosted platform to manage devices over secure connectivity. Controller-based management uses a central controller to maintain network-wide intent and coordinate devices. Automation-based management uses software to perform repeatable tasks through APIs, SSH or other interfaces. Infrastructure as Code (IaC) expresses desired infrastructure state in version-controlled files so changes can be reviewed and reproduced. These approaches can coexist.

![Network management models](../diagrams/mgmt-models.svg)

*Device-based, cloud-based and controller-based management.*

## 2. Let's work through an example

An administrator configures one switch using CLI (device-based), while a controller pushes consistent wireless policy to many APs (controller-based). A Python or Ansible workflow can collect facts and apply reviewed configuration changes (automation-based).

![ops-stack](../diagrams/ops-stack.svg)

**

## 3. Network management approaches

**Device-based management:** administrators connect to individual devices using CLI, GUI or APIs.

**Cloud-based management:** devices are monitored/configured through a cloud-hosted platform.

**Controller-based management:** a central controller manages network devices and applies policy across a network domain.

**Automation-based management:** scripts and tools perform repeatable tasks, often using APIs, SSH or configuration-management frameworks.

**Infrastructure as Code (IaC):** desired infrastructure state is represented in version-controlled, machine-readable files and applied through automation. This supports repeatability, review and change tracking.

These approaches can coexist. A controller may use automation and APIs while administrators still use device CLI for diagnostics.

## 4. Cisco CLI / useful commands

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 35 — Network Management: Device, Cloud, Controller and Automation

Now let's put the idea into practice.

For a network you know, identify one device-based task, one controller/cloud task and one task that could be safely automated. Do not connect automation to production equipment without approval.

## 6. What can go wrong?

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 35

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is the main purpose of Network Management: Device, Cloud, Controller and Automation?

<details><summary>Reveal answer and explanation</summary>

Compare device, cloud, controller and automation-based management, and explain infrastructure as code.

</details>

### Question 2

Which commands or configuration evidence help you verify Network Management: Device, Cloud, Controller and Automation?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

</details>

### Question 3

A fault occurs while working with Network Management: Device, Cloud, Controller and Automation. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Network Management: Device, Cloud, Controller and Automation**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

This is the bridge between CCNA and your Python track: inventory collection, configuration templates and output parsing are stepping stones toward managed automation.

## Recommended video

**David Bombal — Python for Network Engineers playlist**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=network+management+approaches+controller+cloud+automation+IaC>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 35 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 52, 54 and 59–63
- **Related lecture(s):** LAN Architectures; Virtualization & Cloud; Automation; SDN; Ansible and related tools
- **Related lab(s):** Oracle VirtualBox (Day 54)
- **Alignment:** Partial match

Jeremy’s architecture, virtualization and automation topics provide useful context, but there is no single matching lab for the full v2.0 management-model objective. Use PacketPath WB-35 to compare device-, cloud-, controller- and automation-based management and IaC.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

# CCNA 200-301 v2.0 — Lesson 28: Secure Configuration and Software File Transfer: SFTP/SCP

> **Lesson 28** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Configuration and software files must be moved securely. Understand the distinction between secure transfer and legacy unencrypted file transfer.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Secure Configuration and Software File Transfer: SFTP/SCP matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Secure Configuration and Software File Transfer: SFTP/SCP

SCP and SFTP use SSH to protect file transfer. TFTP is simple and often used in isolated lab or legacy device workflows, but it does not provide the same confidentiality or authentication. Secure transfer workflows require reachability, credentials, server permissions and enough storage. Always identify the correct device file system and confirm available space before copying. A configuration backup is sensitive because it may contain usernames, hashes, addressing and topology details.

![Secure file transfer](../diagrams/sftp-scp.svg)

*Use SFTP/SCP over SSH instead of TFTP/FTP.*

## 2. Let's work through an example

An administrator copies a startup configuration from a lab switch to a controlled backup server using SCP. The backup location uses restricted permissions and is not committed to a public code repository.

## 3. Secure device file transfer

SFTP and SCP use SSH to transfer files securely. They are preferable to unencrypted file transfer methods when supported and approved. Before copying a configuration or software image, confirm the file's source, integrity, compatibility, storage space and change approval.

Useful IOS commands vary by platform, but commonly include:

```text
copy running-config scp:
copy scp: flash:
```

The device may prompt for server, path and credentials. Do not place passwords in shared scripts or documentation. Avoid copying untrusted images to network devices.

## 4. Cisco CLI / useful commands

```text
show file systems
dir flash:
copy running-config startup-config
copy startup-config scp:
copy scp: flash:
```
Exact prompts and file syntax depend on the platform.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 28 — Secure Configuration and Software File Transfer: SFTP/SCP

Now let's put the idea into practice.

In a lab, inspect available file systems and create a backup to a local controlled server or simulator-supported location. Verify the transferred file exists and that secrets are protected.

## 6. What can go wrong?

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 28

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What do SFTP and SCP use for secure transport?

<details><summary>Reveal answer and explanation</summary>

SSH.

</details>

### Question 2

What is the main purpose of Secure Configuration and Software File Transfer: SFTP/SCP?

<details><summary>Reveal answer and explanation</summary>

Explain why SFTP/SCP are preferred for secure transfers and verify a lab file copy.

</details>

### Question 3

Which commands or configuration evidence help you verify Secure Configuration and Software File Transfer: SFTP/SCP?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show file systems
dir flash:
copy running-config startup-config
copy startup-config scp:
copy scp: flash:
```
Exact prompts and file syntax depend on the platform.

</details>

### Question 4

A fault occurs while working with Secure Configuration and Software File Transfer: SFTP/SCP. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Secure Configuration and Software File Transfer: SFTP/SCP**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python can checksum local backup files (`hashlib`) and compare versions. Do not upload workplace configs to a personal service or GitHub.

## Recommended video

**David Bombal — Python for Network Engineers playlist (file/config automation concepts)**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+SCP+SFTP+configuration+backup+network+devices>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Secure Configuration and Software File Transfer: SFTP/SCP**.

Configuration and software files must be moved securely. Understand the distinction between secure transfer and legacy unencrypted file transfer.

The core idea is this: SCP and SFTP use SSH to protect file transfer. TFTP is simple and often used in isolated lab or legacy device workflows, but it does not provide the same confidentiality or authentication. Secure transfer workflows require reachability, credentials, server permissions and enough storage. Always identify the correct device file system and confirm available space before copying. A configuration backup is sensitive because it may contain usernames, hashes, addressing and topology details.

[DEMO — show the diagram and worked example]

Let's make that practical. An administrator copies a startup configuration from a lab switch to a controlled backup server using SCP. The backup location uses restricted permissions and is not committed to a public code repository.

For the lab, I'll follow this exercise: In a lab, inspect available file systems and create a backup to a local controlled server or simulator-supported location. Verify the transferred file exists and that secrets are protected. If something fails, I'll gather evidence before making changes: Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain why SFTP/SCP are preferred for secure transfers and verify a lab file copy. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 28 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 42–43
- **Related lecture(s):** SSH; FTP & TFTP
- **Related lab(s):** SSH (Day 42); FTP & TFTP (Day 43)
- **Alignment:** Partial match — protocol distinction matters

SSH and FTP/TFTP are useful background, but FTP/TFTP are not SFTP/SCP. PacketPath WB-28 is the exam-aligned reference for secure SFTP/SCP file operations; do not substitute an FTP/TFTP lab for it.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

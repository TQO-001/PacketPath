# Lesson 28 — Secure Configuration and Software File Transfer: SFTP/SCP

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** SFTP, SCP, secure backup, IOS files, configuration files

## Where this fits

Configuration and software files must be moved securely. Understand the distinction between secure transfer and legacy unencrypted file transfer.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Secure Configuration and Software File Transfer: SFTP/SCP in plain language.
- Describe the core behaviour: SCP and SFTP use SSH to protect file transfer. TFTP is simple and often used in isolated lab or legacy device workflows, but it does not provide the same confidentiality or authentication. Secure transfer workflows require reachability,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

SCP and SFTP use SSH to protect file transfer. TFTP is simple and often used in isolated lab or legacy device workflows, but it does not provide the same confidentiality or authentication. Secure transfer workflows require reachability, credentials, server permissions and enough storage. Always identify the correct device file system and confirm available space before copying. A configuration backup is sensitive because it may contain usernames, hashes, addressing and topology details.

## 2. Visualise it

![Secure Configuration and Software File Transfer: SFTP/SCP diagram](../diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

An administrator copies a startup configuration from a lab switch to a controlled backup server using SCP. The backup location uses restricted permissions and is not committed to a public code repository.

## 4. Cisco CLI / useful commands

```text
show file systems
dir flash:
copy running-config startup-config
copy startup-config scp:
copy scp: flash:
```
Exact prompts and file syntax depend on the platform.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In a lab, inspect available file systems and create a backup to a local controlled server or simulator-supported location. Verify the transferred file exists and that secrets are protected.

## 6. Troubleshooting

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python can checksum local backup files (`hashlib`) and compare versions. Do not upload workplace configs to a personal service or GitHub.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Secure Configuration and Software File Transfer: SFTP/SCP?**

<details><summary>Reveal answer</summary>

Explain why SFTP/SCP are preferred for secure transfers and verify a lab file copy.

</details>

**2. Which commands or configuration evidence help you verify Secure Configuration and Software File Transfer: SFTP/SCP?**

<details><summary>Reveal answer</summary>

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

**3. A fault occurs while working with Secure Configuration and Software File Transfer: SFTP/SCP. What should you investigate first?**

<details><summary>Reveal answer</summary>

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist (file/config automation concepts)**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+SCP+SFTP+configuration+backup+network+devices>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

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


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

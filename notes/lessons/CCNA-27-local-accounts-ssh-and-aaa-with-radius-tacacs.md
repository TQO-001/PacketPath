# Lesson 27 — Local Accounts, SSH and AAA with RADIUS/TACACS+

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Services and Security  
> **Exam domain:** Network Services and Security  
> **Weight:** 20%  
> **Level:** Beginner-first  
> **Tags:** local username, SSH, AAA, RADIUS, TACACS+

## Where this fits

Management access must be authenticated and auditable. Learn local authentication first, then understand how a device uses a central AAA server.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Local Accounts, SSH and AAA with RADIUS/TACACS+ in plain language.
- Describe the core behaviour: Local usernames provide device-local authentication. SSH provides encrypted remote command-line access; Telnet does not encrypt credentials or session content and should not be used for normal secure management. AAA stands for….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Local usernames provide device-local authentication. SSH provides encrypted remote command-line access; Telnet does not encrypt credentials or session content and should not be used for normal secure management. AAA stands for authentication (who are you?), authorisation (what may you do?) and accounting (what did you do?). RADIUS and TACACS+ centralise these functions. TACACS+ separates AAA components and commonly uses TCP 49; RADIUS commonly uses UDP 1812 for authentication and UDP 1813 for accounting. Understand the roles and typical use cases, not only port numbers.

## 2. Visualise it

![Local Accounts, SSH and AAA with RADIUS/TACACS+ diagram](../diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A switch uses a local admin account as a fallback while authenticating normal administrators against a central TACACS+ or RADIUS service. If the server is unavailable, fallback behaviour must be considered in the design.

## 4. Cisco CLI / useful commands

```text
username netadmin secret <lab-secret>
ip domain-name lab.local
crypto key generate rsa modulus 2048
line vty 0 4
login local
transport input ssh
show ip ssh
show aaa servers
```
Use lab credentials only; never put real passwords in notes.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

In Packet Tracer, configure a local username and SSH on a lab device. Verify that SSH works and Telnet is not enabled on the VTY lines. Then describe what would change if a central AAA server were introduced.

## 6. Troubleshooting

SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

A Python audit script can inspect saved `show running-config` output for insecure VTY transport or missing local account patterns. Avoid extracting or storing secret values.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Local Accounts, SSH and AAA with RADIUS/TACACS+?**

<details><summary>Reveal answer</summary>

Configure local management access using SSH and explain authentication, authorisation and accounting with RADIUS/TACACS+.

</details>

**2. Which commands or configuration evidence help you verify Local Accounts, SSH and AAA with RADIUS/TACACS+?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

```text
username netadmin secret <lab-secret>
ip domain-name lab.local
crypto key generate rsa modulus 2048
line vty 0 4
login local
transport input ssh
show ip ssh
show aaa servers
```
Use lab credentials only; never put real passwords in notes.

</details>

**3. A fault occurs while working with Local Accounts, SSH and AAA with RADIUS/TACACS+. What should you investigate first?**

<details><summary>Reveal answer</summary>

SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — Device Security / AAA supplemental**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Cisco+AAA+RADIUS+TACACS+SSH+device+management>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Local Accounts, SSH and AAA with RADIUS/TACACS+**.

Management access must be authenticated and auditable. Learn local authentication first, then understand how a device uses a central AAA server.

The core idea is this: Local usernames provide device-local authentication. SSH provides encrypted remote command-line access; Telnet does not encrypt credentials or session content and should not be used for normal secure management. AAA stands for authentication (who are you?), authorisation (what may you do?) and accounting (what did you do?). RADIUS and TACACS+ centralise these functions. TACACS+ separates AAA components and commonly uses TCP 49; RADIUS commonly uses UDP 1812 for authentication and UDP 1813 for accounting. Understand the roles and typical use cases, not only port numbers.

[DEMO — show the diagram and worked example]

Let's make that practical. A switch uses a local admin account as a fallback while authenticating normal administrators against a central TACACS+ or RADIUS service. If the server is unavailable, fallback behaviour must be considered in the design.

For the lab, I'll follow this exercise: In Packet Tracer, configure a local username and SSH on a lab device. Verify that SSH works and Telnet is not enabled on the VTY lines. Then describe what would change if a central AAA server were introduced. If something fails, I'll gather evidence before making changes: SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Configure local management access using SSH and explain authentication, authorisation and accounting with RADIUS/TACACS+. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

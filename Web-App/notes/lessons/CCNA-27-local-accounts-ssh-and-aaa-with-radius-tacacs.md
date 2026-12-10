# CCNA 200-301 v2.0 — Lesson 27: Local Accounts, SSH and AAA with RADIUS/TACACS+

> **Lesson 27** · Beginner · Network Services and Security  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Management access must be authenticated and auditable. Learn local authentication first, then understand how a device uses a central AAA server.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Local Accounts, SSH and AAA with RADIUS/TACACS+ matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Local Accounts, SSH and AAA with RADIUS/TACACS+

Local usernames provide device-local authentication. SSH provides encrypted remote command-line access; Telnet does not encrypt credentials or session content and should not be used for normal secure management. AAA stands for authentication (who are you?), authorisation (what may you do?) and accounting (what did you do?). RADIUS and TACACS+ centralise these functions. TACACS+ separates AAA components and commonly uses TCP 49; RADIUS commonly uses UDP 1812 for authentication and UDP 1813 for accounting. Understand the roles and typical use cases, not only port numbers.

![AAA with RADIUS or TACACS+](../diagrams/aaa-flow.svg)

*Admin logs in to a switch, which asks a central AAA server.*

## 2. Let's work through an example

A switch uses a local admin account as a fallback while authenticating normal administrators against a central TACACS+ or RADIUS service. If the server is unavailable, fallback behaviour must be considered in the design.

![The three A's](../diagrams/aaa-triple.svg)

*Who are you, what may you do, what did you do.*

## 3. Authentication, authorisation and accounting (AAA)

AAA separates three functions:

- **Authentication:** Who are you?
- **Authorisation:** What are you allowed to do?
- **Accounting:** What actions or sessions were recorded?

Local usernames are stored on the device and can provide a fallback or small-device method. Centralised AAA uses services such as RADIUS or TACACS+ so administrators can manage access more consistently.

RADIUS commonly uses UDP and combines authentication and authorisation in its protocol design. TACACS+ uses TCP and separates authentication, authorisation and accounting more distinctly. Both protect management access when configured and operated securely. Exact encryption and command-authorisation capabilities differ.

Do not configure central AAA on a production switch without a tested fallback path; a mistake can lock administrators out.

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

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 27 — Local Accounts, SSH and AAA with RADIUS/TACACS+

Now let's put the idea into practice.

In Packet Tracer, configure a local username and SSH on a lab device. Verify that SSH works and Telnet is not enabled on the VTY lines. Then describe what would change if a central AAA server were introduced.

## 6. What can go wrong?

SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 27

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What does authentication answer?

<details><summary>Reveal answer and explanation</summary>

Who are you?

</details>

### Question 2

What does authorisation answer?

<details><summary>Reveal answer and explanation</summary>

What are you allowed to do?

</details>

### Question 3

What is accounting?

<details><summary>Reveal answer and explanation</summary>

Records activity/session information.

</details>

### Question 4

What is the main purpose of Local Accounts, SSH and AAA with RADIUS/TACACS+?

<details><summary>Reveal answer and explanation</summary>

Configure local management access using SSH and explain authentication, authorisation and accounting with RADIUS/TACACS+.

</details>

### Question 5

Which commands or configuration evidence help you verify Local Accounts, SSH and AAA with RADIUS/TACACS+?

<details><summary>Reveal answer and explanation</summary>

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

### Question 6

A fault occurs while working with Local Accounts, SSH and AAA with RADIUS/TACACS+. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Local Accounts, SSH and AAA with RADIUS/TACACS+**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

A Python audit script can inspect saved `show running-config` output for insecure VTY transport or missing local account patterns. Avoid extracting or storing secret values.

## Recommended video

**Jeremy’s IT Lab — Device Security / AAA supplemental**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Cisco+AAA+RADIUS+TACACS+SSH+device+management>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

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

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 27 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Days 4, 42 and 48
- **Related lecture(s):** Basic Device Security; SSH; Security Fundamentals
- **Related lab(s):** Basic Device Security (Day 4); SSH (Day 42)
- **Alignment:** Partial match

Jeremy supports local device security and SSH. The published lab list does not show a dedicated RADIUS/TACACS+ AAA-client lab. PacketPath WB-27 is the primary resource for AAA roles and local fallback.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.

# Lesson 38 — Ansible for Network Operations

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** Ansible, inventory, playbook, modules, execute commands

## Where this fits

Ansible executes repeatable tasks against managed devices using an inventory and playbooks. The v2.0 objective specifically names using Ansible to execute commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of Ansible for Network Operations in plain language.
- Describe the core behaviour: Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or apply configuration. Use variables and templates to reduce duplication. In a safe workflow, collect facts first, validate output, review proposed changes and only then execute approved changes.

## 2. Visualise it

![Ansible for Network Operations diagram](../diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A playbook runs a read-only `show ip interface brief` command against a group of lab switches, saves output and produces an inventory report. This is a safe first task before configuration automation.

## 4. Cisco CLI / useful commands

Example conceptual playbook
```yaml
- name: Inspect lab switches
  hosts: lab_switches
  gather_facts: false
  tasks:
    - name: Read interface summary
      cisco.ios.ios_command:
        commands:
          - show ip interface brief
      register: result
    - name: Display result
      debug:
        var: result.stdout_lines
```
Requires a configured inventory, collection and lab connection.

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Build a local inventory file containing only simulator/lab devices. Run a read-only command playbook. Save the output and explain what the task did. Do not point a playbook at workplace switches without explicit authorisation and change controls.

## 6. Troubleshooting

Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

This lesson extends your Python track. Understand the Ansible workflow first; use Python for custom parsing, validation and small tools around it.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of Ansible for Network Operations?**

<details><summary>Reveal answer</summary>

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab.

</details>

**2. Which commands or configuration evidence help you verify Ansible for Network Operations?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Example conceptual playbook
```yaml
- name: Inspect lab switches
  hosts: lab_switches
  gather_facts: false
  tasks:
    - name: Read interface summary
      cisco.ios.ios_command:
        commands:
          - show ip interface brief
      register: result
    - name: Display result
      debug:
        var: result.stdout_lines
```
Requires a configured inventory, collection and lab connection.

</details>

**3. A fault occurs while working with Ansible for Network Operations. What should you investigate first?**

<details><summary>Reveal answer</summary>

Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

</details>

## 9. Recommended video

**David Bombal — Python for Network Engineers playlist / Ansible network automation search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=Ansible+network+automation+Cisco+devices+beginner>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Ansible for Network Operations**.

Ansible executes repeatable tasks against managed devices using an inventory and playbooks. The v2.0 objective specifically names using Ansible to execute commands.

The core idea is this: Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or apply configuration. Use variables and templates to reduce duplication. In a safe workflow, collect facts first, validate output, review proposed changes and only then execute approved changes.

[DEMO — show the diagram and worked example]

Let's make that practical. A playbook runs a read-only show ip interface brief command against a group of lab switches, saves output and produces an inventory report. This is a safe first task before configuration automation.

For the lab, I'll follow this exercise: Build a local inventory file containing only simulator/lab devices. Run a read-only command playbook. Save the output and explain what the task did. Do not point a playbook at workplace switches without explicit authorisation and change controls. If something fails, I'll gather evidence before making changes: Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

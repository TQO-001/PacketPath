# Domain 10% — AI and Network Operations and Management

32 questions. Try each before revealing the answer.

### Question 1

Which syslog level is most severe: 0 or 7?

<details><summary>Reveal answer and explanation</summary>

Level 0.

*(from Lesson 37 knowledge check)*

</details>

### Question 2

Which commands or configuration evidence help you verify SNMP and Network Monitoring?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show snmp
show snmp user
show running-config | include snmp-server
```
Use SNMPv3 for secure real deployments; lab syntax varies.

*(from Lesson 36 knowledge check)*

</details>

### Question 3

What is the main purpose of Syslog: Facilities, Severity and Message Interpretation?

<details><summary>Reveal answer and explanation</summary>

Interpret syslog message content, severity and facility, and explain how central logging supports troubleshooting.

*(from Lesson 37 knowledge check)*

</details>

### Question 4

Which of the following is NOT one of the four components typically used to structure an effective AI prompt for network operations: persona, data classification, output format, or network topology diagram?

<details><summary>Reveal answer and explanation</summary>

A network topology diagram is not one of the four core prompt components taught for this exam — the four are persona, data/context with its classification, instructions/task, and output format.

*(new practice question)*

</details>

### Question 5

Which commands or configuration evidence help you verify Ansible for Network Operations?

<details><summary>Reveal answer and explanation</summary>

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

*(from Lesson 38 knowledge check)*

</details>

### Question 6

Which commands or configuration evidence help you verify AI and Agentic AI in Network Operations?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Prompt structure
1. Persona: “Act as a network operations assistant.”
2. Task: “Analyse this redacted output.”
3. Data classification: “This sample contains no production secrets.”
4. Constraints: “Do not propose configuration changes.”
5. Output: “Return evidence, likely causes and safe checks.”

*(from Lesson 39 knowledge check)*

</details>

### Question 7

What is an OID?

<details><summary>Reveal answer and explanation</summary>

Object Identifier for a managed object.

*(from Lesson 36 knowledge check)*

</details>

### Question 8

What is Infrastructure as Code?

<details><summary>Reveal answer and explanation</summary>

Describing desired infrastructure in machine-readable, version-controlled definitions.

*(from Lesson 38 knowledge check)*

</details>

### Question 9

What is the main purpose of SNMP and Network Monitoring?

<details><summary>Reveal answer and explanation</summary>

Describe how SNMP managers, agents, MIBs, OIDs, polling and notifications support network operations.

*(from Lesson 36 knowledge check)*

</details>

### Question 10

What is Ansible commonly used for?

<details><summary>Reveal answer and explanation</summary>

Repeatable automation/configuration management across devices.

*(from Lesson 38 knowledge check)*

</details>

### Question 11

Which commands or configuration evidence help you verify Network Management: Device, Cloud, Controller and Automation?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

*(from Lesson 35 knowledge check)*

</details>

### Question 12

An engineer wants a device to forward only warning-level and more severe messages to a central syslog server, while keeping full debug-level detail in its local buffer. Which two settings accomplish this?

<details><summary>Reveal answer and explanation</summary>

`logging trap 4` (or `logging trap warning`) to limit what's forwarded to the server, alongside a higher local `logging buffered 7` (debugging) level to retain full detail on the device itself.

*(new practice question)*

</details>

### Question 13

An analyst asks a generative AI assistant to 'look at my network and tell me what's wrong,' pasting in an unredacted configuration file including real IP addresses and a RADIUS shared secret. What two mistakes does this involve?

<details><summary>Reveal answer and explanation</summary>

Sharing sensitive, unredacted data (addressing and a secret key) with an AI system, and giving an unstructured prompt with no persona, explicit task, constraints or output format — both increase the risk of a leaked secret and an unhelpful or ungrounded answer.

*(new practice question)*

</details>

### Question 14

A company wants every network change to be version-controlled, peer-reviewed before being applied, and automatically rolled out identically to 300 devices. Which approach fits best?

<details><summary>Reveal answer and explanation</summary>

Automation-based management using Infrastructure as Code — configuration is defined as code in a version control system, reviewed like software changes, and applied consistently at scale by a tool such as Ansible or Terraform.

*(new practice question)*

</details>

### Question 15

A fault occurs while working with Syslog: Facilities, Severity and Message Interpretation. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

No logs received: check source interface, routing, collector reachability, UDP 514 policy and device severity threshold. Wrong chronology: check clock/time synchronisation. Excessive debug logging can be noisy and resource intensive.

*(from Lesson 37 knowledge check)*

</details>

### Question 16

An NMS needs to be told the moment an interface goes down, rather than waiting up to 5 minutes for its next scheduled poll. What SNMP mechanism addresses this?

<details><summary>Reveal answer and explanation</summary>

A trap (or the acknowledged inform variant) — the device pushes the notification immediately when the event occurs, rather than waiting for the NMS to ask.

*(new practice question)*

</details>

### Question 17

A network team wants new branch switches to self-configure the moment they're plugged in and connect to power and internet, with no local IT staff needed on-site. Which management approach best fits this requirement?

<details><summary>Reveal answer and explanation</summary>

Cloud-based management with zero-touch provisioning — devices phone home to a cloud controller/dashboard and pull their configuration automatically, needing no on-site configuration step.

*(new practice question)*

</details>

### Question 18

What is the main purpose of AI and Agentic AI in Network Operations?

<details><summary>Reveal answer and explanation</summary>

Describe agentic AI’s role and select a safe, well-structured prompt for network operations.

*(from Lesson 39 knowledge check)*

</details>

### Question 19

A fault occurs while working with AI and Agentic AI in Network Operations. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

*(from Lesson 39 knowledge check)*

</details>

### Question 20

A security review flags that a device is still using SNMPv2c with a community string that has been unchanged for years and is sent in plaintext. What should replace it?

<details><summary>Reveal answer and explanation</summary>

SNMPv3 with authentication and privacy (encryption) enabled, replacing the shared, unauthenticated, plaintext community string model used by v1/v2c.

*(new practice question)*

</details>

### Question 21

Name four components of a well-structured AI prompt.

<details><summary>Reveal answer and explanation</summary>

Persona, context/data classification, instructions/task, output format and constraints.

*(from Lesson 39 knowledge check)*

</details>

### Question 22

Why should an AI-generated configuration not be pasted directly into production?

<details><summary>Reveal answer and explanation</summary>

It may be wrong or unsafe; it must be reviewed, tested, authorised and audited.

*(from Lesson 39 knowledge check)*

</details>

### Question 23

What is the main purpose of Network Management: Device, Cloud, Controller and Automation?

<details><summary>Reveal answer and explanation</summary>

Compare device, cloud, controller and automation-based management, and explain infrastructure as code.

*(from Lesson 35 knowledge check)*

</details>

### Question 24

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

*(from Lesson 37 knowledge check)*

</details>

### Question 25

A fault occurs while working with Network Management: Device, Cloud, Controller and Automation. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

*(from Lesson 35 knowledge check)*

</details>

### Question 26

A syslog message is tagged with severity 2. Where does this fall on the severity scale, and roughly how urgent is it?

<details><summary>Reveal answer and explanation</summary>

Severity 2 is 'Critical' — near the most severe end of the scale (0 Emergency being most severe, 7 Debugging being least), well above routine notice (5) or informational (6) messages, and should typically trigger prompt attention.

*(new practice question)*

</details>

### Question 27

A fault occurs while working with SNMP and Network Monitoring. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

*(from Lesson 36 knowledge check)*

</details>

### Question 28

What does SNMP monitor or manage?

<details><summary>Reveal answer and explanation</summary>

Managed devices and their operational values/events.

*(from Lesson 36 knowledge check)*

</details>

### Question 29

What is the main purpose of Ansible for Network Operations?

<details><summary>Reveal answer and explanation</summary>

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab.

*(from Lesson 38 knowledge check)*

</details>

### Question 30

A fault occurs while working with Ansible for Network Operations. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

*(from Lesson 38 knowledge check)*

</details>

### Question 31

An agentic AI system proposes a specific configuration change to resolve a reported fault and has the technical ability to push it directly to a production router. What should the operational workflow require before that change is applied?

<details><summary>Reveal answer and explanation</summary>

A human approval step — agentic AI proposals should be treated as recommendations to verify against evidence and policy, with a human in the loop approving any actual configuration change before it reaches production.

*(new practice question)*

</details>

### Question 32

A team wants to use Ansible to ensure 50 switches all have a specific NTP server configured, running the same playbook safely every night without unwanted changes on nights where nothing needs to change. What property of a well-written playbook makes this safe?

<details><summary>Reveal answer and explanation</summary>

Idempotency — a correctly idempotent task checks the current state and only makes a change if the NTP server isn't already configured as desired, so repeated runs with no actual drift report no changes.

*(new practice question)*

</details>

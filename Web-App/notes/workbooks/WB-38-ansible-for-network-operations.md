# Lab 38 — Push an idempotent change with Ansible (conceptual/lab-adjacent)

> Companion workbook for [Ansible For Network Operations](../lessons/CCNA-38-ansible-for-network-operations.md). Read that lesson first.

## Topology

```
    [Control node: inventory + playbook]---SSH---[access_switches group]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Inventory | access_switches group: SW1, SW2, SW3 | — |
| Playbook | ensure VLAN 30 exists on all group members | — |

## Build it

- [ ] Write an inventory file with a group `access_switches` containing three switch hostnames/IPs.
- [ ] Write a playbook task that ensures VLAN 30 exists with a given name on every switch in that group.
- [ ] Run the playbook once and note what changed on each switch.
- [ ] Run the exact same playbook a second time with no other changes, and confirm nothing is reported as changed (idempotency).

## Verify it

- [ ] First run — expect each switch reported as 'changed' once VLAN 30 is created.
- [ ] Second run — expect each switch reported as 'ok' (no change), proving the task is idempotent.

## Troubleshooting challenge

**Symptom:** The second run of the same playbook reports 'changed' again on every device.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

A non-idempotent task (e.g. one that appends a line unconditionally rather than ensuring a state) will report changed every run — prefer purpose-built modules that check current state before modifying it.

</details>

## Stretch goal

Add a `--check` (dry run) pass before the real run and compare its predicted diff against what actually happened when you applied it for real.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 63
- **Related lecture(s):** Ansible, Puppet and Chef; Terraform supplement
- **Related lab(s):** No dedicated Ansible lab is listed in the published course outline
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

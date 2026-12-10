# Lab 42 — Build a read-only inventory report script

> Companion workbook for [Python Networking Companion From Ip Tools To Safe Automation](../lessons/CCNA-42-python-networking-companion-from-ip-tools-to-safe-automation.md). Read that lesson first.

## Topology

```
    [Python script]---SSH (read-only)---[Lab switches/routers]---writes---[report.csv]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Inventory file | CSV/JSON list of lab device IPs/hostnames | — |
| Script output | report.csv with interface status per device | — |

## Build it

- [ ] Write a small inventory file (CSV or JSON) listing 2-3 lab devices by hostname/IP.
- [ ] Write a Python script using the `ipaddress` module to validate every address in the inventory before connecting to anything.
- [ ] Connect read-only (e.g. pull `show ip interface brief` equivalent data) and parse the result into a simple structure.
- [ ] Write the parsed data out as a CSV report, with no credentials hard-coded in the script itself.

## Verify it

- [ ] Run the script against your lab devices — expect a `report.csv` listing each device's interfaces and status, matching what `show ip interface brief` reports manually.
- [ ] Deliberately put an invalid IP in the inventory file and confirm the `ipaddress` module validation catches it before the script attempts to connect.

## Troubleshooting challenge

**Symptom:** The script works until you share it with someone else, and their run fails because of a hard-coded password that isn't theirs.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Move credentials to an environment variable or a prompt at runtime instead of hard-coding them — this is the single most common beginner automation mistake and the one most likely to cause real harm if the script is shared or committed to version control.

</details>

## Stretch goal

Extend the script to flag any interface it finds in a down/down or err-disabled state, as the first building block of a simple automated health check.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** No direct equivalent
- **Related lecture(s):** No dedicated Python networking companion in the published course outline
- **Related lab(s):** No direct equivalent
- **Alignment:** PacketPath extension

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

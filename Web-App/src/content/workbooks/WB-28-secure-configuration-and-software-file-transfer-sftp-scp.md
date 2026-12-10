# Lab 28 — Secure file transfer with SCP

> Companion workbook for [Secure Configuration And Software File Transfer Sftp Scp](../lessons/CCNA-28-secure-configuration-and-software-file-transfer-sftp-scp.md). Read that lesson first.

## Topology

```
    [Admin PC: SCP client]---SSH---[Router: SCP server]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Router | ip scp server enable, local AAA for SSH | — |

## Build it

- [ ] Enable SSH on the router (`crypto key generate rsa`, local usernames, `transport input ssh` on VTY).
- [ ] Enable `ip scp server enable` on the router.
- [ ] From the admin PC, copy the running configuration off the router using SCP.
- [ ] Copy a (test) configuration file back onto the router using SCP and apply it.

## Verify it

- [ ] A successful SCP pull — expect the configuration file to appear on the admin PC exactly matching `show running-config` on the router.
- [ ] Attempt the same transfer with Telnet/TFTP instead and explain, from a packet capture if available, why the credentials or data would be visible in cleartext.

## Troubleshooting challenge

**Symptom:** SCP fails with an authentication error even though SSH login works fine manually.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check that the user attempting the SCP transfer has sufficient privilege level, since SCP file operations typically require privilege 15 on the router by default.

</details>

## Stretch goal

Script the backup as a scheduled task on the admin PC and verify it reliably captures a dated copy of the configuration.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 42–43
- **Related lecture(s):** SSH; FTP & TFTP
- **Related lab(s):** SSH (Day 42); FTP & TFTP (Day 43)
- **Alignment:** Partial match — protocol distinction matters

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

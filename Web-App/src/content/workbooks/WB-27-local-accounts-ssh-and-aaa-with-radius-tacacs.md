# Lab 27 — Configure AAA with a local fallback

> Companion workbook for [Local Accounts Ssh And Aaa With Radius Tacacs](../lessons/CCNA-27-local-accounts-ssh-and-aaa-with-radius-tacacs.md). Read that lesson first.

## Topology

```
    [Admin PC]---SSH---[Switch]---[RADIUS/TACACS+ server]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Switch | aaa new-model, local + RADIUS | — |
| Admin PC | SSH client | — |

## Build it

- [ ] Configure a local username/password on the switch as a fallback.
- [ ] Enable `aaa new-model` and configure a RADIUS or TACACS+ server group.
- [ ] Configure the login method list to try the AAA server first, falling back to local if the server is unreachable.
- [ ] Test login with the AAA server reachable, then test again with it unreachable.

## Verify it

- [ ] `show aaa servers` — expect the configured server listed with request/response counters incrementing when you attempt a login.
- [ ] Login attempt with the server unreachable — expect the local fallback account to still work, proving the fallback method list is correctly ordered.

## Troubleshooting challenge

**Symptom:** Every login attempt fails, including with the correct local username and password.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check the method list order — if AAA is configured without a local fallback, or the fallback is listed after a method that always returns a hard reject rather than timing out, local login can be blocked entirely. Always keep a tested local fallback while rolling out AAA.

</details>

## Stretch goal

Add a second administrator with a lower privilege level and confirm they can view but not change the configuration.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 4, 42 and 48
- **Related lecture(s):** Basic Device Security; SSH; Security Fundamentals
- **Related lab(s):** Basic Device Security (Day 4); SSH (Day 42)
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

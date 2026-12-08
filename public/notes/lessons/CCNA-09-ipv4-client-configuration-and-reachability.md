# Lesson 09 — IPv4 Client Configuration and Reachability

> **Course:** CCNA 200-301 v2.0  
> **Phase:** Network Infrastructure  
> **Exam domain:** Network Infrastructure and Connectivity  
> **Weight:** 25%  
> **Level:** Beginner-first  
> **Tags:** private/public IPv4, gateway, DNS, DHCP, troubleshooting

## Where this fits

A host needs more than an IP address. The address, prefix, default gateway and DNS settings must make sense together.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of IPv4 Client Configuration and Reachability in plain language.
- Describe the core behaviour: Private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16; they are not globally routed on the public internet. A default gateway is the next hop used for destinations outside the local subnet. DNS maps names to records; it is….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Private IPv4 ranges are `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`; they are not globally routed on the public internet. A default gateway is the next hop used for destinations outside the local subnet. DNS maps names to records; it is not the same as routing. DHCP can provide IP configuration automatically, but static configuration is also common for infrastructure. Check address, mask, gateway, DNS and route table as a set.

## 2. Visualise it

![IPv4 Client Configuration and Reachability diagram](../diagrams/network-map.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

If a workstation has `169.254.x.x/16`, it may have assigned itself an APIPA/link-local IPv4 address after failing to receive a DHCP lease. It usually cannot reach normal routed networks until valid configuration is restored.

## 4. Cisco CLI / useful commands

Windows
```powershell
ipconfig /all
route print
nslookup example.com
ping <default-gateway>
```
Linux
```bash
ip -br address
ip route
resolvectl status
```

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Inspect your own computer’s active adapter. Write down IPv4 address, prefix/mask, gateway and DNS. Test gateway reachability and DNS resolution separately. Do not publish your real IP configuration.

## 6. Troubleshooting

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Use `ipaddress` to validate an address/prefix and `subprocess` only to read local command output in your own machine. Keep the script read-only.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of IPv4 Client Configuration and Reachability?**

<details><summary>Reveal answer</summary>

Troubleshoot common IPv4 host settings and explain private addressing, gateways and DNS.

</details>

**2. Which commands or configuration evidence help you verify IPv4 Client Configuration and Reachability?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Windows
```powershell
ipconfig /all
route print
nslookup example.com
ping <default-gateway>
```
Linux
```bash
ip -br address
ip route
resolvectl status
```

</details>

**3. A fault occurs while working with IPv4 Client Configuration and Reachability. What should you investigate first?**

<details><summary>Reveal answer</summary>

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

</details>

## 9. Recommended video

**Jeremy’s IT Lab — IPv4 Addressing / Life of a Packet**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=IPv4+configuration+gateway+DNS+troubleshooting>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **IPv4 Client Configuration and Reachability**.

A host needs more than an IP address. The address, prefix, default gateway and DNS settings must make sense together.

The core idea is this: Private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16; they are not globally routed on the public internet. A default gateway is the next hop used for destinations outside the local subnet. DNS maps names to records; it is not the same as routing. DHCP can provide IP configuration automatically, but static configuration is also common for infrastructure. Check address, mask, gateway, DNS and route table as a set.

[DEMO — show the diagram and worked example]

Let's make that practical. If a workstation has 169.254.x.x/16, it may have assigned itself an APIPA/link-local IPv4 address after failing to receive a DHCP lease. It usually cannot reach normal routed networks until valid configuration is restored.

For the lab, I'll follow this exercise: Inspect your own computer’s active adapter. Write down IPv4 address, prefix/mask, gateway and DNS. Test gateway reachability and DNS resolution separately. Do not publish your real IP configuration. If something fails, I'll gather evidence before making changes: If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Troubleshoot common IPv4 host settings and explain private addressing, gateways and DNS. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*

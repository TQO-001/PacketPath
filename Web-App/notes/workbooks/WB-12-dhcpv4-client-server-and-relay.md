# Lab 12 — Configure DHCP and DHCP relay

> Companion workbook for [Dhcpv4 Client Server And Relay](../lessons/CCNA-12-dhcpv4-client-server-and-relay.md). Read that lesson first.

## Topology

```
    [PC (VLAN10)]---[Switch]---[Router SVI10]---[DHCP server, different subnet]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Router SVI VLAN10 | 192.168.10.1/24 | ip helper-address to DHCP server |
| DHCP server | 10.0.0.5/24 | pool for 192.168.10.0/24 |

## Build it

- [ ] Build a PC in VLAN 10 behind a switch, a router with an SVI for VLAN 10, and a DHCP server reachable through the router but not directly on VLAN 10.
- [ ] Configure a DHCP pool on the server (or on the router if using the router as the DHCP server) for 192.168.10.0/24, excluding the router's own address.
- [ ] On the router's VLAN 10 SVI, configure `ip helper-address <DHCP server IP>`.
- [ ] Set the PC to obtain an address automatically and release/renew it.

## Verify it

- [ ] `ipconfig /renew` on the PC — expect an address from the 192.168.10.0/24 pool, not 169.254.x.x (APIPA).
- [ ] `show ip dhcp binding` (if the router is the DHCP server) — expect the PC's lease listed with its MAC address.

## Troubleshooting challenge

**Symptom:** The PC gets a 169.254.x.x address instead of one from the pool.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

APIPA means the DHCPDISCOVER broadcast never reached a server and no offer came back — check that `ip helper-address` is configured on the correct SVI and points to the correct server IP, and that the pool isn't exhausted or excluded incorrectly.

</details>

## Stretch goal

Add a second VLAN with its own pool and helper-address, and confirm a PC in each VLAN gets an address from the correct pool.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 39
- **Related lecture(s):** DHCP
- **Related lab(s):** DHCP
- **Alignment:** Strong match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)

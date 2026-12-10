# Domain 25% — Network Infrastructure and Connectivity

58 questions. Try each before revealing the answer.

### Question 1

A cable tester reports pins 1/2 and 3/6 are swapped on a patch cable relative to the standard. What symptom would this most likely cause on a straight-through copper link to a switch?

<details><summary>Reveal answer and explanation</summary>

A wiring fault like a split pair or miswired pinout typically causes a link that won't come up at all, or comes up but with a high CRC/runt error rate — not a clean up/up link with no errors. Pinout problems are a Layer 1 physical issue, found by checking the cable itself, not by any show command on the device.

*(new practice question)*

</details>

### Question 2

What is the main purpose of IPv4 Client Configuration and Reachability?

<details><summary>Reveal answer and explanation</summary>

Troubleshoot common IPv4 host settings and explain private addressing, gateways and DNS.

*(from Lesson 09 knowledge check)*

</details>

### Question 3

You need to calculate the modified EUI-64 interface ID for a host with MAC address 00:1A:2B:3C:4D:5E. What are the two required steps?

<details><summary>Reveal answer and explanation</summary>

Split the MAC in half and insert FFFE in the middle (001A:2B FFFE 3C:4D5E), then flip the 7th bit (the universal/local bit) of the first byte — turning 00 into 02 — giving an interface ID of 021A:2BFF:FE3C:4D5E.

*(new practice question)*

</details>

### Question 4

Which commands or configuration evidence help you verify Cisco IOS CLI and Interface Basics?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
enable
show version
show inventory
show ip interface brief
show interfaces status
show running-config
configure terminal
hostname LAB-SW1
end
copy running-config startup-config
```

*(from Lesson 06 knowledge check)*

</details>

### Question 5

A fault occurs while working with Copper, Fibre and Interface Health. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Evidence Possible meaning Next check --- --- --- CRC/input errors rising Signal/cable/duplex issue Cable, optic, duplex Interface down/down No physical link Peer, patching, power Late collisions Duplex mismatch / legacy issue Both ends settings Low optical receive power Fibre path/optic issue Cleanliness, bends, optic budget.

*(from Lesson 07 knowledge check)*

</details>

### Question 6

Which commands or configuration evidence help you verify Hypervisors, Virtual Machines and Containers?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show interfaces status
show vlan brief
show interfaces trunk
show mac address-table dynamic
```

*(from Lesson 08 knowledge check)*

</details>

### Question 7

A user on a 2.4 GHz network near a microwave oven reports intermittent Wi-Fi drops only while the microwave is running. What is the most likely explanation?

<details><summary>Reveal answer and explanation</summary>

Microwave ovens operate in the same 2.4 GHz band as Wi-Fi and are a well-known common source of RF interference in that band; moving to 5 GHz, which the microwave doesn't affect, would resolve it.

*(new practice question)*

</details>

### Question 8

A Linux server's `ip addr` shows the correct IP and mask, but DNS lookups fail while pinging a known public IP by address succeeds. Where should you look next?

<details><summary>Reveal answer and explanation</summary>

Check `/etc/resolv.conf` (or the equivalent DNS client configuration) for the configured DNS server — the symptom (IP-based reachability fine, name-based reachability failing) isolates the fault to name resolution, not routing or addressing.

*(new practice question)*

</details>

### Question 9

Name a modern wireless security family.

<details><summary>Reveal answer and explanation</summary>

WPA2 or WPA3.

*(from Lesson 11 knowledge check)*

</details>

### Question 10

What is the main purpose of Hypervisors, Virtual Machines and Containers?

<details><summary>Reveal answer and explanation</summary>

Explain the difference between a hypervisor, VM, virtual switch and container, and trace a VM’s traffic to a physical uplink.

*(from Lesson 08 knowledge check)*

</details>

### Question 11

What protocol replaces ARP in IPv6?

<details><summary>Reveal answer and explanation</summary>

IPv6 Neighbor Discovery (NDP), using ICMPv6.

*(from Lesson 05 knowledge check)*

</details>

### Question 12

Which media type would you choose to connect two buildings 2 km apart where no electrical bonding is possible between the sites?

<details><summary>Reveal answer and explanation</summary>

Single-mode fibre: it supports distances well beyond 2 km, and because fibre is not electrically conductive, it avoids ground-potential and electrical-bonding issues that copper would introduce between separate buildings.

*(new practice question)*

</details>

### Question 13

What is attenuation?

<details><summary>Reveal answer and explanation</summary>

Reduction in signal strength as it travels or passes through materials.

*(from Lesson 11 knowledge check)*

</details>

### Question 14

What does a DHCP relay do?

<details><summary>Reveal answer and explanation</summary>

Forwards DHCP messages between client and server subnets.

*(from Lesson 12 knowledge check)*

</details>

### Question 15

Name three common Wi-Fi bands.

<details><summary>Reveal answer and explanation</summary>

2.4 GHz, 5 GHz and 6 GHz.

*(from Lesson 11 knowledge check)*

</details>

### Question 16

A fault occurs while working with Wired and Wireless Client Troubleshooting. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Write down the first failed step. If interface is down, do not begin with DNS. If ARP fails, investigate local Layer 2. If gateway works but remote IP does not, inspect routes/ACL/firewall. If IP works but hostname fails, inspect DNS.

*(from Lesson 13 knowledge check)*

</details>

### Question 17

Does IPv6 use broadcast?

<details><summary>Reveal answer and explanation</summary>

No. IPv6 uses multicast and other mechanisms instead.

*(from Lesson 04 knowledge check)*

</details>

### Question 18

A fault occurs while working with Hypervisors, Virtual Machines and Containers. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

A VM cannot reach the gateway: check its virtual NIC connection, virtual switch/port group, VLAN, host uplink, IP configuration and gateway. Avoid stopping at “the VM is broken.”.

*(from Lesson 08 knowledge check)*

</details>

### Question 19

A container-based application needs to be reachable on the network with its own IP address, separate from the host's IP. What networking mode does this typically require from the container engine?

<details><summary>Reveal answer and explanation</summary>

A bridge (or macvlan) network mode that gives the container its own virtual interface and IP, rather than the default mode where containers share the host's network namespace and IP.

*(new practice question)*

</details>

### Question 20

What does `/64` identify?

<details><summary>Reveal answer and explanation</summary>

A 64-bit network prefix.

*(from Lesson 04 knowledge check)*

</details>

### Question 21

A fault occurs while working with IPv6 Client Configuration Troubleshooting. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Check link state, prefix length, Router Advertisements, default route and whether the destination is in scope. A link-local ping may require an interface identifier. Verify that the address was not mistyped or assigned from the wrong prefix.

*(from Lesson 10 knowledge check)*

</details>

### Question 22

What is the main purpose of Cisco IOS CLI and Interface Basics?

<details><summary>Reveal answer and explanation</summary>

Move confidently between IOS modes, inspect device state, and distinguish administrative from operational interface status.

*(from Lesson 06 knowledge check)*

</details>

### Question 23

A fault occurs while working with DHCPv4: Client, Server and Relay. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

No lease: check VLAN, link, DHCP discover path, relay/helper, server pool availability, exclusions and return route. Wrong gateway/DNS: inspect pool options. Duplicate address: inspect static assignments and lease database.

*(from Lesson 12 knowledge check)*

</details>

### Question 24

Why should DNS be tested separately from IP reachability?

<details><summary>Reveal answer and explanation</summary>

IP connectivity can work while name resolution is broken.

*(from Lesson 09 knowledge check)*

</details>

### Question 25

A DHCP server's pool for VLAN 20 is configured but has run out of available addresses. What symptom would a new client on VLAN 20 experience?

<details><summary>Reveal answer and explanation</summary>

The client would fail to receive a DHCPOFFER and typically self-assign an APIPA address (169.254.x.x on Windows) after enough failed attempts, since no address is available to hand out from an exhausted pool.

*(new practice question)*

</details>

### Question 26

Which commands or configuration evidence help you verify IPv4 Client Configuration and Reachability?

<details><summary>Reveal answer and explanation</summary>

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

*(from Lesson 09 knowledge check)*

</details>

### Question 27

How many bits are in an IPv6 address?

<details><summary>Reveal answer and explanation</summary>

128 bits.

*(from Lesson 04 knowledge check)*

</details>

### Question 28

A host is configured with IP 192.168.5.130/26 and default gateway 192.168.5.190. Are the host and gateway on the same subnet?

<details><summary>Reveal answer and explanation</summary>

No. On a /26, the block containing .130 is 192.168.5.128–.191, so .190 is technically in-range — but you must also check it isn't the broadcast address (.191 is broadcast, .190 is a valid usable host) — in this specific case they ARE on the same subnet and .190 is a valid gateway address, since the usable range is .129–.190.

*(new practice question)*

</details>

### Question 29

A fault occurs while working with IPv4 Client Configuration and Reachability. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

*(from Lesson 09 knowledge check)*

</details>

### Question 30

A host has address 10.4.4.10/23. What is the subnet's network address and broadcast address?

<details><summary>Reveal answer and explanation</summary>

255.255.254.0 (/23) gives a block size of 2 in the third octet, so the subnet is 10.4.4.0/23 with blocks 10.4.4.0 and 10.4.5.0 combined; the network address is 10.4.4.0 and the broadcast address is 10.4.5.255.

*(new practice question)*

</details>

### Question 31

How does a container differ from a full VM?

<details><summary>Reveal answer and explanation</summary>

A container shares the host kernel; a VM runs a guest OS with virtualised hardware.

*(from Lesson 08 knowledge check)*

</details>

### Question 32

Which commands or configuration evidence help you verify IPv6 Client Configuration Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Windows
```powershell
ipconfig /all
route print -6
ping -6 <ipv6-address>
```
Cisco IOS
```text
show ipv6 interface brief
show ipv6 neighbors
show ipv6 route
```

*(from Lesson 10 knowledge check)*

</details>

### Question 33

Which commands or configuration evidence help you verify DHCPv4: Client, Server and Relay?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show ip dhcp binding
show ip dhcp pool
show ip dhcp server statistics
show running-config | include helper-address
```
Example relay config (lab only):
```text
interface vlan 20
ip helper-address 10.10.0.5
```

*(from Lesson 12 knowledge check)*

</details>

### Question 34

What protocol provides IPv6 neighbour discovery?

<details><summary>Reveal answer and explanation</summary>

NDP, carried by ICMPv6.

*(from Lesson 10 knowledge check)*

</details>

### Question 35

A fault occurs while working with Cisco IOS CLI and Interface Basics. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If a command is rejected, check the current mode and interface identifier. If a link remains down after no shutdown, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

*(from Lesson 06 knowledge check)*

</details>

### Question 36

Which UDP ports are commonly used by DHCPv4?

<details><summary>Reveal answer and explanation</summary>

UDP 67 server and UDP 68 client.

*(from Lesson 12 knowledge check)*

</details>

### Question 37

Which commands or configuration evidence help you verify Wired and Wireless Client Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Windows
```powershell
ipconfig /all
arp -a
ping <gateway>
tracert 1.1.1.1
nslookup example.com
```
Linux/macOS
```bash
ip -br address
ip neigh
ip route
traceroute 1.1.1.1
dig example.com
```

*(from Lesson 13 knowledge check)*

</details>

### Question 38

What is the purpose of an SSID?

<details><summary>Reveal answer and explanation</summary>

Identifies a wireless network/service name.

*(from Lesson 11 knowledge check)*

</details>

### Question 39

A host has the IPv6 address fe80::1a2b:3c4d:5e6f:7a8b assigned to its only active interface, with no global address present. What does this tell you?

<details><summary>Reveal answer and explanation</summary>

It has a link-local address (automatically self-assigned, fe80::/10) but has not received a global address via SLAAC or DHCPv6 — it can communicate with devices on its own link only, not beyond its local network, until a global or unique-local address is obtained.

*(new practice question)*

</details>

### Question 40

Name two possible causes of CRC errors.

<details><summary>Reveal answer and explanation</summary>

Damaged/poor cabling, bad connectors, faulty transceivers or signal problems.

*(from Lesson 07 knowledge check)*

</details>

### Question 41

An interface shows 'input errors' increasing but 'collisions' at zero, and the link is full-duplex on both ends. What should you suspect first?

<details><summary>Reveal answer and explanation</summary>

With duplex ruled out (both ends full-duplex, zero collisions, which is expected for full-duplex) and still see input errors, suspect a Layer 1 issue — a bad cable, a failing transceiver/NIC, or electrical interference — rather than a configuration mismatch.

*(new practice question)*

</details>

### Question 42

A macOS laptop can reach other devices on its own subnet but not the internet, and `netstat -nr` shows no default route. What is the most direct fix?

<details><summary>Reveal answer and explanation</summary>

Assign or correct the default gateway (router) on the laptop — without a default route, the OS has no way to forward traffic destined for any other network, even though local-subnet communication works fine via ARP.

*(new practice question)*

</details>

### Question 43

Which prefix identifies link-local addresses?

<details><summary>Reveal answer and explanation</summary>

`FE80::/10`.

*(from Lesson 04 knowledge check)*

</details>

### Question 44

What is the main purpose of IPv6 Client Configuration Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

Identify IPv6 unicast scope, recognise modified EUI-64, and troubleshoot missing prefix/default-router information.

*(from Lesson 10 knowledge check)*

</details>

### Question 45

What is the main purpose of DHCPv4: Client, Server and Relay?

<details><summary>Reveal answer and explanation</summary>

Explain DORA, configure/verify a lab DHCP relay, and troubleshoot client/server/relay issues.

*(from Lesson 12 knowledge check)*

</details>

### Question 46

Which MAC address does a switch learn from an incoming frame?

<details><summary>Reveal answer and explanation</summary>

The source MAC address.

*(from Lesson 05 knowledge check)*

</details>

### Question 47

What do the letters DORA represent?

<details><summary>Reveal answer and explanation</summary>

Discover, Offer, Request, Acknowledgement.

*(from Lesson 12 knowledge check)*

</details>

### Question 48

A technician measures a UTP run at 130 metres between a switch and a wall jack and reports intermittent link drops. What is the most likely cause?

<details><summary>Reveal answer and explanation</summary>

Cat5e/6 copper is rated for a maximum of 100 metres; beyond that, signal attenuation causes exactly this kind of intermittent behaviour. The fix is a fibre run, a repeater, or relocating the switch — not changing speed/duplex settings, which wouldn't address a distance problem.

*(new practice question)*

</details>

### Question 49

What does a switch do with an unknown unicast destination?

<details><summary>Reveal answer and explanation</summary>

It floods the frame within the same VLAN to eligible ports, excluding the ingress port.

*(from Lesson 05 knowledge check)*

</details>

### Question 50

A company requires the strongest available wireless authentication and encryption for a new office. Which protocol should they choose and why not an older one?

<details><summary>Reveal answer and explanation</summary>

WPA3: it replaces WPA2's pre-shared key exchange with the more resistant SAE (Simultaneous Authentication of Equals) handshake and mandates stronger encryption, addressing known weaknesses in WPA2 (and especially the long-deprecated, trivially broken WEP).

*(new practice question)*

</details>

### Question 51

What does ARP map?

<details><summary>Reveal answer and explanation</summary>

An IPv4 address to a MAC address on the local link.

*(from Lesson 05 knowledge check)*

</details>

### Question 52

What is the main purpose of Copper, Fibre and Interface Health?

<details><summary>Reveal answer and explanation</summary>

Diagnose likely cable, optic, speed or duplex issues from interface evidence rather than guessing.

*(from Lesson 07 knowledge check)*

</details>

### Question 53

Which commands or configuration evidence help you verify Copper, Fibre and Interface Health?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

*(from Lesson 07 knowledge check)*

</details>

### Question 54

What is a hypervisor?

<details><summary>Reveal answer and explanation</summary>

Software/firmware that creates and manages virtual machines.

*(from Lesson 08 knowledge check)*

</details>

### Question 55

A host's hypervisor runs three VMs, each needing a different VLAN. What must the hypervisor's physical uplink to the switch be configured as, and why?

<details><summary>Reveal answer and explanation</summary>

An 802.1Q trunk: a single access port can only carry one VLAN, so a trunk is required for the vSwitch to tag each VM's traffic with its own VLAN ID as it leaves the host toward the physical switch.

*(new practice question)*

</details>

### Question 56

What does `::` mean, and how many times may it appear in one address?

<details><summary>Reveal answer and explanation</summary>

One or more consecutive all-zero groups; it may appear once.

*(from Lesson 04 knowledge check)*

</details>

### Question 57

In which scope are Ethernet broadcasts flooded?

<details><summary>Reveal answer and explanation</summary>

Within the VLAN/broadcast domain.

*(from Lesson 05 knowledge check)*

</details>

### Question 58

What is the main purpose of Wired and Wireless Client Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

Use a layered workflow to troubleshoot wired/wireless client connectivity and interpret simple packet captures.

*(from Lesson 13 knowledge check)*

</details>

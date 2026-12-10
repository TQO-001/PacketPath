# Answer key — Mock Exam B

**1.** (IP Routing)

Use these in the lesson lab:

```text
show standby brief
show standby
show vrrp brief
show vrrp
```

**2.** (AI and Network Operations and Management)

Use these in the lesson lab:

Useful concepts
- API: a defined interface for software to request data/actions
- Desired state: what the network should look like
- Idempotence: repeating an operation does not create unintended extra change
- Version control: history and review of changes

**3.** (Switching and Network Access)

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

**4.** (Network Services and Security)

Explain why SFTP/SCP are preferred for secure transfers and verify a lab file copy.

**5.** (Network Services and Security)

Configure and interpret IPv4 standard and extended ACLs, including numbered/named forms and implicit deny.

**6.** (IP Routing)

The OSPF route to 10.5.6.0/24, because it is the longer (more specific) prefix match — longest prefix match always wins over administrative distance when the destination falls under both routes but the prefix lengths differ.

**7.** (Switching and Network Access)

Explain why STP exists and identify root bridge, root port and designated/alternate port roles in Rapid PVST+.

**8.** (Switching and Network Access)

Host IP/mask, VLAN assignment, default gateway, SVI state/routing, ACL/policy and return path.

**9.** (Network Infrastructure and Connectivity)

Troubleshoot common IPv4 host settings and explain private addressing, gateways and DNS.

**10.** (IP Routing)

Router ID.

**11.** (AI and Network Operations and Management)

Central controllers can be a single management dependency; cloud management depends on reachability and service availability; automation can scale mistakes quickly. Use change review, testing, least privilege, logging and rollback.

**12.** (IP Routing)

[110/20]: 110 is the administrative distance for OSPF-learned routes, and 20 is the OSPF cost (metric) to reach that destination via the listed next hop.

**13.** (Switching and Network Access)

An access port in VLAN 10 on the switch side, connected to a regular routed interface on the router — a trunk is unnecessary overhead when only one VLAN needs to cross the link; trunks are for links carrying more than one VLAN.

**14.** (Network Infrastructure and Connectivity)

Software/firmware that creates and manages virtual machines.

**15.** (AI and Network Operations and Management)

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab.

**16.** (IP Routing)

`show ipv6 route`.

**17.** (Network Infrastructure and Connectivity)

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

**18.** (Switching and Network Access)

The bundle will not form correctly (or the mismatched port will be suspended) — EtherChannel member interfaces must match in speed and duplex, among other parameters, for the bundle to come up correctly.

**19.** (IP Routing)

HSRP is a Cisco-proprietary protocol using the terms Active/Standby, while VRRP is an IETF open standard using the terms Master/Backup — otherwise they solve the same first-hop redundancy problem in a conceptually similar way.

**20.** (Switching and Network Access)

Lowest Bridge ID; priority first, then MAC address if needed.

**21.** (Network Services and Security)

An encrypted/protected connection between networks through VPN gateways.

**22.** (Switching and Network Access)

Active.

**23.** (Switching and Network Access)

CDP is Cisco proprietary; LLDP is an open standard.

**24.** (Network Services and Security)

Tunnel mode encapsulates the original IP packet; transport mode protects the payload while retaining the original IP header.

**25.** (Network Infrastructure and Connectivity)

Use these in the lesson lab:

```text
show interfaces gigabitEthernet 1/0/1
show interfaces counters errors
show interfaces transceiver detail
show logging
```

**26.** (AI and Network Operations and Management)

Persona, context/data classification, instructions/task, output format and constraints.

**27.** (IP Routing)

Area 0.

**28.** (Network Services and Security)

Use these in the lesson lab:

```text
show ip arp inspection
show ip arp inspection interfaces
show storm-control
show ipv6 snooping features
show logging
```
Command availability varies by platform/IOS release.

**29.** (Network Services and Security)

SSH.

**30.** (Network Infrastructure and Connectivity)

An IPv4 address to a MAC address on the local link.

**31.** (Switching and Network Access)

Use these in the lesson lab:

```text
show spanning-tree interface gigabitEthernet 1/0/10 detail
show errdisable recovery
show logging
configure terminal
interface gigabitEthernet 1/0/10
spanning-tree portfast
spanning-tree bpduguard enable
```
Use only on an appropriate lab edge port.

**32.** (Network Infrastructure and Connectivity)

Damaged/poor cabling, bad connectors, faulty transceivers or signal problems.

**33.** (Network Services and Security)

Use these in the lesson lab:

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

**34.** (Network Infrastructure and Connectivity)

The client would fail to receive a DHCPOFFER and typically self-assign an APIPA address (169.254.x.x on Windows) after enough failed attempts, since no address is available to hand out from an exhausted pool.

**35.** (IP Routing)

Link-state.

**36.** (Network Infrastructure and Connectivity)

`FE80::/10`.

**37.** (IP Routing)

Area mismatch, subnet mismatch, timers/network-type mismatch, passive interface, MTU or authentication mismatch.

**38.** (Network Infrastructure and Connectivity)

Evidence Possible meaning Next check --- --- --- CRC/input errors rising Signal/cable/duplex issue Cable, optic, duplex Interface down/down No physical link Peer, patching, power Late collisions Duplex mismatch / legacy issue Both ends settings Low optical receive power Fibre path/optic issue Cleanliness, bends, optic budget.

**39.** (Switching and Network Access)

That `channel-group` is configured consistently across all 4 member interfaces, and that the LACP (or PAgP) modes on both switches are compatible (e.g. active/active, not active on one side and on/static on the other).

**40.** (Network Services and Security)

Client-facing access ports.

**41.** (Network Infrastructure and Connectivity)

Explain DORA, configure/verify a lab DHCP relay, and troubleshoot client/server/relay issues.

**42.** (Network Services and Security)

The source MAC addresses permitted on a switch port.

**43.** (Network Infrastructure and Connectivity)

Split the MAC in half and insert FFFE in the middle (001A:2B FFFE 3C:4D5E), then flip the 7th bit (the universal/local bit) of the first byte — turning 00 into 02 — giving an interface ID of 021A:2BFF:FE3C:4D5E.

**44.** (IP Routing)

The OSPFv3 process fails to fully initialise (or won't start) because it still requires a 32-bit router ID, and with no IPv4 address anywhere to derive one from automatically, you must configure the router-id manually.

**45.** (Network Infrastructure and Connectivity)

A container shares the host kernel; a VM runs a guest OS with virtualised hardware.

**46.** (Switching and Network Access)

The switch's default or previously-configured bridge priority happened to be lower than the intended core switch's priority — fix by lowering the intended root's priority (e.g. to 4096 or 8192) so it wins the election instead.

**47.** (Network Infrastructure and Connectivity)

It floods the frame within the same VLAN to eligible ports, excluding the ingress port.

**48.** (IP Routing)

Interpret HSRP and VRRP status and explain how a virtual default gateway improves resilience.

**49.** (Network Services and Security)

Any two of `10/8`, `172.16/12`, `192.168/16`.

**50.** (Network Infrastructure and Connectivity)

Diagnose likely cable, optic, speed or duplex issues from interface evidence rather than guessing.

**51.** (IP Routing)

It has a higher administrative distance than the preferred route and serves as a backup.

**52.** (Network Infrastructure and Connectivity)

Check `/etc/resolv.conf` (or the equivalent DNS client configuration) for the configured DNS server — the symptom (IP-based reachability fine, name-based reachability failing) isolates the fault to name resolution, not routing or addressing.

**53.** (Switching and Network Access)

The VLAN whose frames are sent untagged on a typical 802.1Q trunk.

**54.** (Switching and Network Access)

It could immediately introduce a Layer 2 loop without STP's normal safety delay to detect it — this is exactly why PortFast should be paired with BPDU Guard, which shuts the port down the instant it detects a BPDU, catching this exact mistake.

**55.** (Network Services and Security)

Use these in the lesson lab:

Windows
```powershell
nslookup example.com
nslookup -type=AAAA example.com
nslookup -type=MX example.com
```
Linux/macOS
```bash
dig A example.com
dig AAAA example.com
dig MX example.com
dig -x 192.0.2.10
```

**56.** (AI and Network Operations and Management)

`logging trap 4` (or `logging trap warning`) to limit what's forwarded to the server, alongside a higher local `logging buffered 7` (debugging) level to retain full detail on the device itself.

**57.** (Switching and Network Access)

BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

**58.** (Switching and Network Access)

Connecting an endpoint to a single data VLAN, with possible voice VLAN support.

**59.** (AI and Network Operations and Management)

A trap (or the acknowledged inform variant) — the device pushes the notification immediately when the event occurs, rather than waiting for the NMS to ask.

**60.** (Network Services and Security)

MX (Mail Exchanger) records, which also include a priority value used to determine the preferred order among multiple mail servers.

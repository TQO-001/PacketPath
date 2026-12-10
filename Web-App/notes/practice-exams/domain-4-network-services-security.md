# Domain 20% — Network Services and Security

52 questions. Try each before revealing the answer.

### Question 1

A broadcast storm caused by a Layer 2 loop is consuming most of a switch's bandwidth. Which feature is specifically designed to contain this kind of traffic, independent of whether STP catches the loop itself?

<details><summary>Reveal answer and explanation</summary>

Storm control, which monitors broadcast (and optionally multicast/unicast) traffic rates on a port and takes action (such as shutting the port down) once a configured threshold is exceeded, regardless of the underlying cause.

*(new practice question)*

</details>

### Question 2

What information can a DHCP snooping binding table contain?

<details><summary>Reveal answer and explanation</summary>

IP address, MAC address, VLAN and interface binding information.

*(from Lesson 32 knowledge check)*

</details>

### Question 3

A fault occurs while working with Local Accounts, SSH and AAA with RADIUS/TACACS+. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

SSH failure: verify hostname/domain, keys, username, VTY transport and management reachability. AAA failure: verify server reachability, shared secret, method list, timeouts and local fallback. Never paste credentials into a public repository.

*(from Lesson 27 knowledge check)*

</details>

### Question 4

Name two private IPv4 ranges.

<details><summary>Reveal answer and explanation</summary>

Any two of `10/8`, `172.16/12`, `192.168/16`.

*(from Lesson 29 knowledge check)*

</details>

### Question 5

Which commands or configuration evidence help you verify IPsec VPNs: Remote Access and Site-to-Site?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show crypto ikev2 sa
show crypto ipsec sa
show crypto session detail
show running-config | section crypto
```
These are inspection examples; platform support varies.

*(from Lesson 34 knowledge check)*

</details>

### Question 6

A fault occurs while working with IPv4 ACLs: Standard, Extended, Numbered and Named. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Traffic unexpectedly blocked: check ACL order, implicit deny, wildcard mask, interface and direction (in/out). An ACL can be correct but applied in the wrong place or direction.

*(from Lesson 31 knowledge check)*

</details>

### Question 7

What is the main purpose of IPv4 ACLs: Standard, Extended, Numbered and Named?

<details><summary>Reveal answer and explanation</summary>

Configure and interpret IPv4 standard and extended ACLs, including numbered/named forms and implicit deny.

*(from Lesson 31 knowledge check)*

</details>

### Question 8

Users report that web browsing to a company's own site fails by name but succeeds by typing the IP address directly. Mail to the same domain works fine. Which DNS record is the most likely suspect?

<details><summary>Reveal answer and explanation</summary>

The A (or AAAA) record for the website's hostname — since mail (which relies on the MX record) is unaffected, the fault is isolated to name resolution for the web server specifically, not DNS as a whole.

*(new practice question)*

</details>

### Question 9

Which ports are usually untrusted in DHCP snooping?

<details><summary>Reveal answer and explanation</summary>

Client-facing access ports.

*(from Lesson 32 knowledge check)*

</details>

### Question 10

Which commands or configuration evidence help you verify DNS Records and Name-Resolution Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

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

*(from Lesson 30 knowledge check)*

</details>

### Question 11

What does an A record contain?

<details><summary>Reveal answer and explanation</summary>

An IPv4 address for a name.

*(from Lesson 30 knowledge check)*

</details>

### Question 12

Which commands or configuration evidence help you verify Secure Configuration and Software File Transfer: SFTP/SCP?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show file systems
dir flash:
copy running-config startup-config
copy startup-config scp:
copy scp: flash:
```
Exact prompts and file syntax depend on the platform.

*(from Lesson 28 knowledge check)*

</details>

### Question 13

What happens to traffic not matched by an ACL entry in IOS?

<details><summary>Reveal answer and explanation</summary>

It reaches the implicit deny at the end.

*(from Lesson 31 knowledge check)*

</details>

### Question 14

What is a site-to-site VPN?

<details><summary>Reveal answer and explanation</summary>

An encrypted/protected connection between networks through VPN gateways.

*(from Lesson 34 knowledge check)*

</details>

### Question 15

A rogue DHCP server on an access port starts handing out incorrect gateway addresses to clients. Which Layer 2 security feature specifically prevents this?

<details><summary>Reveal answer and explanation</summary>

DHCP snooping — by treating the port as untrusted and dropping DHCP server messages (offers, acks) arriving from it, only permitting them from explicitly trusted (usually uplink) ports.

*(new practice question)*

</details>

### Question 16

Which commands or configuration evidence help you verify Local Accounts, SSH and AAA with RADIUS/TACACS+?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
username netadmin secret <lab-secret>
ip domain-name lab.local
crypto key generate rsa modulus 2048
line vty 0 4
login local
transport input ssh
show ip ssh
show aaa servers
```
Use lab credentials only; never put real passwords in notes.

*(from Lesson 27 knowledge check)*

</details>

### Question 17

What is the main purpose of Layer 2 Security II: DAI, Storm Control and RA Guard?

<details><summary>Reveal answer and explanation</summary>

Explain what DAI, storm control and RA Guard protect, and diagnose their common misconfiguration symptoms.

*(from Lesson 33 knowledge check)*

</details>

### Question 18

What type of IPv6 message does RA Guard control?

<details><summary>Reveal answer and explanation</summary>

Router Advertisement messages.

*(from Lesson 33 knowledge check)*

</details>

### Question 19

A small office has 15 inside hosts and only one public IP address from their ISP. What NAT configuration allows all 15 to reach the internet simultaneously?

<details><summary>Reveal answer and explanation</summary>

NAT overload (PAT) — translating all inside addresses to the single outside address while differentiating sessions by source port number, allowing many inside hosts to share one public IP.

*(new practice question)*

</details>

### Question 20

What is accounting?

<details><summary>Reveal answer and explanation</summary>

Records activity/session information.

*(from Lesson 27 knowledge check)*

</details>

### Question 21

A fault occurs while working with DNS Records and Name-Resolution Troubleshooting. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

If IP access works but names do not, inspect resolver address and answer. If only one record type fails, diagnose that record type. A CNAME target must itself resolve; MX should point to a hostname, not be confused with the mail server’s address record.

*(from Lesson 30 knowledge check)*

</details>

### Question 22

What is the main distinction between IPsec tunnel and transport modes?

<details><summary>Reveal answer and explanation</summary>

Tunnel mode encapsulates the original IP packet; transport mode protects the payload while retaining the original IP header.

*(from Lesson 34 knowledge check)*

</details>

### Question 23

What does authorisation answer?

<details><summary>Reveal answer and explanation</summary>

What are you allowed to do?

*(from Lesson 27 knowledge check)*

</details>

### Question 24

What is the main purpose of Secure Configuration and Software File Transfer: SFTP/SCP?

<details><summary>Reveal answer and explanation</summary>

Explain why SFTP/SCP are preferred for secure transfers and verify a lab file copy.

*(from Lesson 28 knowledge check)*

</details>

### Question 25

What is the main purpose of IPsec VPNs: Remote Access and Site-to-Site?

<details><summary>Reveal answer and explanation</summary>

Compare remote-access and site-to-site VPNs and explain IPsec tunnel versus transport mode.

*(from Lesson 34 knowledge check)*

</details>

### Question 26

What does port security limit?

<details><summary>Reveal answer and explanation</summary>

The source MAC addresses permitted on a switch port.

*(from Lesson 32 knowledge check)*

</details>

### Question 27

What is the purpose of DHCP snooping?

<details><summary>Reveal answer and explanation</summary>

Helps prevent unauthorised DHCP server messages.

*(from Lesson 32 knowledge check)*

</details>

### Question 28

A company needs permanent, encrypted connectivity between two fixed office locations across the internet, with no user interaction required once established. Which VPN type and mode fit best?

<details><summary>Reveal answer and explanation</summary>

A site-to-site IPsec VPN, typically using tunnel mode, which encapsulates and encrypts the entire original IP packet between the two gateways without any client software needed on end-user devices.

*(new practice question)*

</details>

### Question 29

What is the main purpose of Local Accounts, SSH and AAA with RADIUS/TACACS+?

<details><summary>Reveal answer and explanation</summary>

Configure local management access using SSH and explain authentication, authorisation and accounting with RADIUS/TACACS+.

*(from Lesson 27 knowledge check)*

</details>

### Question 30

An administrator wants every login attempt on a router logged centrally and wants command-level authorisation (so junior staff can run show commands but not configuration commands). Which AAA protocol is the better fit, and why?

<details><summary>Reveal answer and explanation</summary>

TACACS+ — it supports per-command authorisation natively (checking every command against policy), whereas RADIUS combines authentication and authorisation into a single response at login and doesn't offer the same granular, per-command control.

*(new practice question)*

</details>

### Question 31

Which record identifies a mail exchanger?

<details><summary>Reveal answer and explanation</summary>

MX.

*(from Lesson 30 knowledge check)*

</details>

### Question 32

What additional fields can an extended ACL match?

<details><summary>Reveal answer and explanation</summary>

Source/destination, protocol and ports, among other fields.

*(from Lesson 31 knowledge check)*

</details>

### Question 33

A switch port has port security configured with a maximum of 1 MAC address and violation mode 'restrict'. A second device is plugged into the same port via a small unmanaged hub. What happens?

<details><summary>Reveal answer and explanation</summary>

Traffic from the second, unauthorised MAC address is dropped and a violation is logged and counted, but — unlike 'shutdown' mode — the port itself stays up and continues to forward traffic from the original, authorised MAC address.

*(new practice question)*

</details>

### Question 34

A fault occurs while working with Layer 2 Security II: DAI, Storm Control and RA Guard. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

DAI drops: check DHCP snooping bindings, trusted uplinks, static IP hosts and ARP ACL needs. Storm-control events: measure normal traffic before adjusting thresholds. RA Guard issues: verify which interfaces should legitimately receive Router Advertisements.

*(from Lesson 33 knowledge check)*

</details>

### Question 35

A rogue device on an access port begins sending IPv6 Router Advertisements, causing client hosts to pick up an incorrect default gateway. Which feature should be enabled on access ports to prevent this?

<details><summary>Reveal answer and explanation</summary>

IPv6 RA Guard, which drops Router Advertisement messages arriving on ports not explicitly trusted to send them (i.e. ports other than the legitimate router's uplink).

*(new practice question)*

</details>

### Question 36

Which commands or configuration evidence help you verify IPv4 ACLs: Standard, Extended, Numbered and Named?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show access-lists
show ip interface
show running-config | section access-list
configure terminal
ip access-list extended WEB-FILTER
 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443
 deny ip any host 192.168.20.10
 permit ip any any
```
Lab example only; adapt policy deliberately.

*(from Lesson 31 knowledge check)*

</details>

### Question 37

A fault occurs while working with Secure Configuration and Software File Transfer: SFTP/SCP. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

*(from Lesson 28 knowledge check)*

</details>

### Question 38

What does `overload` enable in the IOS PAT example?

<details><summary>Reveal answer and explanation</summary>

Port Address Translation, allowing multiple inside hosts to share an address.

*(from Lesson 29 knowledge check)*

</details>

### Question 39

A fault occurs while working with IPsec VPNs: Remote Access and Site-to-Site. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Tunnel down: verify peer reachability, IKE proposal compatibility, identities, credentials, routing and policy selectors. Tunnel up but no traffic: inspect routes, ACLs, NAT exemption and security associations.

*(from Lesson 34 knowledge check)*

</details>

### Question 40

Which DNS record type would you query to find out which mail servers are responsible for accepting email for a domain, and in what order they should be tried?

<details><summary>Reveal answer and explanation</summary>

MX (Mail Exchanger) records, which also include a priority value used to determine the preferred order among multiple mail servers.

*(new practice question)*

</details>

### Question 41

What does a standard ACL primarily match?

<details><summary>Reveal answer and explanation</summary>

Source IPv4 address.

*(from Lesson 31 knowledge check)*

</details>

### Question 42

A file transfer to a router using TFTP is captured on the wire and the entire configuration file, including any locally-stored passwords, is readable in plaintext. What should replace TFTP for this task?

<details><summary>Reveal answer and explanation</summary>

SCP (or SFTP) over SSH — both authenticate the session and encrypt the data in transit, unlike TFTP, which has no authentication and sends everything in cleartext.

*(new practice question)*

</details>

### Question 43

What do SFTP and SCP use for secure transport?

<details><summary>Reveal answer and explanation</summary>

SSH.

*(from Lesson 28 knowledge check)*

</details>

### Question 44

An extended ACL is written to block host 10.1.1.50 from reaching any destination on TCP port 443, with a final line permitting all other traffic. After applying it, no device in the subnet, including hosts other than .50, can reach anything. What is the likely mistake?

<details><summary>Reveal answer and explanation</summary>

The ACL was likely applied with the specific deny statement after a broader statement that already matched and denied all traffic (entry order matters — the first match wins), or the final 'permit ip any any' line was omitted, leaving only the implicit deny at the end to catch everything.

*(new practice question)*

</details>

### Question 45

What does PAT use to distinguish multiple sessions?

<details><summary>Reveal answer and explanation</summary>

Transport-layer port numbers (along with addresses/protocol context).

*(from Lesson 29 knowledge check)*

</details>

### Question 46

Which commands or configuration evidence help you verify Layer 2 Security II: DAI, Storm Control and RA Guard?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show ip arp inspection
show ip arp inspection interfaces
show storm-control
show ipv6 snooping features
show logging
```
Command availability varies by platform/IOS release.

*(from Lesson 33 knowledge check)*

</details>

### Question 47

What is the main purpose of DNS Records and Name-Resolution Troubleshooting?

<details><summary>Reveal answer and explanation</summary>

Identify A, AAAA, CNAME, MX, NS and PTR records and diagnose common DNS resolution failures.

*(from Lesson 30 knowledge check)*

</details>

### Question 48

An attacker on the same VLAN sends gratuitous ARP replies claiming to own the default gateway's IP address, attempting a man-in-the-middle attack. Which feature stops this, and what does it rely on?

<details><summary>Reveal answer and explanation</summary>

Dynamic ARP Inspection (DAI), which validates ARP packets against the DHCP snooping binding table and drops any ARP reply that doesn't match a known, legitimate IP-to-MAC binding.

*(new practice question)*

</details>

### Question 49

Which IPv4 ACL type must generally be placed as close to the destination as possible, and why?

<details><summary>Reveal answer and explanation</summary>

Standard ACLs, because they can only filter on source address — placing them near the destination avoids accidentally blocking traffic from the correct source to unintended, other destinations it should still be allowed to reach.

*(new practice question)*

</details>

### Question 50

What does authentication answer?

<details><summary>Reveal answer and explanation</summary>

Who are you?

*(from Lesson 27 knowledge check)*

</details>

### Question 51

What does DAI validate?

<details><summary>Reveal answer and explanation</summary>

ARP packets, often against trusted DHCP snooping bindings.

*(from Lesson 33 knowledge check)*

</details>

### Question 52

What does static NAT provide?

<details><summary>Reveal answer and explanation</summary>

A fixed one-to-one address mapping.

*(from Lesson 29 knowledge check)*

</details>

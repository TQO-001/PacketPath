# Lesson 08 — Network Discovery Concepts

## Goal
Understand how network inventory and discovery tools identify devices, without scanning networks you do not have permission to test.

## 1. Discovery sources
Network engineers may discover assets through:
- an existing IP address plan or CMDB
- router and switch tables
- DHCP leases
- DNS records
- SNMP inventory
- approved active probes in a lab

## 2. Start with an inventory
A safer and often more useful first project is to validate a supplied list of IP addresses rather than probe a broad range.

## 3. Python inventory validation
```python
import ipaddress

addresses = ["192.168.1.1", "192.168.1.256", "10.0.0.1"]

for value in addresses:
    try:
        ip = ipaddress.ip_address(value)
        print(value, "valid", ip.version)
    except ValueError:
        print(value, "invalid")
```

## Exercise
Read a small list of IP addresses from a text file, validate each address, and write valid and invalid entries to separate report files.

## Safety and operational note
Only perform active discovery on networks and devices you own or have explicit permission to assess. In OT environments, coordinate with the network/operations owner: even ordinary probes can be disruptive to fragile or legacy devices.

## Check yourself
Why might reading existing switch, DHCP, or asset records be preferable to actively probing every address?

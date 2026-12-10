# Lesson 03 — Network and Host Identification

## Goal
Given an IP address and prefix, identify the subnet, host range, and whether another address is in that subnet.

## 1. The key question
An IP address by itself does not tell you its subnet. You need the prefix or subnet mask too.

For example, `192.168.10.25/24` and `192.168.10.25/26` are the same host address but belong to different network definitions.

## 2. Python interface objects
```python
import ipaddress

interface = ipaddress.ip_interface("192.168.10.70/26")
print(interface.ip)       # host IP
print(interface.network)  # containing network
```

## 3. Membership
```python
network = ipaddress.ip_network("192.168.10.64/26")
candidate = ipaddress.ip_address("192.168.10.100")
print(candidate in network)  # True
```

## 4. Compare networks
```python
a = ipaddress.ip_network("192.168.10.70/26", strict=False)
b = ipaddress.ip_network("192.168.10.100/26", strict=False)
print(a == b)
```

## Exercise
Write a program that asks for two IPv4 interfaces (IP/prefix), then displays each network and whether the two interfaces belong to the same subnet.

## Test
- `192.168.10.70/26` and `192.168.10.100/26` → same subnet
- `192.168.10.70/26` and `192.168.10.130/26` → different subnets

## Check yourself
Why must a subnet mask/prefix be known before deciding which network an IP belongs to?

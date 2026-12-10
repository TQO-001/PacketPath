# Lesson 10 — Mini Project: Network Information Utility

## Goal
Combine Phase 2 skills into a command-line utility.

## Features
Build a menu or command-line program that can:
1. Validate an IP address.
2. Display its version and common classification properties.
3. Accept an IP/prefix and calculate its network.
4. Display subnet mask, network address, broadcast address, host range, and address count.
5. Check whether another IP belongs to a supplied network.
6. Resolve a hostname.
7. Perform an authorised, single-target connectivity check.
8. Read and validate a small CSV inventory.

## Suggested structure
```text
network_info/
├── main.py
├── ip_tools.py
├── dns_tools.py
├── connectivity.py
└── inventory.py
```

Keep each file focused on one responsibility. You can begin with a single file and refactor when it becomes difficult to navigate.

## Quality requirements
- Handle invalid input.
- Use clear function names.
- Avoid repeating the same logic.
- Use timeouts for network operations.
- Do not claim that a failed probe proves a device is offline.
- Test with the lesson's known test cases.

## Portfolio extension
Add a README with:
- purpose
- features
- how to run
- sample output
- limitations
- a diagram of how the modules relate

## Completion checklist
- [ ] IP analyser works
- [ ] Subnet calculator works
- [ ] Membership check works
- [ ] DNS lookup works
- [ ] Connectivity test works in an authorised environment
- [ ] CSV inventory validation works
- [ ] README is written

# Lesson 05 — ICMP and Connectivity Checks

## Goal
Understand ICMP and build a simple, safe connectivity checker for devices you are authorised to test.

## 1. ICMP
ICMP is used by IP networks for control and diagnostic messages. The familiar `ping` utility commonly uses ICMP Echo Request and Echo Reply messages.

A ping response suggests that the target responded to that probe. No response does not prove the device is down: ICMP may be filtered, rate-limited, or blocked.

## 2. Python and ping
Python's standard library does not provide a cross-platform high-level ping function. A beginner-friendly option is to call the operating system's ping command with `subprocess`.

The command's options differ between Windows and Linux. First learn the command in your own terminal, then use `subprocess.run()` with a list of arguments (not a shell command string).

Example pattern:
```python
import subprocess
import platform

target = "127.0.0.1"
system = platform.system().lower()

if system == "windows":
    command = ["ping", "-n", "1", target]
else:
    command = ["ping", "-c", "1", target]

result = subprocess.run(command, capture_output=True, text=True, timeout=5)
print("Return code:", result.returncode)
```

Use only targets you own or are authorised to test. Validate user input and avoid using `shell=True`.

## Exercise
Create a connectivity checker that accepts one IP address, validates it with `ipaddress`, runs one ping, and reports “responded” or “no response” without claiming that no response proves the host is offline.

## Check yourself
Why is “no ping reply” not the same as “device is definitely down”?

# Lesson 01 — Python Fundamentals (Refresher)

> This is a refresher, not a test. Skip sections you confidently know, but run the examples.

## 1. What is Python?

Python is a general-purpose programming language. A program is a set of instructions a computer executes.

In network engineering, Python can help automate repetitive tasks such as processing device inventories, checking IP information, collecting outputs and generating reports.

## 2. Variables

A variable is a name that refers to a value.

```python
hostname = "CORE-SW01"
ip_address = "192.168.10.1"
vlan_id = 10
is_online = True
```

The `=` symbol is the assignment operator. It assigns the value on the right to the name on the left.

## 3. Data types

| Type | Meaning | Example |
|---|---|---|
| `str` | Text | `"SW-01"` |
| `int` | Whole number | `10` |
| `float` | Decimal number | `45.5` |
| `bool` | True or False | `True` |

```python
print(type(hostname))
print(type(vlan_id))
print(type(is_online))
```

Quotation marks matter: `10` is an integer, while `"10"` is text.

## 4. Input and output

```python
device = input("Enter device name: ")
print(f"Device: {device}")
```

`input()` returns a string, even if the user types digits. Convert it when numeric behaviour is required:

```python
vlan_id = int(input("Enter VLAN ID: "))
```

## 5. Operators

Arithmetic operators include `+`, `-`, `*`, `/`, `//`, `%`, and `**`.

Comparison operators include `==`, `!=`, `<`, `>`, `<=`, and `>=`.

Boolean operators include `and`, `or`, and `not`.

```python
host_bits = 32 - 24
total_addresses = 2 ** host_bits
print(total_addresses)  # 256
```

## 6. Conditions

```python
is_online = True

if is_online:
    print("Device is marked online")
else:
    print("Device is marked offline")
```

Indentation defines which statements belong to a block.

## 7. Loops

```python
devices = ["SW-01", "SW-02", "RTR-01"]

for device in devices:
    print(device)
```

A `while` loop repeats while its condition is true:

```python
attempts = 0

while attempts < 3:
    print("Attempt", attempts)
    attempts += 1
```

## 8. Collections

- **List:** ordered, mutable collection: `devices = ["SW-01", "SW-02"]`
- **Tuple:** ordered collection often used for fixed groupings: `pair = ("IP", "192.168.1.1")`
- **Dictionary:** key/value mapping: `device = {"name": "SW-01", "ip": "192.168.1.1"}`
- **Set:** collection of unique values: `vlans = {10, 20, 30}`

```python
device = {"hostname": "SW-01", "ip": "192.168.1.1"}
print(device["ip"])
```

## 9. Functions

```python
def describe_device(hostname):
    return f"Device: {hostname}"

print(describe_device("SW-01"))
```

`return` gives a value back to the caller. `print()` displays text.

## 10. Exceptions

```python
try:
    vlan_id = int(input("VLAN ID: "))
except ValueError:
    print("Please enter a whole number.")
```

Exceptions let a program handle certain errors rather than stopping unexpectedly.

## 11. Formatting

```python
hostname = "SW-01"
ip = "192.168.1.1"

print(f"{hostname:<12} {ip}")
```

The `<12` left-aligns the value in a field 12 characters wide.

## Exercise — Device information

Create a program that stores and displays:
- hostname
- IP address
- VLAN ID
- uptime in days
- online status

Display each value and its data type.

## Knowledge check
1. What is the difference between `10` and `"10"`?
2. What does `input()` return?
3. When might a function return a value rather than print it?
4. What does `try/except` help you handle?

If these are comfortable, move to Phase 2.

---
title: Durg Multi Layer Defence Software
description: "Durg adds layers of protection to a personal Windows PC in the era of AI: safety checks, ransomware response, locked folders and encrypted safes. Work in progress."
seo_title: "Durg: Multi layer defence for a personal Windows PC"
order: 20
theme: cyber-defence
status: building
kind: Security software for Windows
tagline: Extra layers of protection for a personal computer in the era of AI.
art: walls
availability: Work in progress. There is no download yet.
runs_on: Windows 11, 64-bit
about_first: true
abilities:
  - name: Safety check
    does: More than 70 checks of the computer, a score out of 10, and clear steps to improve it.
  - name: One-click fixes
    does: More than 20 fixes, each with an undo.
  - name: Ransomware response
    does: Stops the program, cuts the internet connection, and restores damaged files from a copy.
  - name: Protected folders
    does: Up to five folders that can be locked against changes.
  - name: Encrypted safes
    does: Private storage that opens with a password, a recovery code or a USB key.
  - name: Encrypted backup
    does: Copies of your files, with a weekly check that they can be restored.
  - name: Program and script control
    does: You decide which programs and scripts may run.
  - name: Network rules
    does: Rules for each program, and one switch that turns the internet off.
next_up:
  - Private folders that unapproved programs can't read
  - Pausing an unknown program and asking you first
  - A lock against switching Durg off
  - A link checker
  - A check for leaked passwords
  - A warning about harmful commands you copy
  - Protection for saved passwords
  - Email alerts
  - A signed public release
  - Rule updates over the internet
  - A dashboard for small offices
specs:
  - name: System
    is: 64-bit Windows 11
  - name: Protection service
    is: Written in Rust
  - name: Window
    is: React and TypeScript, with Tauri
  - name: Windows driver
    is: Written in C, in development
  - name: Safes
    is: AES-256-GCM, with a new key for every file
  - name: Passwords
    is: Argon2id
  - name: File integrity
    is: SHA-256
  - name: Rule updates
    is: Signed with Ed25519 and ML-DSA-65 (FIPS 204)
  - name: Backup engine
    is: restic
  - name: Privacy
    is: Works offline, needs no account and sends no usage data
extra_title: Post-quantum signatures
extra: "Durg's rule updates carry two signatures, Ed25519 and ML-DSA-65, a post-quantum standard chosen with future quantum computers in mind. Its safes use AES-256-GCM encryption."
# For the guide
aka: [durg, "दुर्ग", "durg software", "durg defence", "multi layer defence", "multi layer defence software"]
hi: "AI के दौर में अपने Windows कंप्यूटर के लिए सुरक्षा की अतिरिक्त परतें। यह अभी बन रहा है।"
hi_get: "यह अभी बन रहा है। डाउनलोड अभी नहीं है।"
hi_runs: "Windows 11, 64-bit"
---
## What Durg is

Durg means fort, and it builds walls around a personal Windows computer.

AI makes it easier to write convincing scams and new harmful programs. So Durg looks at what a program does, and not only at whether it is already known.

It works alongside your antivirus. It is made for home users, and for small offices that have no IT team.

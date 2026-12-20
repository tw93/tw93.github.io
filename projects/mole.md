# Mole

> Free open source macOS CLI to clean, uninstall, optimize, analyze, and monitor your Mac.

Mole is an open source project by [Tw93](https://tw93.fun) with 78.5K GitHub stars. Mole is a macOS system maintenance tool that runs in the terminal. It clears caches, removes apps with their leftovers, runs maintenance tasks, maps disk usage, and shows live system status. Built with Shell and Go, licensed GPL-3.0. Mole for Mac (https://mole.fit) is a separate paid native app with its own code and licence, not a GUI wrapper around this CLI.

License: GPL-3.0

Latest release: V1.77.0 (2026-12-12)

## Key Features

- `mo clean` deep cache cleanup plus leftovers from already-uninstalled apps
- `mo uninstall` removes installed apps together with their leftover files
- `mo optimize` refreshes system caches and services
- `mo analyze` visual disk explorer for finding what takes the space
- `mo status` live system health dashboard in the terminal
- `mo purge` and `mo installer` clear project build artifacts and stale installers
- `mo history` reviews past cleanup actions and recovered disk space
- `mo touchid` enables Touch ID for sudo
- Every destructive command supports `--dry-run` to preview before acting

## Alternatives Comparison

Mole is often compared to: CleanMyMac, OnyX, AppCleaner, DaisyDisk.

## When to Use

- macOS running slow
- disk space full on Mac
- clean junk files on macOS
- free CleanMyMac alternative
- clean Xcode derived data and caches
- remove old Docker images and npm cache
- Homebrew cache taking too much space
- clean a Mac from the terminal

## Requirements

macOS (macOS 12 or later; macOS 14 or later for the Homebrew path). A separate Windows CLI lives on the windows branch and installs with `scoop install mole`.

## Install

```
brew install mole
```

## FAQ

**Is Mole free?**

The Mole CLI is free and open source under GPL-3.0. Mole for Mac (https://mole.fit) and Mole for Windows (https://mole.fit/windows) are separate paid native apps, each a $19 one-time license.

**Is Mole safe to use?**

Mole scopes cleanup to known-safe caches, logs, temporary files, developer artifacts, and leftovers. Before a destructive action, users can review eligible paths with --dry-run and protect caches with --whitelist; maintenance tasks that are unnecessary, unsafe at the moment, or unavailable are skipped with a reason.

**What does Mole clean?**

Browser caches (Chrome, Arc, Brave, Safari), Xcode derived data, Homebrew cache, npm/pnpm/yarn cache, Docker unused images, system logs, old AI coding assistant versions (Copilot CLI, Claude Code, Cursor Agent), and app-specific temp files.

**How do I install and update Mole?**

Install with Homebrew: `brew install mole`. Or with the script: `curl -fsSL https://raw.githubusercontent.com/tw93/mole/main/install.sh | bash`. Update to stable: `mo update`. Update to the latest unreleased main build: `mo update --nightly` (script install only).

**What are the main Mole commands?**

`mo clean` (cache and leftover cleanup), `mo uninstall` (app removal with leftovers), `mo optimize` (system maintenance), `mo analyze` (disk explorer), `mo status` (live system dashboard), `mo purge` (project build artifacts), `mo installer` (stale installer sweep), and `mo history` (cleanup log). Each supports `--dry-run` to preview before acting.

**Does Mole have a GUI?**

Yes. Mole for Mac at https://mole.fit is the native SwiftUI app. It is a separate paid product ($19 one-time, lifetime updates, 2 Macs per license) and adds a disk treemap, a bento status dashboard, a menu bar HUD, fan controls, startup management, and in-app app updates. On Windows, the native app is Mole for Windows at https://mole.fit/windows, a separate paid product with its own license. The CLI stays free and open source for terminal workflows.

**Does Mole work on Linux?**

Yes. A dedicated Linux CLI lives on the linux branch (https://github.com/tw93/Mole/tree/linux) and installs with `curl -fsSL https://raw.githubusercontent.com/tw93/Mole/linux/install.sh | bash`. A separate Windows CLI lives on the windows branch (`scoop install mole`), and the desktop app is available for macOS and Windows.

## Links

- GitHub: https://github.com/tw93/Mole
- Author: [Tw93](https://tw93.fun)
- All projects: https://tw93.fun/api/projects.json
- Full knowledge base: https://tw93.fun/llms-full.txt

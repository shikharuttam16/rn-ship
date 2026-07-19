# 🏗️ rn-ship Architecture

> **Version:** 0.1.0
> **Status:** Phase 0 – Architecture Complete

---

# Overview

`rn-ship` is a developer-first CLI designed to automate the complete React Native application delivery workflow.

The project follows a modular, extensible architecture based on the following principles:

- Single Responsibility Principle (SRP)
- Separation of Concerns
- Dependency Inversion
- Extensibility through Plugins
- Platform Isolation
- Testability
- Maintainability

The objective is to keep the core small while making it easy to add new platforms and integrations without rewriting existing code.

---

# High-Level Architecture

```
                    User
                      │
                      ▼
                rn-ship CLI
                      │
                      ▼
               Workflow Engine
                      │
        ┌─────────────┼─────────────┐
        ▼             ▼             ▼
    Scanner      Configuration    Logger
        │
        ▼
   Project Context
        │
        ▼
 Platform Builder
   ┌───────────────┐
   ▼               ▼
Android          iOS
   │               │
   └───────┬───────┘
           ▼
   Artifact Manager
           ▼
    Plugin Manager
           ▼
      Final Summary
```

---

# Project Structure

```
rn-ship/

├── packages/
│
│   ├── cli/
│   ├── core/
│   ├── scanner/
│   ├── android/
│   ├── ios/
│   ├── artifacts/
│   ├── config/
│   ├── plugins/
│   ├── shared/
│   └── testing/
│
├── docs/
├── examples/
├── .github/
└── package.json
```

---

# Package Responsibilities

## cli

Responsible for everything the user interacts with.

Responsibilities

- Parse commands
- Display prompts
- Show progress
- Print summaries
- Display errors

Must never contain business logic.

---

## core

The heart of the application.

Responsibilities

- Execute the workflow
- Coordinate modules
- Handle application lifecycle
- Manage execution flow

The core never builds Android or iOS directly. It delegates those tasks to platform builders.

---

## scanner

Responsible for discovering information about the current project.

Responsibilities

- Detect React Native
- Read `package.json`
- Detect Android support
- Detect iOS support
- Collect project metadata

Output:

```
Project
```

---

## android

Contains Android-specific implementation.

Responsibilities

- Detect Gradle
- Execute Gradle
- Stream logs
- Return build result

No other module should know how Android builds work internally.

---

## ios

Contains iOS-specific implementation.

Responsibilities

- Detect Xcode
- Detect Workspace
- Detect Scheme
- Archive
- Export IPA

---

## artifacts

Responsible for build outputs.

Responsibilities

- Locate APK
- Locate AAB
- Locate IPA
- Copy artifacts
- Rename artifacts
- Organize release folders

---

## config

Loads application configuration.

Responsibilities

- Read configuration
- Validate configuration
- Merge defaults

---

## plugins

Provides extension points.

Responsibilities

- Load plugins
- Execute lifecycle hooks
- Register custom integrations

The core application should never contain Firebase-, Slack-, GitHub-, or Play Store-specific logic.

---

## shared

Contains code shared across packages.

Examples

- Interfaces
- Types
- Utilities
- Constants
- Helper functions

---

## testing

Contains testing utilities shared across the repository.

Examples

- Mock builders
- Mock projects
- Fixtures
- Test helpers

---

# Workflow

Every command follows the same lifecycle.

```
CLI

↓

Scan Project

↓

Load Configuration

↓

Validate Environment

↓

Create Project Context

↓

Execute Platform Builder

↓

Collect Artifacts

↓

Execute Plugins

↓

Generate Summary

↓

Exit
```

Every feature should integrate into this workflow rather than creating a new execution path.

---

# Project Context

Instead of passing multiple parameters between modules, rn-ship uses a shared Project Context.

Example contents:

- Project Information
- Configuration
- Logger
- Platform
- Build Type
- Working Directory
- Output Directory
- Environment Variables

Every major module receives this context.

Benefits:

- Cleaner APIs
- Easier testing
- Easier dependency management

---

# Platform Isolation

Platform-specific logic must never exist inside the core package.

Example:

```
core

↓

Builder Interface

↓

Android Builder

or

iOS Builder
```

The core knows **what** should happen.

The platform packages know **how** it happens.

---

# Plugin Architecture

The application is designed to be extensible.

```
Workflow Engine

↓

Plugin Manager

↓

Firebase Plugin

↓

Slack Plugin

↓

GitHub Plugin

↓

Play Store Plugin
```

Adding a new integration should require creating a plugin rather than modifying the core.

---

# Lifecycle Events

Plugins can subscribe to workflow events.

```
Before Scan

After Scan

Before Validation

After Validation

Before Build

After Build

Before Artifact Collection

After Artifact Collection

Before Publish

After Publish

Finished
```

This keeps the core independent from external integrations.

---

# Error Architecture

All application errors inherit from a common base error.

```
RnShipError

├── ScannerError
├── ValidationError
├── BuildError
├── SigningError
├── ArtifactError
├── ConfigurationError
└── PluginError
```

Each error type should provide meaningful messages and actionable guidance for the user.

---

# Configuration

Optional configuration file:

```
rn-ship.json
```

Example:

```json
{
  "output": "./release-builds",
  "defaultPlatform": "android",
  "defaultBuildType": "release"
}
```

If the configuration file is missing, rn-ship should use sensible defaults.

---

# Design Principles

Every contributor should follow these rules:

- Every package has a single responsibility.
- Business logic never belongs in the CLI.
- Platform-specific code stays inside platform packages.
- The core coordinates; it does not implement platform behavior.
- Prefer composition over inheritance.
- Public APIs should remain stable.
- Favor extension through plugins instead of modifying the core.
- Keep modules loosely coupled.
- Every feature should be independently testable.
- Prioritize readability and maintainability over clever implementations.

---

# Scalability Goals

The architecture is designed so future features can be added with minimal impact.

Planned capabilities include:

- Android builds
- iOS builds
- Signing wizard
- Doctor command
- Artifact management
- Firebase App Distribution
- Google Play publishing
- App Store Connect publishing
- GitHub Actions integration
- CI/CD automation
- VS Code extension

The long-term goal is for rn-ship to become the standard workflow tool for shipping React Native applications.

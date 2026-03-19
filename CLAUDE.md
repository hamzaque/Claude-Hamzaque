# CLAUDE.md

This file provides guidance for AI assistants working with the Claude-Hamzaque repository.

## Project Overview

Claude-Hamzaque is a project repository owned by **hamzaque**. This document serves as the canonical reference for AI assistants contributing to the codebase.

## Repository Structure

```
Claude-Hamzaque/
├── CLAUDE.md          # AI assistant guidelines (this file)
└── (project files)    # To be added as the project develops
```

> **Note:** This repository is in its initial setup phase. Update this section as the project structure evolves.

## Development Workflow

### Branch Conventions

- Feature branches should follow the pattern: `claude/<description>-<id>`
- Always develop on your assigned feature branch
- Never push directly to `main` without explicit permission

### Commit Practices

- Write clear, descriptive commit messages
- Use conventional commit format when applicable: `type: description`
  - Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`
- Keep commits focused and atomic

### Git Operations

- Push with: `git push -u origin <branch-name>`
- Fetch specific branches: `git fetch origin <branch-name>`
- On network failures, retry up to 4 times with exponential backoff (2s, 4s, 8s, 16s)

## Code Conventions

- Prioritize readability and simplicity
- Avoid over-engineering — only add what is directly needed
- Do not introduce security vulnerabilities (XSS, SQL injection, command injection, etc.)
- Follow existing patterns in the codebase when adding new code

## Testing

- Run the full test suite before pushing changes
- Add tests for new features and bug fixes
- Do not push code that breaks existing tests

## Key Guidelines for AI Assistants

1. **Read before writing** — always understand existing code before modifying it
2. **Minimal changes** — make only the changes that are directly requested
3. **No unnecessary files** — prefer editing existing files over creating new ones
4. **Security first** — never introduce OWASP top 10 vulnerabilities
5. **No secrets** — never commit `.env` files, credentials, or API keys
6. **Keep this file updated** — when the project structure or conventions change, update CLAUDE.md accordingly

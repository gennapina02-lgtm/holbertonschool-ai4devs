AI Configuration – IDE Workflow Integration
1. Overview

This document describes the configuration of AI coding assistants for the IDE Workflow Integration project.

The objective is to improve development productivity, maintain consistent coding standards, automate repetitive tasks, and support code quality through AI-powered workflows.

AI Assistant: GitHub Copilot
IDE: Visual Studio Code
Configuration File: .copilot-settings.yaml

2. AI Assistant Setup
Required Tools
Visual Studio Code
GitHub Copilot extension
GitHub Copilot Chat extension
Git
Python
Node.js
Installation Steps
Open Visual Studio Code.
Navigate to the Extensions Marketplace.
Search for GitHub Copilot.
Install GitHub Copilot.
Install GitHub Copilot Chat.
Sign in using a GitHub account.
Enable Copilot code suggestions.
Open the Copilot Chat interface.
Configure the project coding instructions.
Verify that AI suggestions work correctly.
3. Language-Specific Configuration
Python
Follow the Black formatting style.
Use type hints for functions and variables where appropriate.
Follow PEP 8 conventions.
Include docstrings for public functions.
Handle exceptions appropriately.
Write unit tests for important functions.
JavaScript
Follow Airbnb JavaScript style conventions.
Use semicolons.
Prefer const and let over var.
Use descriptive variable names.
Handle asynchronous operations appropriately.
Include error handling.
JSON
Use valid JSON syntax.
Use double quotes for keys and string values.
Maintain consistent indentation.
Avoid trailing commas.
YAML
Use two spaces for indentation.
Avoid tab characters.
Use descriptive property names.
Validate YAML syntax before committing.
4. Specialized AI Workflows
Workflow 1: Automated Code Review

Purpose: Review source code and identify potential quality issues.

AI instructions:

Check code readability.
Identify security vulnerabilities.
Identify performance problems.
Detect duplicated code.
Check error handling.
Suggest improvements.

Expected result:

A code review summary containing identified issues and recommended improvements.

Workflow 2: Documentation Generator

Purpose: Generate and maintain technical documentation.

AI instructions:

Generate function descriptions.
Document API endpoints.
Explain parameters and return values.
Generate README documentation.
Keep documentation consistent with the implementation.

Expected result:

Clear and structured technical documentation.

Workflow 3: Unit Test Generator

Purpose: Improve test development productivity.

AI instructions:

Generate unit tests.
Include normal and edge cases.
Test invalid inputs.
Identify missing test coverage.
Use the project's existing testing framework.

Expected result:

A collection of tests that can be executed and reviewed by developers.

5. Security Guidelines
Never include passwords or API keys in prompts.
Never commit authentication tokens.
Review AI-generated code before accepting suggestions.
Validate AI-generated security-related changes.
Avoid exposing sensitive project information.
Use environment variables for secrets.
6. Productivity Goals

The AI configuration aims to:

Reduce repetitive coding tasks.
Improve code quality.
Accelerate debugging.
Generate documentation faster.
Improve test coverage.
Encourage consistent coding standards.
7. Verification Checklist
GitHub Copilot installed.
GitHub Copilot Chat enabled.
GitHub authentication completed.
Python rules configured.
JavaScript rules configured.
JSON and YAML rules configured.
Code review workflow documented.
Documentation generator workflow documented.
Unit test workflow documented.
Configuration file reviewed.
8. Expected Outcome

The IDE Workflow Integration project will have documented AI coding standards and specialized workflows to support software development.

The configuration provides a consistent reference for developers using AI assistance across different programming languages.

Repository: holbertonschool-ai4devs

Directory: ide_workflow_integration

File: ai_config.md

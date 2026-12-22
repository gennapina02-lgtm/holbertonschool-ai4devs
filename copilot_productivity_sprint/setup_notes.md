Setup Notes – IDE and AI Coding Assistant
1. Overview
This document describes the setup and configuration of the development environment for the Copilot Productivity Sprint.

The goal is to prepare an IDE with an AI coding assistant to improve development productivity, generate code suggestions, explain code, and assist with debugging and testing.

2. IDE
Visual Studio Code (VS Code)

IDE: Visual Studio Code
Publisher: Microsoft
Version: Latest stable release (as of December 2026)
Operating system: Windows, macOS, or Linux
Programming languages: Python, JavaScript, JSON, and YAML
Official download: https://code.visualstudio.com/

3. AI Coding Assistant
GitHub Copilot

GitHub Copilot is an AI-powered coding assistant that provides:

Intelligent code completion.
Code generation.
Code explanations.
Debugging assistance.
Test generation.
Documentation suggestions.
Official website: https://github.com/features/copilot

4. Required Extensions
The following extensions are recommended:


Extension	Purpose
GitHub Copilot	AI-powered code completion
GitHub Copilot Chat	AI conversational coding assistance
Python	Python language support
YAML	YAML syntax highlighting and validation
Prettier	Code formatting
REST Client	Test HTTP API requests
5. Tool Versions

Tool	Version
Visual Studio Code	Latest stable
GitHub Copilot	Latest available
GitHub Copilot Chat	Latest available
Python	3.12+
Git	2.40+
Node.js	20+
Note: These are recommended versions or minimum targets, not verified installed versions. Record the actual installed versions after setup.

6. Installation Steps
Step 1: Install Visual Studio Code
Visit https://code.visualstudio.com/.
Download VS Code for your operating system.
Run the installer.
Open Visual Studio Code.
Step 2: Install GitHub Copilot
Open Visual Studio Code.
Navigate to Extensions (Ctrl + Shift + X).
Search for GitHub Copilot.
Install the official GitHub extension.
Install GitHub Copilot Chat if it is not installed automatically.
Step 3: Authenticate GitHub
Open the Accounts menu in VS Code.
Select Sign in to use GitHub Copilot.
Authenticate through your browser.
Authorize Visual Studio Code.
Return to VS Code.
Verify that Copilot is active.
An eligible GitHub Copilot plan or Copilot Free access is required.

Step 4: Install Supporting Extensions
Install the following extensions through the VS Code Marketplace:

Python
YAML
Prettier
REST Client
Step 5: Configure the Workspace
Open the project folder in VS Code.
Enable workspace trust when appropriate.
Open the Copilot Chat panel.
Verify that inline code suggestions are enabled.
Confirm that YAML and JSON files have syntax highlighting.
7. AI Assistant Configuration
GitHub Copilot should be used to:

Generate initial code structures.
Explain unfamiliar functions.
Suggest improvements to existing code.
Identify potential bugs.
Generate unit tests.
Create technical documentation.
Review API specifications.
Example Prompts
Code Generation: "Generate a Python function that validates user input."

Debugging: "Analyze this code and identify possible errors."

Testing: "Generate unit tests for this function, including edge cases."

Documentation: "Create clear documentation explaining this API endpoint."
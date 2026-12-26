---
title: "Onboarding and setup"
description: "Set up Carbon MCP, connect your preferred AI client, and install the tools needed to access Carbon resources."
---

## Before you begin

To use Carbon MCP, connect it to a supported AI client and complete the required setup steps. After setup is complete, your AI client can retrieve Carbon documentation, components, design tokens, icons, guidance, and code directly from the source.

### Prerequisites

Carbon MCP uses IBMid (w3id for IBMers) for authentication. If you do not have one, [create an IBMid](https://www.ibm.com/account/reg/us-en/signup?formid=urx-19776&_gl=1*1rw3rzq*_ga*MTM1OTQ3NzExMy4xNzg4NTI3Njg3*_ga_FYECCCS21D*czE3OTAxMDY2OTYkbzE0JGcwJHQxNzkwMTA2Njk5JGo1NyRsMCRoMA..) before continuing.

## Connect to the Carbon MCP server

Connect your AI client to the Carbon MCP server using the server configuration provided for your environment. Once connected, your AI client can access Carbon MCP tools and retrieve Carbon resources during AI interactions.

The Carbon MCP server is hosted remotely. Use this endpoint in your AI client:

```markdown
https://mcp.carbondesignsystem.com/mcp
```

Most AI clients support OAuth authentication. To connect, add the server URL as a remote MCP server and sign in with your IBMid when prompted. For clients that use an `mcp.json` configuration file, use the following minimal configuration:

```json
{
  "mcpServers": {
    "carbon-mcp": {
      "type": "streamable-http",
      "url": "https://mcp.carbondesignsystem.com/mcp"
    }
  }
}
```

### Token and session ID

If your client does not support OAuth discovery, you can authenticate using a token and session ID instead.

1. Generate a [token and session ID](https://mcp.carbondesignsystem.com/mcp/auth/ibmid/web?_gl=1*110h5uo*_ga*MTM1OTQ3NzExMy4xNzg4NTI3Njg3*_ga_FYECCCS21D*czE3OTAxMDY2OTYkbzE0JGcxJHQxNzkwMTA4MzYxJGoyMCRsMCRoMA..).
2. Copy your credentials and add them to your Carbon MCP configuration.

## Set up your AI client and install the carbon-builder skill

Carbon MCP works with several AI clients. Each client requires two steps: connecting your client to the Carbon MCP server and installing the carbon-builder skill, which gives your AI the Carbon-specific context it needs to follow Carbon conventions, use the right components, and produce consistent output. Select your client to get started.

### IBM Bob

IBM Bob is an AI coding assistant from IBM. Install Carbon MCP from the Bob Marketplace to give Bob direct access to Carbon components, tokens, icons, guidance, and code.

### Install Carbon MCP and the Carbon Builder skill in IBM Bob

Install the **carbon** plugin from Bob’s plugin catalog. It adds Carbon MCP and the
Carbon Builder skill in one step.

**Install the plugin**

1. In Bob, select the **Settings** (gear) icon at the top right.
2. Select **Plugins**.
3. Select **View catalog**.
4. Search for **Carbon**.
5. Select **carbon** (by Carbon Design System).
6. Select **Install**, then **Global**.

**Tip**: Global makes Carbon available in all your projects. Choose **Workspace** to limit it to the open project.

### Authenticate and sign in

7. Bob shows **1 MCP server needs authentication**. Select **Open settings**.
8. In the **carbon** row, select **Authenticate**.
9. A browser page opens. Select **Authorize**.
10. Log in with your **IBMid** if asked.
11. When you see **Authentication complete**, close the tab and go back to Bob.
12. The **carbon** row now shows **Connected**.

**Check the skill**

13. The Carbon Builder skill has also been installed. To verify this, in Bob Settings, select **Skills**. You should see **carbon:carbon-builder**. Its toggle is set by the plugin and is disabled, but the skill is properly installed.

### Claude Desktop

Claude Desktop is Anthropic's desktop AI application. Add Carbon MCP as a custom connector.

### Install Carbon MCP in Claude Desktop

Add Carbon MCP from the Claude directory:

1. Open Settings. In the left column, select **Connectors** (Note: On claude.ai in a web browser, the same page is at claude.ai/customize/connectors).
2. Select **Discover** to browse the directory, search for "**Carbon MCP**", and open its page.
3. Select **Connect to Claude**.
4. Sign in with your IBMid on the page that opens (Claude desktop app opens it in your browser), review the access requested, and approve it.
5. Back on the Connectors page, Carbon MCP is listed under **Your connectors** with the status Connected.

Use it in a conversation:

1. In the message box select +, then **Connectors**, and make sure the Carbon MCP toggle is on for that chat.
2. The first time Claude calls a Carbon MCP tool it may ask for approval. Choose Allow once or Always allow. You can change this later on the connector's page under Tool permissions.

### Install the carbon-builder skill in Claude Desktop

1. Download the [carbon-builder skill](https://github.com/carbon-design-system/carbon-mcp/raw/main/public/skills/carbon-builder.zip ). Claude Desktop accepts the compressed file directly. There is no need to extract it before uploading.
2. Open **Settings > Capabilities** and ensure Cloud code execution and file creation is enabled.
3. Navigate to **Customize > Skills**.
4. Click **+** to upload a skill and select the downloaded `carbon-builder.zip`.

Claude Desktop activates the skill automatically based on its description. You can verify it appears in your Skills list and toggle it on or off from there.

**Note:** Custom skills are private to your account. Each team member will need to upload the skill individually.

### Cursor

Cursor is an AI-powered code editor. Add Carbon MCP using the deeplink or manually through the command palette.

### Install Carbon MCP in Cursor

Click the deeplink to add Carbon MCP automatically, or set it up manually:

1. Open the command palette.
2. Select **View: Open MCP Settings**.
3. Click **Add custom MCP**. A configuration file opens where you can add your MCP servers.
4. Add the following configuration:

```json
{
  "mcpServers": {
    "carbon-mcp": {
      "type": "streamable-http",
      "url": "https://mcp.carbondesignsystem.com/mcp"
    }
  }
}
```

5. Save and close the file.
6. Log in with your IBMid when Cursor prompts you.
7. Quit and relaunch Cursor.

### Install the carbon-builder skill in Cursor using npx

Requires Node.js and npm. These commands work on macOS, Linux, and Windows PowerShell.

**a. Project-scoped (recommended for teams)**

Open a terminal at your project root and run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -a cursor
```

**b. Global**

 To make the skill available across your projects, run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -g -a cursor
```

Project scope is the default; `-g` selects global installation, and `-a cursor` targets Cursor.

For team sharing, choose **Copy** when prompted for the installation method, or append `--copy` to the project command. Then commit `.cursor/skills/carbon-builder/`  to your repository.

**Verify the installation**

1. Confirm that `SKILL.md` exists in `.cursor/skills/carbon-builder/` at your project root, or in `~/.cursor/skills/carbon-builder/` for a global installation.
2. Restart Cursor and open your project.
3. Ask Agent to use the `carbon-builder` skill.
4. Verify that `carbon-mcp` is configured and enabled as an MCP server in Cursor’s settings.

**Note:** Installing the skill does not configure the Carbon MCP server. Configure the server separately to enable its tools.

### Install the carbon-builder skill in Cursor manually

Download the [carbon-builder skill](https://github.com/carbon-design-system/carbon-mcp/raw/main/public/skills/carbon-builder.zip) and extract it.

Run the commands below from the directory containing the extracted `carbon-builder` folder. Copy the entire folder, including `SKILL.md` and the `references/` directory.

**a. Project-scoped (recommended for teams)**

macOS and Linux:

```json
mkdir -p /path/to/your-project/.cursor/skills
cp -r carbon-builder /path/to/your-project/.cursor/skills/
```

Windows (PowerShell):

```json
New-Item -ItemType Directory -Force -Path "C:\path\to\your-project\.cursor\skills"
Copy-Item -Recurse carbon-builder "C:\path\to\your-project\.cursor\skills\"
```

Commit `.cursor/skills/carbon-builder/` to your repository to share the skill across the team.

**b. Global**

macOS and Linux:

```json
macOS and Linux:
mkdir -p ~/.cursor/skills
cp -r carbon-builder ~/.cursor/skills/
```

Windows (PowerShell):

```json
New-Item -ItemType Directory -Force -Path "$HOME\.cursor\skills"
Copy-Item -Recurse carbon-builder "$HOME\.cursor\skills\"
```

**Verify the installation**

1. Confirm that `SKILL.md` exists in `.cursor/skills/carbon-builder/` at your project root, or in `~/.cursor/skills/carbon-builder/` for a global installation.
2. Restart Cursor and open your project.
3. Ask Agent to use the `carbon-builder` skill.
4. Verify that `carbon-mcp` is configured and enabled as an MCP server in Cursor’s settings.

**Note:** Installing the skill does not configure the Carbon MCP server. Configure the server separately to enable its tools.

### Figma Make

Figma Make is an AI-powered design-to-code tool. IBMers connect through the IBM tab; non-IBMers create a custom connector.

### Install Carbon MCP in Figma Make

**For IBMers:**

1. Open Figma Make and click **Connectors**.
2. Select the **IBM** tab.
3. Click **Connect** next to Carbon MCP.
4. A browser window opens. Log in with your IBMid when prompted.
5. After logging in, return to Figma Make. The Carbon MCP connector dialogue should still be open. If it is not, reopen Connectors and select the **IBM** tab.
6. Turn on the **Enable write tools** option.
7. For each of the following tools, open its dropdown and select **Always run**:
    - `docs_search`
    - `code_search`
    - `get_charts`
    - `labs_search`
    - `code_audit`
8. Click **Back**, then click **X** to close the Connectors menu.

**For non-IBMers:**

Your Figma admin must enable user creation of custom connectors before completing the following steps.

1. Open Figma Make and click **Connectors**.
2. Select the **Created by you** tab.
3. Click **Create connector**.
4. In the Create connector dialogue, enter `carbon-mcp` as the name and click **Next**.
5. In the **MCP server URL field**, enter `https://mcp.carbondesignsystem.com/mcp` and click **Create**.
6. Click **Connect** next to Carbon MCP.
7. A browser window opens. Log in with your Figma account when prompted.
8. After logging in, return to Figma Make. The Carbon MCP connector dialogue should still be open. If it is not, reopen Connectors and select the **Created by you** tab.
9. Turn on the **Enable write tools** option.
10. For each of the following tools, open its dropdown and select **Always run**:
    - `docs_search`
    - `code_search`
    - `get_charts`
    - `labs_search`
    - `code_audit`
11. Click **Back**, then click **X** to close the Connectors menu.

### Starting your first Make with Carbon MCP

**For IBMers:**

1. In Figma Make, create a new Make file.
2. Select a model from the model selector.
**Note:** Gemini was observed to consume fewer tokens. Anthropic's Claude Opus 4.6 model (or later) tended to produce more accurate and complete code output.
3. In the chat box, click **Select a Make kit**, then choose **Carbon MCP - React v11 Make Kit**.
4. Click **Connectors**, then select **Carbon MCP** from your available connectors to attach it to the session.
5. Add the published skill by entering /carbon-builder-figma-make-react in the chat, or select **Skills > Use skills > carbon-builder-figma-make-react**.
6. Paste your Figma frame directly into the chat.
7. Add the following [user prompt](https://github.com/carbon-design-system/carbon-mcp/blob/main/public/figma-make-kit/user-prompt/USER_PROMPT_DESIGN_TO_CODE.md) to the same message to generate Carbon source code from the input design.
8. Send the prompt to begin generation.

**For non-IBMers:**

1. In Figma Make, create a new Make file.
2. Select a model from the model selector.
**Note:** Gemini was observed to consume fewer tokens. Anthropic's Claude Opus 4.6 model (or later) tended to produce more accurate and complete code output.
3. In the chat box, click **Select a Make kit**, then choose **Carbon MCP - React v11 Make Kit**.
4. Click **Connectors**, then select **Carbon MCP** from your available connectors to attach it to the session.
5. Add the published skill by entering /carbon-builder-figma-make-react in the chat, or select **Skills > Use skills > carbon-builder-figma-make-react**.
6. Paste your Figma frame directly into the chat.
7. Add the following [user prompt](https://github.com/carbon-design-system/carbon-mcp/blob/main/public/figma-make-kit/user-prompt/USER_PROMPT_DESIGN_TO_CODE.md) to the same message to generate Carbon source code from the input design.
8. Send the prompt to begin generation.

### Other clients

The following instructions cover Claude Code, GitHub Copilot coding agent, VS Code and any other client not listed above.

Installing the skill does not configure Carbon MCP. Connect Carbon MCP separately in your client to enable its tools.

### Install Carbon MCP in other clients

**Claude Code**

1. Run the following command to add Carbon MCP to Claude Code:

```json
claude mcp add --transport http carbon-mcp https://mcp.carbondesignsystem.com/mcp
```

2. Log in with your IBMid when Claude Code prompts you.
3. To confirm that Carbon MCP is connected, run the following command:

```json
claude mcp list
```

4. Confirm that `carbon-mcp` appears in the list.

**VS Code**

1. Run the following command to add Carbon MCP to VS Code:

```json
code --add-mcp '{"name":"carbon-mcp","type":"http","url":"https://mcp.carbondesignsystem.com/mcp"}'
```

2. Log in with your IBMid when VS Code prompts you.
3. To confirm that Carbon MCP is connected, open the MCP settings in VS Code and confirm that `carbon-mcp` appears in the list.

**Any other client**

If your client is not listed above, refer to your client's documentation for connecting to remote servers.

1. Add [https://mcp.carbondesignsystem.com/mcp](https://mcp.carbondesignsystem.com/mcp) as the server URL.
2. Log in with your IBMid when prompted.
3. For clients that require a token and session ID instead of OAuth, use the following configuration:

```json
{
  "mcpServers": {
    "carbon-mcp": {
      "type": "streamable-http",
      "url": "https://mcp.carbondesignsystem.com/mcp",
      "disabled": false,
      "timeout": 600,
      "headers": {
        "Authorization": "Bearer <TOKEN>",
        "X-MCP-Session": "<SESSION>"
      },
      "alwaysAllow": []
    }
  }
}

```

4. Replace `<TOKEN>` and `<SESSION>` with your Carbon MCP token and session ID.

### Install the carbon-builder skill in other clients using npx

Command-line installation requires Node.js and npm. The npx commands below work on macOS, Linux, and Windows PowerShell.

**Claude Code**

**a) Project-scoped (recommended for teams)**

Open a terminal at your project root and run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -a claude-code
```

**b) Global**

To make the skill available across your projects, run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -g -a claude-code
```

Project scope is the default; `-g` selects global installation, and `-a claude-code` targets Claude Code.

For team sharing, choose **Copy** when prompted for the installation method, or append `--copy` to the project command. Then commit `.claude/skills/carbon-builder/` to your repository.

**Verify the installation**

1. Confirm that `SKILL.md` exists in `.claude/skills/carbon-builder/` at your project root, or in `~/.claude/skills/carbon-builder/` for a global installation.
2. Start a new Claude Code session in your project.
3. Ask Claude Code to use the `carbon-builder` skill.

**GitHub Copilot coding agent**

GitHub Copilot coding agent uses skills committed to your repository. Installing a skill globally on your computer does not make it available to the agent running on GitHub.

**a) Repository-scoped**

Open a terminal at your repository root and run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -a github-copilot --copy
```

The CLI installs the skill into `.agents/skills/carbon-builder/`, a supported repository skill location.

Commit and push `.agents/skills/carbon-builder/` so GitHub Copilot coding agent can access it. The `--copy` flag creates ordinary files suitable for committing.

**b) Global**

Global installation on your computer does not apply to GitHub Copilot coding agent. Use repository-scoped installation.

**Verify the installation**

1. Confirm that carbon-builder/SKILL.md is committed under .agents/skills/ for the command-line option, or .github/skills/for the manual option.
2. Start a coding-agent task in the repository and ask it to use the carbon-builder skill.

Copilot selects relevant skills based on the task and the skill’s description.

**VS Code**

VS Code supports Agent Skills as project skills in `.github/skills/`, `.claude/skills/`, or `.agents/skills/`, and as personal skills in `~/.copilot/skills/`, `~/.claude/skills/`, or `~/.agents/skills/`.

Use `.github/skills/` to share the skill with your team. Use `~/.copilot/skills/` to make it available across all your local projects.

1. Download the [carbon-builder skill](https://github.com/carbon-design-system/carbon-mcp/raw/main/public/skills/carbon-builder.zip) and extract it.
2. Place the skill in your preferred location.

**a) Project-scoped (recommended for teams)** 

Open a terminal at your project root and run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -a github-copilot
```

The CLI installs the project skill into `.agents/skills/carbon-builder/`.

For team sharing, choose **Copy** when prompted for the installation method, or append `--copy` to the command. Then commit `.agents/skills/carbon-builder/` to your repository.

**b) Global**

To make the skill available across your local projects, run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -g -a github-copilot
```

The CLI installs the global skill into `~/.copilot/skills/carbon-builder/`.

Project scope is the default; `-g` selects global installation. Use `-a github-copilot` for GitHub Copilot in VS Code.

**Verify the installation**

1. Open your project in VS Code.
2. Open the Command Palette and run **Chat: Open Customizations**.
3. Open the **Skills** tab and confirm that carbon-builder appears in the list.

**Any other client**

Installation depends on whether your client supports Agent Skills and whether it is supported by the `skills` CLI.

For a supported client, replace `CLIENT_AGENT_ID` with its identifier from the [skills CLI supported-agent list](https://github.com/vercel-labs/skills#supported-agents).

**a) Project-scoped**

Open a terminal at your project root and run:

```json
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -a CLIENT_AGENT_ID
```

For team sharing, choose **Copy** when prompted, or append `--copy`. Commit the installed skill directory to your repository.

**b) Global**

If your client supports global skills, run:

```typescript
npx skills@latest add https://github.com/carbon-design-system/carbon-mcp/tree/main/public/skills/carbon-builder -g -a CLIENT_AGENT_ID
```

The CLI selects the installation path for the specified client. Check the supported-agent list for its project and global locations.

### Install the carbon-builder skill in other clients manually

**Claude Code**

1. Download the [carbon-builder skill](https://github.com/carbon-design-system/carbon-mcp/raw/main/public/skills/carbon-builder.zip) and extract it.
2. Run the commands below from the directory containing the extracted `carbon-builder` folder.

**a) Project-scoped (recommended for teams)**

macOS and Linux:

```json
mkdir -p /path/to/your-project/.claude/skills
cp -r carbon-builder /path/to/your-project/.claude/skills/
```

Windows (PowerShell):

```json
New-Item -ItemType Directory -Force -Path "C:\path\to\your-project\.claude\skills"
Copy-Item -Recurse carbon-builder "C:\path\to\your-project\.claude\skills\"
```

**b) Global** 

macOS / Linux:

```json
mkdir -p ~/.claude/skills
cp -r carbon-builder ~/.claude/skills/
```

Windows (PowerShell):

```json
New-Item -ItemType Directory -Force -Path "$HOME\.claude\skills"
Copy-Item -Recurse carbon-builder "$HOME\.claude\skills\"
```

**Verify the installation**

1. Confirm that `SKILL.md` exists in `.claude/skills/carbon-builder/` at your project root, or in `~/.claude/skills/carbon-builder/` for a global installation.
2. Start a new Claude Code session in your project.
3. Ask Claude Code to use the `carbon-builder` skill.

**GitHub Copilot coding agent**

GitHub Copilot coding agent uses skills committed to your repository. Installing a skill globally on your computer does not make it available to the agent running on GitHub.

1. Download the [carbon-builder skill](https://github.com/carbon-design-system/carbon-mcp/raw/main/public/skills/carbon-builder.zip) and extract it.
2. Run the commands below from the directory containing the extracted carbon-builder folder.

**a) Repository-scoped:**

macOS and Linux:

```json
mkdir -p /path/to/your-project/.github/skills
cp -r carbon-builder /path/to/your-project/.github/skills/
```

Windows (PowerShell):

```json
New-Item -ItemType Directory -Force -Path "C:\path\to\your-project\.github\skills"
Copy-Item -Recurse carbon-builder "C:\path\to\your-project\.github\skills\"
```

Commit and push `.github/skills/carbon-builder/` so the skill is available when GitHub Copilot coding agent works on your repository.

**VS Code** 

VS Code supports Agent Skills as project skills in `.github/skills/`, `.claude/skills/`, or `.agents/skills/`, and as personal skills in `~/.copilot/skills/`, `~/.claude/skills/`, or `~/.agents/skills/`.

1. Download the [carbon-builder skill](https://github.com/carbon-design-system/carbon-mcp/raw/main/public/skills/carbon-builder.zip) and extract it.
2. Run the commands below from the directory containing the extracted carbon-builder folder.

**a) Project-scoped (recommended for teams)** 

macOS and Linux:

```json
mkdir -p /path/to/your-project/.github/skills
cp -r carbon-builder /path/to/your-project/.github/skills/
```

Windows (PowerShell):

```json
New-Item -ItemType Directory -Force -Path "C:\path\to\your-project\.github\skills"
Copy-Item -Recurse carbon-builder "C:\path\to\your-project\.github\skills\"
```

Commit `.github/skills/carbon-builder/` to your repository to share the skill across the team.

**b) Global** 

macOS / Linux:

```json
mkdir -p ~/.copilot/skills
cp -r carbon-builder ~/.copilot/skills/
```

Windows (PowerShell):

```json
New-Item -ItemType Directory -Force -Path "$HOME\.copilot\skills"
Copy-Item -Recurse carbon-builder "$HOME\.copilot\skills\"
```

**Verify the installation**

1. Open your project in VS Code.
2. Open the Command Palette and run **Chat: Open Customizations**.
3. Open the **Skills** tab and confirm that carbon-builder appears in the list.

**Any other client**

1. Download the [carbon-builder skill](https://github.com/carbon-design-system/carbon-mcp/raw/main/public/skills/carbon-builder.zip) and extract it.
2. If your client supports Agent Skills, copy the entire carbon-builder/ folder into its documented project or global skills directory. Preserve SKILL.md, its YAML frontmatter, and all supporting files.
3. If your client supports only Markdown instructions, add the body of SKILL.md—everything below the closing ---of the frontmatter—to its documented instructions file. Include or reference the supporting files as your client requires.

Refer to your client’s documentation for the exact installation path, supported format, and verification steps.

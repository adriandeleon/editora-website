---
layout: ../layouts/PolicyLayout.astro
title: Privacy policy
description: "What the Editora text editor stores on your computer, for how long and how to delete it, what it sends over the network and to whom, and how it is protected."
updated: December 31, 2026
---

This policy covers the Editora desktop application on Windows, macOS and Linux,
and, in a section of its own, this website. Editora is an open-source project
published by Adrián De León.

## In short

- Editora has no accounts, no telemetry, no analytics and no automatic crash
  reports. The project runs no server that receives your files or how you use
  the editor, and does not sell or share data about you.
- What Editora remembers is stored on your own computer, and you can delete it.
- Editora sends data to other services only for the features described below.
  Most need you to turn them on, set them up or start them. The AI features are
  off by default.

## What Editora stores on your computer

Almost everything is in one folder, the config folder: `~/.editora`, which on
Windows is `%USERPROFILE%\.editora`. **About Editora** shows its path, and
`--config-dir` or `EDITORA_CONFIG_DIR` can move it. Some of it is copies of the
text of your files.

| What | Where in the config folder | How long it is kept | How to delete or stop it |
| --- | --- | --- | --- |
| **Local History**: compressed copies of the files you save. On by default | `history/` | By default at most 50 revisions per file, 30 days, and 50 MB per project. The newest revision of a file, labelled revisions, and copies made before a delete can stay longer | **Local History: Delete History of Current File…** or **of Project…**; change the limits or turn it off in **Settings → Workspace** |
| **Crash recovery**: the text of tabs with unsaved changes. On by default | `recovery/` | Until you save, revert or close the tab. After a crash, until you restore or discard it | Turn off **Keep a recovery copy of unsaved edits** in **Settings → Workspace** |
| **Safety copies**: files being overwritten, the originals of files whose line endings changed, earlier settings | `save-backups/`, `line-ending-originals/`, `backups/`, `*.bak` | A save's copy goes when the save finishes; originals are kept for the last 30 files; copies of settings stay until you delete them | Delete the files |
| **Settings, projects and session state**: preferences, open and recent files, recent searches, bookmarks, notes, review comments, breakpoints, macros, saved server addresses | `*.json` files, `projects/`, `windows/` | Until you change or delete them. Lists of recent items have a fixed length | Remove the items in Editora, or delete the files |
| **HTTP client history**: responses to requests you sent from `.http` files | `http-history/` | The last 10 per file, up to 1 MB each | **Clear** in the response view; mark a request `# @no-log` to never save it |
| **AI chats**: your prompts, the answers, and what the agent's tools showed, including pictures | `agent-chats/`, `agent-sessions.json`, `sessions/` | Chats in the AI Agent panel: the newest 40. Sessions in the ADE window: until you delete them, with up to 200 MB of pictures each | Delete the chat or session in Editora |
| **Preview browser data**: cookies and cache of pages opened in the ADE's Preview pane | `ade-browser/` | Until you delete it | Close Editora and delete the folder |
| **Settings sync copies** | `sync/` | The last 10 sets of replaced files, and a working copy of your repository | Disconnect, then delete the folder |
| **Logs** | `editora-session.log`, `editora-session.prev.log` | This session and the one before | Delete the files |
| **Downloads and caches**: language servers, debuggers, plugins, schemas | `plugins/`, `cache/` and similar | Until you remove or replace them | Delete the folders |

A project can also have an `.editora` folder with settings its team shares, and
agent sessions can create Git worktrees, branches and snapshots in your own
repository.

**API keys** are kept in the system keychain: Windows Credential Manager, macOS
Keychain, or the Secret Service on Linux. Where no keychain is available they
are in an encrypted file in the config folder's `keys/`. Clear the key's field
in Settings to remove it.

**Passwords and passphrases** for SSH and SFTP servers are never written to
disk. GitHub and GitLab sign-ins belong to their own `gh` and `glab` programs.

**Encrypted files** (GnuPG) are left out of Local History and crash recovery
while they are open in Editora.

**To delete everything:** uninstalling Editora leaves the config folder in
place. Close Editora and delete that folder to remove the data above, and
remove any API keys in Settings first, since the system keychain is outside the
folder. Copies you exported, or that a sync, a server or an AI provider
received, have to be deleted there.

## What Editora sends, and to whom

Any service you connect to sees your IP address, as with every network request.
Each one handles what it receives under its own privacy policy.

| Feature | What is sent | Who receives it | When |
| --- | --- | --- | --- |
| **Update check** | Editora's version number | GitHub | At most once a day, only if you say yes on the Welcome page. Turn it off in **Settings → Advanced → Updates** |
| **AI actions and inline completion** | The code, text or diff you act on, and for completion the text around the caret | The AI provider or local model you choose, such as Anthropic, or OpenAI through Codex | Off by default |
| **AI agents** | Your prompts and attachments, the editor context, and the files, search results and command output the agent reads | The agent you choose or connect, and the provider behind it, such as Anthropic, OpenAI, DeepSeek or OpenRouter, or a server you name | Off by default |
| **GitHub and GitLab** | Requests about your repository, its pull or merge requests, issues and checks, and the reviews, comments and changes you submit | GitHub or GitLab, through your own signed-in `gh` or `glab` program | When that program is installed and signed in. Some reads happen when you open a repository. Turn it off in Settings |
| **Git** | What Git itself sends | The remotes of your repository | When you, or an agent you approved, fetch, pull or push. Automatic fetch is off by default |
| **Settings sync** | Snippets, abbreviations, templates, your dictionary and your changed shortcuts | The Git repository you name | Off by default |
| **Remote files, projects and deployments** | The files you open, save or deploy, and the commands you run there | The SSH or SFTP server you name | When you set it up and connect |
| **Live Collab** | Your name, your SSH public key, the project files guests may see, and edits as they are typed | The people you invite or join, directly or through an SSH host you choose | When you share or join |
| **HTTP client, previews and links** | The requests you write, and the pages, images or links you open | The addresses in them | When you run or open them. Remote images in a Markdown preview ask first |
| **Installs and version checks** | Which tool, version or package is asked for | The site that publishes it: for example GitHub, npm, PyPI, Maven Central, Open VSX, Eclipse, JetBrains, HashiCorp or Spring | When you install or check for updates |
| **Trusted projects** | Which dependencies and schemas are asked for | The repositories and addresses the project names | After you trust the folder |
| **Plugins** | A request for the plugin list or a plugin | GitHub, or a registry you set | When you browse or install |
| **Problem report** | The report as shown to you, with paths, names and secrets it recognizes replaced | GitHub, as a **public** issue | Only when you submit it yourself in your browser |

Before the AI actions that only read your code send it, and before the Editora
Agent does, Editora replaces keys, tokens and passwords it recognizes. This
cannot catch every secret, and actions that rewrite your text send it as it is.
[What leaves your machine](/docs/ai/#what-leaves-your-machine) lists
what each action sends.

### Programs and plugins you run

Editora starts programs that are not part of it: compilers, build tools,
language servers, debuggers, terminals, AI agents and your own code. Plugins you
install run with the same access to your computer as Editora. They can store
and send data themselves, under their own policies. Editora does not control
or see what they send.

## Security

- Editora's own connections to GitHub, the plugin registry and the AI services
  it has built in use HTTPS. It refuses to send an API key over plain HTTP
  to another computer. Remote connections use SSH, and Live Collab is encrypted
  end to end.
- Where the system supports it, Editora makes its most sensitive files, such as
  recovery copies, chats and stored keys, readable only by your user account.
- Except for stored API keys, the data in the config folder is **not
  encrypted**. Anyone who can sign in as you, or read your disk, can read it.
  Use your system's disk encryption if that matters to you.
- Plugins from the official registry are checked against a signed list.
- The server that lets AI agents use Editora is off by default, accepts
  connections only from your own computer, and needs a token.

No software is perfectly secure. Please report a vulnerability privately through
[GitHub's security advisories](https://github.com/adriandeleon/Editora/security/advisories/new).

## Your choices and rights

Your data stays with you, so you can see, copy, export and delete it yourself in
the config folder. The project holds no copy it could look up, correct or erase.
The exception is what you post publicly on GitHub, such as an issue: you can
edit it there, or ask for it to be removed. For data an AI provider, a code host
or another service received, contact that service.

## This website

editora-project.dev is hosted on GitHub Pages, which logs visitors' IP
addresses for security
([GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)).
It uses Cloudflare Web Analytics to count visits
([Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/)).
The copy of the documentation inside Editora has no analytics.

## Changes and contact

When this policy changes, the date at the top changes with it, and earlier
versions stay in the
[website's public history](https://github.com/adriandeleon/editora-website/commits/master/src/pages/privacy.md).

For questions, open an issue on
[GitHub](https://github.com/adriandeleon/Editora/issues). Issues are public, so
leave out anything private.

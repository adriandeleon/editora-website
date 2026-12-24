---
title: "ADE: agent sessions"
group: "Customization & extensibility"
order: 0
beta: false
alpha: true
summary: "A second kind of window, built around agent sessions: several at once across your projects, each in its own Git worktree, with its plan, diff, terminal and tests beside the transcript."
description: "A window built around coding agent sessions: several at once, each in its own Git worktree, with its plan, diff, terminal and tests beside the transcript."
alt: "The ADE window: a list of agent sessions, the open session's transcript, and its plan in a side pane"
---

The **ADE** (agentic development environment) is a second kind of Editora window, for when the agent does the work and you watch, answer and review. It runs the same agents as the [AI Agent panel](/features/ai/), over the same sessions, so you can move between the two.

## Several sessions at once

- **One list across projects.** The sidebar shows which sessions are working, waiting on you or done.
- **A worktree each.** In a Git repository, a new session works by default on a branch of its own, away from your files and from other sessions.
- **Start from an issue.** Pick a GitHub or GitLab issue, and its text goes with the first prompt.

## Everything beside the transcript

- **Side panes** show the plan, the diff, a terminal, files, runs and tests, problems, the pull request, a browser preview, Git and the debugger.
- **Checked or not.** A turn that changed code says whether the agent ran a check after its last edit.

## You stay in control

- **It asks first.** With Claude Code and the Editora Agent, publishing a package, deploying, or pushing a branch other than the session's own waits for your answer in every mode.
- **Take it back.** **Rewind to Here…** puts the files back as they were before a prompt. In a Git repository that includes files a shell command changed.
- **Review before you merge.** **AI Review** has a second, read-only agent comment on the changes. **Auto-fix**, once you turn it on, answers failed checks, conflicts and review comments on the pull request.

**Alpha, and idle until you turn AI on.** Open it with **Window: Open ADE** or `editora --ade`. See the [ADE guide](/docs/ade/#before-you-start).

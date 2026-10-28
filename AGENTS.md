# Instructions for coding agents

Read [CLAUDE.md](CLAUDE.md) before changing repository files.
Then read the relevant subsystem guide from its documentation table.
Preserve unrelated user changes and follow the latest task instructions.

## Private credentials

Never read, source, print, copy, upload, or load `.env` or `.env.*` files.
Moreover, do not run tools that expose their contents indirectly.
Use clearly fake values when preparing examples or checking integrations.
Then ask the user to enter private values in their own editor or secret manager.
Keep these files excluded from Git and Jekyll output.
However, Git exclusions and these instructions do not enforce access restrictions.
Therefore, retain the managed filesystem deny rules described in `docs/analytics.md`.
The Google Analytics measurement ID is public and belongs in `_config.yml`.

## Prose rules

- Start every prose sentence with an uppercase letter.
- Use a prose colon only when introducing an explicit definition.
- Preserve required punctuation in code, URLs, mathematical notation, JSON, YAML, and commands.
- Connect adjacent ideas with words that express their actual logical relationship.
- State each sentence’s intended message explicitly and use active verbs.
- Explain unfamiliar ideas before another passage depends on them.
- Keep definitions connected to the example rather than repeating a glossary pattern.
- Remove ceremonial phrasing, decorative metaphors, inflated claims, and commentary about the writing itself.
- Follow the repository’s British English, sentence length, and punctuation rules.
- Before finalising prose, check sentence openings and every prose colon.

## Maths interview language

Use [the combined maths and statistics skill](https://github.com/Feliren88/codex-skills/tree/main/skills/math-stats-writing) for precise claims and learner-friendly explanations.
Then apply this repository’s writing rules and module checks.

Before writing or reviewing maths interview copy, read these documents.
After that, complete the module worksheet and relevant checks.

1. Read [the maths writing guide](docs/maths-writing-guide.md).
2. Read [the comprehensive language review plan](docs/superpowers/plans/2026-10-01-maths-language-review.md).
3. Read [the interview implementation guide](docs/interview.md).
4. Read the current track’s implementation plan and latest handoff.

These rules apply to lesson text, equation explanations, interactive guides, labels, notes, and worked dialogs.
Therefore, preserve mathematical meaning while making each learner step explicit.
Keep review status separate from implementation status and report unavailable tools without invented scores.

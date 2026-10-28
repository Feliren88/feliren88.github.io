# Google Analytics

The site supports direct Google Analytics 4 through its shared page head.
However, the existing Tag Manager container remains active while `google_analytics` is empty.
Once you set that field, production builds load Analytics and omit both Tag Manager snippets.
Therefore, the site avoids loading both integrations together.
Moreover, development builds omit tracking when that field contains an ID.

## Enter the measurement ID

A measurement ID identifies the Analytics web stream that receives site visits.
Google exposes this ID in the browser's tracking script.
Therefore, this setup requires no private API key or account credentials.

1. Open Google Analytics and select the property for `https://vickyfeliren.com`.
2. Then open Admin, Data collection and modification, and Data streams.
3. Select the website stream and copy its measurement ID.
4. Enter that ID yourself in the repository's `_config.yml`.

For example, the following value illustrates the format and cannot enable your property.

```yaml
google_analytics: "G-XXXXXXXXXX"
```

After that, deploy the site through the normal GitHub Pages process.
Then visit the live site and check your property's Realtime report.
For local production checks, use `JEKYLL_ENV=production make build`.
However, leave the field empty until you have your own measurement ID.

Google documents [where to find the measurement ID](https://support.google.com/analytics/answer/12270356).
The [Academic Pages guide](https://github.com/academicpages/academicpages.github.io/wiki/Adding-Google-Analytics)
describes the same direct script approach, although this site uses its own shared head.

## Keep private values outside the site

This integration needs only the public measurement ID.
However, a Measurement Protocol API secret authorises server requests and must stay private.
Google documents this distinction in its [server event guide](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events).
Therefore, do not create an API secret for this browser integration.

If future server work requires one, enter it yourself in a server secret manager.
For local storage, use `/Users/feliren/Desktop/personal-website/feliren88.github.io/.env`.
The following example contains a fake value that you replace only in your editor.

```dotenv
GA_API_SECRET=REPLACE_WITH_YOUR_PRIVATE_VALUE
```

Keep Google passwords, OAuth tokens, service account keys, and GitHub tokens private too.
Moreover, never paste those values into chat, `_config.yml`, browser scripts, or public repository files.
The site does not load `.env` or use `GA_API_SECRET`.
Both Git and Jekyll exclude local environment files.
However, these exclusions do not prevent an agent from reading them.

## Enforce the access restriction

The current session's managed policy denies reads of Desktop `.env` files.
Moreover, `AGENTS.md` forbids reading environment files or consuming their contents indirectly.
For enforcement in future local Codex sessions, retain a managed filesystem deny rule.
The file `docs/codex-requirements.toml.example` provides rules for `.env` and `.env.*` files.
An administrator can install those rules in `/etc/codex/requirements.toml` on this Mac.
If that file already exists, merge the entries into its existing `deny_read` array.
If it is absent, run the following commands yourself in Terminal.
The copy command preserves any policy file that already exists.

```sh
sudo install -d -m 0755 /etc/codex
sudo cp -n /Users/feliren/Desktop/personal-website/feliren88.github.io/docs/codex-requirements.toml.example /etc/codex/requirements.toml
```

Then restart Codex so the local client loads the requirements.

OpenAI documents [managed read denials and their enforcement](https://learn.chatgpt.com/docs/enterprise/managed-configuration#filesystem-read-denials).
These rules protect matching local paths in supported sessions while the policy remains installed.
However, they cannot hide the public measurement ID once the website publishes it.
Moreover, they do not govern copies in chat, connected services, or other execution environments.
Therefore, an unconditional promise of permanent inaccessibility would be inaccurate.

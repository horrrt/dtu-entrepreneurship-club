# Security and privacy

What we protect, and what we do not need to worry about.

## The situation

The site is a set of static public pages served by Cloudflare. It has no server code, database, login or cookies of its own. Applications and newsletter sign-ups are collected by Notion forms on Notion's site, so personal data never passes through this site or this repository.

## What matters

- **Personal data stays out.** This repository is public. Never commit names, emails or answers from applicants, subscribers or members, or links to the club's internal pages.
- **Deployment credentials stay in GitHub.** The Cloudflare token lives only in the repository secret `CLOUDFLARE_API_TOKEN`. Never print it or put it in a file.
- **`main` is live.** Anyone who can push to `main` can change the public site, so changes go through a pull request.
- **Links go where they say.** A wrong application or newsletter link would send people's details to the wrong place. The `verify` skill checks both.
- **Everything in the repository root is published** unless `.assetsignore` lists it. Add new internal files there.
- **Third-party scripts need a decision.** Analytics, embeds or tracking would send visitors' data elsewhere and may need consent. Ask the club first.

## What does not need extra work

There are no accounts, payments or user input to the site itself, so login protection, rate limiting and input sanitising do not apply. Revisit this file if that changes.

# Private-source migration plan

Owner decision: prepare private source hosting while keeping the current app working. This document is a cutover plan, not a claim that source access has already changed.

## Current boundaries

| Component | Current location | Confidentiality |
| --- | --- | --- |
| Repository/history | Public Bonifacethuo/Maziwa-Bila-Hasara | Anyone can read the published source/history |
| App JavaScript/HTML/CSS | GitHub Pages and offline cache | Delivered to users and inspectable in their browsers |
| Farm records/profile | This browser or installed app | Local, unencrypted, no cloud sync or authenticated admin |
| Private keys/API secrets | Not required by this version | Must never be added to client code or the public repository |

The existing LICENSE grants MIT reuse rights with its notice conditions. Do not assume a later private repository or licence change retracts prior copies or permissions. Preserve notices for previously licensed code and review rights before changing terms for new work. The Kenyan photograph keeps its separate CC BY-SA attribution/licence.

## Migration stages that preserve the live app

1. **Retain this live release and origin.** Keep the current public repository, Pages URL, contact information and app working. Do not rewrite history, delete files to pretend older source vanished, or switch repository visibility before checking Pages eligibility. Current security improvements do not make a public repository private.
2. **Create an owner-controlled private development repository.** Limit collaborators, require strong account protection and review, and grant deployment credentials only where required. Verify the repository is private before adding confidential future code. This repository has not been created or connected by this change.
3. **Separate confidential implementation from the client.** Keep future private algorithms, integrations, service credentials and privileged operations on a server. A private Git repository alone cannot hide JavaScript delivered to a phone. The public client may call an authenticated, authorised API; it must never contain server keys or trusted admin decisions. No backend/login is added by the current release.
4. **Keep a public portfolio with deliberate release artifacts.** Retain a useful public README, demo and non-sensitive screenshots. Publish only reviewed client assets; exclude development tools, tests, private exports, environment files and server code. Do not claim public assets are uncopyable or remove required copyright/licence notices.
5. **Choose hosting before cutover.** Confirm ownership, budget, private-repository support, TLS, security headers, deployment permissions and rollback. A private-repository Pages source can depend on the GitHub plan; no paid service, account upgrade, domain or visibility change has been made here.
6. **Protect records when changing origins.** Keep a complete private JSON backup before any domain/browser/installed-app move. Local storage does not automatically follow a new origin. Rehearse backup/restore using synthetic data, keep the existing app available during transition and never upload farmer records to a new backend without an explicit data/consent design.

## Acceptance and rollback

- The existing Pages URL, installation guide, privacy page, icons, offline shell, profile, collection forms and backup/restore must continue working.
- Retest both languages and real Android/iPhone Home Screen behavior before a hosting cutover.
- Prove that private server source/credentials are absent from public artifacts; verify API authorisation using separate least-privilege test accounts.
- Keep the previous deployed release and original origin until migration is accepted. Roll back deployment/DNS if required; never replace farmer records merely to change hosting.

## Owner-side repository settings

CODEOWNERS requests owner review but does not enforce it by itself. Configure an appropriate branch ruleset to restrict force pushes/deletion and require reviews. Check the current account billing blocker before requiring Actions checks, or changes could be blocked by a job that cannot start. Review collaborators and deploy permissions, enable applicable secret-scanning/push-protection and private reporting features, and secure the owner account. These account/repository settings have not been changed by this commit.

## References

- [GitHub Pages and private-repository eligibility](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll)
- [GitHub Actions secure-use guidance](https://docs.github.com/en/actions/reference/security/secure-use)
- [MIT licence permissions](https://choosealicense.com/licenses/mit/)

A restricted source repository, robust runtime access control and copyright/licensing serve different purposes. No approach guarantees that a publicly delivered app cannot be copied.

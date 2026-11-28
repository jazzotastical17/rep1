# FocusCraft

FocusCraft is a customizable web-based productivity application for organizing tasks, managing deadlines, tracking progress and collaborating through shared tasks.

**Live website:** https://jazzotastical17.github.io/rep1/taskmaker67/index.html  
**Repository:** https://github.com/jazzotastical17/rep1

## Features

- Email/password and GitHub authentication, usernames and password recovery.
- Personal task creation, editing, priorities, deadlines, pinning, filtering and archiving.
- Persistent task image attachments and custom backgrounds.
- Custom fonts, accent colors and account-specific dark mode on the same browser.
- Shared tasks with invite codes, conversations and message reporting.
- Moderator and administrator controls, including message hiding, punishments and moderator role management.
- Privacy policy, versioned acknowledgement and confirmed account deletion for ordinary accounts.

## Technology

HTML, CSS, Tailwind CSS, JavaScript, Lucide icons, Supabase Authentication, PostgreSQL, Storage and Edge Functions. GitHub Pages hosts the frontend.

## Security and data model

Supabase Row Level Security and protected database functions enforce access. Hiding a frontend button alone is not authorization.

| Table | Purpose |
| --- | --- |
| profiles | Usernames and profile identity |
| user_settings | Saved account settings |
| tasks | Personal task records |
| task_attachments | Attachment metadata schema |
| Shared_tasks | Shared task ownership and invite codes |
| shared_task_members | Membership records |
| shared_task_messages | Conversation messages |
| message_reports | Reports for staff review |
| hidden_posts | Hidden-message records |
| admins / moderators | Separate privileged role records |
| user_punishments | Social access restrictions |
| privacy_acknowledgements | Accepted privacy policy versions |

Storage buckets `task-images` and `decorations` hold uploaded files separately from database rows. Account deletion uses the authenticated `delete-my-data` Edge Function and server-only credentials. Never expose a service-role key in frontend files.

## Running the project

Open the `taskmaker67` folder using a local web server (such as VS Code Live Server), or visit the deployed site. The application uses `index.html`, `app.js`, `config.js` and `privacy.html`. A separate installation requires a configured Supabase project, matching database schema, RLS policies, RPCs, storage buckets, Edge Function and authentication redirect settings. The frontend alone does not recreate the backend.

## Testing and limitations

The developer reported successful manual tests of core task features, moderation, account deletion and the final storage/dark-mode patch. These are smoke tests, not a formal security audit. Complete four-account security test evidence remains to be recorded. Final patch deployment should be verified on GitHub Pages.

Administrator deletion requires owner assistance. Storage and database deletion are not atomic. Shared-task deletion is blocked in the final patch pending safe cleanup. Dark mode is browser-local per account. Shared-task conversations are used instead of separate direct messages and friend requests. Current storage bucket privacy should be verified.

See `project_updated.md` for the development history and outstanding checks.

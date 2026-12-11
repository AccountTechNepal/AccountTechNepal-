# AccountTech Nepal — Version 2

A responsive React + Vite website with a public project library and a Supabase-powered admin area.

## What's included

- Public Home, Projects, Services, About and Contact sections.
- Project category filters and sample project cards while the database is not connected.
- WhatsApp contact link for `+977 9767483824` (the visitor chooses whether to send the message).
- `/admin` sign-in page (no public sign-up form).
- Admin project management: add, edit, draft/publish, file upload and role-based delete controls.
- Supabase SQL schema with row-level security and a private `project-files` storage bucket.
- Netlify SPA redirect and Vite build configuration.

## 1. Upload this project to GitHub

1. Download and extract the project ZIP.
2. Open your GitHub repository `AccountTechNepal/accounttech-nepal`.
3. Choose **Add file → Upload files**.
4. Upload the *contents* of the extracted folder, keeping the `src`, `public` and `supabase` folders in place. The root should contain `package.json`, `index.html`, `netlify.toml` and `README.md`.
5. Commit the files to the `main` branch.

Do not upload a `.env` file, passwords or private service keys.

## 2. Netlify build settings

Connect/import the GitHub repository and use:

- Base directory: leave blank
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: leave blank (no Netlify Functions are required by this first build)

Netlify installs dependencies from `package.json` automatically. After the code is in GitHub, deploy the site. The public site works with sample projects before Supabase is connected.

## 3. Configure Supabase

1. In Supabase, open **SQL Editor → New query**.
2. Copy all text from `supabase/schema.sql`, paste it and run it.
3. Open **Project Settings → API** (sometimes labelled **API Settings**).
4. Copy the **Project URL** and the **publishable key**. The legacy `anon` key can also be used if that is what your dashboard provides.
5. In Netlify, open **Site configuration → Environment variables** and add:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_PUBLISHABLE_KEY` = your publishable key (or legacy anon key)
6. Trigger a new deploy after saving the variables.

The publishable/anon key is designed for browser use when Row Level Security is enabled. NEVER put the `service_role` key, a secret key or your database password in Netlify client-side variables or GitHub.

## 4. Create the first admin account

1. In Supabase, open **Authentication → Users**.
2. Use **Add user / Invite user** to create the first owner account. Keep public sign-ups disabled.
3. Copy the new user's UUID from the Users table.
4. In SQL Editor, run the following after replacing the two example values:

```sql
insert into public.profiles (user_id, full_name, role)
values ('PASTE_AUTH_USER_UUID_HERE', 'AccountTech Nepal Owner', 'super_admin');
```

5. Visit `https://YOUR-SITE.netlify.app/admin` and sign in with that invited account.

To add another administrator, invite the person under **Authentication → Users**, then add their UUID to `profiles` with role `admin` or `editor`:

```sql
insert into public.profiles (user_id, full_name, role)
values ('PASTE_AUTH_USER_UUID_HERE', 'Team Member Name', 'admin');
```

Roles:
- `super_admin`: full access; can manage all content and delete projects.
- `admin`: can manage content and delete projects.
- `editor`: can add and edit projects; cannot delete.

For this starter release, admin invitations and role assignments are done in Supabase Dashboard/SQL Editor rather than through a user-management screen.

## 5. Run locally (optional)

Install Node.js 20 or later, then from this folder run:

```bash
npm install
cp .env.example .env
# Edit .env with the two Supabase values if you want database features locally.
npm run dev
```

To build for production:

```bash
npm run build
```

## Important limitations of this first release

- The public website includes sample learning projects until Supabase is configured and real projects are published.
- The admin area supports project management and role-based access. Admin invitation/role management is performed in Supabase manually for now.
- Services are currently displayed as website content, not editable from the admin area.
- The contact section opens WhatsApp or email; it does not yet store enquiries in a database.
- Supabase and Netlify free plans have usage limits and are suitable for a starter launch, not a guaranteed production uptime commitment.

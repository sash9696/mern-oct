# 10 · Final dashboard project

**Walkthrough.**

1. Open `/10-final-dashboard-project/dashboard/projects?status=active` in a fresh tab without a demo session. Sign in as member and check that the URL returns with the filter.
2. Change the status and use Back. Inspect how the search change re-runs the projects loader.
3. Open `/10-final-dashboard-project/dashboard/admin` directly as member. Read the 403. Sign out and sign in as admin.
4. Open Admin, submit a blank title to see validation, then create a project. The action redirects to Projects and the new row appears. Open Reports to see the updated count and a lazy chunk request in production preview.
5. Sign out and revisit a protected deep link. Reload after signing back in. The demo session survives in that tab and the in-memory project fixtures reset.

**Debugging checkpoint.** Break inside `requireRole` and observe the dashboard loader and child loader each check access. Compare `[dashboard login] member`, `[dashboard projects] filter active`, `[dashboard action] created ...` and `[dashboard reports] loaded` across the walkthrough. Inspect the `next` query on a guest redirect and the allowlist in `loginAction`.

**Interview Q&A.** Why does the admin action check access too? Parent and child loaders can run in parallel, and the action can be submitted independently of rendering its form. Where is real enforcement? In each protected API endpoint, using a verified session and server-owned permissions. What should the API return to a signed-in member trying to create a project? `403`.

**Assignment.** Add project detail routes and an admin-only Mark complete action. Preserve the list filter when returning to Projects. Write cases for direct access as a guest, a member and an admin, then sketch the corresponding API authorization checks.

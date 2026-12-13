# 02 · Protected routes

**Walkthrough.** Click Private page as a guest. The pathless parent redirects to Sign in. Enter as the demo user and inspect the original URL with `?tab=notes#example`. Sign out while still on the private page to trigger the guard again.

**Debugging checkpoint.** Set a breakpoint in `RequireSignIn`. Compare the location before and after login and watch for `[guard] redirecting guest from /private` and `[session] signed in as member`. Test Back after login and refresh to reset the in-memory session.

**Interview Q&A.** What does the guard render when access is allowed? `Outlet`, which renders the matched protected child. Why use `replace`? It replaces the current history entry so the intermediate login page does not remain in that position.

**Assignment.** Add a protected Settings route. Verify both protected routes share the guard and that a direct deep link returns to the intended page after sign-in.

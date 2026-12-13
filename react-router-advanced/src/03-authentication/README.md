# 03 · Authentication

**Walkthrough.** Open Profile and submit a wrong password. Then use `student` / `router-demo`. Refresh the profile in the same tab, sign out, and try the profile URL again.

**Debugging checkpoint.** Inspect session storage before and after a valid sign-in. Expect `router-lab-auth` to contain `member`, then disappear on logout. Invalid credentials log `[login] rejected demo credentials` and leave the session unset. The example prints no credential values to the console.

**Interview Q&A.** What does this session restore? A demo identity in the current browser tab across reloads. How does an API authenticate a person? It verifies credentials and resolves a trusted session or credential on subsequent requests.

**Assignment.** Add a checkbox controlling whether the demo session survives reload. Confirm both modes still clear session data on logout.

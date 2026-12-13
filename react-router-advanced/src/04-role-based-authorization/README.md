# 04 · Role-based authorization

**Walkthrough.** Open Admin as a guest, sign in as member and observe the 403 screen. Open Account as that member. Open Admin again, then choose the admin role using the role link and return to Admin.

**Debugging checkpoint.** Break inside both guards. The guest hits `RequireSignIn` and logs a redirect. The member passes sign-in and fails `RequireAdmin`. The admin passes both and sees Admin area.

**Interview Q&A.** What is the difference between authentication and authorization? Authentication establishes identity. Authorization decides whether that identity may perform an operation. How do 401 and 403 differ? A 401 indicates missing or invalid authentication. A 403 indicates the request is forbidden, for example because the role lacks permission.

**Assignment.** Add a teacher role and a shared Instructor route available to teachers and admins. Check direct URLs as every role and explain where the API would enforce the same policy.

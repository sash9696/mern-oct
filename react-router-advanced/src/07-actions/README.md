# 07 · Actions

**Walkthrough.** Submit an empty note and read the validation error. Submit a valid note and watch the button, success message and refreshed list. Reload to see the original in-memory fixture.

**Debugging checkpoint.** Watch for `[notes action] saved ...` followed by `[notes loader] reading 2 notes` on the first valid submission. Break after reading `formData()` and inspect the `note` field. For blank input, expect `[notes action] rejected invalid input`.

**Interview Q&A.** Why use a router Form? It sends the submission to the matching action and exposes navigation state. How does the list refresh? A successful action revalidates the matched loader.

**Assignment.** Add a Delete button with an intent and a note ID. Validate both inputs and use the same action to update the loader-backed list.

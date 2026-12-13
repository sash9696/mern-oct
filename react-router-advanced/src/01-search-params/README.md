# 01 · Search parameters

**Walkthrough.** Open `/01-search-params/?q=usb&sort=desc`. The input, select, and result all reflect the URL. Clear filters, change sort, then use Back. Share a filtered URL with a student and compare results.

**Debugging checkpoint.** Break inside `update`. Edit the query and inspect `next` before calling `setParams`. The sort key should survive and the console should show `[search] q=usb` when the final query is just `q=usb`. Typing replaces a history entry. Sorting pushes one.

**Interview Q&A.** When should state go in the query string? When it should survive reload, be shareable, or participate in history. What does `setParams` do? It initiates navigation with a new search string.

**Assignment.** Add a `page` parameter, reset it when filters change, and handle missing, negative and nonnumeric values. Verify a copied URL restores the same page.

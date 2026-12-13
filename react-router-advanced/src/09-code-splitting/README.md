# 09 · Code splitting

**Walkthrough.** Run the production build and preview. Open this lesson's overview, enable Disable cache in the Network panel, and look for JavaScript requests. Click Open analytics. Confirm an `analytics-*.js` request appears only when you visit that route. Find the matching entry in the build manifest.

**Debugging checkpoint.** Expect `[route.lazy] requesting analytics module` before `[analytics loader] returning data`. Reload the deep link to observe the initial fallback. Return to the overview and reopen analytics to see the loader run again without resolving the lazy route again.

**Interview Q&A.** What stays eager? Matching keys such as path and children. What can the lazy module supply? Route properties such as the component and loader. What creates the extra build chunk? The dynamic import gives Vite a split point.

**Assignment.** Add a lazy Settings route with a loader and error boundary. Verify the chunk, pending UI, and a failing deep link in production preview.

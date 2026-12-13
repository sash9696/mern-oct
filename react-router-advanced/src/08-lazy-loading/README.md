# 08 · Lazy loading

**Walkthrough.** Open DevTools Network, select JS and disable cache. Open the report from the lesson overview. The Suspense fallback is visible briefly because the import includes a teaching delay. Return to the overview and open the report again.

**Debugging checkpoint.** Look for `[React.lazy] requesting report component` on first render. In production preview, find the `Report-*.js` request. A revisit in the same mounted lesson reuses the loaded component.

**Interview Q&A.** What does `React.lazy` expect? A function resolving to a module with a default React component export. What renders while the component is suspended? The nearest Suspense fallback.

**Assignment.** Add a second lazy component with its own Suspense fallback. Verify each chunk loads only when its component first renders.

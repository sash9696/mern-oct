# 05 · Data router

**Walkthrough.** Open Projects, then Open Alpha. Trace the route tree from `src/main.jsx` to this lesson's `routes` export. Locate both outlets and identify which content appears inside each. Change `alpha` to `beta` in the address bar.

**Debugging checkpoint.** Expect `[project] matched alpha` after opening Alpha. Temporarily remove the outlet in Projects. The URL still matches, but the Project component does not render. Restore it and try an unknown URL.

**Interview Q&A.** What does `createBrowserRouter` add? A route-object configuration with data APIs such as loaders, actions and route error boundaries. What is an index route? The default child for the parent's exact URL.

**Assignment.** Add a Projects index child with instructions and a second dynamic project link. Verify which content appears at the parent URL and at both nested URLs.

# 06 · Loaders

**Walkthrough.** Click Laptop and observe the pending message before the product renders. Click Missing product and observe the route error with the navigation still visible. Reload the Laptop deep link to see the initial loading fallback.

**Debugging checkpoint.** Break inside `productLoader`. Inspect `params.id`, `request.url` and `request.signal`. Expect `[loader] reading product 101` for Laptop and `[loader] reading product 999` for the missing product. Start a load from Overview and click the other product before it settles to inspect cancellation.

**Interview Q&A.** Where does `useLoaderData` get its data? From the matched route's loader result. How does the 404 reach the UI? The loader throws a Response and the nearest route error boundary renders it.

**Assignment.** Add a second valid product and a forced 500 case. Verify success, 404 and 500 each render the expected result.

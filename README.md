# rr-rsc-framework-vanilla-extract-hmr-issue

This is a reproduction of a Vanilla Extract HMR issue in React Router's upcoming RSC Framework Mode where changes to a `.css.ts` file imported by a server-first route or a client component in a server-first route are not reflected in the browser until the dev server is restarted.

## Steps to reproduce

1. Run `pnpm install`
2. Run `pnpm dev`
3. Go to http://localhost:5173/server-first
4. Edit the styles in `app/routes/server-first/styles.css.ts`
5. The styles are not reflected in the browser, even after a refresh
6. Restart the dev server to see the new styles applied correctly
7. Repeat steps 3-7 for http://localhost:5173/server-first-with-client-component

For comparison, this repro also contains a `client-first` route that is not affected by this issue.

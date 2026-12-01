This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Scheduled maintenance

Run `sh scripts/maintenance-check.sh` on the Node version in `.node-version` with
Yarn 1.22.22. The same command runs in GitHub Actions and on the Mac worker.
It lints, builds, starts the production build and checks the public projects
page with fixture release metadata.

Vercel supplies the Git SHA and immutable deployment host in
`VERCEL_GIT_COMMIT_SHA` and `VERCEL_URL`. After a successful production
deployment, GitHub Actions checks the public alias and the immutable deployment
and publishes a commit status scoped to that deployment and its status ID.
The Mac checks the same release independently.

Portfolio uses manual merges. The Mac worker requires the GitHub Actions
`verify` and `analyze` checks on the exact PR head before requesting the
independent review. A human owns the merge decision. The deployment-specific
status is evidence for the worker's production dashboard and is consumed by
deployment ID and status ID on the active release's Git SHA.

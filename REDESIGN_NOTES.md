# TheTechGossip visual redesign

This project copy has been updated to follow the supplied MS Infoworld editorial layout while retaining TheTechGossip logo and its existing blue/navy logo palette.

## Main changes
- Replaced the homepage layout with a responsive editorial homepage: featured story with a resources sidebar, latest news, articles with a secondary list, insights/blogs, press releases (when matching posts exist), and interviews (when matching posts exist).
- Updated the shared header to a single-row white navigation with the existing logo, hamburger drawer, search shortcut, and responsive navigation.
- Updated the footer to a three-column publication/company layout.
- Updated global brand accents from teal to logo-inspired blue.
- Kept the existing API, Prisma, admin pages, news routes, category routes, and resources scanner in place.

## Notes
- Homepage article cards load from the existing `/api/posts` endpoint.
- Press Releases and Interviews sections appear only when posts have matching category/headline text; the current Post model does not contain a separate content-type field.
- The navigation labels Articles, Blogs, and Press Release currently point to the existing news route because this project does not currently contain dedicated route pages for those content types.
- Dependencies were not installed in this environment, so a full Next.js production build was not run. The changed TSX files passed TypeScript transpile/syntax checks.

## Run locally
1. Extract this ZIP.
2. Open the project folder in VS Code.
3. Run `npm install`.
4. Keep your existing local environment variables in `.env` (do not share that file).
5. Run `npm run dev`.

# Projects App (Next.js)

A small Next.js (App Router) app with a server-rendered `/projects` page, a client-side search box, and a project page with a Favorite button.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 (it redirects to `/projects`).

## Structure

```
app/
  layout.tsx                 Server
  page.tsx                   Server (redirects to /projects)
  projects/page.tsx          Server  -> reads data, renders <ProjectSearch />
  projects/[id]/page.tsx     Server  -> renders <FavoriteButton />
components/
  ProjectSearch.tsx          Client Component
  FavoriteButton.tsx         Client Component
lib/projects.ts              Project data (server side)
```

## Questions

1. **Which of your files are Client Components, and why?**
   Only `components/ProjectSearch.tsx` and `components/FavoriteButton.tsx`. The search box needs `useState` to filter as you type, and the Favorite button needs state and a click handler (plus `localStorage` to remember the choice).

2. **Why is your `/projects` page not a Client Component?**
   It only has to read the project data and render the page, which the server can do without sending that logic to the browser. Keeping it a Server Component means less JavaScript is shipped, and only the interactive search box becomes a client island.

3. **How does the list get from the server page to the search box?**
   The server page calls `getProjects()` and passes the result as a prop: `<ProjectSearch projects={projects} />`. Next.js serializes that prop and hands it to the Client Component, which filters it in the browser.

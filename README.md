# MCA Alumni Showcase · Bishop Heber College

Next.js 14 · TypeScript · Tailwind CSS · Motion · react-hot-toast. Fully static.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out  (host anywhere)

All content (college, department, alumni, recruiters, timeline) is in `data/site.ts`.
Items marked TODO there need verification by the department.
Alumni photos load from bhc.edu.in; for production, download them into /public/alumni and update `base` in data/site.ts.

# Helias Catholic Robotics website

The website for Helias Catholic Robotics (Robo Crusaders, FTC Team 6889), served at
[heliasrobotics.org](https://www.heliasrobotics.org). It's built with [Astro](https://astro.build) and
hosted on Cloudflare. Every change pushed to the `main` branch goes live automatically within a minute
or two.

## How changes go live

The `main` branch is the live site. A coach has to approve every change to it:

1. Open the file you want to change on GitHub and click the pencil icon.
2. Make your change, then click **Commit changes…**, choose **Create a new branch for this commit and
   start a pull request**, and click **Propose changes**.
3. On the next page, describe what you changed and click **Create pull request**.
4. Cloudflare builds a preview of your change and posts a link on the pull request. Check that it looks
   right.
5. A coach reviews it. Once a coach approves and merges it, it's live within a couple of minutes.

To get access, ask a coach to add your GitHub account to the **students** team.

## Common edits

Most updates only need one of these files.

| To change… | Edit this file |
| --- | --- |
| Team email, coach email, address, social links, donation links | `src/data/site.ts` (the `site` block) |
| Season name, game, league links, game summary PDF | `src/data/site.ts` (the `season` block) |
| Sponsors | `src/data/sponsors.ts` (put the logo in `src/assets/sponsors/`) |
| Learn Robotics videos and links | `src/data/lessons.ts` |
| Text on a page | `src/pages/<page-name>.astro` |
| Photos | `src/assets/photos/` |
| PDFs (sponsorship form, game summary) | `public/files/` |

### New season checklist

1. Put the new game summary PDF in `public/files/`.
2. In `src/data/site.ts`, update the `season` block: `name`, `game`, `league`, the league links, and
   `gameSummaryPdf`.
3. Replace `src/assets/game-summary-preview.png` with an image of the first page of the new summary.

### Adding a Learn Robotics video

1. Upload the video to Google Drive and set sharing to **Anyone with the link can view**.
2. Copy the ID from its link: `https://drive.google.com/file/d/THIS_PART/view`.
3. Add an entry to `src/data/lessons.ts` with a `title`, that `driveId`, and any `links`.

## Working on your computer

You need [Node.js](https://nodejs.org) 22.23 or newer.

```sh
npm install        # once, to install dependencies
npm run dev        # preview at http://localhost:4321 while you edit
npm run build      # build the finished site into dist/
```

## Hosting notes

- Cloudflare builds with `npm run build` and serves the `dist/` folder.
- `public/_redirects` sends old Wix addresses (old blog posts, Team Resources) to the home page.
- Naming rule from the school: always say **Helias Catholic**, not just "Helias", when naming the team.

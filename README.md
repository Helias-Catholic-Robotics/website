# Helias Catholic Robotics website

The website for Helias Catholic Robotics (FTC Teams 6889 Robo Crusaders and 27304 Crusader Bots), served at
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
| Season, game, league, schedule, game links | `src/data/site.ts` (the `season` block) |
| Sponsors | `src/data/sponsors.ts` (put the logo in `src/assets/sponsors/`) |
| Learn Robotics videos and links | `src/data/lessons.ts` |
| Text on a page | `src/pages/<page-name>.astro` |
| Photos | `src/assets/photos/` |
| PDFs (sponsorship form) | `public/files/` |

### New season checklist

Everything on the home page's season section comes from the `season` block in `src/data/site.ts`:

1. `name`, `theme`, `game`, `gameSponsor` and `summary` (a few sentences about the game, in your own words).
2. `videoId`: the YouTube ID of FIRST's official game animation (the part after `watch?v=`).
3. `league`: the league name and its page on [FTC Events](https://ftc-events.firstinspires.org).
4. `links`: league rankings, game overview, competition manual, rule updates.
5. `events`: the team's meets and tournaments, with dates and event codes from FTC Events, and
   `eventsYear` (the season's starting year, used in FTC Events links).

Past events dim automatically once their date has passed.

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

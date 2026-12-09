# Proposal: let your team update the website without a developer

Today, the words and pictures on the Forte website are built into the pages. Changing a headline or a photo in a carousel means asking a developer to edit the site and publish it again.

This proposal covers two ways for your team to change that content yourselves. The design stays as it is: the same pages, the same layout, and the same animations. You get a form for each section that already exists. You can change headlines, paragraphs, and the photos, titles, and short descriptions in each carousel on the home page, Products, Applications, About, and Contact.

You will deploy the website on your own server, as you do now. Both options include a short written guide and one remote session to get the first publish onto your server.

## Option A — Payload CMS on your website

[Payload CMS](https://payloadcms.com) is installed inside this website. Your team signs in at an address such as `yoursite.com/admin`, changes the text, uploads a new image, and presses Publish. The live page updates after that. The photos are stored on your server, next to the website.

**What Payload charges: $0.** The self-hosted edition is free, open-source software under the MIT licence. There is no monthly fee and no price per person. Their paid Enterprise plan is quoted by Payload only if you later want their own support contract. See [payloadcms.com](https://payloadcms.com).

Payload does need a database on your server (PostgreSQL). That database is not a Payload bill. It runs on the server you already pay for. You are responsible for backing up the database and the uploaded photos. If those backups are lost, the content is lost.

The work to connect Payload to this website is separate from Payload’s price and is not listed here. That work includes the login, the forms for the sections above, loading the current text and images, a written deploy guide, and one remote session while you deploy it.

**What your team does at deploy time:**

- Install the database on the Linux server
- Add two settings we will name in the guide (the database address and a secret password for Payload)
- Open Payload and sign in with the first account we prepare
- Keep a backup of the database and the image folder

## Option B — editing panel hosted for you (Sanity)

The website on your server stays a website only. Your team edits at Sanity’s website, in a project we set up and invite you to. When someone presses Publish, Sanity tells your website to refresh. The photos are stored in Sanity’s hosting, not on your server. You do not install a database.

**What Sanity charges**, from [sanity.io/pricing](https://www.sanity.io/pricing):

- **Free: $0 per month.** Up to 20 people. Two roles: Administrator and Viewer. This fits a public marketing site with a small amount of content. Published limits include 10,000 documents, 100 GB of images, and 100 GB of bandwidth a month. Going over a limit stops that feature until the next month. There is no overage bill on Free.
- **Growth: $15 per person per month.** Only if you later need private drafts, a separate editor role, or scheduled publishing. People with the Viewer role are free and do not count. Two paying editors would be $30 per month. Sanity bills this in US dollars.
- **Enterprise: custom price** from Sanity’s sales team.

Sanity can change these prices. Confirm them on their site before you pay.

The work to connect Sanity to this website is separate from Sanity’s price and is not listed here. That work includes the same pages and carousels, loading the current text and images, a shorter deploy guide, and one remote session while you deploy it.

**What your team does at deploy time:**

- Accept the invite to the Sanity project
- Add one access key to the server settings
- In Sanity, set the “when we publish, refresh the site” address we will give you

## Side by side

| | Option A — Payload CMS | Option B — Sanity |
| --- | --- | --- |
| Software price | $0 to self-host | $0 on Free, or $15 per editor per month on Growth |
| Where images live | On your server | In Sanity |
| Extra system you run | A database, and backups | An account at Sanity |
| If a service is down | The whole site, including editing, depends on your server | The public site depends on your server, and editing depends on Sanity |

Prices above are the vendors’ published prices as of November 2026, in US dollars. They do not include the fee to build and connect the website.

## Not included

New pages, a new design, writing or translating the words, extra training sessions, and a monthly support contract. Those can be quoted separately if you want them.

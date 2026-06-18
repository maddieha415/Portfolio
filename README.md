# Chaeeun Ha Portfolio

A premium personal portfolio website for Chaeeun Ha, built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

The site is designed for marketing, content creation, business, economics, education consulting, internship applications, full-time applications, LinkedIn, and resume use.

## Run The Website

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Build check:

```bash
npm run build
```

## Main Folders

```text
app/
  layout.tsx
  page.tsx
  globals.css

components/
  Hero.tsx
  About.tsx
  Education.tsx
  Experience.tsx
  Projects.tsx
  Gallery.tsx
  Skills.tsx
  Contact.tsx

data/
  profile.ts
  education.ts
  experience.ts
  projects.ts
  gallery.ts
  skills.ts

public/
  profile/
  work/
  logos/
  Chaeeunha_Resume-3.pdf
  chaeeun-ha.vcf
  og-image.png
```

## Add Your Profile Photo

1. Put the profile photo inside:

```text
public/profile/
```

2. Rename it exactly:

```text
chaeeun-profile.jpg
```

3. Refresh the website.

Final path:

```text
public/profile/chaeeun-profile.jpg
```

If this file is missing, the About section shows a clean portrait placeholder.

## Add Uploaded Work Images

Put these files inside:

```text
public/work/
```

Rename them exactly:

```text
one-q-education.png
likelion-recruitment.png
smart-goals-business-infographic.png
student-roadmap-design-sample.png
newsletter-page-1.png
newsletter-page-2.png
newsletter-page-3.png
newsletter-page-4.png
re-bias-slashpage.png
echo-chamber-figma.png
```

Final paths:

```text
public/work/one-q-education.png
public/work/likelion-recruitment.png
public/work/smart-goals-business-infographic.png
public/work/student-roadmap-design-sample.png
public/work/newsletter-page-1.png
public/work/newsletter-page-2.png
public/work/newsletter-page-3.png
public/work/newsletter-page-4.png
public/work/re-bias-slashpage.png
public/work/echo-chamber-figma.png
```

Then refresh the website. The images will appear inside the Featured Work cards. Newsletter pages will automatically become a carousel.

If a file is missing, the website will show a soft pink and gray placeholder instead of breaking.

## Canva, Figma, and Slashpage

For Canva:

1. Open the design.
2. Click Download.
3. Choose PNG.
4. Put the file in `public/work/`.

For Figma:

1. Select the frame.
2. Export the frame as PNG.
3. Put the file in `public/work/`.

For Slashpage:

1. Take a screenshot or export a preview image.
2. Put the image in `public/work/`.
3. Add the Slashpage URL as `externalLink` in `data/projects.ts` or `data/gallery.ts`.

## Add School And Organization Logos

Put logo files inside:

```text
public/logos/
```

Use these exact names:

```text
oneq-logo.png
smc-logo.png
ucsd-logo.png
likelion-logo.png
bemycar-logo.png
emily-shane-logo.png
```

Final paths:

```text
public/logos/oneq-logo.png
public/logos/smc-logo.png
public/logos/ucsd-logo.png
public/logos/likelion-logo.png
public/logos/bemycar-logo.png
public/logos/emily-shane-logo.png
```

If a logo is missing, the site shows a clean text badge:

```text
OQ
SMC
UCSD
LK
BM
ESF
```

## Replace Resume PDF

Put your real resume PDF inside `public/` with this exact filename:

```text
public/Chaeeunha_Resume-3.pdf
```

The resume button links to:

```text
/Chaeeunha_Resume-3.pdf
```

## Edit Contact Information

Open:

```text
data/profile.ts
```

You can update:

- Email
- Phone number
- LinkedIn link
- Location
- Resume path
- vCard path
- Profile photo path

If your contact information changes, also update:

```text
public/chaeeun-ha.vcf
```

## Edit Education

Open:

```text
data/education.ts
```

Edit school, degree, location, date, note, logo path, or badge text. Do not add GPA unless you want it shown publicly.

## Edit Experience

Open:

```text
data/experience.ts
```

Edit role, organization, location, date, summary, bullets, logo path, or badge text.

## Edit Featured Work

Open:

```text
data/projects.ts
```

Each work card has:

- `title`
- `category`
- `image`
- `imageAlt`
- `description`
- `challenge`
- `action`
- `result`
- `skills`
- `imageFit`
- `imageSize`
- `externalLink`
- `images`
- `captionSamples`

To add a new work item, copy one object and change the details.

For clickable project cards, add:

```ts
externalLink: "https://your-project-link.com"
```

For newsletter or multi-page work, add multiple image paths in `images`.

For caption sample cards, add 2 to 3 items in `captionSamples`.

## Edit Visual Archive

Open:

```text
data/gallery.ts
```

To add an external link, add:

```ts
externalLink: "https://your-link.com"
```

If `externalLink` is missing, the View Link button stays hidden.

## Edit Skills

Open:

```text
data/skills.ts
```

Add, remove, or rename skill items.

## Deploy To Vercel

1. Push this project to GitHub.
2. Go to [Vercel](https://vercel.com).
3. Click Add New Project.
4. Import your GitHub repository.
5. Vercel should detect Next.js automatically.
6. Click Deploy.

## Deploy To Netlify

1. Push this project to GitHub.
2. Go to [Netlify](https://netlify.com).
3. Click Add new site.
4. Import your GitHub repository.
5. Use this build command:

```bash
npm run build
```

6. Use this publish directory if Netlify asks:

```text
.next
```

# Sentsho Medical Imaging — Angular website

A responsive, image-led business website based on the supplied Sentsho business profile. Orange, deep brown and cream gradients echo the profile, with photographs and the original logo extracted from that document.

## Quick visual preview

Open `dist/sentsho/browser/preview.html` in a browser after extracting the ZIP. This review copy includes the application scripts and styles inline and uses the adjacent images folder. It works without installing Node.js. Keep the entire extracted folder together. Use the standard build instructions below when developing or publishing the website.

## Start this project

Requires a Node.js version supported by Angular 20 (Node 22.12+ recommended).

```bash
npm ci
npm start
```

Visit `http://localhost:4200`. For a production build:

```bash
npm run build
```

Deploy the contents of `dist/sentsho/browser`. Set a host's publish directory to this path when deploying this standalone project.

## Use the component in your existing Angular project

This is a standalone component with Angular's built-in `@for` / `@if` syntax and signals. It requires Angular 17 or newer; the supplied runnable project uses Angular 20.3 and zoneless bootstrapping. If integrating the component into an existing project, keep that project's bootstrap setup.

1. Copy `src/app/sentsho-home/` into your application's component directory.
2. Copy `public/images/sentsho/` into your application's `public/images/sentsho/` directory. If your Angular asset pipeline uses `src/assets` instead, place the images in `src/assets/images/sentsho/` and change `imagePath` in the component to `assets/images/sentsho/`.
3. Import `SentshoHome` in your parent standalone component's `imports`, then use `<app-sentsho-home />` in its template. Alternatively, register it as a route:

```ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./sentsho-home/sentsho-home')
      .then(component => component.SentshoHome),
  },
];
```

4. Add `body { margin: 0; }` to your global styles. The supplied `src/styles.css` also enables smooth anchor scrolling and locks background scrolling while mobile navigation is open. Include those rules for the same behaviour.

## Main files

- `src/app/sentsho-home/sentsho-home.ts` — content, service data, mobile navigation and email enquiry logic.
- `src/app/sentsho-home/sentsho-home.html` — full page template.
- `src/app/sentsho-home/sentsho-home.css` — component styles and responsive layouts; no Tailwind or icon library required.
- `public/images/sentsho/` — original profile imagery, converted to WebP, plus the original transparent PNG logo.
- `dist/sentsho/browser/` — tested production build, included for review or hosting.

## What works

- Responsive navigation with Escape-to-close and working section anchors.
- Service cards select the relevant service in the contact form.
- Form validation for name, email, service and message.
- Phone and email links.
- Reduced-motion preferences and visible keyboard focus styles.
- Local image assets, with no third-party image host or webfont required.

## Enquiry delivery

The form opens the visitor's email application with a prefilled message. It **does not send an email, save an enquiry or confirm delivery**. The visitor must review and send the draft. The page explains this before submission and provides the direct email address if no email application is configured.

For direct website submissions, connect the form to a server endpoint or an email/form service. Add an appropriate privacy notice if you introduce collection or storage of visitor details.

## Content to confirm with the client

- Contact details, address, coverage and business registration were copied from the supplied profile; confirm they remain current before launch.
- Selected technology provider names reflect the supplied profile. This page does not introduce certification badges or authorised-partner claims.
- Images came from the client-supplied PDF. Confirm the client has permission to use them on the public website before launch.
- Marketing copy is adapted from the profile. There are no invented testimonials, client counts or project statistics.

## Design notes

The main visual colours are defined on `:host` at the start of the CSS. The deeper orange used for headings and small text improves readability against the light backgrounds; the brighter orange is reserved for buttons and accents. The hero, support banner and coverage image use CSS gradients to fade photographs into the page, echoing the document's visual approach.

This component's stylesheet intentionally covers the whole landing page. If your existing Angular project has a 4 kB component-style budget, adjust that budget for this page or split it into smaller components. The supplied project's budget is set for this stylesheet.

## Validation

The production build passes Angular strict template checks. Browser checks covered desktop and mobile layouts from 320 to 1920 pixels, local image loading, mobile navigation and Escape-to-close, service preselection, required fields, whitespace-only inputs, email validation, and the email-draft status message. No horizontal overflow or runtime errors were observed. The local preview was also checked without a web server.

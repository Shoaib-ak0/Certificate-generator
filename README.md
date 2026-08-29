# Certificate Generator

A polished frontend-only MVP for creating, previewing, and exporting professional certificates. Users can customize their certificate data, switch between three templates, and download the final design as a PNG or PDF without any backend or authentication.

## Features

- Certificate form with required-field validation
- Three certificate templates: Classic, Modern, and Elegant
- Live certificate preview with a fixed landscape ratio
- PNG export through html2canvas
- PDF export through pdf-lib
- Responsive two-column desktop layout and stacked mobile layout
- Default example certificate data loaded on first render

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind-ready CSS structure (custom CSS used for this MVP)
- html2canvas
- pdf-lib

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Certificate generation workflow

- The form keeps certificate data in React state.
- The preview component renders the selected template using the same certificate data.
- When the user clicks the export button, the preview element is captured with html2canvas.
- PNG export downloads the captured canvas as an image.
- PDF export embeds the same canvas into a landscape PDF page using pdf-lib.
- The process is entirely client-side and does not upload any data.

## Future improvements

- Add custom branding and logo uploads
- Support downloadable SVG or DOCX outputs
- Add certificate template editing controls
- Improve print optimization for physical paper printing

## Notes

This project intentionally stays focused on the MVP scope: certificate generation, template selection, preview, and export only.

# Deepak Sharma | Data Analyst & AI Engineer

[Portfolio](https://insight-weaver-ds.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/deepak-sharma-1875462ba/) · [GitHub](https://github.com/Deepaksharma0011)

![Deepak Sharma](public/social.jpg)

## Selected work

- [Job Market Analyzer](https://github.com/Deepaksharma0011/Job-Market-Analyzer) explores demand for data skills across 60,000+ US job postings. [Filtered Power BI view](public/job-market.png)
- [RecruitLens AI](https://github.com/Deepaksharma0011/RECRUITLENS-AI) compares resume and job description embeddings and suggests interview questions for human review.

The portfolio also covers computer vision, airline delays, public health, forecasting and sentiment analysis.

## Local development

Use Node.js 22 and npm. The site uses React, TypeScript, Vite, Tailwind CSS and CSS animations.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Run `npm test` for unit tests and `npm run build` to generate the static site in `dist/`. Preview with `npm run preview -- --host 127.0.0.1`.

Edit project cards in `src/components/ProjectsSection.tsx` and social metadata in `index.html`. The contact form uses FormSubmit and sends real email when submitted, including from a local preview.

## Ocean edition

The dashboard uses the top 20 skill counts in the Job Market Analyzer notebook. Salary figures are excluded because the notebook and project summary disagree. Static case studies are in public/job-market and public/recruitlens. DeepBot answers common questions locally with keyword rules. The contact form still uses FormSubmit.

Run `npm run build` to pre-render the homepage, then `npm run preview` for a compressed localhost preview. The animation effects use CSS and IntersectionObserver. Reduced motion follows the operating system preference.

## Violet production preview

Run `npm run build`, then `npm run preview` and open the localhost URL printed by Vite. The production build pre-renders HTML and embeds the critical styles and small interaction module from src/enhance.js. The React chat bundle loads on demand. Use this build for performance testing. The React development server uses the component handlers directly.

# SOC Analyst Portfolio

A clean, dark-mode portfolio site for a Security Operations Center analyst. Built for GitHub Pages.

## Quick Start

1. **Create a GitHub repository** named `yourusername.github.io` (replace `yourusername` with your GitHub username)
2. **Push these files** to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**: Settings → Pages → Source: "Deploy from a branch" → Branch: `main` → Save
4. **Visit**: `https://yourusername.github.io`

## Customize

Edit `index.html` and replace placeholder content:

| Section | What to Update |
|---------|----------------|
| **Hero** | Your name, tagline |
| **About** | Your bio, focus areas |
| **Skills** | Your actual tool proficiency |
| **Certifications** | Your real certs (add/remove) |
| **Projects** | Your real projects with links to GitHub/writeups |
| **Experience** | Your actual job history |
| **Contact** | Your LinkedIn, GitHub, email, TryHackMe/HackTheBox |

## Structure

```
├── index.html    # Main page
├── style.css     # Dark-theme styles
└── README.md     # This file
```

## Features

- 🌙 Dark mode (GitHub-inspired)
- 📱 Fully responsive
- ⚡ Zero dependencies, no build step
- ♿ Semantic HTML, accessible
- 🔍 SEO-friendly meta tags

## Custom Domain (Optional)

1. Add `CNAME` file with your domain (e.g., `portfolio.yourname.com`)
2. Configure DNS: CNAME record → `yourusername.github.io`
3. Enable "Enforce HTTPS" in GitHub Pages settings
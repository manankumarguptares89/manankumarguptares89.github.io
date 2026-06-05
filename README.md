# Dynamic Academic Portfolio

A modern, dynamic, client-side rendered portfolio built for researchers and academics. It features a formal sci-fi aesthetic, interactive CV, dynamic ORCID publication fetching, and dynamic hobbies feeds.

## Quick Setup Guide

To make this portfolio functional and personalized to you, follow the steps below to update the specific files:

### 1. Update Your Data (`cv.json`)
This file acts as your database. Open `cv.json` and replace the placeholder text with your actual details:
- **`basics`**: Update your name, summary, email, and phone.
- **`aboutMe`**: Your detailed biography.
- **`academicCareer` & `experience`**: Add your academic degrees and work experience.
- **`subjectsTaught`, `skills`, `languagesKnown`, `technologiesKnown`**: Update these lists. They will automatically be rendered as styled badges.
- **`publications`**: Manually list any key publications you want to highlight locally.

### 2. Add Your Photos (`assets/` directory)
I have created an `assets` folder for your images. You need to add:
- A square profile picture named exactly `profile.jpg` inside the `assets/` folder.
- Four images for your snapshot gallery inside the `assets/gallery/` folder. Name them `1.jpg`, `2.jpg`, `3.jpg`, and `4.jpg`.

### 3. Update Social Links (`index.html`)
Open `index.html` and scroll to the bottom **Contact Section** (around line 174).
Replace the `href="#"` attributes with the actual URLs to your profiles (LinkedIn, Instagram, Gmail, Outlook, Signal, WhatsApp). For emails, use `href="mailto:your.email@gmail.com"`.

### 4. Setup Instagram Feeds (`index.html`)
To display your `@broke.bibliophile_` and `@moodyespresso` Instagram feeds:
1. Go to a free third-party widget provider like [Elfsight](https://elfsight.com/) or [Curator.io](https://curator.io/).
2. Create an Instagram widget and generate the embed code.
3. Open `index.html` (around line 145) and look for the `<!-- Placeholder for 3rd Party IG Widget -->` comments.
4. Replace the `<p class="text-muted">...` tag with the script/embed code provided by the widget service.

*(Your Substack feed is already configured and fetching automatically!)*

---

## Deployment to GitHub Pages

Since this project relies entirely on client-side HTML, CSS, and JS, it is ready to be hosted on GitHub Pages right out of the box.

Run the following commands in your terminal to push your changes to your GitHub repository:

```bash
# Add all new and modified files to staging
git add .

# Commit the changes with a message
git commit -m "Initial portfolio setup with sci-fi theme"

# Push the changes to your main branch on GitHub
git push origin main
```

Once pushed, go to your repository on GitHub, navigate to **Settings > Pages**, and ensure that it is set to deploy from the `main` branch. Your website will be live at `https://dr-manankumargupta.github.io/manankumarguptares89.github.io` (or your configured custom domain).

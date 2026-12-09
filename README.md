# Portfolio Website - Seun Oriji

A modern, professional portfolio website showcasing frontend development skills, experience, and projects.

## 🎨 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, elegant design with smooth animations
- **Interactive Elements**: Hover effects, smooth scrolling, and dynamic content
- **Contact Form**: Functional contact form ready for backend integration
- **Social Media Integration**: Links to GitHub, LinkedIn, and Instagram
- **Project Showcase**: Display your work with live demos and GitHub links
- **SEO Optimized**: Proper meta tags and semantic HTML

## 📁 File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── pic/                # Images folder
│   ├── seun.jpg       # Your profile photo
│   ├── blue.png       # Project 1 screenshot
│   ├── music.png      # Project 2 screenshot
│   └── file.png       # Project 3 screenshot
└── assets/            # Additional assets
    └── seun-oriji-cv.pdf  # Your CV/Resume
```

## 🚀 Getting Started

1. **Download all files** to your computer
2. **Create a `pic` folder** in the same directory as your HTML file
3. **Add your images**:
   - `seun.jpg` - Your professional photo
   - `blue.png` - Screenshot of Project X
   - `music.png` - Screenshot of Project Y
   - `file.png` - Screenshot of Project Z
4. **Create an `assets` folder** and add your CV as `seun-oriji-cv.pdf`
5. **Open `index.html`** in your web browser

## ✏️ Customization Guide

### Update Personal Information

#### 1. Header & Hero Section
In `index.html`, find and update:
```html
<h1 class="name">Your Full Name</h1>
<p class="tagline">Your Title/Role</p>
<p class="description">Your bio/description</p>
```

#### 2. Social Media Links
Replace the placeholder URLs with your actual profiles:
```html
<a href="https://github.com/YOUR_USERNAME" target="_blank">
<a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank">
<a href="https://instagram.com/YOUR_HANDLE" target="_blank">
```

#### 3. Contact Information
Update your contact details:
```html
<a href="mailto:YOUR_EMAIL@example.com">your.email@example.com</a>
<a href="tel:YOUR_PHONE_NUMBER">Your Phone Number</a>
<span>Your Location</span>
```

### Update Projects

Each project card needs:
1. **Image**: Screenshot of your project
2. **Title**: Project name
3. **Description**: Brief overview
4. **Live Demo Link**: URL to hosted project
5. **GitHub Link**: Repository URL
6. **Tags**: Technologies used

Example:
```html
<div class="project-card">
    <div class="project-image">
        <img src="pic/your-project.png" alt="Project Description" />
        <div class="project-overlay">
            <div class="project-links">
                <a href="YOUR_LIVE_DEMO_URL" target="_blank" class="project-link">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
                </a>
                <a href="YOUR_GITHUB_REPO_URL" target="_blank" class="project-link">
                    <i class="fa-brands fa-github"></i> GitHub
                </a>
            </div>
        </div>
    </div>
    <div class="project-content">
        <h3>Your Project Name</h3>
        <p>Your project description...</p>
        <div class="project-tags">
            <span class="tag">HTML5</span>
            <span class="tag">CSS3</span>
            <span class="tag">React</span>
        </div>
    </div>
</div>
```

### Update Experience & Skills

1. Modify the experience cards in the **Experience** section
2. Update the skills tags in the **About** section
3. Change the statistics (years, projects, clients) to match your experience

### Customize Colors

Edit the CSS variables in `styles.css`:
```css
:root {
    --color-primary: #2E5077;        /* Main brand color */
    --color-accent: #D4AF37;         /* Accent/highlight color */
    --color-dark: #1A1A2E;          /* Dark text color */
    /* ... modify as needed */
}
```

## 📧 Contact Form Setup

The contact form currently shows a success message without sending data. To make it functional:

### Option 1: Formspree (Free & Easy)
1. Go to [Formspree.io](https://formspree.io/)
2. Sign up and create a new form
3. Update the form in `index.html`:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" id="contactForm">
```

### Option 2: Custom Backend
Uncomment the fetch code in `script.js` and point to your API:
```javascript
fetch('/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
})
```

## 🌐 Deployment

### GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Go to Settings → Pages
4. Select main branch
5. Your site will be live at `https://username.github.io/repository-name`

### Netlify (Free)
1. Go to [Netlify.com](https://netlify.com)
2. Drag and drop your folder
3. Done! Your site is live

### Vercel (Free)
1. Go to [Vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Deploy with one click

## 🔧 Troubleshooting

### Images not showing?
- Check that image paths match your folder structure
- Ensure images are in the `pic/` folder
- Verify image file names match exactly (case-sensitive)

### Links not working?
- Update all placeholder URLs with your actual links
- Check for `https://` in external links
- Verify anchor links match section IDs

### Mobile menu not working?
- Ensure `script.js` is properly linked
- Check browser console for errors
- Make sure Font Awesome is loading

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 License

Feel free to use this template for your personal portfolio. Attribution appreciated but not required.

## 🤝 Credits

- Font Awesome for icons
- Google Fonts (Playfair Display & Source Sans 3)
- Design inspired by modern web trends

## 💡 Tips for Success

1. **Use high-quality images** for your projects and profile
2. **Keep descriptions concise** and focused on achievements
3. **Update regularly** with new projects and skills
4. **Test on multiple devices** before publishing
5. **Add real project links** to showcase your work
6. **Optimize images** for faster loading
7. **Keep your CV updated** in the assets folder

---

Need help customizing? Check the inline comments in the code or create an issue on GitHub!

**Happy coding! 🚀**

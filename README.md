# 🚀 Muhammad Ali — MERN Stack Developer Portfolio

A modern, professional portfolio built with **Next.js 14**, **Tailwind CSS**, and animated with scroll-based reveals.

## ✨ Features

- 🎨 Dark theme with cyan/purple gradient aesthetic
- 📱 Fully responsive (mobile → desktop)
- 🎭 Scroll-based animations (fade-up, slide-in, zoom)
- 🤖 AI Chat Widget (keyword-based + optional Claude AI)
- 📧 Contact form with Gmail (Nodemailer)
- ⬆️ Scroll-to-top floating button
- ⌨️ Typing animation in hero section
- 📊 Animated skill progress bars
- 🗂️ Filterable projects grid
- 📅 Timeline for experience & education

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animations | CSS + Intersection Observer |
| Email | Nodemailer + Gmail |
| AI Chat | Claude API (optional) |
| Icons | SVG inline |
| Fonts | Syne + DM Sans + JetBrains Mono |

---

## 📁 Folder Structure

```
my-portfolio/
├── app/
│   ├── layout.js          # Root layout, metadata, fonts
│   ├── page.js            # Main page (assembles all sections)
│   ├── globals.css        # Global styles + Tailwind
│   └── api/
│       ├── contact/route.js   # Contact form → Gmail
│       └── chat/route.js      # AI chat responses
├── components/
│   ├── Navbar.jsx         # Sticky navbar with active section
│   ├── Footer.jsx         # Footer with socials
│   ├── ScrollToTop.jsx    # Floating scroll-to-top button
│   ├── ChatWidget.jsx     # AI chat floating widget
│   └── AnimatedSection.jsx # Reusable scroll animation wrapper
├── sections/
│   ├── Hero.jsx           # Landing + typing animation + stats
│   ├── About.jsx          # About me + highlights
│   ├── Skills.jsx         # Skills with animated progress bars
│   ├── Projects.jsx       # Filterable project cards
│   ├── Experience.jsx     # Work timeline
│   ├── Education.jsx      # Education cards
│   └── Contact.jsx        # Contact form
├── lib/
│   └── data.js            # ⭐ ALL CONTENT — edit this file!
├── public/
│   ├── resume.pdf         # Your resume (add this!)
│   └── avatar.jpg         # Your photo (add this!)
├── .env.example           # Environment variables template
└── tailwind.config.js
```

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
cd my-portfolio
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your-16-char-gmail-app-password
PORTFOLIO_OWNER_NAME=Your Name
ANTHROPIC_API_KEY=optional-for-smarter-ai-chat
```

**How to get Gmail App Password:**
1. Go to [Google Account](https://myaccount.google.com) → Security
2. Enable **2-Factor Authentication**
3. Search for **"App Passwords"** 
4. Select app: **Mail**, device: **Other** → name it "Portfolio"
5. Copy the 16-character password into `EMAIL_PASS`

### 3. Customize your content

Open `lib/data.js` and update:
- `personalInfo` — your name, bio, email, GitHub, LinkedIn
- `skills` — your actual skill levels
- `projects` — your real projects
- `experience` — your work history
- `education` — your degrees

### 4. Add your assets

```
public/
├── resume.pdf     ← Your PDF resume
└── avatar.jpg     ← Your profile photo (300×300px recommended)
```

### 5. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# Settings → Environment Variables → Add all from .env.local
```

Or use the [Vercel Dashboard](https://vercel.com) for one-click GitHub deployment.

---

## 🤖 AI Chat Setup (Optional)

The chat widget works without any API key using smart keyword matching.

For smarter AI-powered responses:
1. Get your API key from [Anthropic Console](https://console.anthropic.com)
2. Add `ANTHROPIC_API_KEY=sk-ant-...` to `.env.local`
3. The chat will use Claude Haiku for context-aware responses

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: "#0AFFE8",    // Change to your brand color
  secondary: "#7B2FFF",  // Change accent color
  dark: "#080B14",       // Background
}
```

### Fonts
Edit `app/globals.css` — change the Google Fonts import URLs.

---

## 📞 Support

If you have questions, open an issue or reach out!

---

Built with ❤️ for the dev community

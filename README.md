# SiteGen AI - AI Website UI Generator

SiteGen AI is a production-ready full-stack application that generates modern, responsive website UI layouts using React and Tailwind CSS based on simple text prompts.

## 🚀 Features

- **AI-Powered Generation**: Describe your website idea and get a complete layout in seconds.
- **Full-Stack Architecture**: Node.js/Express backend with React/Vite frontend.
- **Live Preview**: Interactive preview panel to see generated components instantly.
- **Code Highlighting**: Syntax-highlighted code blocks for easy copying.
- **Responsive Design**: Mobile, tablet, and desktop optimized layouts.
- **Modern UI**: Clean, startup-style aesthetic with smooth animations.

## 🛠️ Tech Stack

- **Frontend**: React, Tailwind CSS, Motion, Lucide React, React Router.
- **Backend**: Node.js, Express.
- **AI**: Google Gemini 3.1 Pro.
- **Build Tool**: Vite.

## 📦 Project Structure

```text
/
├── server.ts                # Express server & API endpoints
├── src/
│   ├── api/                 # API client for backend communication
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── ui/              # Reusable base components (Button, Card, etc.)
│   │   └── PreviewSection.tsx # Component for rendering AI UI
│   ├── pages/               # Page components (Home, Generator)
│   ├── types/               # TypeScript interfaces
│   ├── App.tsx              # Main application entry & routing
│   └── main.tsx             # React mount point
├── public/                  # Static assets
└── package.json             # Dependencies and scripts
```

## ⚙️ Setup & Installation

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Environment Variables
Create a `.env` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Locally
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

## 📝 Best Practices for GitHub

1. **Meaningful Commits**: Use conventional commits (e.g., `feat:`, `fix:`, `docs:`).
2. **Branching**: Use feature branches and pull requests.
3. **Documentation**: Keep the README updated.
4. **Security**: Never commit `.env` files or secrets.
5. **Linting**: Run `npm run lint` before committing.

## 📄 License
MIT

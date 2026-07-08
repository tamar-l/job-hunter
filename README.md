# 🎯 Job Hunter - AI-Powered Job Search Manager

## Overview
A full-stack application to manage your job search process with AI assistance and Salesforce CRM integration.

## Features
- 📋 **Recruiter Management** - Track recruitment agencies, contacts, status
- 🤖 **AI Assistant** - Resume analysis, cover letter generation, interview prep
- 🔗 **Salesforce Integration** - CRM-style pipeline management
- 📊 **Dashboard** - Visual analytics of your job search progress
- 📝 **Application Tracker** - Status tracking per application
- 🗓️ **Interview Calendar** - Schedule and prepare for interviews
- 💡 **AI Job Matching** - Smart job recommendations based on your profile

## Tech Stack
- **Frontend:** React 18 + TypeScript + Vite + TailwindCSS + Shadcn/UI
- **Backend:** Node.js + Express + TypeScript
- **AI:** OpenAI API (GPT-4)
- **CRM:** Salesforce (JSforce)
- **DB:** SQLite (better-sqlite3)
- **State:** Zustand
- **Charts:** Recharts

## Getting Started

### Prerequisites
- Node.js 18+
- Salesforce Developer Account (free)
- OpenAI API Key

### Installation
```bash
# Server
cd server
npm install
cp .env.example .env  # Fill in your keys
npm run dev

# Client
cd client
npm install
npm run dev
```

## Salesforce Setup
1. Create a free Salesforce Developer account at https://developer.salesforce.com/signup
2. Create a Connected App (Setup → App Manager → New Connected App)
3. Enable OAuth, add callback URL: http://localhost:3001/auth/salesforce/callback
4. Copy Consumer Key & Secret to .env

## Architecture
```
React SPA → Express API → Salesforce (CRM)
                       → OpenAI (AI features)
                       → SQLite (local data)
```

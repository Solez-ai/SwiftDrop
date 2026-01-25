<div align="center">
  <img src="./src/assets/logo.png" alt="SwiftDrop Logo" width="200" />
  
  # SwiftDrop
  
  ### Fast, Secure, and Effortless File Sharing
  
  [![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
  [![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-5.4.19-purple.svg)](https://vitejs.dev/)
  
</div>

---

## Executive Summary

**SwiftDrop** is a modern, privacy-focused file sharing application that enables instant file transfers through a simple 6-digit code system. Built with cutting-edge web technologies, SwiftDrop eliminates the need for user accounts, email addresses, or complex authentication processes. Files are securely stored temporarily and automatically deleted after 30 minutes, ensuring your data remains private and ephemeral. With its intuitive interface, real-time progress tracking, and mobile-first design, SwiftDrop makes sharing files as simple as sending a text message.

---

## Features

### Core Functionality
- **6-Digit Code System** - Share files instantly with a simple, memorable code
- **No Account Required** - Zero friction file sharing without sign-ups or logins
- **Auto-Expiration** - Files automatically delete after 30 minutes for enhanced privacy
- **Universal File Support** - Share any file type, from documents to videos
- **Real-Time Progress** - Live upload and download progress indicators
- **Mobile-First Design** - Optimized for both desktop and mobile devices

### User Experience
- **Dark/Light Mode** - Seamless theme switching with system preference detection
- **Responsive Design** - Beautiful UI that adapts to any screen size
- **Intuitive Interface** - Clean, modern design inspired by iOS aesthetics
- **Toast Notifications** - Real-time feedback for all user actions
- **Error Handling** - Comprehensive error messages and recovery options

### Security & Privacy
- **Temporary Storage** - Files stored only for 30 minutes maximum
- **Secure Transfer** - Built on Supabase's secure infrastructure
- **No Tracking** - Privacy-first approach with minimal data collection
- **Code-Based Access** - Only users with the code can access files

### Performance
- **Fast Uploads** - Optimized file upload with chunking support
- **Quick Downloads** - Efficient file retrieval and download
- **PWA Ready** - Progressive Web App capabilities with Capacitor
- **Offline Support** - Service worker integration for enhanced reliability

---

## Built With

<div align="center">

### Frontend Framework
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

### UI & Styling
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radix-ui&logoColor=white)
![Shadcn/UI](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

### Backend & Database
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

### State Management & Data Fetching
![React Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=react-query&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

### Mobile Development
![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)

### Development Tools
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

</div>

### Key Dependencies

**Core Libraries:**
- `react` & `react-dom` (18.3.1) - UI framework
- `typescript` (5.8.3) - Type safety
- `vite` (5.4.19) - Build tool and dev server
- `@supabase/supabase-js` (2.91.1) - Backend integration

**UI Components:**
- `@radix-ui/*` - Accessible component primitives
- `tailwindcss` (3.4.17) - Utility-first CSS
- `lucide-react` (0.462.0) - Icon library
- `next-themes` (0.3.0) - Theme management

**State & Routing:**
- `@tanstack/react-query` (5.83.0) - Server state management
- `react-router-dom` (6.30.1) - Client-side routing
- `react-hook-form` (7.61.1) - Form handling
- `zod` (3.25.76) - Schema validation

**Mobile:**
- `@capacitor/core`, `@capacitor/android`, `@capacitor/ios` (8.0.1) - Native mobile capabilities

---

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher) or **bun**
- **Git** (for cloning the repository)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Solez-ai/swiftdrop.git
   cd swiftdrop
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   **To get your Supabase credentials:**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project (or use an existing one)
   - Navigate to Settings → API
   - Copy the `Project URL` and `anon/public` key

4. **Set up Supabase Database**

   Run the following SQL in your Supabase SQL Editor:

   Run the following SQL in your Supabase SQL Editor:

   ```sql
   -- Create file_transfers table
   CREATE TABLE public.file_transfers (
     id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
     code VARCHAR(6) NOT NULL,
     file_name TEXT NOT NULL,
     file_path TEXT NOT NULL,
     file_size BIGINT NOT NULL,
     file_type TEXT,
     created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
     expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + INTERVAL '30 minutes'),
     downloaded BOOLEAN NOT NULL DEFAULT false,
     downloaded_at TIMESTAMP WITH TIME ZONE
   );

   -- Create index for faster code lookups
   CREATE INDEX idx_file_transfers_code ON public.file_transfers(code);
   CREATE INDEX idx_file_transfers_expires_at ON public.file_transfers(expires_at);

   -- Enable RLS
   ALTER TABLE public.file_transfers ENABLE ROW LEVEL SECURITY;

   -- Policies
   CREATE POLICY "Anyone can create transfers" ON public.file_transfers FOR INSERT WITH CHECK (true);
   CREATE POLICY "Anyone can read valid transfers" ON public.file_transfers FOR SELECT USING (expires_at > now());
   CREATE POLICY "Anyone can update download status" ON public.file_transfers FOR UPDATE USING (expires_at > now());

   -- Create storage bucket
   INSERT INTO storage.buckets (id, name, public, file_size_limit)
   VALUES ('transfers', 'transfers', false, 104857600);

   -- Storage policies
   CREATE POLICY "Anyone can upload transfer files" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'transfers');
   CREATE POLICY "Anyone can read transfer files" ON storage.objects FOR SELECT USING (bucket_id = 'transfers');
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

   The application will be available at `http://localhost:8080`

---

## 📱 Building for Production

### Web Application

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The production-ready files will be in the `dist` directory.

### Mobile Applications

**Android:**
```bash
# Build web assets
npm run build

# Sync with Capacitor
npx cap sync android

# Open in Android Studio
npx cap open android
```

**iOS:**
```bash
# Build web assets
npm run build

# Sync with Capacitor
npx cap sync ios

# Open in Xcode
npx cap open ios
```

---

## 🧪 Testing

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch
```

---

## 📂 Project Structure

```
swiftdrop-final/
├── src/
│   ├── assets/          # Static assets (images, fonts)
│   ├── components/      # Reusable UI components
│   │   ├── ui/         # Shadcn/UI components
│   │   └── ...         # Custom components
│   ├── hooks/          # Custom React hooks
│   ├── integrations/   # Third-party integrations (Supabase)
│   ├── lib/            # Utility functions and helpers
│   ├── pages/          # Page components (routes)
│   ├── test/           # Test utilities and setup
│   ├── App.tsx         # Main application component
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── public/             # Public static files
├── supabase/           # Supabase configuration
├── .env                # Environment variables
├── capacitor.config.ts # Capacitor configuration
├── package.json        # Dependencies and scripts
├── tailwind.config.ts  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite configuration
```

---

## 🔧 Configuration

### Environment Variables

| Variable                 | Description                 | Required |
| ------------------------ | --------------------------- | -------- |
| `VITE_SUPABASE_URL`      | Your Supabase project URL   | Yes      |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes      |

### Customization

**Theme Colors:**
Edit `tailwind.config.ts` to customize the color scheme:
```typescript
theme: {
  extend: {
    colors: {
      // Add your custom colors here
    }
  }
}
```

**File Expiration Time:**
Modify the expiration time in `src/pages/SendPage.tsx`:
```typescript
const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](#license-text) section below for details.

### License Text

```
MIT License

Copyright (c) 2026 Samin Yeasar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 Developer

<div align="center">

### **Samin Yeasar**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Solez-ai)
[![Twitter](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://x.com/Solez_None)
[![Portfolio](https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=google-chrome&logoColor=white)](https://solez.vercel.app)

**The Real Developer Behind SwiftDrop**

</div>

---

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) for the backend infrastructure
- [Radix UI](https://www.radix-ui.com/) for accessible component primitives
- [Shadcn/UI](https://ui.shadcn.com/) for beautiful component designs
- [Lucide](https://lucide.dev/) for the icon library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

## 📞 Support

If you encounter any issues or have questions:

- **GitHub Issues:** [Create an issue](https://github.com/Solez-ai/swiftdrop/issues)
- **Twitter:** [@Solez_None](https://x.com/Solez_None)
- **Portfolio:** [solez.vercel.app](https://solez.vercel.app)

---

<div align="center">

**Made by Samin Yeasar**

⭐ Star this repository if you find it helpful!

</div>

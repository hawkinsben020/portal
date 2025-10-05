# Hawk AI - Project Management & Communication Platform

A comprehensive project management and communication platform built with React, TypeScript, and modern web technologies. Designed for seamless collaboration between clients and project managers with advanced analytics, file management, and communication features.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure login/registration with email verification
- **Role-based Access**: Admin, Client, and Project Manager roles
- **Project Management**: Create, manage, and track projects with detailed workflows
- **File Management**: Upload, organize, and share files with version control
- **Communication System**: Thread-based messaging with real-time notifications
- **Dashboard Analytics**: Comprehensive insights and performance metrics

### Advanced Features
- **Real-time Notifications**: Email and in-app notifications
- **Performance Monitoring**: Core Web Vitals tracking with Google Analytics 4
- **Error Tracking**: Comprehensive error logging and monitoring
- **Multi-provider Analytics**: Integration with Google Analytics, Mixpanel, Amplitude, and Segment
- **Email Service**: SMTP-based email delivery with HTML templates
- **Subscription Management**: Flexible subscription plans and billing
- **System Settings**: Configurable system-wide settings and preferences

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library

### Backend Integration
- **RESTful APIs** - Clean API architecture
- **JWT Authentication** - Secure token-based authentication
- **File Upload** - Multi-format file handling
- **Real-time Communication** - WebSocket integration

### Development Tools
- **ESLint** - Code linting and formatting
- **TypeScript** - Type checking
- **Vite** - Development server and build tool
- **PostCSS** - CSS processing

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-gitea-repository-url>
cd hawk-ai
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Copy the environment template and configure your settings:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001/api

# Authentication
VITE_JWT_SECRET=your-jwt-secret-here

# Email Service
VITE_SMTP_HOST=smtp.gmail.com
VITE_SMTP_PORT=587
VITE_SMTP_USER=your-email@gmail.com
VITE_SMTP_PASS=your-app-password
VITE_FROM_EMAIL=noreply@yourdomain.com

# Analytics
VITE_GA_TRACKING_ID=GA-XXXXXXXXXX
VITE_MIXPANEL_TOKEN=your-mixpanel-token
VITE_AMPLITUDE_API_KEY=your-amplitude-key
VITE_SEGMENT_WRITE_KEY=your-segment-key

# File Upload
VITE_MAX_FILE_SIZE=10485760
VITE_ALLOWED_FILE_TYPES=jpg,jpeg,png,pdf,doc,docx,txt

# Other Services
VITE_ERROR_TRACKING_ENDPOINT=https://your-error-tracking-endpoint.com
VITE_NOTIFICATION_WEBHOOK=https://your-notification-webhook.com
```

### 4. Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
hawk-ai/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   ├── contexts/           # React contexts for state management
│   ├── pages/              # Page components
│   ├── services/           # API services and utilities
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   └── main.tsx           # Application entry point
├── dist/                   # Production build output
├── .env.example           # Environment variables template
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking


## 🚀 Deployment

### Backend Setup

The backend API is located in the `backend/` directory and is built with Node.js, Express, and MariaDB.

#### Backend Quick Start
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Copy the environment template and configure your settings:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your MariaDB credentials and JWT secret.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:4000` by default.

#### Backend Deployment
- Build for production: `npm run build`
- Use a process manager (e.g., PM2) or a cloud service (Heroku, AWS, etc.) to run the server
- Set environment variables in your deployment environment

See `backend/README.md` for more details.

### Frontend Setup

Follow the steps below to run and deploy the frontend React app.

#### Gitea Integration

This project is configured for seamless deployment with Gitea:

1. **Repository Setup**: Push this code to your Gitea repository
2. **CI/CD Pipeline**: Configure Gitea Actions for automated deployment
3. **Environment Variables**: Set up environment variables in Gitea
4. **Build Artifacts**: Configure artifact storage and deployment

#### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Serve the `dist` directory with your preferred web server (nginx, Apache, etc.)

3. Configure your backend API endpoints and environment variables

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Submit a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://your-gitea-instance.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 📊 Analytics & Monitoring

The application includes comprehensive analytics and monitoring:

- **Performance Monitoring**: Core Web Vitals tracking
- **Error Tracking**: Real-time error reporting
- **User Analytics**: Behavior tracking and insights
- **Email Notifications**: Automated system notifications

## 🔒 Security

- JWT-based authentication
- Secure file upload validation
- Environment variable protection
- HTTPS enforcement in production
- Regular security updates

## 🎯 Roadmap

- [ ] Mobile application development
- [ ] Advanced reporting dashboard
- [ ] Integration with popular project management tools
- [ ] Multi-language support
- [ ] Advanced automation features

---

**Built with ❤️ using React, TypeScript, and modern web technologies**

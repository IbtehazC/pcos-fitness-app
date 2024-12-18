# PCOS Fitness - Your Health Companion 🌸

A comprehensive, mobile-first fitness and health management application specifically designed for women with PCOS (Polycystic Ovary Syndrome). Built with React, TypeScript, and Firebase.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18+-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8+-3178C6.svg)
![Firebase](https://img.shields.io/badge/Firebase-10+-FFCA28.svg)
![PWA](https://img.shields.io/badge/PWA-Ready-purple.svg)

## 🎯 Project Overview

PCOS Fitness is a specialized fitness app that addresses the unique challenges faced by women with PCOS. The app provides personalized workout generation, PCOS-friendly exercise recommendations, nutrition tracking, and progress monitoring - all designed with mobile-first principles.

### 🌟 Key Features

- **🏃‍♀️ Intelligent Workout Generation**: AI-powered workouts based on PCOS symptoms, fitness level, and available equipment
- **📱 Mobile-First Design**: Optimized for mobile devices with PWA capabilities
- **🔐 Secure Authentication**: Firebase Auth with Google OAuth integration
- **💪 Seven Movement Patterns**: Comprehensive exercise library based on functional movement patterns
- **📊 PCOS-Specific Customization**: Tailored recommendations based on individual PCOS symptoms and goals
- **🎨 Beautiful UI**: Material-UI components with custom PCOS-themed design
- **📈 Progress Tracking**: Monitor workouts, nutrition, and health metrics
- **💬 Future AI Coach**: Planned integration for personalized health guidance

## 🛠️ Technology Stack

### Frontend
- **React 18+** with TypeScript
- **Material-UI v5** for mobile-first design
- **Vite** for fast development and building
- **React Router v6** for navigation
- **React Hook Form** for form management

### Backend
- **Firebase Authentication** (Email + Google OAuth)
- **Cloud Firestore** for database
- **Firebase Storage** for file uploads
- **Firebase Hosting** for deployment

### Development Tools
- **TypeScript** for type safety
- **ESLint** for code quality
- **PWA** configuration for mobile app experience

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Firebase CLI installed globally
- Firebase project set up

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/pcos-fitness-app.git
   cd pcos-fitness-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Fill in your Firebase configuration values in `.env`

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Firebase Setup

For complete backend setup, see [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

## 📱 Progressive Web App (PWA)

The app is configured as a PWA, allowing users to:
- Install it on their mobile devices
- Use it offline (planned feature)
- Receive push notifications (planned feature)
- Enjoy app-like navigation and performance

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── auth/            # Authentication components
│   ├── layout/          # Layout and navigation
│   ├── profile/         # User profile and onboarding
│   └── workout/         # Exercise and workout components
├── contexts/            # React contexts (Auth, etc.)
├── data/               # Static data (exercises, etc.)
├── pages/              # Main application pages
├── services/           # API and Firebase services
├── theme/              # Material-UI theme configuration
└── types/              # TypeScript type definitions
```

## 🎨 Design System

The app uses a custom Material-UI theme with:
- **Primary Color**: Purple (#6C63FF) - Represents empowerment
- **Secondary Color**: Pink (#FF6B9D) - Represents femininity and health
- **Typography**: Inter font family for modern readability
- **Mobile-First**: All components designed for mobile screens first

## 🔒 Security & Privacy

- **Data Protection**: All user data is secured with Firestore security rules
- **Authentication**: Secure Firebase Authentication with industry standards
- **Privacy First**: No data sharing with third parties
- **HIPAA Considerations**: Designed with health data privacy in mind

## 📊 PCOS-Specific Features

### Workout Customization
- **Symptom-Based**: Workouts adapted based on reported PCOS symptoms
- **Energy Levels**: Considers fatigue and energy fluctuations
- **Hormone Balance**: Focuses on exercises that support hormonal health
- **Low Impact Options**: Alternatives for those with joint issues

### Exercise Categories
1. **Squat Pattern**: Lower body strength and mobility
2. **Hinge Pattern**: Posterior chain development
3. **Push Pattern**: Upper body pressing movements
4. **Pull Pattern**: Upper body pulling movements
5. **Lunge Pattern**: Unilateral leg strength
6. **Carry Pattern**: Functional strength and core stability
7. **Rotation Pattern**: Core rotational strength

### Personalization
- **Fitness Experience**: Beginner to advanced modifications
- **Equipment Access**: Bodyweight to full gym options
- **Time Constraints**: 15-60 minute workout options
- **Goal-Based**: Weight management, strength, energy, etc.

## 🚀 Deployment

### Firebase Hosting
```bash
npm run deploy
```

### Build for Production
```bash
npm run build
```

## 📈 Development Timeline

This project follows an intensive 8-week development sprint:

- **Weeks 1-2**: Foundation (Auth, UI, Onboarding)
- **Week 3**: Exercise System & Workout Generation
- **Weeks 4-5**: Mobile Interface & Navigation
- **Weeks 6-7**: Backend Integration & PWA
- **Week 8**: Polish & Deployment

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines and submit pull requests for any improvements.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📋 Roadmap

### Phase 2 Features (Planned)
- **Nutrition Tracking**: PCOS-friendly food database
- **Progress Analytics**: Advanced charts and insights
- **AI Health Coach**: OpenAI integration for personalized advice
- **Community Features**: User support and sharing
- **Wearable Integration**: Fitness tracker synchronization

### Phase 3 Features (Future)
- **Telehealth Integration**: Connect with PCOS specialists
- **Meal Planning**: AI-generated PCOS meal plans
- **Symptom Tracking**: Detailed PCOS symptom monitoring
- **Educational Content**: PCOS awareness and management

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **PCOS Community**: For inspiration and feedback
- **Healthcare Professionals**: For medical guidance
- **Open Source Community**: For the amazing tools and libraries

## 📞 Support

For questions, support, or feedback:
- Create an issue on GitHub
- Contact the development team
- Join our community discussions

---

**Built with ❤️ for the PCOS community**

*Empowering women to take control of their health, one workout at a time.*

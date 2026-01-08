# Melo App - Implementation Plan

> **"When love feels heavy, start with Melo"**

A relationship clarity app built with Expo (React Native) for iOS.

---

## Project Overview

| Aspect | Decision |
|--------|----------|
| **Platform** | iOS only |
| **Framework** | Expo SDK 52 |
| **Language** | TypeScript |
| **Navigation** | React Navigation v6 |
| **State Management** | Zustand |
| **Storage** | expo-secure-store |
| **Build System** | EAS Build (cloud) |
| **Paywall** | Simulated (RevenueCat later) |
| **AI Coach** | Placeholder (API key later) |

---

## Implementation Steps

### Step 1: Project Setup & Configuration
- [x] **COMPLETED**
- Initialize Expo project with TypeScript template
- Configure app.json/app.config.ts for iOS
- Install core dependencies
- Set up folder structure
- Configure ESLint & Prettier
- Set up EAS configuration

### Step 2: Design System Foundation
- [ ] **PENDING**
- Create color palette constants
- Set up typography with Google Fonts (Nunito, Outfit, Lato, Inter)
- Create glassmorphism card components
- Build reusable button components
- Create spacing/sizing constants
- Set up theme provider

### Step 3: Melo Mascot & Animations
- [ ] **PENDING**
- Create Melo component with states (Welcome, Listening, Empathy)
- Implement breathing/pulsing animation with Reanimated
- Create gradient transitions between states
- Build wrapper component for easy state switching

### Step 4: Navigation Architecture
- [ ] **PENDING**
- Set up React Navigation
- Create navigation types
- Build Stack Navigator for onboarding flow
- Build Tab Navigator for main app
- Create navigation service for programmatic navigation

### Step 5: State Management & Storage
- [ ] **PENDING**
- Set up Zustand stores
- Create user store (partner name, relationship data)
- Create onboarding store (quiz answers, progress)
- Create subscription store (trial status, paywall)
- Implement persistence with expo-secure-store

### Step 6: Onboarding Flow - Screens 1-4
- [ ] **PENDING**
- Screen 1: The Promise (Splash)
- Screen 2: The Hook (couple image/illustration)
- Screen 3: Data Collection - Duration
- Screen 4: Personalization - Partner Name

### Step 7: Onboarding Flow - Screens 5-8
- [ ] **PENDING**
- Screen 5: Context - Relationship Status
- Screen 6: Emotional Validation (Interstitial)
- Screen 7: The Diagnosis - Pain Points (multi-select)
- Screen 8: The Mirror - Relatability Scenario

### Step 8: Onboarding Flow - Screens 9-11
- [ ] **PENDING**
- Screen 9: The Vision - Graph Animation
- Screen 10: The Analysis (Simulated Loading)
- Screen 11: The Paywall (Conversion)

### Step 9: Main Dashboard
- [ ] **PENDING**
- Dashboard layout with cream background
- Greeting with partner name
- Daily Pulse mood slider (1-10)
- Dynamics Report card
- Floating Action Button for AI Coach

### Step 10: Dynamics Report
- [ ] **PENDING**
- Radar chart (Intimacy, Communication, Stability)
- Pattern identification cards
- Attachment Lean visualization
- Mock data algorithm based on quiz answers

### Step 11: AI Coach (Melo Chat)
- [ ] **PENDING**
- Chat interface UI
- Message bubbles styling
- Input field with send button
- Placeholder AI responses
- NVC-style response templates
- Safety rail keywords detection

### Step 12: Journal Feature
- [ ] **PENDING**
- Daily journal entry screen
- Guided prompts system
- Calendar view for past entries
- Entry storage and retrieval

### Step 13: Compatibility Feature
- [ ] **PENDING**
- Compatibility score display
- Areas of alignment
- Growth opportunities
- Tips for improvement

### Step 14: Actions/Tips Feature
- [ ] **PENDING**
- Daily actionable tips
- Categorized by pain points
- Progress tracking
- Completion celebrations

### Step 15: Free Trial & Paywall Logic
- [ ] **PENDING**
- 3-day trial countdown
- Trial status checking
- Paywall enforcement
- Simulated purchase flow
- Restore purchases placeholder

### Step 16: Polish & Testing
- [ ] **PENDING**
- Screen transitions and animations
- Loading states
- Error handling
- Accessibility improvements
- Performance optimization

### Step 17: EAS Build & Deployment
- [ ] **PENDING**
- Configure EAS for iOS development build
- Test on physical iPhone
- Configure production build
- App Store submission preparation

---

## Folder Structure

```
/melo
├── app.config.ts
├── App.tsx
├── eas.json
├── package.json
├── tsconfig.json
├── babel.config.js
├── /assets
│   ├── /fonts
│   ├── /images
│   └── /animations
├── /src
│   ├── /components
│   │   ├── /common          # Buttons, Cards, Inputs
│   │   ├── /melo            # Mascot components
│   │   └── /charts          # Radar chart, graphs
│   ├── /screens
│   │   ├── /onboarding      # All 11 onboarding screens
│   │   ├── /main            # Dashboard, Report, Chat
│   │   └── /features        # Journal, Compatibility, Tips
│   ├── /navigation
│   │   ├── index.tsx
│   │   ├── types.ts
│   │   └── linking.ts
│   ├── /stores
│   │   ├── useUserStore.ts
│   │   ├── useOnboardingStore.ts
│   │   └── useSubscriptionStore.ts
│   ├── /hooks
│   │   └── useStorage.ts
│   ├── /theme
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   ├── /utils
│   │   ├── storage.ts
│   │   └── calculations.ts
│   ├── /services
│   │   └── aiCoach.ts       # Placeholder AI service
│   └── /types
│       └── index.ts
└── /docs
    └── IMPLEMENTATION_PLAN.md
```

---

## Design System Reference

### Colors
```typescript
const colors = {
  // Primary Backgrounds (Onboarding)
  terracotta: '#C05850',
  warmPlum: '#4A235A',

  // Secondary Backgrounds (Dashboard)
  softSand: '#FDF6E3',
  cream: '#FFFDD0',

  // Accents
  coral: '#FF6F61',      // Primary actions
  sageGreen: '#88B04B',  // Success/growth

  // Melo States
  meloWelcome: ['#FF8C69', '#FFB347'],    // Warm orange/pink
  meloListening: ['#5F9EA0', '#4682B4'],  // Calm teal/blue
  meloEmpathy: ['#DDA0DD', '#E6E6FA'],    // Warm lavender

  // Glassmorphism
  glassWhite: 'rgba(255, 255, 255, 0.2)',
  glassBorder: 'rgba(255, 255, 255, 0.3)',
};
```

### Typography
```typescript
const typography = {
  heading: {
    fontFamily: 'Nunito-Bold',  // or Outfit-Bold
    fontSize: 28,
  },
  subheading: {
    fontFamily: 'Nunito-SemiBold',
    fontSize: 20,
  },
  body: {
    fontFamily: 'Lato-Regular',  // or Inter
    fontSize: 16,
  },
  caption: {
    fontFamily: 'Lato-Regular',
    fontSize: 14,
  },
};
```

---

## Development Workflow (Windows + iPhone)

### Daily Development Loop
1. On Windows: `npx expo start --dev-client`
2. On iPhone: Open Expo Dev Client app
3. Scan QR code
4. Hot reload works automatically

### Building for iOS
```bash
# Development build (first time)
eas build --platform ios --profile development

# Production build
eas build --platform ios --profile production

# Submit to App Store
eas submit --platform ios
```

---

## Current Progress

| Step | Status | Notes |
|------|--------|-------|
| Step 1 | ✅ COMPLETED | Project setup, configs, EAS |
| Step 2 | ✅ COMPLETED | Colors, typography, spacing |
| Step 3 | ⏳ PENDING | Needs Reanimated animation |
| Step 4 | ✅ COMPLETED | Navigation architecture done |
| Step 5 | ✅ COMPLETED | Zustand + SecureStore done |
| Step 6 | ✅ COMPLETED | Screens 1-4 created |
| Step 7 | ✅ COMPLETED | Screens 5-8 created |
| Step 8 | ✅ COMPLETED | Screens 9-11 created |
| Step 9 | ✅ COMPLETED | Dashboard with mood slider |
| Step 10 | ✅ COMPLETED | Report with mock data |
| Step 11 | ✅ COMPLETED | AI Coach chat UI |
| Step 12 | ✅ COMPLETED | Journal with prompts |
| Step 13 | ⏳ PENDING | Compatibility feature |
| Step 14 | ⏳ PENDING | Actions/Tips feature |
| Step 15 | ✅ COMPLETED | Trial logic in stores |
| Step 16 | ⏳ PENDING | Polish & testing |
| Step 17 | ⏳ PENDING | EAS Build & deployment |

---

## Notes for Claude Code

> **IMPORTANT**: I am on Windows, targeting iOS only, using Expo + EAS Build + Expo Dev Client. I do not have a Mac. Do not suggest Xcode, CocoaPods, or local iOS builds.

- Use `expo-secure-store` for storage (not MMKV)
- All builds happen via EAS (cloud)
- Test on physical iPhone via Expo Dev Client
- Never suggest `cd ios && pod install`

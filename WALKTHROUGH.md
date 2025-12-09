# ShuntSense Walkthrough

## Overview
ShuntSense is a fully functional web application for managing Normal Pressure Hydrocephalus (NPH). The app includes onboarding, authentication, symptom tracking, appointment management, educational resources, and a chatbot assistant.

## What Was Built

### ✅ Project Setup
- **Framework**: React with Vite
- **Routing**: React Router v6
- **Styling**: Vanilla CSS with premium design tokens
- **Icons**: Lucide React
- **Data Storage**: localStorage (service-based architecture for easy backend integration)

### ✅ Authentication & Onboarding
#### Onboarding Flow
- **3-slide carousel** introducing the app
- Smooth navigation with progress indicators
- "Get Started" button leads to auth choice

#### Authentication
- **Signup**: Full validation with date picker, email validation, password matching
- **Login**: Credential verification
- **Session Persistence**: Users remain logged in across browser sessions
- **Service Layer**: `StorageService.js` abstracts data operations

### ✅ Core Dashboard
#### Home Page
- Personalized greeting with user avatar
- **Next Appointment** card (displays upcoming appointment or prompt to schedule)
- **Quick Actions**: Direct access to Log Symptoms and View History
- Bottom navigation bar for easy access to all sections

#### Navigation
- Fixed bottom navigation with 5 sections:
  - Home
  - Symptoms
  - Appointments
  - Info
  - Chat

### ✅ Symptom Management
#### Symptom Logging
- **3 Core Symptom Sliders** (0-10 scale):
  - Cognitive Function
  - Gait Abnormalities
  - Urinary Function
- **10-Meter Walk Test Timer**:
  - Start/Stop/Reset functionality
  - Manual time entry (supports decimals)
  - Real-time display
- **Symptom Details**:
  - Severity (Mild/Moderate/Severe)
  - Frequency (Daily/Weekly/Rarely)
  - Onset Trend (Improving/Stable/Worsening)
  - Additional Notes (free text)

#### Symptom History
- Chronological list of all logged symptoms
- Color-coded severity badges
- Displays all metrics: cognitive, gait, urinary scores
- Shows walk test times
- Displays user notes

### ✅ Appointments
- **Add Appointments**: Date, time, and location picker
- **View Upcoming**: Sorted list of scheduled appointments
- **Delete**: Remove appointments
- **Integration**: Next appointment displays on Home dashboard

### ✅ NPH Information & Resources
#### NPH Info Page
- Educational content about NPH
- Embedded YouTube video player
- Common symptoms list
- Link to external resources

#### Resources Page
- Curated list of external NPH resources
- Links to:
  - Hydrocephalus Association
  - NPH Support Groups
  - Specialist Directory
  - Helpline

### ✅ Chatbot
- **Interactive Chat Interface**: User and bot message bubbles
- **Auto-scroll**: Messages scroll into view automatically
- **Context-Aware Responses**: Responds to queries about:
  - NPH information
  - Symptoms
  - Appointments
  - Walk tests
- **Persistent Chat**: Messages remain during session

## Design Highlights

### Premium Aesthetics
- **Color Palette**: Sky blue primary, indigo secondary, teal accents
- **Typography**: Inter font family for modern, clean look
- **Shadows & Depth**: Layered shadows for card elevation
- **Smooth Transitions**: 200ms ease-in-out for all interactions
- **Responsive**: Mobile-first design with fixed navigation

### UI Components
- Reusable button styles (primary, secondary, ghost)
- Consistent input fields with focus states
- Card components with subtle borders and shadows
- Color-coded severity indicators

## Running the Application

### Start Development Server
```bash
cd /Users/bhavnam/Antigravity_ShuntSense_Project
npm run dev
```

The app will be available at **http://localhost:5173/**

### User Flow
1. **Onboarding**: Swipe through 3 intro screens
2. **Auth Choice**: Choose to create account or log in
3. **Signup**: Fill required fields (DOB, email, password)
4. **Home Dashboard**: View personalized dashboard
5. **Log Symptoms**: Track daily symptoms and walk test
6. **View History**: Review past symptom logs
7. **Schedule Appointments**: Add and manage appointments
8. **Learn**: Access NPH information and resources
9. **Chat**: Ask questions to the assistant

## Data Storage

All data is stored in browser `localStorage`:
- **Users**: `shuntsense_users`
- **Current Session**: `shuntsense_current_user`
- **Symptom Logs**: `shuntsense_logs`
- **Appointments**: `shuntsense_appointments`

> [!NOTE]
> The service layer (`StorageService.js`) is designed to be easily swapped with a real backend (Firebase, Supabase, etc.) without changing component code.

## Success Criteria Coverage

All requested success criteria have been implemented:

| Criteria | Status |
|----------|--------|
| 1. Onboarding screens with swipe navigation | ✅ Complete |
| 2. Account creation with validation | ✅ Complete |
| 3. Login with session persistence | ✅ Complete |
| 4. Appointment scheduling with date/time picker | ✅ Complete |
| 5. Symptom logging with sliders | ✅ Complete |
| 6. 10-meter walk test timer | ✅ Complete |
| 7. Symptom history display | ✅ Complete |
| 8. NPH information and videos | ✅ Complete |
| 9. External resources with links | ✅ Complete |
| 10. Chatbot interface | ✅ Complete |
| 11. Intuitive navigation | ✅ Complete |
| 12. Premium UI design | ✅ Complete |

## Next Steps

To enhance the application further, consider:
1. **Backend Integration**: Replace localStorage with Firebase/Supabase
2. **Data Visualization**: Add charts for symptom trends
3. **NPH Game**: Implement the "NPH or Not" educational game
4. **Push Notifications**: Remind users to log symptoms or attend appointments
5. **Export Data**: Allow users to export logs as PDF for doctors
6. **Advanced Chatbot**: Integrate with AI API for more intelligent responses

## File Structure

```
src/
├── components/
│   ├── Layout.jsx          # Bottom navigation wrapper
│   └── WalkTestTimer.jsx   # Stopwatch component
├── pages/
│   ├── Onboarding.jsx      # Intro carousel
│   ├── AuthChoice.jsx      # Auth selection
│   ├── Signup.jsx          # Account creation
│   ├── Login.jsx           # User login
│   ├── Home.jsx            # Dashboard
│   ├── SymptomLog.jsx      # Symptom logging form
│   ├── SymptomHistory.jsx  # Past logs
│   ├── Appointments.jsx    # Appointment manager
│   ├── NPHInfo.jsx         # Educational content
│   ├── Resources.jsx       # External links
│   └── Chatbot.jsx         # Chat interface
├── services/
│   └── StorageService.js   # Data abstraction layer
├── App.jsx                 # Router configuration
├── main.jsx                # Entry point
└── index.css               # Global styles & design system
```

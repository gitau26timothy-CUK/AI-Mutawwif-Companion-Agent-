# Requirements Document

## 1. Application Overview

**Application Name**: AI Mutawwif Companion Agent

**Description**: A voice-first spiritual and navigational companion web application designed for pilgrims with disabilities during Hajj/Umrah. The application provides adaptive communication modes, real-time ritual guidance, distress detection, and crowd safety alerts tailored to four disability types: Blind, Deaf, Cognitive Impairment, and Mobility Impairment.

## 2. Users and Usage Scenarios

**Target Users**:
- Pilgrims with visual impairments (Blind)
- Pilgrims with hearing impairments (Deaf)
- Pilgrims with cognitive impairments
- Pilgrims with mobility impairments
- Caregivers and companions of disabled pilgrims

**Core Usage Scenarios**:
- Pilgrims need real-time guidance through Hajj/Umrah rituals with disability-specific adaptations
- Users require distress detection and safety alerts during crowded pilgrimage events
- Pilgrims seek answers to ritual-related questions through accessible communication modes
- Caregivers monitor pilgrim status and receive alerts via wristband/watch-compatible interface

## 3. Page Structure and Functional Description

### Page Hierarchy
```
AI Mutawwif Companion Agent
├── Landing Page
├── Prototype Simulator
└── Disability Profiles Page
```

### 3.1 Landing Page

**Purpose**: Introduce the application and direct users to the interactive prototype.

**Sections**:
- **Hero Section**: Display application name, tagline, and primary value proposition
- **Feature Highlights**: Showcase key capabilities (voice interaction, ritual tracking, distress detection, adaptive modes)
- **CTA Button**: Prominent call-to-action directing users to Prototype Simulator

**Design Elements**:
- Deep green (#1B4332) and gold (#D4AF37) accents on warm cream (#FDF6EC) background
- Montserrat font
- Minimal, airy layout
- Fully responsive design

### 3.2 Prototype Simulator

**Purpose**: Provide interactive demonstration of the AI companion's capabilities across different disability modes.

**Components**:

**Start Screen**:
- Display four disability mode options: Blind, Deaf, Cognitive, Mobility-Impaired
- User selects one mode to begin simulation

**Real-time AI Model Activity Indicators**:
- Show active status for five models: ASR (Automatic Speech Recognition), LLM (Large Language Model), Ritual Tracker, TTS (Text-to-Speech), Safety/Distress Detection
- Visual indicators update during interaction

**Enhanced Ritual Progress Tracker**:
- Display eight ritual steps with visualization: Ihram → Tawaf → Sa'i → Mina → Arafat → Muzdalifah → Rami → Tahallul
- Highlight current step and completed steps
- Show step-by-step progress

**Animated Distress Detection Meter**:
- Display distress score from 0-100
- Animate meter changes based on simulated distress levels
- Visual alert when score exceeds threshold

**Disability-Specific Adaptations**:
- **Blind Mode**: Spatial audio visualization showing directional audio cues
- **Deaf Mode**: Large text adaptation with enhanced visual feedback
- **All Modes**: Haptic feedback visualizations

**Hotspot Crowd Map**:
- Display map showing crowded areas to avoid
- Simulate watch/band alert notifications for high-risk zones
- Color-coded danger levels

**Pre-scripted Q&A Flows**:
- Provide disability-specific question-answer interactions
- Simulate voice/text input based on selected mode
- Display AI responses with appropriate adaptations

**Model Evaluation Dashboard Panel**:
- Show metrics for each AI model: accuracy, latency, F1 score
- Display charts using Recharts library
- Real-time metric updates during simulation

### 3.3 Disability Profiles Page

**Purpose**: Explain adaptive communication modes for each disability type.

**Structure**:
- Four expandable cards, one per disability type: Blind, Deaf, Cognitive, Mobility-Impaired
- Each card displays:
  + Disability type name
  + Adaptive communication modes description
  + Key features and accommodations
- Cards expand/collapse on user interaction

### 3.4 Backend Files (Static Code Files)

**File Structure**:
```
backend/
├── main.py
├── dataset_generator.py
└── models/
    ├── asr_model.py
    ├── llm_model.py
    ├── ritual_tracker.py
    ├── tts_model.py
    └── distress_detection.py
```

**backend/main.py**:
- FastAPI application with four endpoints:
  + `/chat`: Handle user questions and return AI responses
  + `/ritual-state`: Return current ritual step and progress
  + `/distress-score`: Return current distress detection score (0-100)
  + `/evaluate`: Return model evaluation metrics (accuracy, latency, F1 score)

**backend/dataset_generator.py**:
- Script to auto-generate 100+ Hajj/Umrah Q&A pairs
- Output format: JSON file
- Cover common ritual questions across disability modes

**backend/models/**:
- Model stub files for five AI components:
  + ASR model stub
  + LLM model stub
  + Ritual Tracker stub
  + TTS model stub
  + Distress Detection model stub
- Each stub provides mock functionality for simulation

## 4. Business Rules and Logic

### Disability Mode Selection
- User must select one disability mode before entering main simulation
- Selected mode determines adaptive UI/UX throughout session
- Mode cannot be changed mid-session without restart

### Ritual Progress Tracking
- Progress follows fixed sequence: Ihram → Tawaf → Sa'i → Mina → Arafat → Muzdalifah → Rami → Tahallul
- User can view current step and completed steps
- Progress updates based on simulated ritual completion

### Distress Detection Logic
- Distress score ranges from 0 (no distress) to 100 (critical distress)
- Score updates in real-time during simulation
- Alert triggered when score exceeds 70
- Wristband/watch alert simulation activates for high distress

### Crowd Safety Alerts
- Hotspot map identifies high-density areas
- Three danger levels: Low (green), Medium (yellow), High (red)
- Watch/band alert simulates vibration and visual notification when user approaches high-risk zone

### Q&A Interaction Flow
- User inputs question via voice (simulated) or text
- ASR model indicator activates (Blind/Cognitive modes)
- LLM model indicator activates for response generation
- TTS model indicator activates for audio output (Blind mode)
- Response displayed with disability-specific adaptations

### Model Evaluation Metrics
- Metrics displayed for each of five models
- Accuracy: percentage (0-100%)
- Latency: milliseconds
- F1 Score: decimal (0-1)
- Metrics update during simulation to reflect model activity

## 5. Exceptions and Boundary Cases

| Scenario | Handling |
|----------|----------|
| User does not select disability mode | Display prompt to select mode before proceeding |
| Distress score reaches 100 | Trigger maximum alert with emergency contact suggestion |
| User attempts to skip ritual steps | Display message that steps must follow sequence |
| Model evaluation metrics unavailable | Display \"N/A\" or loading indicator |
| Crowd map data not loaded | Show placeholder map with message |
| Q&A input is empty | Prompt user to enter question |
| Wristband/watch alert simulation fails | Display alert on main screen as fallback |

## 6. Acceptance Criteria

1. User lands on Landing Page, views hero section and feature highlights, clicks CTA button
2. User navigates to Prototype Simulator, selects one disability mode (e.g., Blind)
3. User views ritual progress tracker showing current step (e.g., Tawaf) with visualization
4. User observes real-time AI model activity indicators updating during interaction
5. User inputs pre-scripted question, receives AI response with disability-specific adaptation (e.g., spatial audio visualization for Blind mode)
6. User views distress detection meter showing score (e.g., 45), observes animation
7. User checks hotspot crowd map, sees high-risk area marked in red, receives simulated watch alert
8. User opens Model Evaluation Dashboard panel, views metrics (accuracy, latency, F1 score) for all five models

## 7. Out of Scope for This Release

- Real voice input/output (all voice interactions are simulated)
- Actual GPS/location tracking
- Live crowd data integration
- Real wristband/watch device connectivity
- User account system and authentication
- Multi-language support beyond English
- Offline mode functionality
- Real-time data synchronization with external APIs
- Personalized ritual customization
- Historical ritual completion data storage
- Social sharing features
- In-app notifications beyond simulated alerts
- Accessibility compliance testing (WCAG)
- Performance optimization for low-bandwidth scenarios
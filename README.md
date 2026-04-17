# StuZen — Student Wellbeing App

A mobile wellbeing and productivity app built for university students, developed as a group software engineering project at Queen Mary University of London. StuZen helps students manage routines, track sleep and mood, journal, stay on top of tasks, and access curated wellbeing resources.

---

## 📱 Features

| Feature | Description |
|---|---|
| **Routines & Schedules** | Create routines with start/end times and repeat intervals; optionally group them into named schedules |
| **Tasks** | Add, edit, search, and mark tasks complete; filter by completion status |
| **Journal** | Create and edit journal entries with title and content; optionally lock the entire journal with a password |
| **Mood Tracking** | Log moods from a preset list (happy, sad, bored, angry, tired, anxious) or add custom ones; view, edit, and delete logs |
| **Sleep Tracking** | Log sleep and wake times with validation; set a sleep duration goal and track whether it's met |
| **Advice & Resources** | Browse curated wellbeing links (mental health, sleep, study, mindfulness, crisis support, physical health) with tag-based filtering and bookmarking |


---

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) + [Expo](https://expo.dev/)
- **Routing**: [Expo Router](https://expo.github.io/router/) (file-based)
- **Language**: TypeScript
- **Database**: [`expo-sqlite`](https://docs.expo.dev/versions/latest/sdk/sqlite/) via `SQLiteProvider`

---

## 🗄️ Database Schema

The database (`app.db`) is initialised once on startup via `SQLiteProvider` in `_layout.tsx`. All screens access the shared connection via `useSQLiteContext()`.

| Table | Key columns |
|---|---|
| `schedule` | `id`, `name`, `marked`, `createdAt` |
| `routine` | `id`, `name`, `description`, `start`, `end`, `interval`, `scheduleId` (nullable FK), `marked`, `createdAt` |
| `task` | `id`, `name`, `description`, `completionDate`, `marked`, `createdAt` |
| `journal` | `id`, `title`, `content`, `password` (nullable), `createdAt` |
| `mood` | `id`, `name`, `createdAt` |
| `moodlog` | `id`, `moodId` (FK → mood), `createdAt` |
| `sleeplog` | `id`, `sleepTime`, `wakeTime`, `createdAt` |
| `advice` | `id`, `title`, `description`, `link`, `bookmarked`, `createdAt` |

**Key decisions:**
- `scheduleId` is a **nullable** FK — routines can exist independently of a schedule
- `start`/`end` times stored as Unix timestamps in `TEXT` columns
- `marked` fields stored as `INTEGER` (`0`/`1`) throughout
- Deleting a schedule sets `routine.scheduleId = NULL` rather than cascade-deleting routines
- Six moods are seeded on first install: happy, sad, bored, angry, tired, anxious

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Android Studio](https://developer.android.com/studio) for Android emulator, or Xcode for iOS simulator

### Installation

```bash
git clone <repo-url>
cd StuZen

npm install
npx expo start
```

Press `a` for Android or `i` for iOS.

### Inspecting the Database

1. Open **Android Studio → Device Explorer**
2. Navigate to `data/data/<app.package.name>/databases/`
3. Pull `app.db` and open it with [DB Browser for SQLite](https://sqlitebrowser.org/)

---

## ⚠️ Known Limitations

| Area | Status |
|---|---|
| **Advice search** | Mocked — returns hardcoded filtered links from a static dataset in `AdviceDisplay.tsx` |
| **Date picker** | Android-only (`DateTimePickerAndroid`); cross-platform support via `Platform.OS` not yet implemented |
| **App restrictions** | UI present; OS-level app blocking requires a native module not included in the prototype |
| **Notifications** | Defined in requirements; not wired up in the prototype |


---

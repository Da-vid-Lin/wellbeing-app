# SWE Group1: Wellbeing App

Wellbeing App React Native

It'd be good to read <https://git-scm.com/cheat-sheet> to refresh Git knowledge, e.g. rebase vs merge.

<https://reactnative.dev/docs/environment-setup> -> we are using Expo framework.

<https://docs.expo.dev/get-started/start-developing/> -> instructions, run `npx expo start` in the `StuZen` folder.

# Information on our main folder layouts:

- `app` - main folder
- `app/feature` - each feature has it's own folder e.g. advice, restrictions and routines
- `app/(tabs)` - navigation bar that stays on every screen
- `app/_layout.tsx` - for those familiar with react it's same as App.jsx/main.jsx
- `app/index.tsx` - home page of our app

# Information on other folders

- `assets` - things like images / icons / whatever other static files 
- `components` - reusable UI e.g. display tasks on task page and on home page 
- `constants` - can put our theme/colour variables here
- `hooks` - reusable logic (custom hooks) - might not need my gui project only have 1 
- `models` - our class diagrams converted to actual code
- `services` - idk depends on exactly how backend is implemented
- `styles` - shared style sheets that we can import and reuse to keep consistent
- `utils` - helper functions e.g. we'd probably have a formatting time function

# Naming conventions
- `folders` lowercase
- `components` pascal case 
- `models` pascal case 
- `services` pascal case
- `rest` camel case

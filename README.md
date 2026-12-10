# Uttara Club Ltd - ClubMate App (React Native Expo)

A React Native Expo recreation of the Uttara Club Ltd ClubMate mobile application.

## Features

- **Home Dashboard** – Grid of all club features with badges
- **Directory** – Searchable member list
- **Contacts** – Club contact info + internal extensions
- **Messages** – Club announcements
- **Search** – Member search by name, number, area, blood group, profession
- **Events** – Weekly events calendar
- **Facilities** – Full list of club facilities
- **Birthday / Anniversary** – Daily celebration lists with “Send Message”
- **Board of Directors** – Current year directors with roles
- **Founders** – Founding members
- **Employees** – Staff directory with phone numbers
- **Affiliated Clubs** – Clubs across Bangladesh
- **Settings** – Logout, Clear Cache, etc.

## Tech Stack

- Expo SDK 52
- React Native
- React Navigation (Native Stack)
- TypeScript
- @expo/vector-icons

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npx expo start
```

Then scan the QR code with Expo Go (Android/iOS) or press `a` / `i` for emulator.

## Project Structure

```
src/
  data/          # Mock data extracted from original app screens
  navigation/    # App navigator
  screens/       # All screens matching the original UI
  theme/         # Colors matching the purple theme
```

## Notes

- All data is currently mocked (from screenshots of the original app).
- Replace mock data with real API calls when backend is available.
- Branding (NOVOAIR / FLYNOVOAIR) is retained as in the original screenshots.

## License

Private – for educational / demonstration purposes.

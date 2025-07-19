# Hotel Management System

A modern hotel management application built with Electron, React, and Tailwind CSS, featuring local SQLite storage with Firebase cloud sync.

## Features

- **Modern UI**: Built with React and Tailwind CSS for a beautiful, responsive interface
- **Local Storage**: SQLite database for offline functionality
- **Cloud Sync**: Firebase integration for data synchronization across devices
- **Cross-platform**: Electron-based desktop application
- **Guest Management**: Add, edit, and manage guest information
- **Room Management**: Track room assignments and availability
- **Check-in/Check-out**: Manage guest status and dates
- **Real-time Sync**: Automatic synchronization between local and cloud storage

## Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Firebase project** (for cloud sync) - [Create here](https://console.firebase.google.com/)

## Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd HotelManegment
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Firebase
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Firestore Database
4. Get your Firebase configuration:
   - Go to Project Settings
   - Scroll down to "Your apps"
   - Click on the web app or create a new one
   - Copy the configuration object
5. Update the `firebaseConfig` object in `public/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

### 4. Start the Application
```bash
npm run electron-dev
```

## Dependencies

### Core Dependencies
- **react** (^18.2.0) - React library for building user interfaces
- **react-dom** (^18.2.0) - React DOM rendering
- **react-scripts** (5.0.1) - Create React App scripts

### Electron Dependencies
- **electron** (^25.0.0) - Cross-platform desktop application framework
- **electron-builder** (^24.6.3) - Build and package Electron apps
- **electron-is-dev** - Check if Electron app is running in development

### Database Dependencies
- **sqlite3** - SQLite database for local storage
- **sqlite** - Modern SQLite client for Node.js

### Firebase Dependencies
- **firebase** - Firebase SDK for web applications

### Development Dependencies
- **@craco/craco** - Create React App Configuration Override
- **autoprefixer** (^10.4.14) - PostCSS plugin for vendor prefixes
- **concurrently** (^8.2.0) - Run multiple commands concurrently
- **cross-env** (^7.0.3) - Set environment variables cross-platform
- **postcss** (^8.4.24) - CSS transformation tool
- **tailwindcss** (^3.3.2) - Utility-first CSS framework
- **wait-on** (^7.0.1) - Wait for resources to become available

### Polyfill Dependencies
- **path-browserify** - Path module polyfill for browser
- **util** - Node.js util module polyfill

## Available Scripts

- `npm start` - Start React development server with CRACO
- `npm run build` - Build React app for production with CRACO
- `npm test` - Run tests with CRACO
- `npm run eject` - Eject from Create React App
- `npm run electron` - Start Electron app (requires built React app)
- `npm run electron-dev` - Start both React and Electron in development mode
- `npm run electron-pack` - Build and package the Electron app
- `npm run dist` - Create distributable packages

## Project Structure

```
HotelManegment/
├── public/
│   ├── index.html          # Main HTML file
│   ├── electron.js         # Electron main process
│   ├── preload.js          # Preload script for IPC
│   ├── database.js         # SQLite database operations
│   ├── firebase.js         # Firebase cloud operations
│   └── favicon.ico         # App icon
├── src/
│   ├── App.js              # Main React component
│   ├── index.js            # React entry point
│   └── index.css           # Global styles with Tailwind
├── package.json            # Dependencies and scripts
├── craco.config.js         # CRACO configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── README.md               # This file
└── .gitignore              # Git ignore rules
```

## Database Schema

### SQLite Table: guests
- `id` (INTEGER PRIMARY KEY) - Unique identifier
- `name` (TEXT NOT NULL) - Guest full name
- `email` (TEXT) - Guest email address
- `phone` (TEXT) - Guest phone number
- `checkIn` (TEXT) - Check-in date
- `checkOut` (TEXT) - Check-out date
- `roomNumber` (TEXT) - Assigned room number
- `status` (TEXT DEFAULT 'checked-in') - Guest status
- `firebaseId` (TEXT) - Firebase document ID for sync
- `createdAt` (DATETIME) - Record creation timestamp
- `updatedAt` (DATETIME) - Last update timestamp

## Features

### Guest Management
- **Add New Guests**: Complete guest information form
- **Edit Guest Details**: Update guest information and status
- **Delete Guests**: Remove guest records with confirmation
- **Status Tracking**: Check-in, check-out, and pending statuses
- **Room Assignment**: Track room numbers and availability

### Data Synchronization
- **Local Storage**: SQLite database for offline functionality
- **Cloud Sync**: Firebase Firestore for cloud storage
- **Automatic Sync**: Real-time synchronization between local and cloud
- **Manual Sync**: Manual sync button for data refresh
- **Conflict Resolution**: Handles sync conflicts gracefully

### User Interface
- **Responsive Design**: Works on different screen sizes
- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages
- **Confirmation Dialogs**: Safe deletion with confirmations

## Building for Production

### 1. Build the React App
```bash
npm run build
```

### 2. Package the Electron App
```bash
npm run electron-pack
```

### 3. Create Distributables
```bash
npm run dist
```

The distributable files will be created in the `dist` folder for different platforms:
- **Windows**: `.exe` installer
- **macOS**: `.dmg` file
- **Linux**: `.AppImage` file

## Troubleshooting

### Common Issues

#### 1. Port 3000 Already in Use
```bash
# Kill the process using port 3000
npx kill-port 3000
# Or use a different port
PORT=3001 npm run electron-dev
```

#### 2. SQLite Database Issues
- Ensure you have the correct Node.js version
- Rebuild native modules if needed:
```bash
npm rebuild sqlite3
```

#### 3. Firebase Connection Issues
- Verify your Firebase configuration in `public/firebase.js`
- Check network connectivity
- Ensure Firestore is enabled in your Firebase project
- Verify API keys and project settings

#### 4. Electron Build Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### 5. CRACO Configuration Issues
- Ensure `@craco/craco` is installed
- Check `craco.config.js` syntax
- Verify webpack fallback configurations

### Development Tips

- **Hot Reload**: Use `npm run electron-dev` for development with hot reload
- **Debugging**: Check browser console for React errors
- **Electron DevTools**: Use Electron DevTools for debugging the main process
- **Database Location**: SQLite database is stored in the user data directory
- **Firebase Rules**: Configure Firestore security rules for production

### Performance Optimization

- **Database Indexing**: Add indexes for frequently queried fields
- **Batch Operations**: Use batch operations for multiple database changes
- **Lazy Loading**: Implement lazy loading for large datasets
- **Memory Management**: Close database connections properly

## Security Considerations

- **Context Isolation**: Electron uses context isolation for security
- **Preload Scripts**: Secure communication between main and renderer processes
- **Firebase Security**: Configure Firestore security rules
- **Input Validation**: Validate all user inputs
- **Error Handling**: Don't expose sensitive information in error messages

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support and questions:
- Open an issue on the GitHub repository
- Check the troubleshooting section above
- Review the Firebase and Electron documentation

## Changelog

### Version 1.0.0
- Initial release
- Basic guest management functionality
- SQLite local storage
- Firebase cloud sync
- Modern UI with Tailwind CSS
- Cross-platform Electron application 
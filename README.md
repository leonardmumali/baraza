# The Baraza

A comprehensive community platform for local communities in Kenya, empowering meaningful discussions, democratic participation, and community engagement.

## Features

- **Community Discussions**: Real-time chat and discussion forums
- **Democratic Participation**: Campaign management and voting systems
- **Audio Rooms**: Voice-based community meetings
- **User Profiles**: Comprehensive user profiles with community roles
- **Admin Dashboard**: Administrative tools for community management
- **Mobile Responsive**: Works seamlessly on all devices

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd the-baraza
```

2. Install dependencies:

```bash
npm install
```

### Running the Application

#### Option 1: Run Frontend Only (Recommended for Development)

```bash
npm start
```

This will start the React development server on `http://localhost:3000`

#### Option 2: Run Both Frontend and Backend

```bash
npm run dev
```

This will start both the React frontend (port 3000) and the Socket.IO backend server (port 3001)

#### Option 3: Run Backend Server Only

```bash
npm run server
```

This will start only the Socket.IO server on port 3001

### Environment Setup

The application uses the following default ports:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`

## Project Structure

```
the-baraza/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Home.js
│   │   ├── Community.js
│   │   ├── Chat.js
│   │   ├── AudioRooms.js
│   │   ├── Campaigns.js
│   │   ├── Profile.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── AdminDashboard.js
│   │   ├── Polls.js
│   │   └── NewsFeed.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── ChatContext.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── server.js
├── package.json
└── README.md
```

## Key Features

### Authentication System

- User registration and login
- Role-based access control (Admin, Community Member)
- Persistent authentication state

### Real-time Communication

- WebSocket-based chat system
- Multiple chat rooms
- Online user tracking
- Message history

### Community Features

- News feed with posts and interactions
- Community statistics and overview
- User profiles with detailed information
- Campaign management system

### Admin Features

- User management
- Content moderation
- Community statistics
- System configuration

## Technology Stack

- **Frontend**: React 18, React Router, React Bootstrap
- **Backend**: Node.js, Express, Socket.IO
- **Styling**: Bootstrap 5, CSS3
- **Icons**: React Icons
- **State Management**: React Context API
- **Real-time Communication**: Socket.IO

## Troubleshooting

### Common Issues

1. **WebSocket Connection Errors**

   - Ensure the backend server is running on port 3001
   - Check if the server is accessible at `http://localhost:3001/health`

2. **Image Loading Errors**

   - The application now uses Picsum for placeholder images
   - All placeholder images have been updated to use reliable sources

3. **React Router Warnings**

   - These are informational warnings about future React Router updates
   - They don't affect functionality and can be safely ignored

4. **Manifest.json Errors**
   - A proper manifest.json file has been created
   - This should resolve any PWA-related errors

### Development Tips

- Use `npm run dev` to run both frontend and backend simultaneously
- The backend server provides WebSocket functionality for real-time features
- All placeholder images have been updated to use Picsum for better reliability
- The ChatContext now handles connection errors gracefully

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

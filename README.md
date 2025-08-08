# 🍅 Pomodoro Timer - Aptos dApp

A decentralized Pomodoro timer application built on the Aptos blockchain that helps you boost productivity using the Pomodoro Technique. Your session data and preferences are stored persistently on the blockchain.

## Features

### ⏰ Timer Functionality
- **Work Sessions**: Default 25-minute focused work periods
- **Break Sessions**: Default 5-minute rest periods  
- **Start/Stop/Reset**: Full control over your timer sessions
- **Session Completion**: Seamless switching between work and break periods

### 📊 Session Tracking
- **Session Counter**: Track completed Pomodoro sessions
- **Total Work Time**: Monitor your cumulative productive time
- **Persistent Storage**: All data stored on Aptos blockchain

### ⚙️ Customizable Settings
- **Work Duration**: Adjust work session length (1-60 minutes)
- **Break Duration**: Adjust break session length (1-60 minutes)
- **Blockchain Storage**: Settings saved permanently on-chain

### 🔔 Notifications
- **Audio Alerts**: Sound notification when sessions complete
- **Visual Notifications**: Toast messages for important events
- **Session Indicators**: Clear visual feedback for work vs. break time

### 📱 Responsive Design
- **Desktop Optimized**: Full-featured desktop experience
- **Mobile Friendly**: Touch-optimized controls for mobile devices
- **Clean UI**: Minimalistic, distraction-free interface

## Technical Architecture

### Smart Contract (Move)
- **Language**: Move on Aptos
- **Storage**: User timer state and preferences stored under user accounts
- **Functions**: Complete set of entry functions for timer control
- **Security**: Input validation and proper error handling

### Frontend (React + TypeScript)
- **Framework**: React with TypeScript
- **Wallet Integration**: Aptos Wallet Adapter
- **State Management**: React hooks with real-time updates
- **UI Library**: Tailwind CSS with Lucide React icons
- **Build Tool**: Vite

### Blockchain Integration
- **Network**: Aptos Testnet (configurable)
- **API**: Full Node API with rate limiting management
- **Real-time Updates**: Automatic polling when timer is running

## Getting Started

### Prerequisites
- Node.js (v16+)
- Aptos CLI
- Aptos-compatible wallet (Petra, Martian, etc.)

### Installation

1. **Clone and setup the project**:
   ```bash
   # Project is already set up with all dependencies
   npm install
   ```

2. **Environment Configuration**:
   The `.env` file is pre-configured with:
   ```
   APTOS_API_KEY=AG-CTF1VI7HBZVEMDR285K8JXZZBXHYIQ2FX
   VITE_APTOS_NETWORK=testnet
   ```

### Smart Contract Deployment

1. **Setup admin account**:
   ```bash
   cd contract
   aptos init --network testnet
   ```

2. **Fund the account**:
   - Visit: https://aptos.dev/en/network/faucet
   - Enter your account address
   - Request testnet tokens

3. **Deploy the contract**:
   ```bash
   aptos move deploy-object --address-name pomodoro_timer --assume-yes
   ```

4. **Update frontend configuration**:
   - Copy the deployed contract address
   - Update `MODULE_ADDRESS` in `frontend/constants.ts`

### Running the Application

1. **Start development server**:
   ```bash
   npm run dev
   ```

2. **Connect your wallet**:
   - Install an Aptos wallet extension
   - Connect to the dApp
   - Ensure you're on Aptos testnet

3. **Initialize your timer**:
   - Click "Initialize Timer" button
   - Approve the transaction
   - Start using your Pomodoro timer!

## Usage Guide

### First Time Setup
1. Connect your Aptos wallet
2. Click "Initialize Timer" to create your blockchain timer
3. Approve the transaction to store your timer data

### Timer Operations
- **Start**: Begin a work or break session
- **Pause**: Pause the current session (progress is saved)
- **Reset**: Reset to work session and default duration
- **Complete**: Mark current session as complete and switch to the opposite session type

### Customizing Settings
1. Click the settings gear icon
2. Adjust work and break durations (1-60 minutes)
3. Click "Update Settings"
4. Approve the blockchain transaction

### Understanding Statistics
- **Completed Sessions**: Number of full work sessions completed
- **Total Work Time**: Cumulative time spent in work sessions
- **Session Type**: Current session (Work 🔥 or Break ☕)

## Smart Contract Functions

### Entry Functions (Write Operations)
- `initialize_timer()` - Set up timer for new user
- `start_timer()` - Start current session
- `stop_timer()` - Stop current session
- `reset_timer()` - Reset to work session
- `complete_session()` - Complete current session and switch type
- `set_work_duration(seconds)` - Update work session length
- `set_break_duration(seconds)` - Update break session length

### View Functions (Read Operations)
- `get_timer_state(address)` - Get current timer status and statistics
- `get_user_preferences(address)` - Get user's duration preferences
- `timer_exists(address)` - Check if user has initialized timer

## Development

### Project Structure
```
pomodoro-timer/
├── contract/              # Move smart contract
│   ├── sources/
│   │   └── pomodoro.move
│   └── tests/
│       └── pomodoro_tests.move
├── frontend/              # React frontend
│   ├── components/
│   ├── entry-functions/   # Blockchain write operations
│   ├── view-functions/    # Blockchain read operations
│   └── utils/
└── dist/                  # Built application
```

### Testing

**Smart Contract Tests**:
```bash
cd contract
aptos move test --dev
```

**Frontend Build**:
```bash
npm run build
```

### API Key Management
The application uses Aptos Build API keys for rate limiting management. The current key is configured for testnet development.

## Built With

- **[Aptos](https://aptos.dev)** - Layer 1 blockchain platform
- **[Move](https://move-language.github.io/move/)** - Smart contract programming language
- **[React](https://reactjs.org)** - Frontend framework
- **[TypeScript](https://typescriptlang.org)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com)** - Utility-first CSS framework
- **[Aptos Wallet Adapter](https://github.com/aptos-labs/aptos-wallet-adapter)** - Wallet integration
- **[Vite](https://vitejs.dev)** - Frontend build tool

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the Apache License 2.0 - see the LICENSE file for details.

## Support

For questions or issues:
1. Check the [Aptos documentation](https://aptos.dev/docs/)
2. Visit [Aptos Discord](https://discord.gg/aptos)
3. Review smart contract tests for usage examples

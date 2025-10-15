# MyStable Terminal DApp - Setup Guide

## 🖥️ Authentic 1970s Terminal Green Screen DeFi Interface

Your MyStable protocol now has a unique retro terminal interface that will make it stand out in the DeFi space!

## 🚀 Quick Setup

### 1. Create React + TypeScript Project
```bash
npm create vite@latest mystable-terminal -- --template react-ts
cd mystable-terminal
```

### 2. Install Dependencies
```bash
# Core dependencies
npm install @mysten/dapp-kit @mysten/sui.js @tanstack/react-query
npm install react-hot-toast lucide-react clsx

# Development dependencies  
npm install -D @types/node
```

### 3. Copy Terminal Files
Copy these files into your `src/` directory:
- `terminal-config.ts` - Terminal configuration and contract addresses
- `terminal.css` - Complete terminal styling
- The main application code from the web app artifact

### 4. Update Configuration
Edit `terminal-config.ts` with your deployed contract addresses:

```typescript
contracts: {
  network: 'testnet',
  corePackageId: 'YOUR_DEPLOYED_CORE_PACKAGE_ID',
  mockPackageId: 'YOUR_DEPLOYED_MOCK_PACKAGE_ID',
  objects: {
    treasuryId: 'YOUR_TREASURY_OBJECT_ID',
    vaultId: 'YOUR_VAULT_OBJECT_ID', 
    psmRegistryId: 'YOUR_PSM_REGISTRY_OBJECT_ID',
    // ... other object IDs from your deployment
  },
}
```

### 5. Run the Terminal
```bash
npm run dev
```

## 🖥️ Terminal Features

### **Authentic 1970s Aesthetics:**
- **Pure black background** with bright phosphor green text
- **CRT monitor effects** with subtle scan lines
- **Monospace typography** (Courier New) throughout
- **ASCII art logo** and box-drawing characters
- **Blinking cursors** and terminal prompts
- **Retro loading spinners** and progress bars

### **Terminal Command Interface:**
```
MYSTABLE-TERM> HELP
AVAILABLE COMMANDS:
──────────────────
CONNECT    - Connect Sui wallet
BALANCE    - Display token balances
VAULT      - Access CDP vault operations
SWAP       - Access PSM swap operations  
FAUCET     - Request test tokens
STATUS     - Show system status
CLEAR      - Clear terminal screen
```

### **Professional DeFi Functionality:**
- **Wallet Integration**: Seamless Sui wallet connectivity
- **Real-time Balances**: Live token balance updates
- **Vault Operations**: Deposit SUI, mint MYSTABLE
- **PSM Swapping**: Exchange stablecoins ↔ MYSTABLE
- **Mock Token Faucet**: Get test tokens for development
- **Transaction Handling**: Complete blockchain integration

## 🎨 Visual Elements

### **ASCII Art Headers:**
```
================================
  MYSTABLE FINANCIAL TERMINAL   
         VERSION 2.0            
      BUILD DATE: 1979.10.15    
================================
```

### **Terminal Tables:**
```
┌─────────┬──────────────┬─────────────┐
│ TOKEN   │ BALANCE      │ USD VALUE   │
├─────────┼──────────────┼─────────────┤
│ MYSTABLE│    125.50    │   $125.50   │
│ SUI     │  5,000.00    │ $3,250.00   │
│ USDC    │  2,500.00    │ $2,500.00   │
└─────────┴──────────────┴─────────────┘
```

### **Loading Animations:**
```
PROCESSING TRANSACTION... |
WAITING FOR CONFIRMATION... /
UPDATING BALANCES... -
[OK] TRANSACTION COMPLETED
```

### **Health Ratio Display:**
```
VAULT HEALTH STATUS:
████████████░░░░░░░░░░ 187% [HEALTHY]
COLLATERAL: 200.00 SUI
DEBT:        80.00 MYSTABLE
```

## 💻 Technical Implementation

### **Modern React Architecture:**
- **TypeScript** for type safety
- **Sui dApp Kit** for wallet connectivity
- **TanStack Query** for data management
- **Custom hooks** for terminal state
- **Error boundaries** for robust handling

### **Terminal Command System:**
```typescript
interface TerminalCommand {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
  autocomplete?: string[];
}

// Commands like CONNECT, BALANCE, VAULT, SWAP
```

### **Authentic Terminal Effects:**
```css
/* CRT Scan lines */
.terminal-container::before {
  background: linear-gradient(
    transparent 0%, rgba(0, 255, 0, 0.02) 50%, transparent 100%
  );
  animation: scanlines 0.1s linear infinite;
}

/* Phosphor glow */
.terminal-text {
  text-shadow: 
    0 0 5px #00ff00,
    0 0 10px #00ff00,
    0 0 15px #00ff00;
}
```

## 🎯 User Experience

### **Terminal Boot Sequence:**
1. **System initialization** with authentic startup messages
2. **ASCII logo** animation 
3. **Help prompt** for new users
4. **Command-line interface** ready

### **Wallet Connection:**
```
MYSTABLE-TERM> CONNECT
CONNECTING TO SUI WALLET...
PLEASE APPROVE CONNECTION IN YOUR WALLET
[OK] WALLET CONNECTED
ADDRESS: 0x1234...5678
LOADING ACCOUNT DATA...
```

### **Balance Checking:**
```
MYSTABLE-TERM> BALANCE
FETCHING ACCOUNT BALANCES...

TOKEN BALANCES:
──────────────
MYSTABLE:    125.50 [6 decimals]
SUI:       5,000.00 [9 decimals]  
USDC:      2,500.00 [6 decimals]
USDT:      1,000.00 [6 decimals]
DAI:         500.00 [9 decimals]

TOTAL USD VALUE: ~$11,375.50
```

### **Vault Operations:**
```
MYSTABLE-TERM> VAULT
ENTERING VAULT MANAGEMENT SYSTEM...

CURRENT POSITION:
COLLATERAL: 200.00 SUI
DEBT:        80.00 MYSTABLE  
HEALTH RATIO: 187% [HEALTHY]

OPTIONS:
1. DEPOSIT SUI
2. MINT MYSTABLE
3. REPAY DEBT
4. WITHDRAW COLLATERAL
5. RETURN TO MAIN

SELECT OPTION [1-5]:
```

## 🔧 Customization

### **Color Themes:**
```typescript
// Modify terminal-config.ts colors
colors: {
  background: '#000000',     // Pure black
  textBright: '#00ff00',     // Bright green
  textNormal: '#33ff33',     // Normal green
  textDim: '#66ff66',        // Dim green
  textWarning: '#ffff00',    // Yellow
  textError: '#ff6666',      // Red
}
```

### **ASCII Art Customization:**
```typescript
// Add custom ASCII logos and decorations
ascii: {
  logo: [
    '███╗   ███╗██╗   ██╗███████╗████████╗ █████╗ ██████╗ ██╗     ███████╗',
    '████╗ ████║╚██╗ ██╔╝██╔════╝╚══██╔══╝██╔══██╗██╔══██╗██║     ██╔════╝',
    '██╔████╔██║ ╚████╔╝ ███████╗   ██║   ███████║██████╔╝██║     █████╗  ',
    '██║╚██╔╝██║  ╚██╔╝  ╚════██║   ██║   ██╔══██║██╔══██╗██║     ██╔══╝  ',
    '██║ ╚═╝ ██║   ██║   ███████║   ██║   ██║  ██║██████╔╝███████╗███████╗',
    '╚═╝     ╚═╝   ╚═╝   ╚══════╝   ╚═╝   ╚═╝  ╚═╝╚═════╝ ╚══════╝╚══════╝',
  ]
}
```

## 🚀 Deployment

### **Build for Production:**
```bash
npm run build
```

### **Deploy to Vercel/Netlify:**
```bash
# Vercel
npm install -g vercel
vercel --prod

# Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 🎯 Why This Design Works

### **Unique Positioning:**
- **Stand out** in the crowded DeFi space
- **Memorable experience** users will talk about
- **Professional** yet **fun** and **nostalgic**

### **Target Audience Appeal:**
- **Crypto natives** love retro tech aesthetics
- **Developers** appreciate the terminal interface
- **DeFi users** get familiar functionality in new packaging

### **Marketing Benefits:**
- **Social media friendly** - highly shareable
- **Developer community** will appreciate the creativity
- **Press coverage** for unique interface design

Your MyStable Terminal creates an **authentic 1970s computer experience** while delivering **modern DeFi functionality**. It's professional enough for serious trading but unique enough to generate buzz and user loyalty.

The terminal aesthetic makes complex DeFi operations feel like you're using a sophisticated mainframe computer - which is exactly what blockchain is! 🖥️💚
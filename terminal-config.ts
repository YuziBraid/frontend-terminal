// Terminal Theme Configuration for MyStable DeFi App
// 1970s Green Screen Computer Terminal Aesthetic

export const TERMINAL_CONFIG = {
  // System Information
  systemName: 'MYSTABLE FINANCIAL TERMINAL',
  version: 'v2.0',
  buildDate: '1979.10.15',
  terminalPrefix: 'MYSTABLE-TERM>',
  
  // Terminal Colors (Authentic Phosphor Green)
  colors: {
    background: '#000000',        // Pure black CRT background
    textBright: '#00ff00',       // Bright phosphor green
    textNormal: '#33ff33',       // Normal phosphor green
    textDim: '#66ff66',          // Dimmed phosphor green
    textWarning: '#ffff00',      // Amber/yellow for warnings
    textError: '#ff6666',        // Red-tinted for errors
    cursor: '#00ff00',           // Blinking cursor color
    scanline: '#003300',         // Subtle scan line effect
  },
  
  // Typography
  fonts: {
    primary: "'Courier New', 'Monaco', 'Menlo', 'Consolas', monospace",
    size: {
      small: '12px',
      normal: '14px', 
      large: '16px',
      header: '18px',
    },
  },
  
  // Terminal Effects
  effects: {
    scanLines: true,             // CRT scan line effect
    textGlow: true,              // Phosphor glow effect
    blinkingCursor: true,        // Blinking text cursor
    typewriterDelay: 50,         // Typewriter effect delay (ms)
  },
  
  // ASCII Art Characters
  ascii: {
    boxDrawing: {
      horizontal: '─',
      vertical: '│',
      topLeft: '┌',
      topRight: '┐',
      bottomLeft: '└',
      bottomRight: '┘',
      cross: '┼',
      teeLeft: '├',
      teeRight: '┤',
      teeTop: '┬',
      teeBottom: '┴',
    },
    symbols: {
      bullet: '•',
      arrow: '►',
      check: '√',
      x: '✗',
      spinner: ['|', '/', '-', '\\'],
    },
  },
  
  // Command Interface
  commands: {
    help: 'HELP',
    clear: 'CLEAR', 
    status: 'STATUS',
    balance: 'BALANCE',
    vault: 'VAULT',
    swap: 'SWAP',
    faucet: 'FAUCET',
    connect: 'CONNECT',
    disconnect: 'DISCONNECT',
    exit: 'EXIT',
  },
  
  // MyStable Contract Configuration
  contracts: {
    network: 'testnet',
    corePackageId: '0x123abc456def789ghi',
    mockPackageId: '0x456def789abc123ghi',
    objects: {
      treasuryId: '0x789ghi123abc456def',
      vaultId: '0xabc456def789ghi123', 
      psmRegistryId: '0xdef789ghi123abc456',
      mockUsdcTreasuryId: '0xghi123abc456def789',
      mockUsdtTreasuryId: '0x123abc456def789ghi',
      mockDaiTreasuryId: '0x456def789ghi123abc',
      faucetConfigId: '0x789ghi456def123abc',
      requestHistoryId: '0xabc123def456ghi789',
    },
    tokenTypes: {
      mystable: '0x123abc456def789ghi::mystable::MYSTABLE',
      mockUsdc: '0x456def789abc123ghi::mock_usdc::MOCK_USDC',
      mockUsdt: '0x456def789abc123ghi::mock_usdt::MOCK_USDT',
      mockDai: '0x456def789abc123ghi::mock_dai::MOCK_DAI',
    },
  },
  
  // Supported Tokens for PSM
  supportedTokens: [
    {
      symbol: 'USDC',
      name: 'Mock USDC',
      decimals: 6,
      feeBps: 0,
      color: 'textNormal',
    },
    {
      symbol: 'USDT', 
      name: 'Mock USDT',
      decimals: 6,
      feeBps: 50, // 0.5%
      color: 'textNormal',
    },
    {
      symbol: 'DAI',
      name: 'Mock DAI',
      decimals: 9,
      feeBps: 0,
      color: 'textNormal',
    },
  ],
  
  // Terminal Messages
  messages: {
    welcome: [
      '================================',
      '  MYSTABLE FINANCIAL TERMINAL   ',
      '         VERSION 2.0            ',
      '      BUILD DATE: 1979.10.15    ',
      '================================',
      '',
      'INITIALIZING DECENTRALIZED FINANCE SUBSYSTEM...',
      'CONNECTING TO SUI BLOCKCHAIN NETWORK...',
      'LOADING MYSTABLE PROTOCOL MODULES...',
      '',
      '[OK] SYSTEM READY',
      '',
      'TYPE "HELP" FOR AVAILABLE COMMANDS',
    ],
    
    helpMenu: [
      'AVAILABLE COMMANDS:',
      '──────────────────',
      'CONNECT    - Connect Sui wallet',
      'BALANCE    - Display token balances',
      'VAULT      - Access CDP vault operations',
      'SWAP       - Access PSM swap operations', 
      'FAUCET     - Request test tokens',
      'STATUS     - Show system status',
      'CLEAR      - Clear terminal screen',
      'HELP       - Show this help menu',
      'EXIT       - Exit terminal',
      '',
      'USE ARROW KEYS TO NAVIGATE MENUS',
      'PRESS TAB FOR AUTO-COMPLETION',
    ],
    
    connecting: [
      'CONNECTING TO SUI WALLET...',
      'PLEASE APPROVE CONNECTION IN YOUR WALLET',
    ],
    
    connected: (address: string) => [
      '[OK] WALLET CONNECTED',
      `ADDRESS: ${address}`,
      'LOADING ACCOUNT DATA...',
    ],
    
    disconnected: [
      '[INFO] WALLET DISCONNECTED', 
      'USE "CONNECT" COMMAND TO RECONNECT',
    ],
    
    transactionPending: [
      'PROCESSING TRANSACTION...',
      'WAITING FOR BLOCKCHAIN CONFIRMATION...',
    ],
    
    transactionSuccess: (hash: string) => [
      '[OK] TRANSACTION COMPLETED',
      `TX HASH: ${hash}`,
      'UPDATING ACCOUNT BALANCES...',
    ],
    
    error: (message: string) => [
      '[ERROR] OPERATION FAILED',
      `REASON: ${message}`,
      'CHECK INPUT AND TRY AGAIN',
    ],
  },
  
} as const;

export type TerminalConfig = typeof TERMINAL_CONFIG;
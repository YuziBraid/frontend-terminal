// MYSTABLE FINANCIAL TERMINAL v2.0 - AUTHENTICATED 1970s TERMINAL SYSTEM

// Terminal Application State
const TerminalState = {
    wallet: {
        connected: false,
        address: null,
        provider: null
    },
    balances: {
        sui: '0',
        mystable: '0',
        usdc: '0',
        usdt: '0',
        dai: '0'
    },
    vault: {
        collateral: '200000000000', // 200 SUI in lamports  
        debt: '80000000', // 80 MYSTABLE in lamports
        healthRatio: 187
    },
    currentSection: 'menu',
    systemStatus: 'OPERATIONAL',
    terminalSession: {
        startTime: null,
        commandHistory: [],
        lastActivity: null
    }
};

// MYSTABLE TERMINAL CONFIGURATION
const TERMINAL_CONFIG = {
    system_name: 'MYSTABLE FINANCIAL TERMINAL v2.0',
    terminal_prefix: 'MYSTABLE-TERM>',
    network: 'testnet',
    colors: {
        background: '#000000',
        text_bright: '#00ff00',
        text_normal: '#33ff33',
        text_dim: '#66ff66',
        text_warning: '#ffff00',
        text_error: '#ff6666',
        cursor: '#00ff00'
    },
    core_package_id: '0x123abc456def789ghi',
    mock_package_id: '0x456def789abc123ghi',
    objects: {
        treasury_id: '0x789ghi123abc456def',
        vault_id: '0xabc456def789ghi123',
        psm_registry_id: '0xdef789ghi123abc456',
        mock_usdc_treasury_id: '0xghi123abc456def789',
        mock_usdt_treasury_id: '0x123abc456def789ghi',
        mock_dai_treasury_id: '0x456def789ghi123abc',
        faucet_config_id: '0x789ghi456def123abc'
    },
    psm_tokens: {
        'USDC': { decimals: 6, fee_bps: 0, symbol: 'USDC', name: 'Mock USDC' },
        'USDT': { decimals: 6, fee_bps: 50, symbol: 'USDT', name: 'Mock USDT' },
        'DAI': { decimals: 9, fee_bps: 0, symbol: 'DAI', name: 'Mock DAI' }
    },
    demo_data: {
        user_address: '0x1234567890abcdef',
        balances: {
            sui: '5000000000000',    // 5000 SUI
            mystable: '125000000',   // 125 MYSTABLE
            mock_usdc: '2500000000', // 2500 USDC
            mock_usdt: '1000000000', // 1000 USDT
            mock_dai: '500000000000' // 500 DAI
        },
        vault_position: {
            collateral: '200000000000', // 200 SUI
            debt: '80000000',          // 80 MYSTABLE
            health_ratio: 187          // 187%
        }
    }
};

// TERMINAL UTILITY FUNCTIONS
function formatNumber(value, decimals = 2) {
    const num = parseFloat(value) || 0;
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(num);
}

// Terminal Time Display
function updateTerminalTime() {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0]; // HH:MM:SS format
    
    const terminalTime = document.getElementById('terminal-time');
    const statusTime = document.getElementById('status-time');
    
    if (terminalTime) terminalTime.textContent = timeString;
    if (statusTime) statusTime.textContent = timeString;
}

// ASCII Progress Bar Generator
function generateProgressBar(percentage, length = 10) {
    const filled = Math.floor((percentage / 100) * length);
    const empty = length - filled;
    return '█'.repeat(filled) + '▒'.repeat(empty);
}

// Terminal Typing Animation
function typeText(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function typeChar() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeChar, speed);
        }
    }
    
    typeChar();
}

// Terminal Command History
function addToCommandHistory(command) {
    TerminalState.terminalSession.commandHistory.push({
        command: command,
        timestamp: new Date(),
        result: 'OK'
    });

// TERMINAL KEYBOARD SHORTCUTS AND COMMANDS
document.addEventListener('keydown', function(event) {
    // ESC key to return to main menu
    if (event.key === 'Escape') {
        if (TerminalState.wallet.connected && TerminalState.currentSection !== 'menu') {
            showSection('menu');
            event.preventDefault();
        }
    }
    
    // Number key shortcuts for main menu
    if (TerminalState.currentSection === 'menu' && event.key >= '1' && event.key <= '5') {
        event.preventDefault();
        switch (event.key) {
            case '1':
                showSection('vault');
                break;
            case '2':
                showSection('swap');
                break;
            case '3':
                showSection('faucet');
                break;
            case '4':
                // System status - could show additional info
                showTerminalToast('System status: All systems operational', 'info');
                break;
            case '5':
                disconnectWallet();
                break;
        }
    }
    
    // CTRL+L to clear terminal (aesthetic only)
    if (event.ctrlKey && event.key === 'l') {
        event.preventDefault();
        console.clear();
        showTerminalToast('Terminal display cleared', 'info');
    }
});

// Terminal session activity tracker
setInterval(() => {
    if (TerminalState.terminalSession.lastActivity) {
        const now = new Date();
        const lastActivity = TerminalState.terminalSession.lastActivity;
        const inactiveTime = (now - lastActivity) / 1000 / 60; // minutes
        
        // Could implement auto-logout after extended inactivity
        if (inactiveTime > 30) { // 30 minutes of inactivity
            console.log('[TERMINAL] Extended inactivity detected');
        }
    }
}, 60000); // Check every minute

// Terminal utility: Add current time to console logs
const originalLog = console.log;
console.log = function(...args) {
    const timestamp = new Date().toTimeString().split(' ')[0];
    originalLog(`[${timestamp}]`, ...args);
};

// Export terminal state for debugging (in browser console)
if (typeof window !== 'undefined') {
    window.TERMINAL_STATE = TerminalState;
    window.TERMINAL_CONFIG = TERMINAL_CONFIG;
}
    TerminalState.terminalSession.lastActivity = new Date();
}

// Terminal Boot Sequence
function initializeTerminalSession() {
    TerminalState.terminalSession.startTime = new Date();
    updateTerminalTime();
    
    // Update terminal user display
    const terminalUser = document.getElementById('terminal-user');
    if (terminalUser) {
        terminalUser.textContent = TerminalState.wallet.connected ? 
            shortenAddress(TerminalState.wallet.address) : 'GUEST';
    }
    
    // Start time updates
    setInterval(updateTerminalTime, 1000);
    
    console.log('[TERMINAL] Session initialized - MYSTABLE FINANCIAL TERMINAL v2.0');
}

function formatBalance(lamports, decimals = 9) {
    const balance = parseFloat(lamports) / Math.pow(10, decimals);
    return formatNumber(balance, 2);
}

function parseBalance(amount, decimals = 9) {
    return Math.floor(parseFloat(amount || 0) * Math.pow(10, decimals)).toString();
}

function shortenAddress(address) {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Terminal Toast Notification System
function showTerminalToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `terminal-toast ${type}`;
    
    // Add terminal prefix and formatting
    const prefix = type === 'error' ? '[ERROR]' : type === 'info' ? '[INFO]' : '[OK]';
    toast.textContent = `${prefix} ${message}`;
    
    container.appendChild(toast);
    
    // Terminal beep sound simulation (visual feedback)
    if (type === 'error') {
        toast.style.animation = 'terminalFlash 0.2s ease-in-out';
    }
    
    // Remove toast after delay
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 4000);
    
    // Add to command history
    addToCommandHistory(`SYSTEM_MESSAGE: ${message}`);
}

// Legacy function for compatibility
function showToast(message, type = 'success') {
    showTerminalToast(message, type);
}

// Terminal Transaction Status Display
function showTransactionStatus(title, message, showSpinner = true) {
    // Update connection status display
    const connectionStatus = document.getElementById('connection-status');
    if (connectionStatus) {
        const statusText = showSpinner ? 
            `<div class="processing">[PROCESSING] ${message}</div>` :
            `<div class="text-info">[INFO] ${message}</div>`;
        connectionStatus.innerHTML = statusText;
    }
    
    // Show terminal toast
    showTerminalToast(`${title}: ${message}`, 'info');
    
    // Add to command history
    addToCommandHistory(`TRANSACTION: ${title}`);
}

function hideTransactionStatus() {
    const connectionStatus = document.getElementById('connection-status');
    if (connectionStatus) {
        connectionStatus.innerHTML = TerminalState.wallet.connected ?
            '[INFO] All systems operational. Ready for DeFi operations.<br>[READY] Enter commands or use menu options.' :
            '[INFO] Wallet connection required to access DeFi functions<br>[READY] Press ENTER to initiate connection sequence';
    }
}

// TERMINAL WALLET CONNECTION SYSTEM
async function connectWallet() {
    showTransactionStatus('WALLET_CONNECT', 'Initiating wallet connection protocol...');
    
    try {
        // Terminal connection sequence
        const connectionMessages = [
            'Scanning for wallet providers...',
            'Establishing secure connection...',
            'Authenticating user credentials...',
            'Loading account data...',
            'Synchronizing blockchain state...'
        ];
        
        for (let i = 0; i < connectionMessages.length; i++) {
            showTransactionStatus('WALLET_CONNECT', connectionMessages[i]);
            await new Promise(resolve => setTimeout(resolve, 600));
        }
        
        // Load demo data
        const demoData = TERMINAL_CONFIG.demo_data;
        TerminalState.wallet.connected = true;
        TerminalState.wallet.address = demoData.user_address;
        
        // Load demo balances
        TerminalState.balances = { ...demoData.balances };
        TerminalState.vault = { ...demoData.vault_position };
        
        updateWalletUI();
        updateBalances();
        hideTransactionStatus();
        
        showTerminalToast('Connection established successfully', 'success');
        addToCommandHistory('WALLET_CONNECT');
        
        // Show main menu after connection
        setTimeout(() => {
            showSection('menu');
        }, 1000);
        
    } catch (error) {
        hideTransactionStatus();
        showTerminalToast('Connection failed - Check network status', 'error');
        console.error('[TERMINAL ERROR] Wallet connection failed:', error);
    }
}

function disconnectWallet() {
    TerminalState.wallet.connected = false;
    TerminalState.wallet.address = null;
    
    // Reset balances
    TerminalState.balances = {
        sui: '0',
        mystable: '0',
        usdc: '0',
        usdt: '0',
        dai: '0'
    };
    
    // Reset vault position
    TerminalState.vault = {
        collateral: '0',
        debt: '0',
        healthRatio: 0
    };
    
    updateWalletUI();
    updateBalances();
    showSection('connection');
    
    showTerminalToast('Session terminated', 'info');
    addToCommandHistory('WALLET_DISCONNECT');
}

// Legacy wallet functions for compatibility
function toggleWallet() {
    if (TerminalState.wallet.connected) {
        disconnectWallet();
    } else {
        connectWallet();
    }
}

// TERMINAL UI UPDATE FUNCTIONS
function updateWalletUI() {
    // Update wallet button
    const walletBtn = document.getElementById('wallet-btn');
    if (walletBtn) {
        walletBtn.textContent = TerminalState.wallet.connected ? 
            '> DISCONNECT WALLET' : '> CONNECT WALLET';
    }
    
    // Update terminal user display
    const terminalUser = document.getElementById('terminal-user');
    if (terminalUser) {
        terminalUser.textContent = TerminalState.wallet.connected ? 
            shortenAddress(TerminalState.wallet.address) : 'GUEST';
    }
    
    // Update connection status display
    const statusDisplay = document.getElementById('wallet-status-display');
    if (statusDisplay) {
        statusDisplay.textContent = TerminalState.wallet.connected ? 'YES' : 'NO';
        statusDisplay.className = TerminalState.wallet.connected ? 'text-success' : 'text-error';
    }
    
    // Update system status
    const systemStatus = document.getElementById('system-status');
    if (systemStatus) {
        systemStatus.textContent = TerminalState.wallet.connected ? 'OPERATIONAL' : 'STANDBY';
        systemStatus.className = TerminalState.wallet.connected ? 'text-success' : 'text-warning';
    }
    
    // Show/hide balance dashboard
    const balanceDashboard = document.getElementById('balance-dashboard');
    if (balanceDashboard) {
        balanceDashboard.style.display = TerminalState.wallet.connected ? 'block' : 'none';
    }
    
    // Show/hide main menu
    const mainMenu = document.getElementById('main-menu');
    if (mainMenu) {
        mainMenu.style.display = TerminalState.wallet.connected ? 'block' : 'none';
    }
}

function updateBalances() {
    // Update balance table displays
    const mystableBalance = document.getElementById('mystable-balance');
    const suiBalance = document.getElementById('sui-balance');
    const usdcBalance = document.getElementById('usdc-balance');
    const usdtBalance = document.getElementById('usdt-balance');
    const daiBalance = document.getElementById('dai-balance');
    
    if (mystableBalance) {
        mystableBalance.textContent = formatBalance(TerminalState.balances.mystable, 6).padStart(12);
    }
    if (suiBalance) {
        suiBalance.textContent = formatBalance(TerminalState.balances.sui, 9).padStart(12);
    }
    if (usdcBalance) {
        usdcBalance.textContent = formatBalance(TerminalState.balances.usdc, 6).padStart(12);
    }
    if (usdtBalance) {
        usdtBalance.textContent = formatBalance(TerminalState.balances.usdt, 6).padStart(12);
    }
    if (daiBalance) {
        daiBalance.textContent = formatBalance(TerminalState.balances.dai, 9).padStart(12);
    }
    
    // Update vault position display
    updateVaultDisplay();
    
    // Update form available balances for current section
    updateFormBalances();
}

function updateVaultDisplay() {
    const vaultCollateral = document.getElementById('vault-collateral');
    const vaultDebt = document.getElementById('vault-debt');
    const vaultMaxBorrow = document.getElementById('vault-max-borrow');
    const healthRatio = document.getElementById('health-ratio');
    const healthBar = document.getElementById('health-bar');
    const healthStatus = document.getElementById('health-status');
    const vaultPosition = document.getElementById('vault-position');
    
    const hasPosition = parseFloat(TerminalState.vault.collateral) > 0 || parseFloat(TerminalState.vault.debt) > 0;
    
    if (hasPosition && TerminalState.wallet.connected) {
        if (vaultPosition) vaultPosition.style.display = 'block';
        
        if (vaultCollateral) {
            vaultCollateral.textContent = formatBalance(TerminalState.vault.collateral, 9).padStart(8);
        }
        if (vaultDebt) {
            vaultDebt.textContent = formatBalance(TerminalState.vault.debt, 6).padStart(8);
        }
        if (vaultMaxBorrow) {
            const maxBorrow = parseFloat(formatBalance(TerminalState.vault.collateral, 9)) * 0.67; // 67% LTV
            vaultMaxBorrow.textContent = formatNumber(maxBorrow, 2).padStart(8);
        }
        
        if (healthRatio) {
            healthRatio.textContent = TerminalState.vault.healthRatio + '%';
        }
        
        // Update health bar and status
        if (healthBar && healthStatus) {
            const ratio = TerminalState.vault.healthRatio;
            const barLength = Math.min(10, Math.floor(ratio / 20)); // Scale to 10 chars
            const emptyLength = 10 - barLength;
            
            healthBar.textContent = '█'.repeat(barLength) + '░'.repeat(emptyLength);
            
            if (ratio >= 200) {
                healthStatus.textContent = '[HEALTHY]';
                healthStatus.className = 'health-healthy';
                healthBar.className = 'health-healthy';
            } else if (ratio >= 150) {
                healthStatus.textContent = '[WARNING]';
                healthStatus.className = 'health-warning';
                healthBar.className = 'health-warning';
            } else {
                healthStatus.textContent = '[DANGER]';
                healthStatus.className = 'health-danger';
                healthBar.className = 'health-danger';
            }
        }
    } else {
        if (vaultPosition) vaultPosition.style.display = 'none';
    }
}

function updateFormBalances() {
    // This function updates form-specific balance displays when needed
    // Currently handled by individual form sections
    updatePSMBalances();
}

function updatePSMBalances() {
    // Update PSM form calculations when token selection or amounts change
    updateSwapCalculation();
}

function updateSwapCalculation() {
    const fromAmount = parseFloat(document.getElementById('from-amount')?.value || 0);
    const fromToken = document.getElementById('from-token')?.value || 'USDC';
    const receiveAmount = document.getElementById('receive-amount');
    
    if (receiveAmount) {
        if (fromAmount > 0) {
            const tokenConfig = TERMINAL_CONFIG.psm_tokens[fromToken];
            const feeRate = tokenConfig.fee_bps / 10000;
            const feeAmount = fromAmount * feeRate;
            const netReceive = fromAmount - feeAmount;
            
            receiveAmount.textContent = formatNumber(netReceive, 6).padStart(8);
        } else {
            receiveAmount.textContent = '0.00'.padStart(8);
        }
    }
    
    // Update reverse swap calculation
    const mystableAmount = parseFloat(document.getElementById('mystable-amount')?.value || 0);
    const toToken = document.getElementById('to-token')?.value || 'USDC';
    const reverseReceive = document.getElementById('reverse-receive');
    
    if (reverseReceive) {
        if (mystableAmount > 0) {
            const tokenConfig = TERMINAL_CONFIG.psm_tokens[toToken];
            const feeRate = tokenConfig.fee_bps / 10000;
            const feeAmount = mystableAmount * feeRate;
            const netReceive = mystableAmount - feeAmount;
            
            reverseReceive.textContent = formatNumber(netReceive, 6).padStart(8);
        } else {
            reverseReceive.textContent = '0.00'.padStart(8);
        }
    }
}

// TERMINAL SECTION NAVIGATION
function showSection(sectionId) {
    // Hide all terminal sections
    document.querySelectorAll('.terminal-section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Hide connection and menu sections
    const connectionSection = document.querySelector('.connection-section');
    const mainMenu = document.getElementById('main-menu');
    
    if (connectionSection) connectionSection.style.display = 'none';
    if (mainMenu) mainMenu.style.display = 'none';
    
    // Show target section
    if (sectionId === 'menu') {
        if (mainMenu) mainMenu.style.display = 'block';
        TerminalState.currentSection = 'menu';
        addToCommandHistory('MAIN_MENU');
        
    } else if (sectionId === 'connection') {
        if (connectionSection) connectionSection.style.display = 'block';
        TerminalState.currentSection = 'connection';
        
    } else {
        // Show specific section (vault, swap, faucet)
        const section = document.getElementById(sectionId + '-section');
        if (section) {
            section.style.display = 'block';
            TerminalState.currentSection = sectionId;
            addToCommandHistory(`${sectionId.toUpperCase()}_OPERATIONS`);
            
            // Update form balances for relevant sections
            if (sectionId === 'vault' || sectionId === 'swap') {
                updateFormBalances();
            }
        }
    }
    
    // Update balance dashboard visibility
    const balanceDashboard = document.getElementById('balance-dashboard');
    if (balanceDashboard) {
        balanceDashboard.style.display = (TerminalState.wallet.connected && sectionId !== 'connection') ? 'block' : 'none';
    }
    
    console.log(`[TERMINAL] Navigated to section: ${sectionId}`);
}

// TERMINAL VAULT OPERATIONS
function calculateNewRatio(additionalCollateral = 0, additionalDebt = 0) {
    const currentCollateral = parseFloat(formatBalance(TerminalState.vault.collateral, 9));
    const currentDebt = parseFloat(formatBalance(TerminalState.vault.debt, 6));
    
    const newCollateral = currentCollateral + additionalCollateral;
    const newDebt = currentDebt + additionalDebt;
    
    if (newDebt <= 0) return '∞';
    
    const ratio = (newCollateral * 150) / newDebt; // 1.5x liquidation ratio
    return Math.floor(ratio);
}

async function executeVaultAction(action) {
    if (!TerminalState.wallet.connected) {
        showTerminalToast('Wallet connection required', 'error');
        return;
    }
    
    if (action === 'deposit_mint') {
        const depositAmount = parseFloat(document.getElementById('deposit-amount')?.value || 0);
        const mintAmount = parseFloat(document.getElementById('mint-amount')?.value || 0);
        
        if (depositAmount <= 0 && mintAmount <= 0) {
            showTerminalToast('Invalid input parameters', 'error');
            return;
        }
        
        // Validate available balance
        const availableSui = parseFloat(formatBalance(TerminalState.balances.sui, 9));
        if (depositAmount > availableSui) {
            showTerminalToast('Insufficient SUI balance', 'error');
            return;
        }
        
        // Execute deposit & mint
        showTransactionStatus('VAULT_DEPOSIT', 'Processing collateral deposit and minting...');
        
        try {
            // Simulate blockchain transaction
            await new Promise(resolve => setTimeout(resolve, 2500));
            
            // Update vault state
            TerminalState.vault.collateral = (parseFloat(TerminalState.vault.collateral) + parseBalance(depositAmount.toString(), 9)).toString();
            TerminalState.vault.debt = (parseFloat(TerminalState.vault.debt) + parseBalance(mintAmount.toString(), 6)).toString();
            
            // Update balances
            TerminalState.balances.sui = (parseFloat(TerminalState.balances.sui) - parseBalance(depositAmount.toString(), 9)).toString();
            TerminalState.balances.mystable = (parseFloat(TerminalState.balances.mystable) + parseBalance(mintAmount.toString(), 6)).toString();
            
            // Recalculate health ratio
            const newRatio = calculateNewRatio(0, 0); // Recalculate with current state
            TerminalState.vault.healthRatio = newRatio;
            
            updateBalances();
            
            // Clear form inputs
            document.getElementById('deposit-amount').value = '';
            document.getElementById('mint-amount').value = '';
            
            hideTransactionStatus();
            showTerminalToast(`Deposited ${depositAmount} SUI, minted ${mintAmount} MYSTABLE`, 'success');
            addToCommandHistory(`VAULT_DEPOSIT: ${depositAmount} SUI -> ${mintAmount} MYSTABLE`);
            
        } catch (error) {
            hideTransactionStatus();
            showTerminalToast('Transaction execution failed', 'error');
            console.error('[TERMINAL ERROR] Vault deposit failed:', error);
        }
        
    } else if (action === 'repay_withdraw') {
        const repayAmount = parseFloat(document.getElementById('repay-amount')?.value || 0);
        const withdrawAmount = parseFloat(document.getElementById('withdraw-amount')?.value || 0);
        
        if (repayAmount <= 0 && withdrawAmount <= 0) {
            showTerminalToast('Invalid input parameters', 'error');
            return;
        }
        
        // Validate available MYSTABLE balance for repayment
        const availableMystable = parseFloat(formatBalance(TerminalState.balances.mystable, 6));
        if (repayAmount > availableMystable) {
            showTerminalToast('Insufficient MYSTABLE balance', 'error');
            return;
        }
        
        // Execute repay & withdraw
        showTransactionStatus('VAULT_REPAY', 'Processing debt repayment and collateral withdrawal...');
        
        try {
            // Simulate blockchain transaction
            await new Promise(resolve => setTimeout(resolve, 2500));
            
            // Update vault state
            TerminalState.vault.debt = Math.max(0, parseFloat(TerminalState.vault.debt) - parseBalance(repayAmount.toString(), 6)).toString();
            TerminalState.vault.collateral = Math.max(0, parseFloat(TerminalState.vault.collateral) - parseBalance(withdrawAmount.toString(), 9)).toString();
            
            // Update balances
            TerminalState.balances.mystable = Math.max(0, parseFloat(TerminalState.balances.mystable) - parseBalance(repayAmount.toString(), 6)).toString();
            TerminalState.balances.sui = (parseFloat(TerminalState.balances.sui) + parseBalance(withdrawAmount.toString(), 9)).toString();
            
            // Recalculate health ratio
            const collateralValue = parseFloat(formatBalance(TerminalState.vault.collateral, 9));
            const debtValue = parseFloat(formatBalance(TerminalState.vault.debt, 6));
            TerminalState.vault.healthRatio = debtValue > 0 ? Math.floor((collateralValue * 150) / debtValue) : 999;
            
            updateBalances();
            
            // Clear form inputs
            document.getElementById('repay-amount').value = '';
            document.getElementById('withdraw-amount').value = '';
            
            hideTransactionStatus();
            showTerminalToast(`Repaid ${repayAmount} MYSTABLE, withdrew ${withdrawAmount} SUI`, 'success');
            addToCommandHistory(`VAULT_REPAY: ${repayAmount} MYSTABLE <- ${withdrawAmount} SUI`);
            
        } catch (error) {
            hideTransactionStatus();
            showTerminalToast('Transaction execution failed', 'error');
            console.error('[TERMINAL ERROR] Vault repayment failed:', error);
        }
    }
}

// Legacy vault function handlers (now using executeVaultAction)
function handleVaultDeposit(event) {
    if (event) event.preventDefault();
    executeVaultAction('deposit_mint');
}

function handleVaultRepay(event) {
    if (event) event.preventDefault();
    executeVaultAction('repay_withdraw');
}

// TERMINAL PSM (PEG STABILITY MODULE) OPERATIONS
function updateSwapPreview() {
    updateSwapCalculation();
}

async function executeSwap(direction) {
    if (!TerminalState.wallet.connected) {
        showTerminalToast('Wallet connection required', 'error');
        return;
    }
    
    if (direction === 'to_mystable') {
        const fromAmount = parseFloat(document.getElementById('from-amount')?.value || 0);
        const fromToken = document.getElementById('from-token')?.value || 'USDC';
        
        if (fromAmount <= 0) {
            showTerminalToast('Invalid swap amount', 'error');
            return;
        }
        
        // Check available balance
        let availableBalance = 0;
        let decimals = 6;
        let balanceKey = '';
        
        switch (fromToken) {
            case 'USDC':
                availableBalance = parseFloat(formatBalance(TerminalState.balances.usdc, 6));
                decimals = 6;
                balanceKey = 'usdc';
                break;
            case 'USDT':
                availableBalance = parseFloat(formatBalance(TerminalState.balances.usdt, 6));
                decimals = 6;
                balanceKey = 'usdt';
                break;
            case 'DAI':
                availableBalance = parseFloat(formatBalance(TerminalState.balances.dai, 9));
                decimals = 9;
                balanceKey = 'dai';
                break;
        }
        
        if (fromAmount > availableBalance) {
            showTerminalToast(`Insufficient ${fromToken} balance`, 'error');
            return;
        }
        
        // Calculate receive amount
        const tokenConfig = TERMINAL_CONFIG.psm_tokens[fromToken];
        const feeRate = tokenConfig.fee_bps / 10000;
        const feeAmount = fromAmount * feeRate;
        const receiveAmount = fromAmount - feeAmount;
        
        showTransactionStatus('PSM_SWAP', `Executing ${fromToken} -> MYSTABLE exchange...`);
        
        try {
            // Simulate PSM swap transaction
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Update balances
            TerminalState.balances[balanceKey] = (parseFloat(TerminalState.balances[balanceKey]) - parseBalance(fromAmount.toString(), decimals)).toString();
            TerminalState.balances.mystable = (parseFloat(TerminalState.balances.mystable) + parseBalance(receiveAmount.toString(), 6)).toString();
            
            updateBalances();
            
            // Clear form
            document.getElementById('from-amount').value = '';
            updateSwapCalculation();
            
            hideTransactionStatus();
            showTerminalToast(`Swapped ${fromAmount} ${fromToken} -> ${formatNumber(receiveAmount, 6)} MYSTABLE`, 'success');
            addToCommandHistory(`PSM_SWAP: ${fromAmount} ${fromToken} -> ${formatNumber(receiveAmount, 6)} MYSTABLE`);
            
        } catch (error) {
            hideTransactionStatus();
            showTerminalToast('PSM swap execution failed', 'error');
            console.error('[TERMINAL ERROR] PSM swap failed:', error);
        }
        
    } else if (direction === 'from_mystable') {
        const mystableAmount = parseFloat(document.getElementById('mystable-amount')?.value || 0);
        const toToken = document.getElementById('to-token')?.value || 'USDC';
        
        if (mystableAmount <= 0) {
            showTerminalToast('Invalid swap amount', 'error');
            return;
        }
        
        // Check MYSTABLE balance
        const availableMystable = parseFloat(formatBalance(TerminalState.balances.mystable, 6));
        if (mystableAmount > availableMystable) {
            showTerminalToast('Insufficient MYSTABLE balance', 'error');
            return;
        }
        
        // Calculate receive amount
        const tokenConfig = TERMINAL_CONFIG.psm_tokens[toToken];
        const feeRate = tokenConfig.fee_bps / 10000;
        const feeAmount = mystableAmount * feeRate;
        const receiveAmount = mystableAmount - feeAmount;
        
        showTransactionStatus('PSM_REVERSE', `Executing MYSTABLE -> ${toToken} exchange...`);
        
        try {
            // Simulate reverse PSM swap
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Update balances
            TerminalState.balances.mystable = (parseFloat(TerminalState.balances.mystable) - parseBalance(mystableAmount.toString(), 6)).toString();
            
            const decimals = tokenConfig.decimals;
            const balanceKey = toToken.toLowerCase();
            TerminalState.balances[balanceKey] = (parseFloat(TerminalState.balances[balanceKey]) + parseBalance(receiveAmount.toString(), decimals)).toString();
            
            updateBalances();
            
            // Clear form
            document.getElementById('mystable-amount').value = '';
            updateSwapCalculation();
            
            hideTransactionStatus();
            showTerminalToast(`Swapped ${mystableAmount} MYSTABLE -> ${formatNumber(receiveAmount, 6)} ${toToken}`, 'success');
            addToCommandHistory(`PSM_REVERSE: ${mystableAmount} MYSTABLE -> ${formatNumber(receiveAmount, 6)} ${toToken}`);
            
        } catch (error) {
            hideTransactionStatus();
            showTerminalToast('PSM reverse swap failed', 'error');
            console.error('[TERMINAL ERROR] PSM reverse swap failed:', error);
        }
    }
}

// Legacy swap function for compatibility
function handleSwap(event) {
    if (event) event.preventDefault();
    executeSwap('to_mystable');
}

// TERMINAL FAUCET OPERATIONS
async function requestFaucet(token) {
    if (!TerminalState.wallet.connected) {
        showTerminalToast('Wallet connection required', 'error');
        return;
    }
    
    const amount = 1000;
    showTransactionStatus('TOKEN_FAUCET', `Requesting ${amount} ${token} tokens from faucet...`);
    
    try {
        // Simulate faucet request
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Add tokens to balance
        const tokenKey = token.toLowerCase();
        const decimals = TERMINAL_CONFIG.psm_tokens[token].decimals;
        
        TerminalState.balances[tokenKey] = (parseFloat(TerminalState.balances[tokenKey]) + parseBalance(amount.toString(), decimals)).toString();
        
        updateBalances();
        hideTransactionStatus();
        
        showTerminalToast(`Received ${amount} ${token} tokens`, 'success');
        addToCommandHistory(`FAUCET_REQUEST: ${amount} ${token}`);
        
        // Update cooldown display (simulate)
        const cooldownDisplay = document.getElementById('faucet-cooldown');
        if (cooldownDisplay) {
            cooldownDisplay.textContent = '60 SECONDS';
            cooldownDisplay.className = 'text-warning';
            
            setTimeout(() => {
                cooldownDisplay.textContent = 'READY';
                cooldownDisplay.className = 'text-success';
            }, 5000); // Simulate 5-second cooldown for demo
        }
        
    } catch (error) {
        hideTransactionStatus();
        showTerminalToast('Faucet request failed', 'error');
        console.error('[TERMINAL ERROR] Faucet request failed:', error);
    }
}

// TERMINAL EVENT LISTENERS AND INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Initialize terminal session
    initializeTerminalSession();
    
    // Add input event listeners for real-time calculations
    const fromAmountInput = document.getElementById('from-amount');
    const fromTokenSelect = document.getElementById('from-token');
    const mystableAmountInput = document.getElementById('mystable-amount');
    const toTokenSelect = document.getElementById('to-token');
    const depositAmountInput = document.getElementById('deposit-amount');
    const mintAmountInput = document.getElementById('mint-amount');
    
    if (fromAmountInput) fromAmountInput.addEventListener('input', updateSwapCalculation);
    if (fromTokenSelect) fromTokenSelect.addEventListener('change', updateSwapCalculation);
    if (mystableAmountInput) mystableAmountInput.addEventListener('input', updateSwapCalculation);
    if (toTokenSelect) toTokenSelect.addEventListener('change', updateSwapCalculation);
    
    // Initialize UI state
    updateWalletUI();
    updateBalances();
    
    // Start with connection screen if not connected
    if (!TerminalState.wallet.connected) {
        showSection('connection');
    } else {
        showSection('menu');
    }
    
    console.log('[TERMINAL] MYSTABLE FINANCIAL TERMINAL v2.0 initialized successfully!');
    console.log('[TERMINAL] Session started at:', new Date().toISOString());
});
declare global {
    interface Window {
      ethereum?: any; // Or use a specific type like 'EthereumProvider'
    }
  }
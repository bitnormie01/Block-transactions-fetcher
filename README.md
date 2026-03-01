# ⛓️ Ethereum Block Fetcher

A real-time Ethereum transaction listener built with **React** and **Ethers.js**. This utility connects to the Ethereum mainnet, listens for new blocks, and instantly extracts all transactions within that block, displaying hashes, sender addresses, and ETH values in a terminal-style UI.

![1772392058306](images/README/1772392058306.png)

## 🌟 Features

- **Live Event Listening:** Uses `provider.on("block")` to trigger updates as soon as a new block is mined.
- **Detailed Transaction Data:** Fetches the full block body to extract:
  - Transaction Hash
  - Sender Address (`from`)
  - Value transferred (formatted in ETH)
- **Terminal UI:** A "styled-components" powered card interface that mimics a code editor/terminal.
- **Copy to Clipboard:** Interactive transaction list—click any transaction to instantly copy its data.
- **State Management:** Intelligent button logic that switches between _Start_, _Processing_ (loading), and _Stop_ states.

## 🛠️ Tech Stack

- **Framework:** React (TypeScript)
- **Web3 Library:** Ethers.js v6
- **Styling:** Styled-Components & Tailwind CSS
- **RPC Provider:** PublicNode (Ethereum Mainnet)

## 🏗️ Architecture

The project is split into a clean logic/UI separation:

1. **`BlockListener.ts` (The Engine):** A custom utility function that handles the `JsonRpcProvider` setup and uses `provider.getBlock(blockNumber, true)` to fetch prefetched transaction details.
2. **`DisplayBox.tsx` (The UI):** Manages the lifecycle of the event listener. It includes a cleanup function in `useEffect` (`provider.off`) to prevent memory leaks when the listener is stopped.

## 🚀 Quick Start

1. **Enter the project directory:**
   **Bash**

   ```
   cd ethereum-block-fetcher
   ```

2. **Install dependencies:**
   **Bash**

   ```
   npm install
   ```

3. **Run the app:**
   **Bash**

   ```
   npm run dev
   ```

## 📝 Usage

- Click the **Start** button to begin listening for the next mined block.
- Once a block is detected, the **Loader** will appear while fetching the data.
- Browse the list of transactions and **click any line** to copy the details to your clipboard.
- Click **Stop** to clear the current view and stop the listener.

## 👤 Author

**bitnormie01**

- Twitter: [@bitnormie01](https://www.google.com/search?q=https://twitter.com/bitnormie01)
- GitHub: [bitnormie01](https://www.google.com/search?q=https://github.com/bitnormie01)

---

### 💡 Implementation Highlight

The project uses the `provider.on` event emitter pattern. It's crucial for Web3 apps to clean up these listeners:

**TypeScript**

```
return () => {
    provider.off('block', transactionFetcher);
};
```

This ensures that your browser doesn't keep making RPC calls after the component is unmounted or the "Stop" button is clicked.

```

```

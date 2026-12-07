// Grant config v2 ("Venka Trade") — public values only. NO secrets here.
// Note: the ZeroDev Project ID is NOT in this page. It lives only in the
// agent runner (zerodev-project.txt) and is used by the agent's bundler.
// The Authorize flow on this page uses only the public RPC of the selected
// chain + the injected wallet (Bitget / MetaMask in-app browser).
//
// ONE GRANT PER CHAIN: the owner signs once per chain. The Kernel address
// is the same on every EVM chain. Giwa testnet is NOT listed yet — its
// addresses are still being researched; add one entry under `chains` (plus
// a viem chain in src/chains.mjs) once verified.
//
// Address verification (read-only on-chain checks, 2026-12-07):
// - Base Uni V2 Router02 0x4752...: code + swapExactETHForTokens selector,
//   factory() = 0x8909Dc15..., WETH() = 0x4200...0006.
// - BSC PancakeSwap V2 Router 0x10ED...: code + selector, factory() =
//   0xcA143Ce32..., WETH() = WBNB 0xbb4C....
// - Sepolia Uni V2 Router02 0xeE56...: code + selector, factory() =
//   0xF62c03E08a..., WETH() = 0xfFf9976782....
// - Across SpokePools (Base 0x09ae..., BSC 0x4e8E..., Sepolia 0x5ef6...):
//   code + depositV3 selector 0x7b939232 present in implementation
//   bytecode. Across is STILL only allowlisted where a destination in
//   this set is reachable (see acrossDestinations).
// - L2StandardBridge 0x4200...0010: code + bridgeETHTo selector on Base
//   and Base Sepolia. The L1-side bridge (depositETHTo on ETH Sepolia)
//   is NOT allowlisted — its L1StandardBridge address was not verified.
// - VTST 0x0dAb7CC3189d7a645bb26d2DB56FeadDBAf802ca: contract exists on
//   Base Sepolia. NOTE: the mixed-case checksum in the earlier brief was
//   INVALID EIP-55 — the correct checksum is used here.
window.NILLY_GRANT_V2 = {
  owner: "0x8677C446edaf5d8cdBFa174E0AC12af3AA4ccB41",
  kernel: "0x822aF2ccC41C7349a6009596954D6F044e37EB0C",
  sessionKeyAddress: "0xD34d7fECd74bD3Df62539724C402d99E5eC3bFd9",
  rateLimitPerDay: 50,
  chains: {
    // Base Sepolia — REPLACES the v1 Nilly grant (launch+buy kept, sell
    // added). Expiry is FIXED to 2027-03-07 to match v1.
    baseSepolia: {
      key: "baseSepolia",
      chainId: 84532,
      name: "Base Sepolia",
      nativeSymbol: "ETH",
      rpcUrl: "https://sepolia.base.org",
      explorerUrl: "https://sepolia.basescan.org",
      valueLimit: "0.1",
      expiryDays: 90,
      fixedValidUntil: "2027-03-07T00:00:00Z",
      nilly: {
        factory: "0x0D8bFF4Dc1a5b1CB9Df28F3a54302ABa6c3b5488",
        router: "0xc7ed5f570f6Ca50078B0B359943Cd57338De57B5",
      },
      weth: "0x4200000000000000000000000000000000000006",
      v2Router: null,
      acrossSpokePool: null, // Base Sepolia has NO Across SpokePool
      l2Bridge: "0x4200000000000000000000000000000000000010",
      sellTokens: ["0x0dAb7CC3189d7a645bb26d2DB56FeadDBAf802ca"],
      sellTokenLabels: {
        "0x0dAb7CC3189d7a645bb26d2DB56FeadDBAf802ca": "VTST (VenkaTest)",
      },
      mintAllowlist: [],
    },
    // Base mainnet
    base: {
      key: "base",
      chainId: 8453,
      name: "Base",
      nativeSymbol: "ETH",
      rpcUrl: "https://mainnet.base.org",
      explorerUrl: "https://basescan.org",
      valueLimit: "0.1",
      expiryDays: 90,
      fixedValidUntil: null,
      nilly: null,
      weth: "0x4200000000000000000000000000000000000006",
      v2Router: "0x4752ba5DBc23f44D87826276BF6Fd6b1C372aD24",
      acrossSpokePool: "0x09aea4b2242abC8bb4BB78D537A67a245A7bEC64",
      acrossDestinations: [
        { chainId: 1, outputToken: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2" },
        { chainId: 56, outputToken: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c" },
      ],
      l2Bridge: "0x4200000000000000000000000000000000000010",
      sellTokens: [],
      sellTokenLabels: {},
      mintAllowlist: [],
    },
    // BNB Smart Chain
    bsc: {
      key: "bsc",
      chainId: 56,
      name: "BNB Smart Chain",
      nativeSymbol: "BNB",
      rpcUrl: "https://bsc-dataseed.bnbchain.org",
      explorerUrl: "https://bscscan.com",
      valueLimit: "0.1",
      expiryDays: 90,
      fixedValidUntil: null,
      nilly: null,
      weth: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",
      v2Router: "0x10ED43C718714eb63d5aA57B78B54704E256024E",
      acrossSpokePool: "0x4e8E101924eDE233C13e2D8622DC8aED2872d505",
      acrossDestinations: [
        { chainId: 1, outputToken: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2" },
        { chainId: 8453, outputToken: "0x4200000000000000000000000000000000000006" },
      ],
      // No verifiable native ETH<->BSC bridge — no official bridge entry.
      l2Bridge: null,
      sellTokens: [],
      sellTokenLabels: {},
      mintAllowlist: [],
    },
    // Ethereum Sepolia
    sepolia: {
      key: "sepolia",
      chainId: 11155111,
      name: "Ethereum Sepolia",
      nativeSymbol: "ETH",
      rpcUrl: "https://ethereum-sepolia-rpc.publicnode.com",
      explorerUrl: "https://sepolia.etherscan.io",
      valueLimit: "0.1",
      expiryDays: 90,
      fixedValidUntil: null,
      nilly: null,
      weth: "0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14",
      v2Router: "0xeE567Fe1712Faf6149d80dA1E6934E354124CfE3",
      // Across SpokePool 0x5ef6C01E11889d86803e0B23e3cB3F9E9d97B662 EXISTS
      // and depositV3 was verified on it — but NO destination in this
      // chain set is an Across-supported route from Sepolia (Base Sepolia
      // has no SpokePool; mainnet chains are not testnet destinations),
      // so Across is EXCLUDED here rather than allowlisted with an
      // unfillable destination.
      acrossSpokePool: null,
      acrossDestinations: [],
      // L1 side of the OP bridge: L1StandardBridge address not verified.
      l2Bridge: null,
      sellTokens: [],
      sellTokenLabels: {},
      mintAllowlist: [],
    },
  },
}

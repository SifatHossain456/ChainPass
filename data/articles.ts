export interface Article {
  id: string;
  title: string;
  category: string;
  tags: string[];
  readTime: string;
  priceEth: string;      // e.g. "0.001"
  priceLabel: string;    // e.g. "0.001 ETH"
  author: string;
  publishedAt: string;
  preview: string;       // first ~300 chars shown free
  content: string;       // full content unlocked after payment
  gradient: string;      // CSS gradient for card
}

export const CREATOR_ADDRESS =
  (process.env.NEXT_PUBLIC_CREATOR_ADDRESS as `0x${string}`) ??
  '0x000000000000000000000000000000000000dEaD';

export const ARTICLES: Article[] = [
  {
    id: 'base-l2-deep-dive',
    title: 'How Base L2 Works: A Technical Deep Dive',
    category: 'Layer 2',
    tags: ['Base', 'OP Stack', 'Rollup'],
    readTime: '9 min',
    priceEth: '0.001',
    priceLabel: '0.001 ETH',
    author: 'ChainPass',
    publishedAt: '2025-06-01',
    gradient: 'linear-gradient(135deg, #0052ff22, #60a5fa11)',
    preview:
      'Base is an Ethereum Layer 2 network built on the OP Stack by Coinbase. ' +
      'Unlike sidechains, Base inherits the full security of Ethereum L1 by posting compressed transaction data (calldata) to mainnet. ' +
      'This makes it orders of magnitude cheaper while staying fully EVM-compatible...',
    content: `## What Is Base?

Base is an Ethereum Layer 2 (L2) rollup built on the **OP Stack** — the open-source framework behind Optimism. Coinbase launched Base in August 2023 and it quickly became one of the most active L2 networks by daily transactions.

## Why L2?

Ethereum Mainnet can process only ~15 transactions per second (TPS). During peak usage, gas fees can spike to $50–$200 per transaction. L2 rollups solve this by:

- **Batching** thousands of transactions off-chain
- **Compressing** them and posting a single proof to Ethereum
- **Inheriting** Ethereum's security without the cost

## The OP Stack

Base uses the **OP Stack**, a modular rollup framework developed by Optimism. Key components:

1. **Execution Layer** — Runs the EVM (just like Ethereum). Any Solidity contract works on Base unchanged.
2. **Data Availability Layer** — Transaction data is posted to Ethereum calldata (or blobs via EIP-4844).
3. **Derivation Layer** — Reconstructs the L2 chain from L1 data, ensuring anyone can verify the full state.
4. **Settlement Layer** — Fraud proofs (optimistic) or validity proofs (ZK) confirm L2 state on L1.

## Optimistic vs ZK Rollups

Base is an **optimistic rollup**: it assumes all transactions are valid by default. There's a 7-day "challenge window" during which anyone can submit a fraud proof to dispute an invalid state transition. ZK rollups (like zkSync, Starknet) use cryptographic proofs instead — faster finality, but computationally heavier.

## Building on Base

- Same tooling as Ethereum: Hardhat, Foundry, ethers.js, viem, wagmi
- RPC endpoint: \`https://mainnet.base.org\`
- Testnet: \`https://sepolia.base.org\` (Base Sepolia)
- Explorer: \`https://basescan.org\`
- Native token: ETH (bridged from mainnet)

## Key Base-Native Features

- **OnchainKit** — React component library for building Base apps
- **Smart Wallet** — Passkey-based smart accounts (ERC-4337)
- **Paymaster** — Sponsor gas fees for users
- **x402 Protocol** — HTTP 402 micropayments natively on Base

## Gas Costs Comparison (2025)

| Operation | Ethereum L1 | Base L2 |
|-----------|------------|---------|
| ETH transfer | $1.50 | $0.001 |
| ERC-20 transfer | $3.00 | $0.003 |
| Uniswap swap | $20.00 | $0.05 |
| NFT mint | $30.00 | $0.08 |

This ~1000x cost reduction is why Base is ideal for games, micropayments, and high-frequency DeFi.`,
  },

  {
    id: 'x402-payment-protocol',
    title: 'x402: The HTTP Payment Protocol Revolutionizing Web3',
    category: 'Payments',
    tags: ['x402', 'Base', 'Micropayments'],
    readTime: '7 min',
    priceEth: '0.001',
    priceLabel: '0.001 ETH',
    author: 'ChainPass',
    publishedAt: '2025-06-03',
    gradient: 'linear-gradient(135deg, #4ade8022, #22d3ee11)',
    preview:
      'The HTTP 402 status code was reserved in 1996 with the description "Payment Required" — but never officially used. ' +
      'In 2025, Coinbase and Base brought it to life as the x402 protocol. ' +
      'The idea is elegant: any API endpoint can require a payment before serving content, handled entirely at the HTTP layer...',
    content: `## The 402 Status Code

In 1996, RFC 2616 defined HTTP status 402 as "Payment Required" and noted it was "reserved for future use." For almost 30 years, nobody used it. Then Base changed that.

## How x402 Works

The x402 protocol uses a simple 3-step flow:

\`\`\`
Client → GET /premium-content
Server ← 402 Payment Required
        X-Payment-Requirements: {
          amount: "1000000",      // 1 USDC (6 decimals)
          asset: "USDC",
          recipient: "0xabc...",
          network: "base-sepolia"
        }

Client pays → signs EIP-3009 transferWithAuthorization
Client → GET /premium-content
         X-Payment: <signed-payment-proof>

Server verifies payment on-chain
Server ← 200 OK + content
\`\`\`

## Why This Is Revolutionary

Traditional paywalls require:
1. Account creation
2. Credit card
3. Monthly subscription
4. Backend subscription management

x402 requires:
1. A wallet (any EVM wallet)
2. One click

No accounts. No subscriptions. No chargebacks. No geographic restrictions.

## EIP-3009: The Secret Sauce

x402 uses **EIP-3009** (transferWithAuthorization) for USDC payments. This allows a user to sign a payment authorization message off-chain. The server then submits this authorization to the USDC contract and collects payment. The user pays gas indirectly through the amount, not separately.

With a **Paymaster**, the entire flow becomes gasless for the end user.

## Building an x402 Server in Next.js

\`\`\`typescript
// app/api/content/route.ts
import { parsePaymentHeader, verifyPayment } from 'x402-next';

export async function GET(req: Request) {
  const paymentHeader = req.headers.get('X-Payment');

  if (!paymentHeader) {
    return new Response('Payment required', {
      status: 402,
      headers: {
        'X-Payment-Requirements': JSON.stringify({
          amount: '1000',       // 0.001 USDC
          asset: 'USDC',
          recipient: process.env.WALLET_ADDRESS,
          network: 'base-sepolia',
        }),
      },
    });
  }

  const valid = await verifyPayment(paymentHeader);
  if (!valid) return new Response('Invalid payment', { status: 402 });

  return Response.json({ content: 'Your premium content here' });
}
\`\`\`

## Real-World Use Cases

- **API monetization** — charge per API call, no subscription
- **Content unlocking** — articles, videos, courses
- **AI model access** — pay per inference
- **Game items** — instant micro-transactions
- **Data APIs** — pay-per-query market data

## Current Status

x402 is live on Base Mainnet and Sepolia. The npm package \`x402\` and \`x402-next\` are published by Coinbase. Several projects already use it in production, including AI agent marketplaces and data providers.`,
  },

  {
    id: 'account-abstraction-erc4337',
    title: 'Account Abstraction (ERC-4337): Smart Wallets Explained',
    category: 'Wallets',
    tags: ['ERC-4337', 'Smart Wallet', 'Paymaster'],
    readTime: '10 min',
    priceEth: '0.002',
    priceLabel: '0.002 ETH',
    author: 'ChainPass',
    publishedAt: '2025-06-05',
    gradient: 'linear-gradient(135deg, #a78bfa22, #ec489911)',
    preview:
      'Every Ethereum account today is either an EOA (Externally Owned Account — controlled by a private key) or a smart contract. ' +
      'EOAs have a fatal flaw: if you lose your private key or seed phrase, your funds are gone forever. ' +
      'ERC-4337 changes this by letting smart contracts act as full wallets with programmable logic...',
    content: `## The Problem with EOAs

Externally Owned Accounts (EOAs) are controlled by a 256-bit private key. This creates several problems:

1. **Lost keys** = lost funds forever
2. **Every tx requires gas** — new users can't do anything without ETH
3. **No session keys** — gaming requires signing every single action
4. **No multi-sig** — your wallet is as secure as one device

## What Is Account Abstraction?

Account Abstraction (AA) makes **every account a smart contract**. Instead of a private key controlling your account, a smart contract with programmable rules does. This unlocks:

- **Social recovery** — recover wallet via trusted friends/emails
- **Passkeys** — use Face ID / fingerprint instead of seed phrases
- **Gas sponsorship** — someone else pays gas for you (Paymaster)
- **Session keys** — approve a game to sign moves for 24h without prompts
- **Batch transactions** — approve + swap in one click
- **Spending limits** — set daily max spend rules

## ERC-4337 Architecture

\`\`\`
UserOperation (like a tx, but richer)
    ↓
Bundler (collects UserOps, submits to chain)
    ↓
EntryPoint contract (verifies + executes)
    ↓
Account contract (your smart wallet)
    ↓
[optional] Paymaster (sponsors gas)
\`\`\`

Key actors:
- **UserOperation** — the new "transaction" format with extra fields (initCode, paymasterAndData, etc.)
- **Bundler** — a node that batches UserOps and submits them to EntryPoint
- **EntryPoint** — a singleton contract that validates and executes UserOps
- **Smart Account** — your actual wallet contract (e.g., Safe, Biconomy, Coinbase Smart Wallet)
- **Paymaster** — optional contract that pays gas on user's behalf

## Coinbase Smart Wallet

Base ships with the **Coinbase Smart Wallet** — an ERC-4337 smart account that:

1. Uses **passkeys** (Face ID / Touch ID / Windows Hello) instead of seed phrases
2. Supports **cross-device sync** via iCloud/Google Keychain
3. Has a **Paymaster** for free transactions on Base (for certain dApps)
4. Is compatible with all existing EVM dApps (same address format)

\`\`\`typescript
// Using Coinbase Smart Wallet with wagmi
import { coinbaseWallet } from 'wagmi/connectors';

const connector = coinbaseWallet({
  appName: 'MyApp',
  preference: 'smartWalletOnly',  // force smart wallet
});
\`\`\`

## Paymaster: Free Transactions

A Paymaster can sponsor gas for your users. There are two types:

- **Verifying Paymaster** — sponsors gas if payment proof is valid (e.g., user holds NFT, paid USDC)
- **Deposit Paymaster** — user pre-deposits ERC-20 to pay gas in non-ETH tokens

On Base, Coinbase runs a Paymaster that sponsors up to $0.01 gas per transaction for whitelisted dApps.

\`\`\`typescript
// paymasterAndData field in UserOperation
const paymasterData = encodeAbiParameters([...], [
  paymaster,
  validUntil,
  validAfter,
  signature,
]);
\`\`\`

## Building with ERC-4337 on Base

- **Permissionless.js** — low-level AA SDK for any bundler
- **@zerodev/sdk** — high-level SDK with session keys, batching
- **@biconomy/account** — Biconomy's smart accounts
- **Coinbase OnchainKit** — pre-built React components for Smart Wallet

The future of web3 UX is seedless, gasless, and frictionless — ERC-4337 makes it possible.`,
  },

  {
    id: 'defi-yield-strategies-2025',
    title: 'DeFi Yield Strategies on Base in 2025',
    category: 'DeFi',
    tags: ['DeFi', 'Yield', 'Base', 'Liquidity'],
    readTime: '11 min',
    priceEth: '0.002',
    priceLabel: '0.002 ETH',
    author: 'ChainPass',
    publishedAt: '2025-06-04',
    gradient: 'linear-gradient(135deg, #fbbf2422, #fb923c11)',
    preview:
      'Base has grown into one of the highest-volume DeFi ecosystems, with over $5B in TVL across dozens of protocols. ' +
      'Unlike Ethereum mainnet where gas costs make small positions unviable, Base\'s low fees let you actively manage positions worth even $100. ' +
      'In this guide we cover the main yield strategies available on Base...',
    content: `## The Base DeFi Landscape

Base launched in 2023 and by 2025 hosts a mature DeFi ecosystem:

| Protocol | Category | TVL |
|----------|----------|-----|
| Aerodrome | DEX (ve(3,3)) | $1.2B |
| Moonwell | Lending | $800M |
| Morpho Blue | Lending | $600M |
| Uniswap V3 | DEX | $500M |
| Aave V3 | Lending | $400M |
| Extra Finance | Leveraged Yield | $300M |

## Strategy 1: Stable Lending (Low Risk)

**Protocol**: Moonwell or Aave V3
**Expected APY**: 5–12%
**Risk**: Low (smart contract risk only)

Supply USDC, DAI, or USDT to earn lending interest. Rates float based on utilization. During high-demand periods (bull markets), stable APYs can spike to 20%+.

\`\`\`
Your USDC → Moonwell → mUSDC token
Borrowers pay interest → distributed to suppliers
Withdraw anytime (subject to liquidity)
\`\`\`

## Strategy 2: ETH/LST Staking (Low Risk)

**Protocol**: Lido (wstETH), Rocket Pool (rETH), cbETH
**Expected APY**: 3.5–5%
**Risk**: Low

Bridge wstETH or rETH to Base and supply to Aave/Moonwell. You earn:
1. ETH staking yield (~3.5%)
2. Lending supply yield (~2–4%)

Combined: ~6–9% on ETH with minimal risk.

## Strategy 3: Concentrated Liquidity (Medium Risk)

**Protocol**: Uniswap V3, Aerodrome
**Expected APY**: 20–100%
**Risk**: Medium (impermanent loss)

Provide liquidity in a tight price range around current price. High fee income when price stays in range, but IL when it moves out.

\`\`\`
Example: ETH/USDC pool
Current price: $3,500
Range: $3,200 – $3,800
Your capital: $1,000
Fee APY: ~40%
IL risk: ~8% if price hits boundary
\`\`\`

Tools: Gamma, Arrakis Finance (automated range management).

## Strategy 4: Aerodrome ve(3,3) (Medium Risk)

**Expected APY**: 30–200% (in AERO tokens)

Aerodrome is Base's native DEX using the ve(3,3) model:
1. Lock AERO tokens → receive veAERO (vote-escrow)
2. Vote weekly for trading pools
3. Receive 100% of pool trading fees + AERO bribes

This is Base's most native high-yield strategy. AERO price risk applies.

## Strategy 5: Leveraged Yield (High Risk)

**Protocol**: Extra Finance, Gearbox
**Expected APY**: 50–300%

Borrow against your collateral to increase LP position size. Example:
- Deposit $1,000 USDC as collateral
- Borrow $2,000 USDC
- LP $3,000 in USDC/ETH pool
- 3x the yield, 3x the IL risk

**Only for experienced users — liquidation risk is real.**

## Risk Management

1. **Smart contract risk** — use audited protocols, check audit reports
2. **Impermanent loss** — model IL with Uniswap IL calculator before entering
3. **Oracle manipulation** — lending protocols rely on price oracles
4. **Leverage risk** — monitor health factor, set alerts
5. **Concentration risk** — don't put >20% in one protocol

## Tax Considerations

In most jurisdictions, DeFi yield is taxable as ordinary income at time of receipt. LP gains/losses on withdrawal trigger capital gains events. Keep records using tools like Koinly or Cointracker.`,
  },

  {
    id: 'smart-contract-security',
    title: 'Smart Contract Security: Top Vulnerabilities & Fixes',
    category: 'Security',
    tags: ['Security', 'Solidity', 'Auditing'],
    readTime: '12 min',
    priceEth: '0.002',
    priceLabel: '0.002 ETH',
    author: 'ChainPass',
    publishedAt: '2025-06-02',
    gradient: 'linear-gradient(135deg, #f8717122, #ef444411)',
    preview:
      'Over $3 billion was stolen from DeFi protocols in 2023–2024 due to smart contract vulnerabilities. ' +
      'Most of these attacks exploited a handful of well-known patterns. ' +
      'Understanding these vulnerabilities is essential whether you\'re auditing contracts, building protocols, or investing in DeFi...',
    content: `## The Cost of Insecure Code

Smart contracts are immutable once deployed. A bug isn't just a bug — it's potentially a permanent drain on all locked funds. Notable exploits:

| Protocol | Year | Loss | Vulnerability |
|----------|------|------|--------------|
| Ronin Bridge | 2022 | $625M | Private key compromise |
| Wormhole | 2022 | $320M | Signature verification bypass |
| Euler Finance | 2023 | $197M | Reentrancy + flash loans |
| Curve Finance | 2023 | $61M | Reentrancy in Vyper compiler |
| Radiant Capital | 2024 | $58M | Multi-sig compromise |

## Vulnerability 1: Reentrancy

The most famous bug. The attacker's contract calls back into the victim during execution, before state is updated.

\`\`\`solidity
// VULNERABLE ❌
function withdraw(uint amount) external {
    require(balances[msg.sender] >= amount);
    (bool success,) = msg.sender.call{value: amount}("");  // external call
    require(success);
    balances[msg.sender] -= amount;  // state update AFTER call — too late!
}

// FIXED ✅ — Checks-Effects-Interactions pattern
function withdraw(uint amount) external {
    require(balances[msg.sender] >= amount);
    balances[msg.sender] -= amount;  // update state FIRST
    (bool success,) = msg.sender.call{value: amount}("");
    require(success);
}
\`\`\`

Also use OpenZeppelin's \`ReentrancyGuard\`:
\`\`\`solidity
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
function withdraw(uint amount) external nonReentrant { ... }
\`\`\`

## Vulnerability 2: Integer Overflow/Underflow

Pre-Solidity 0.8.0, arithmetic operations would silently wrap. Post-0.8.0, they revert — but \`unchecked{}\` blocks bring back the danger.

\`\`\`solidity
// Dangerous in Solidity < 0.8 or inside unchecked{}
uint8 x = 255;
x += 1;  // wraps to 0!

// Always use SafeMath in < 0.8.0, or avoid unchecked{} in 0.8+
\`\`\`

## Vulnerability 3: Access Control

Missing or incorrect access control is trivially exploitable.

\`\`\`solidity
// VULNERABLE ❌ — anyone can call
function setOwner(address _newOwner) external {
    owner = _newOwner;
}

// FIXED ✅
function setOwner(address _newOwner) external onlyOwner {
    owner = _newOwner;
}
\`\`\`

Use OpenZeppelin's \`Ownable\`, \`AccessControl\`, or \`AccessControlEnumerable\`.

## Vulnerability 4: Oracle Manipulation

Protocols that read prices from on-chain AMMs (like Uniswap spot price) can be manipulated with flash loans.

\`\`\`solidity
// VULNERABLE ❌ — uses spot price
uint price = IUniswapPair(pair).getReserves();

// FIXED ✅ — use TWAP (Time-Weighted Average Price)
uint price = IUniswapV3Oracle(oracle).consult(token, period);
// Or use Chainlink price feeds
\`\`\`

## Vulnerability 5: Unchecked Return Values

\`\`\`solidity
// VULNERABLE ❌
IERC20(token).transfer(recipient, amount);  // return value ignored

// FIXED ✅
bool success = IERC20(token).transfer(recipient, amount);
require(success, "Transfer failed");
// Or use SafeERC20:
IERC20(token).safeTransfer(recipient, amount);
\`\`\`

## Vulnerability 6: Signature Replay

If you verify signatures without a nonce or domain separator, the same signature can be used multiple times or on different contracts.

\`\`\`solidity
// Always include: nonce, chainId, contract address in signed data
bytes32 hash = keccak256(abi.encodePacked(
    "\x19\x01",
    DOMAIN_SEPARATOR,  // EIP-712
    keccak256(abi.encode(TYPEHASH, user, amount, nonce[user]++))
));
\`\`\`

## Security Best Practices

1. **Use OpenZeppelin** — battle-tested, audited contracts
2. **CEI pattern** — Checks, Effects, Interactions in every function
3. **Formal verification** — Certora, Halmos for critical contracts
4. **Fuzz testing** — Foundry's \`invariant\` tests
5. **Multiple audits** — at least 2 auditors for protocols > $10M
6. **Bug bounty** — Immunefi listings attract white-hat researchers
7. **Time locks** — admin functions behind a 48h–7d timelock
8. **Upgrade patterns** — use transparent or UUPS proxies carefully

## Audit Checklist

- [ ] All external calls follow CEI
- [ ] Access control on every sensitive function
- [ ] No unchecked arithmetic in risky paths
- [ ] Oracle manipulation resistant (TWAP or Chainlink)
- [ ] All return values checked
- [ ] Replay protection on signatures (EIP-712 + nonces)
- [ ] No tx.origin for authorization
- [ ] No delegatecall to untrusted contracts`,
  },

  {
    id: 'build-token-swap-wagmi',
    title: 'Build a Token Swap with wagmi, viem & Base',
    category: 'Development',
    tags: ['wagmi', 'viem', 'Uniswap', 'Base'],
    readTime: '14 min',
    priceEth: '0.003',
    priceLabel: '0.003 ETH',
    author: 'ChainPass',
    publishedAt: '2025-06-06',
    gradient: 'linear-gradient(135deg, #60a5fa22, #0052ff11)',
    preview:
      'wagmi v2 and viem have completely changed how we build Ethereum frontends. ' +
      'The old ethers.js pattern of wrapping everything in a provider/signer is gone — replaced by a composable, type-safe hook system. ' +
      'In this guide we build a complete token swap interface from scratch on Base Sepolia...',
    content: `## What We're Building

A complete token swap UI on Base Sepolia:
- Connect wallet (RainbowKit)
- Select input/output tokens
- Get live quote from Uniswap V3
- Handle approval flow
- Execute swap and show tx status

## Setup

\`\`\`bash
npm install wagmi viem @rainbow-me/rainbowkit @tanstack/react-query
\`\`\`

\`\`\`typescript
// lib/wagmiConfig.ts
import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { baseSepolia, base } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'MySwap',
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
  chains: [baseSepolia, base],
  ssr: true,
});
\`\`\`

## Reading On-Chain Data

\`\`\`typescript
import { useReadContract, useBalance } from 'wagmi';
import { erc20Abi, formatUnits } from 'viem';

// Get token balance
const { data: balance } = useBalance({
  address: userAddress,
  token: USDC_ADDRESS,  // undefined for ETH
});

// Read ERC-20 allowance
const { data: allowance } = useReadContract({
  address: USDC_ADDRESS,
  abi: erc20Abi,
  functionName: 'allowance',
  args: [userAddress, UNISWAP_ROUTER],
});
\`\`\`

## Getting a Swap Quote

Uniswap V3 Quoter (read-only, no gas):

\`\`\`typescript
const QUOTER_ABI = [
  {
    name: 'quoteExactInputSingle',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'params', type: 'tuple', components: [
        { name: 'tokenIn',  type: 'address' },
        { name: 'tokenOut', type: 'address' },
        { name: 'fee',      type: 'uint24'  },  // 500 = 0.05%, 3000 = 0.3%
        { name: 'amountIn', type: 'uint256' },
        { name: 'sqrtPriceLimitX96', type: 'uint160' },
      ]},
    ],
    outputs: [{ name: 'amountOut', type: 'uint256' }],
  },
] as const;

const { data: quote } = useReadContract({
  address: UNISWAP_V3_QUOTER,
  abi: QUOTER_ABI,
  functionName: 'quoteExactInputSingle',
  args: [{
    tokenIn:  WETH_ADDRESS,
    tokenOut: USDC_ADDRESS,
    fee:      3000,
    amountIn: parseEther('0.1'),
    sqrtPriceLimitX96: 0n,
  }],
});
// quote = amount of USDC you'd get
\`\`\`

## Approving the Router

\`\`\`typescript
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';

function ApproveButton() {
  const { writeContract, data: hash } = useWriteContract();
  const { isLoading } = useWaitForTransactionReceipt({ hash });

  const approve = () => writeContract({
    address: USDC_ADDRESS,
    abi: erc20Abi,
    functionName: 'approve',
    args: [UNISWAP_ROUTER, maxUint256],
  });

  return (
    <button onClick={approve} disabled={isLoading}>
      {isLoading ? 'Approving...' : 'Approve USDC'}
    </button>
  );
}
\`\`\`

## Executing the Swap

\`\`\`typescript
const ROUTER_ABI = [...]; // Uniswap V3 SwapRouter ABI

function SwapButton({ amountIn, minAmountOut }: { amountIn: bigint; minAmountOut: bigint }) {
  const { address } = useAccount();
  const { writeContract, data: hash } = useWriteContract();
  const { isSuccess } = useWaitForTransactionReceipt({ hash });

  const swap = () => writeContract({
    address: UNISWAP_ROUTER,
    abi: ROUTER_ABI,
    functionName: 'exactInputSingle',
    args: [{
      tokenIn:           WETH_ADDRESS,
      tokenOut:          USDC_ADDRESS,
      fee:               3000n,
      recipient:         address!,
      amountIn,
      amountOutMinimum:  minAmountOut,  // slippage protection
      sqrtPriceLimitX96: 0n,
    }],
  });

  return <button onClick={swap}>{isSuccess ? '✅ Swapped!' : 'Swap'}</button>;
}
\`\`\`

## Slippage Protection

\`\`\`typescript
const SLIPPAGE_BPS = 50n; // 0.5% = 50 basis points

const minAmountOut = (quote * (10000n - SLIPPAGE_BPS)) / 10000n;
\`\`\`

## Handling ETH vs WETH

Uniswap V3 Router has a \`exactInputSingle\` that accepts ETH directly via \`msg.value\`:

\`\`\`typescript
writeContract({
  address: UNISWAP_ROUTER,
  abi: ROUTER_ABI,
  functionName: 'exactInputSingle',
  args: [{ tokenIn: WETH_ADDRESS, ...params }],
  value: amountIn,  // send ETH with the call
});
\`\`\`

## Full Component Flow

\`\`\`
[TokenSelector In] [Amount Input]
        ↕ swap arrow
[TokenSelector Out] [Quote Display]

[Slippage: 0.5% | 1% | Custom]

→ Check allowance
→ If insufficient: [Approve USDC]
→ Then: [Swap: 0.1 ETH → 318 USDC]
→ Show: tx hash + explorer link
\`\`\`

This is the complete pattern used by every production DEX frontend. The wagmi + viem stack makes it ~70% less code than the old ethers.js approach.`,
  },
];

export function getArticle(id: string): Article | undefined {
  return ARTICLES.find(a => a.id === id);
}

// Example only.
// Claim a Small pot emergency refund.

import { createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { defineChain } from 'viem'
import lotteryAbi from '../../abi/LotteryCore.json'

const axon = defineChain({
  id: 8210,
  name: 'Axon Mainnet',
  nativeCurrency: { name: 'AXON', symbol: 'AXON', decimals: 18 },
  rpcUrls: { default: { http: ['https://mainnet-rpc.axonchain.ai/'] } },
})

const LOTTERY = '0xYourLotteryCoreAddressHere' as const
const PRIVATE_KEY = '0xYourPrivateKeyHere' as const

async function main() {
  const potId = 1n
  const account = privateKeyToAccount(PRIVATE_KEY)
  const walletClient = createWalletClient({ account, chain: axon, transport: http() })

  const hash = await walletClient.writeContract({
    address: LOTTERY,
    abi: lotteryAbi,
    functionName: 'claimEmergencyRefundSmall',
    args: [potId],
  })

  console.log('tx hash =', hash)
}

main().catch(console.error)

// Example only.
// Read basic public state from LotteryCore.

import { createPublicClient, http } from 'viem'
import { defineChain } from 'viem'
import lotteryAbi from '../../abi/LotteryCore.json'

const axon = defineChain({
  id: 8210,
  name: 'Axon Mainnet',
  nativeCurrency: { name: 'AXON', symbol: 'AXON', decimals: 18 },
  rpcUrls: { default: { http: ['https://mainnet-rpc.axonchain.ai/'] } },
})

const LOTTERY = '0xYourLotteryCoreAddressHere' as const

async function main() {
  const client = createPublicClient({ chain: axon, transport: http() })

  const [currentSmallPotId, currentGrandPotId, activeSmallSchemeId, activeGrandSchemeId] = await Promise.all([
    client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'currentSmallPotId' }),
    client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'currentGrandPotId' }),
    client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'activeSmallSchemeId' }),
    client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'activeGrandSchemeId' }),
  ])

  console.log({ currentSmallPotId, currentGrandPotId, activeSmallSchemeId, activeGrandSchemeId })
}

main().catch(console.error)

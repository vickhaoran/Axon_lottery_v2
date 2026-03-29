// Example only.
// Send enter(units) with the correct msg.value.

import { createPublicClient, createWalletClient, http, formatEther } from 'viem'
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
  const units = 2n
  const account = privateKeyToAccount(PRIVATE_KEY)
  const publicClient = createPublicClient({ chain: axon, transport: http() })
  const walletClient = createWalletClient({ account, chain: axon, transport: http() })

  const activeSmallSchemeId = await publicClient.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'activeSmallSchemeId' })
  const activeGrandSchemeId = await publicClient.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'activeGrandSchemeId' })
  const smallScheme = await publicClient.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'schemes', args: [activeSmallSchemeId] })
  const grandScheme = await publicClient.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'schemes', args: [activeGrandSchemeId] })

  const totalValue = units * (smallScheme[4] as bigint) + units * (grandScheme[4] as bigint)

  console.log('Submitting enter with total value AXON =', formatEther(totalValue))

  const hash = await walletClient.writeContract({
    address: LOTTERY,
    abi: lotteryAbi,
    functionName: 'enter',
    args: [units],
    value: totalValue,
  })

  console.log('tx hash =', hash)
}

main().catch(console.error)

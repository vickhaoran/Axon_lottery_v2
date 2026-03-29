// Example only.
// Calculate the correct msg.value for enter(units).

import { createPublicClient, http, formatEther } from 'viem'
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
  const units = 3n
  const client = createPublicClient({ chain: axon, transport: http() })

  const activeSmallSchemeId = await client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'activeSmallSchemeId' })
  const activeGrandSchemeId = await client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'activeGrandSchemeId' })

  const smallScheme = await client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'schemes', args: [activeSmallSchemeId] })
  const grandScheme = await client.readContract({ address: LOTTERY, abi: lotteryAbi, functionName: 'schemes', args: [activeGrandSchemeId] })

  const smallTicketPrice = smallScheme[4] as bigint
  const grandTicketPrice = grandScheme[4] as bigint
  const totalValue = units * smallTicketPrice + units * grandTicketPrice

  console.log('units =', units.toString())
  console.log('total value (wei) =', totalValue.toString())
  console.log('total value (AXON) =', formatEther(totalValue))
}

main().catch(console.error)

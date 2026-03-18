import { SendMoneyClient } from "@/components/send/send-money-client"
import { countryData } from "@/lib/send-data"
import { use } from "react"

export function generateStaticParams() {
  return Object.keys(countryData).map((country) => ({
    country: country,
  }))
}

export default function SendMoneyPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = use(params)
  return <SendMoneyClient country={country} />
}

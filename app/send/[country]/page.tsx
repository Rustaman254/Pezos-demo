import { SendMoneyClient } from "@/components/send/send-money-client"
import { countryData } from "@/lib/send-data"

export function generateStaticParams() {
  return Object.keys(countryData).map((country) => ({
    country: country,
  }))
}

export default function SendMoneyPage({ params }: { params: { country: string } }) {
  return <SendMoneyClient country={params.country} />
}

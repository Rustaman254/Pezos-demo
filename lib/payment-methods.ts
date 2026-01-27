// Payment Methods with logos and icons
export const paymentMethods = [
  {
    id: "mpesa",
    label: "M-Pesa",
    icon: "📱",
    logo: "mpesa",
    category: "Mobile Money",
    description: "Kenya's leading mobile money service",
  },
  {
    id: "airtel",
    label: "Airtel Money",
    icon: "💰",
    logo: "airtel",
    category: "Mobile Money",
    description: "Airtel's digital money transfer",
  },
  {
    id: "mtn",
    label: "MTN Mobile Money",
    icon: "💳",
    logo: "mtn",
    category: "Mobile Money",
    description: "MTN's mobile money platform",
  },
  {
    id: "equity",
    label: "Equity Bank",
    icon: "🏦",
    logo: "equity",
    category: "Bank Transfer",
    description: "Direct bank transfer",
  },
  {
    id: "kcb",
    label: "KCB Bank",
    icon: "🏦",
    logo: "kcb",
    category: "Bank Transfer",
    description: "Kenya Commercial Bank",
  },
  {
    id: "co-op",
    label: "Co-operative Bank",
    icon: "🏦",
    logo: "coop",
    category: "Bank Transfer",
    description: "Co-operative Bank transfer",
  },
  {
    id: "flutterwave",
    label: "Flutterwave",
    icon: "🌊",
    logo: "flutterwave",
    category: "Payment Gateway",
    description: "Multi-currency payment platform",
  },
  {
    id: "stripe",
    label: "Stripe",
    icon: "💳",
    logo: "stripe",
    category: "Payment Gateway",
    description: "Global payment processor",
  },
  {
    id: "paypal",
    label: "PayPal",
    icon: "🔵",
    logo: "paypal",
    category: "Digital Wallet",
    description: "PayPal digital wallet",
  },
  {
    id: "wise",
    label: "Wise",
    icon: "🔄",
    logo: "wise",
    category: "Money Transfer",
    description: "International money transfer",
  },
  {
    id: "remitly",
    label: "Remitly",
    icon: "✈️",
    logo: "remitly",
    category: "Money Transfer",
    description: "Global money transfer service",
  },
  {
    id: "western-union",
    label: "Western Union",
    icon: "🌍",
    logo: "westernunion",
    category: "Money Transfer",
    description: "Worldwide money transfer",
  },
  {
    id: "cash",
    label: "Cash Pickup",
    icon: "💵",
    logo: "cash",
    category: "Cash Services",
    description: "Pick up cash at designated locations",
  },
  {
    id: "bank-deposit",
    label: "Bank Deposit",
    icon: "🏧",
    logo: "bankdeposit",
    category: "Bank Services",
    description: "Direct bank account deposit",
  },
]

// Group payment methods by category
export const paymentMethodsByCategory = paymentMethods.reduce(
  (acc, method) => {
    if (!acc[method.category]) {
      acc[method.category] = []
    }
    acc[method.category].push(method)
    return acc
  },
  {} as Record<string, typeof paymentMethods>
)

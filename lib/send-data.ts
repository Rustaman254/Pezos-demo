export interface FAQItem {
    question: string
    answer: string
}

export interface Partner {
    name: string
    logo?: string
}

export interface CountryInfo {
    name: string
    code: string
    currency: string
    currencyCode: string
    rate: number
    flagEmoji: string
    partners: Partner[]
    deliveryTime: string
    receivingPlaces?: string
    faqs: FAQItem[]
}

export const countryData: Record<string, CountryInfo> = {
    mexico: {
        name: "Mexico",
        code: "mx",
        currency: "Mexican Peso",
        currencyCode: "MXN",
        rate: 20.54,
        flagEmoji: "🇲🇽",
        partners: [
            { name: "Coppel" },
            { name: "Elektra" },
            { name: "OXXO" },
            { name: "BBVA" },
            { name: "Banamex" },
            { name: "Banco Azteca" },
            { name: "Soriana" },
            { name: "Walmart" },
            { name: "Scotiabank" },
            { name: "Santander" },
            { name: "HSBC" },
            { name: "Banorte" },
        ],
        deliveryTime: "seconds",
        receivingPlaces: "50,000+",
        faqs: [
            {
                question: "How does Glaxier Money work with WhatsApp to Mexico?",
                answer: "Sending money to Mexico via WhatsApp with Glaxier Money is easy. Just start a chat, follow the instructions, and your money is sent instantly without needing a separate app."
            },
            {
                question: "Where can my beneficiary pick up cash in Mexico?",
                answer: "Recipients can pick up cash at over 50,000 locations including Coppel, Elektra, OXXO, and major banks."
            },
            {
                question: "What is the fee for sending money to Mexico?",
                answer: "Your first transaction with Glaxier Money is completely free! After that, we offer the most competitive rates in the market with zero hidden fees."
            }
        ]
    },
    colombia: {
        name: "Colombia",
        code: "co",
        currency: "Colombian Peso",
        currencyCode: "COP",
        rate: 4150.0,
        flagEmoji: "🇨🇴",
        partners: [
            { name: "Bancolombia" },
            { name: "Davivienda" },
            { name: "Nequi" },
            { name: "Daviplata" },
            { name: "Banco de Bogotá" },
            { name: "BBVA Colombia" },
            { name: "Scotiabank Colpatria" },
            { name: "Efecty" },
            { name: "Movii" },
            { name: "Banco Popular" },
            { name: "Banco de Occidente" },
            { name: "Bancoomeva" },
        ],
        deliveryTime: "seconds",
        receivingPlaces: "35,000+",
        faqs: [
            {
                question: "How does Glaxier Money work with WhatsApp to Colombia?",
                answer: "Sending money to Colombia via WhatsApp with Glaxier Money is simple. Start a chat, follow the steps, and your money arrives instantly to Nequi, Daviplata, Bancolombia, or any bank account."
            },
            {
                question: "Where can my beneficiary receive money in Colombia?",
                answer: "Recipients can receive money directly to their Nequi, Daviplata, or bank account. Cash pickup is available at over 35,000 Efecty locations nationwide."
            },
            {
                question: "What is the fee for sending money to Colombia?",
                answer: "Your first transaction with Glaxier Money is completely free! After that, we offer the most competitive rates in the market with zero hidden fees."
            },
            {
                question: "How long does a transfer to Colombia take?",
                answer: "Transfers to Nequi and Daviplata are instant. Bank transfers to Bancolombia and other banks typically arrive within seconds."
            }
        ]
    },
    kenya: {
        name: "Kenya",
        code: "ke",
        currency: "Kenyan Shilling",
        currencyCode: "KES",
        rate: 129.5,
        flagEmoji: "🇰🇪",
        partners: [
            { name: "M-Pesa" },
            { name: "Airtel Money" },
            { name: "Equity Bank" },
            { name: "KCB Bank" },
            { name: "Family Bank" },
            { name: "Co-operative Bank" },
            { name: "NCBA Bank" },
            { name: "Stanbic Bank" },
        ],
        deliveryTime: "seconds",
        receivingPlaces: "200,000+",
        faqs: [
            {
                question: "Can I send money directly to M-Pesa?",
                answer: "Yes, Glaxier Money allows you to send money directly to any registered M-Pesa or Airtel Money number in Kenya instantly."
            },
            {
                question: "How long does a bank transfer take to Kenya?",
                answer: "Most bank transfers to major Kenyan banks like Equity and KCB are completed in near real-time through Glaxier Money."
            }
        ]
    },
    uganda: {
        name: "Uganda",
        code: "ug",
        currency: "Ugandan Shilling",
        currencyCode: "UGX",
        rate: 3680.0,
        flagEmoji: "🇺🇬",
        partners: [
            { name: "MTN MoMo" },
            { name: "Airtel Money" },
            { name: "Centenary Bank" },
            { name: "Stanbic Bank" },
            { name: "Absa Bank" },
            { name: "Standard Chartered" },
        ],
        deliveryTime: "seconds",
        receivingPlaces: "100,000+",
        faqs: [
            {
                question: "How do I send money to MTN MoMo in Uganda?",
                answer: "Just start a chat on Glaxier Money WhatsApp, select Uganda, and enter the recipient's MTN phone number. The money arrives in seconds."
            }
        ]
    },
    tanzania: {
        name: "Tanzania",
        code: "tz",
        currency: "Tanzanian Shilling",
        currencyCode: "TZS",
        rate: 2580.0,
        flagEmoji: "🇹🇿",
        partners: [
            { name: "Vodacom M-Pesa" },
            { name: "Tigo Pesa" },
            { name: "Airtel Money" },
            { name: "CRDB Bank" },
            { name: "NMB Bank" },
            { name: "NBC Bank" },
        ],
        deliveryTime: "seconds",
        receivingPlaces: "80,000+",
        faqs: [
            {
                question: "Is cash pick up available in Tanzania?",
                answer: "Yes, you can send money for cash pick up at thousands of agent locations across Tanzania including Vodacom and Tigo agents."
            }
        ]
    },
    nigeria: {
        name: "Nigeria",
        code: "ng",
        currency: "Naira",
        currencyCode: "NGN",
        rate: 1550.0,
        flagEmoji: "🇳🇬",
        partners: [
            { name: "GTBank" },
            { name: "Zenith Bank" },
            { name: "Access Bank" },
            { name: "First Bank" },
            { name: "Paga" },
            { name: "OPay" },
            { name: "Palmpay" },
            { name: "Kuda Bank" },
        ],
        deliveryTime: "minutes",
        receivingPlaces: "40,000+",
        faqs: [
            {
                question: "How secure are transfers to Nigeria?",
                answer: "All transfers to Nigeria are processed through secure, bank-grade infrastructure and comply with Central Bank of Nigeria regulations."
            }
        ]
    },
    ghana: {
        name: "Ghana",
        code: "gh",
        currency: "Cedi",
        currencyCode: "GHS",
        rate: 14.5,
        flagEmoji: "🇬🇭",
        partners: [
            { name: "MTN Mobile Money" },
            { name: "Telecel Cash" },
            { name: "AirtelTigo Money" },
            { name: "GCB Bank" },
            { name: "Ecobank" },
            { name: "Fidelity Bank" },
        ],
        deliveryTime: "seconds",
        receivingPlaces: "120,000+",
        faqs: [
            {
                question: "Can I send money to Telecel (formerly Vodafone) in Ghana?",
                answer: "Yes, Glaxier Money supports instant transfers to Telecel Cash, MTN MoMo, and AirtelTigo Money accounts."
            }
        ]
    },
    rwanda: {
        name: "Rwanda",
        code: "rw",
        currency: "Rwandan Franc",
        currencyCode: "RWF",
        rate: 1280.0,
        flagEmoji: "🇷🇼",
        partners: [
            { name: "MTN MoMo" },
            { name: "Airtel Money" },
            { name: "BK (Bank of Kigali)" },
            { name: "I&M Bank" },
            { name: "Cogebanque" },
        ],
        deliveryTime: "seconds",
        receivingPlaces: "30,000+",
        faqs: [
            {
                question: "Is M-Pesa available in Rwanda?",
                answer: "In Rwanda, the primary mobile money services are MTN MoMo and Airtel Money, both of which are fully supported by Glaxier Money."
            }
        ]
    },
    ethiopia: {
        name: "Ethiopia",
        code: "et",
        currency: "Birr",
        currencyCode: "ETB",
        rate: 64.5,
        flagEmoji: "🇪🇹",
        partners: [
            { name: "Commercial Bank of Ethiopia" },
            { name: "Telebirr" },
            { name: "Dashen Bank" },
            { name: "Awash Bank" },
            { name: "Abyssinia Bank" },
            { name: "CBE Birr" },
        ],
        deliveryTime: "minutes",
        receivingPlaces: "20,000+",
        faqs: [
            {
                question: "How do I send money to Telebirr?",
                answer: "Select Ethiopia in the Glaxier Money chat, choose Telebirr as the payout method, and the funds will be transferred to your recipient's account within minutes."
            }
        ]
    }

}


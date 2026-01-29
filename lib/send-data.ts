export const countryData: Record<
    string,
    {
        name: string
        currency: string
        currencyCode: string
        rate: number
        flagEmoji: string
    }
> = {
    kenya: {
        name: "Kenya",
        currency: "Kenyan Shilling",
        currencyCode: "KES",
        rate: 129.5,
        flagEmoji: "🇰🇪",
    },
    uganda: {
        name: "Uganda",
        currency: "Ugandan Shilling",
        currencyCode: "UGX",
        rate: 3680.0,
        flagEmoji: "🇺🇬",
    },
    tanzania: {
        name: "Tanzania",
        currency: "Tanzanian Shilling",
        currencyCode: "TZS",
        rate: 2580.0,
        flagEmoji: "🇹🇿",
    },
}

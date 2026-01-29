import { create } from "zustand"
import { db } from "@/lib/firebase"
import { collection, getDocs, query, orderBy } from "firebase/firestore"

export interface Country {
  code: string
  name: string
  currency?: string
  exchangeRate?: number
}

export interface SendingCountry {
  code: string
  name: string
  dialCode: string
  placeholder: string
}

interface CountryStore {
  countryIndex: number
  setCountryIndex: (index: number) => void

  destCountries: Country[]
  sendingCountries: SendingCountry[]
  isLoading: boolean
  error: string | null

  fetchDestCountries: () => Promise<void>
  fetchSendingCountries: () => Promise<void>
}

// Fallback data in case Firestore is empty or fails (to prevent crash during migration)
const fallbackDestCountries: Country[] = [
  { code: "ke", name: "Kenya", currency: "KES", exchangeRate: 129.5 },
  { code: "ug", name: "Uganda", currency: "UGX", exchangeRate: 3750 },
  { code: "tz", name: "Tanzania", currency: "TZS", exchangeRate: 2500 },
  { code: "rw", name: "Rwanda", currency: "RWF", exchangeRate: 1300 },
  { code: "et", name: "Ethiopia", currency: "ETB", exchangeRate: 120 },
  { code: "ss", name: "South Sudan", currency: "SSP", exchangeRate: 1100 },
  { code: "ng", name: "Nigeria", currency: "NGN", exchangeRate: 1500 },
  { code: "gh", name: "Ghana", currency: "GHS", exchangeRate: 15 },
  { code: "cm", name: "Cameroon", currency: "XAF", exchangeRate: 600 },
  { code: "ci", name: "Ivory Coast", currency: "XOF", exchangeRate: 600 },
  { code: "sn", name: "Senegal", currency: "XOF", exchangeRate: 600 },
  { code: "ml", name: "Mali", currency: "XOF", exchangeRate: 600 },
  { code: "tg", name: "Togo", currency: "XOF", exchangeRate: 600 },
  { code: "bj", name: "Benin", currency: "XOF", exchangeRate: 600 },
  { code: "bf", name: "Burkina Faso", currency: "XOF", exchangeRate: 600 },
]

const fallbackSendingCountries: SendingCountry[] = [
  { code: "us", name: "United States", dialCode: "+1", placeholder: "201-555-0123" },
  { code: "gb", name: "United Kingdom", dialCode: "+44", placeholder: "7700 900077" },
]

export const useCountryStore = create<CountryStore>((set) => ({
  countryIndex: 0,
  setCountryIndex: (index: number) => set({ countryIndex: index }),

  destCountries: fallbackDestCountries,
  sendingCountries: fallbackSendingCountries,
  isLoading: false,
  error: null,

  fetchDestCountries: async () => {
    set({ isLoading: true, error: null })
    try {
      const q = query(collection(db, "countries"), orderBy("name"))
      const snapshot = await getDocs(q)
      if (!snapshot.empty) {
        const data = snapshot.docs.map(doc => ({ code: doc.id, ...doc.data() } as Country))
        set({ destCountries: data })
      } else {
        console.warn("No destination countries found in Firestore, using fallback.")
      }
    } catch (error: any) {
      console.error("Error fetching destination countries:", error)
      set({ error: error.message })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchSendingCountries: async () => {
    // Only set loading if not already loading (optional optimization)
    try {
      const q = query(collection(db, "sending_countries"), orderBy("name"))
      const snapshot = await getDocs(q)
      if (!snapshot.empty) {
        const data = snapshot.docs.map(doc => ({ code: doc.id, ...doc.data() } as SendingCountry))
        set({ sendingCountries: data })
      } else {
        console.warn("No sending countries found in Firestore, using fallback.")
      }
    } catch (error: any) {
      console.error("Error fetching sending countries:", error)
      // minimal error handling for now
    }
  }
}))

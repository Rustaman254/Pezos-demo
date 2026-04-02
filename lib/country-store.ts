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

  isInteracting: boolean
  setIsInteracting: (isInteracting: boolean) => void

  fetchDestCountries: () => Promise<void>
  fetchSendingCountries: () => Promise<void>
}

// Fallback data in case Firestore is empty or fails (to prevent crash during migration)
const fallbackDestCountries: Country[] = [
  { code: "mx", name: "Mexico", currency: "MXN", exchangeRate: 17.77 },
  { code: "ke", name: "Kenya", currency: "KES", exchangeRate: 129.5 },
  { code: "ph", name: "Philippines", currency: "PHP", exchangeRate: 56.2 },
  { code: "in", name: "India", currency: "INR", exchangeRate: 83.1 },
  { code: "br", name: "Brazil", currency: "BRL", exchangeRate: 4.9 },
  { code: "gb", name: "United Kingdom", currency: "GBP", exchangeRate: 0.79 },
  { code: "co", name: "Colombia", currency: "COP", exchangeRate: 3950 },
  { code: "ng", name: "Nigeria", currency: "NGN", exchangeRate: 1500 },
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
  isInteracting: false,
  setIsInteracting: (isInteracting: boolean) => set({ isInteracting: isInteracting }),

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

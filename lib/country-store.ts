import { create } from "zustand"

interface CountryStore {
  countryIndex: number
  setCountryIndex: (index: number) => void
}

export const useCountryStore = create<CountryStore>((set: any) => ({
  countryIndex: 0,
  setCountryIndex: (index: number) => set({ countryIndex: index }),
}))

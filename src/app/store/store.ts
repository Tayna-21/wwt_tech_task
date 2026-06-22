import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import { SearchRequestsOutputAction, SearchRequestsOutputState } from './types'

export const useSelectedFilters = create<
	SearchRequestsOutputState & SearchRequestsOutputAction
>()(
	persist(
		set => ({
			selectedFilters: [],

			selectFilters: data => {
				set({ selectedFilters: data })
			},

			resetFilters: () => {
				set({ selectedFilters: [] })
			}
		}),
		{
			name: 'selected-filters',
			storage: createJSONStorage(() => localStorage),
			partialize: state => ({
				selectedFilters: state.selectedFilters
			})
		}
	)
)

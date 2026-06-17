import { create } from 'zustand'

import { SearchRequestsOutputAction, SearchRequestsOutputState } from './types'

export const useSelectedFilters = create<
	SearchRequestsOutputState & SearchRequestsOutputAction
>((set, _get, store) => ({
	selectedFilters: [],

	selectFilters: data => {
		set(() => ({ selectedFilters: data }))
	},

	resetFilters: () => {
		set(store.getInitialState())
	}
}))

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

export interface SearchRequestsOutputState {
	selectedFilters: SearchRequestFilter
}

export interface SearchRequestsOutputAction {
	selectFilters: (data: SearchRequestFilter) => void
	resetFilters: () => void
}

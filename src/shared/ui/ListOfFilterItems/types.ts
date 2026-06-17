import { FilterChooseOption } from '@/shared/api/types/Filter'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

export interface ListOfFilterItemsProps {
	filterOptions: FilterChooseOption[]
	filterId: string
	selectedFilters: SearchRequestFilter
	onChangeChooseFilters: (optionId: string, filterId: string) => void
}

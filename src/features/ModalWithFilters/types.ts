import { FilterChoose } from '@/shared/api/types/Filter'

export interface FilterDataResponse {
	filterItems: FilterChoose[]
}

export interface ModalWithFiltersProps {
	closeModal: () => void
}

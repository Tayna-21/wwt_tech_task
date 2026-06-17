import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom'
import { useTranslation } from 'react-i18next'

import { useQuery } from '@tanstack/react-query'

import { useSelectedFilters } from '@/app/store'
import {
	FilterDataResponse,
	ModalWithFiltersProps
} from '@/features/ModalWithFilters/types'
import { FilterType } from '@/shared/api/types/Filter'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import { CloseButton } from '@/shared/ui/CloseButton'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'
import { ListOfFilterItems } from '@/shared/ui/ListOfFilterItems'
import { PrimaryButton } from '@/shared/ui/PrimaryButton'

export const ModalWithFilters: React.FC<ModalWithFiltersProps> = ({
	closeModal
}) => {
	// filterData.json is served from /public to simulate an API endpoint and fetched through TanstackQuery as required by the task
	const { data } = useQuery<FilterDataResponse>({
		queryKey: ['filter'],
		queryFn: async () => {
			const response = await fetch('/filterData.json')

			if (!response.ok) {
				throw new Error('Failed to fetch filter data')
			}

			return response.json()
		}
	})
	const saveFilters = useSelectedFilters(state => state.selectFilters)
	const resetFilters = useSelectedFilters(state => state.resetFilters)
	const initialFilters = useSelectedFilters(state => state.selectedFilters)
	const [selectedFilters, setSelectedFilters] =
		useState<SearchRequestFilter>(initialFilters)
	const [isCofirmationDialogOpen, setConfirmationDialogOpen] = useState(false)
	const { t } = useTranslation('filter')

	useEffect(() => {
		setSelectedFilters(initialFilters)
	}, [initialFilters])

	const chooseFilters = (optionId: string, filterId: string) => {
		setSelectedFilters(state => {
			const existing = state.find(filter => filter.id === filterId)

			if (!existing) {
				return [
					...state,
					{
						id: filterId,
						type: FilterType.OPTION,
						optionsIds: [optionId]
					}
				]
			}

			return state.flatMap(filter => {
				if (filter.id !== filterId) {
					return filter
				}

				const optionsIds = filter.optionsIds.includes(optionId)
					? filter.optionsIds.filter(id => id !== optionId)
					: [...filter.optionsIds, optionId]

				return optionsIds.length ? [{ ...filter, optionsIds }] : []
			})
		})
	}

	const openConfirmationDialog = () => {
		setConfirmationDialogOpen(true)
	}

	const closeConfirmationDialog = () => {
		setConfirmationDialogOpen(false)
	}

	const submitSelectedFilters = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		saveFilters(selectedFilters)
		closeModal()
		closeConfirmationDialog()
	}

	const resetNewFilters = () => {
		setSelectedFilters(initialFilters)
		setConfirmationDialogOpen(false)
	}

	const clearAllFilters = () => {
		resetFilters()
		setSelectedFilters([])
	}

	return ReactDOM.createPortal(
		<div className="modalBackground z-50">
			<div className="backgroundBlurred" />
			<div
				className="modalWrapper 
			                overflow-hidden
							max-h-[90vh]"
			>
				<div className="relative flex justify-center items-center w-full pb-20 pseudoAfter">
					<h3 className="heading sm:text-center leading-none">
						{t('modal.title')}
					</h3>
					<CloseButton onClickCloseItem={closeModal} />
				</div>
				<form
					id="filters-form"
					onSubmit={event => submitSelectedFilters(event)}
					className="flex flex-col flex-1 overflow-hidden"
				>
					<ul className="flex-1 py-30 overflow-y-auto">
						{data?.filterItems?.map((filterItem, index) => (
							<li
								key={index}
								className="w-full flex flex-col gap-6 py-20 relative pseudoAfter last:after:hidden"
							>
								<h5 className="text-xl md:text-2xl font-inter font-medium text-dark-gray">
									{filterItem.name}
								</h5>
								<ListOfFilterItems
									filterOptions={filterItem.options}
									filterId={filterItem.id}
									selectedFilters={selectedFilters}
									onChangeChooseFilters={chooseFilters}
								/>
							</li>
						))}
					</ul>
					<div className="relative pt-20 pseudoAfter after:top-0">
						<div className="relative flex flex-col-reverse gap-6 sm:flex justify-center items-center w-full">
							<PrimaryButton
								type={'button'}
								value={t('modal.buttons.apply')}
								onClick={openConfirmationDialog}
							/>
							<button
								type="reset"
								onClick={clearAllFilters}
								className="sm:absolute sm:right-0 sm:bottom-1/2 sm:translate-y-1/2 text-base text-inter text-medium text-custom-green hoverBehavior hover:underline"
							>
								{t('modal.buttons.clear')}
							</button>
						</div>
					</div>
					{isCofirmationDialogOpen && (
						<ConfirmationDialog
							onClickCloseModal={closeConfirmationDialog}
							resetNewFilters={resetNewFilters}
						/>
					)}
				</form>
			</div>
		</div>,
		document.body
	)
}

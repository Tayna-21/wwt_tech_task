import React from 'react'

import { ListOfFilterItemsProps } from './types'

export const ListOfFilterItems: React.FC<ListOfFilterItemsProps> = ({
	filterOptions,
	filterId,
	selectedFilters,
	onChangeChooseFilters
}) => {
	const selectedFilter = selectedFilters.find(filter => filter.id === filterId)

	return (
		<ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6">
			{filterOptions &&
				filterOptions.map(option => (
					<li
						key={option.id}
						className="flex items-center gap-2 py-2"
					>
						<input
							type="checkbox"
							id={option.id}
							name={option.name}
							checked={
								selectedFilter?.optionsIds.includes(option.id) ? true : false
							}
							onChange={() => onChangeChooseFilters(option.id, filterId)}
							className="appearance-none w-5 h-5 border-2 border-custom-dark-gray rounded-xs cursor-pointer checked:bg-custom-orange"
						/>
						<label
							htmlFor={option.name}
							className="font-inter text-base text-custom-dark-gray"
						>
							{option.name}
						</label>
					</li>
				))}
		</ul>
	)
}

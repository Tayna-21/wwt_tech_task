import React from 'react'

import { PrimaryButtonProps } from './types'

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
	type,
	form,
	value,
	onClick
}) => {
	const buttonClass =
		'flex justify-center items-center min-w-[140px] sm:min-w-[180px] h-[64px] bg-custom-orange text-white text-base text-semibold text-inter text-nowrap rounded-2xl border-2 border-transparent hoverBehavior transition-colors hover:bg-white hover:text-custom-orange hover:border-2 hover:border-custom-orange'

	return (
		<button
			type={type}
			onClick={onClick}
			form={form}
			className={buttonClass}
		>
			{value}
		</button>
	)
}

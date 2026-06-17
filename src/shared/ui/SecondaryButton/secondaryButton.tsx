import React from 'react'

import { SecondaryButtonProps } from './types'

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
	value,
	onClick
}) => {
	const buttonClass =
		'flex justify-center items-center min-w-[140px] sm:min-w-[180px] h-[64px] bg-white text-[#474747] text-base text-semibold text=[Inter] text-nowrap border-2 border-[#b4b4b4] rounded-2xl cursor-pointer  transition-colors duration-200 ease-in-out hover:bg-white hover:text-[#ff5f00] hover:border-2 hover:border-[#ff5f00]'

	return (
		<button
			type="button"
			onClick={onClick}
			className={buttonClass}
		>
			{value}
		</button>
	)
}

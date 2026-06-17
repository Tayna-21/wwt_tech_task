import React from 'react'

import { CloseButtonProps } from './types'

export const CloseButton: React.FC<CloseButtonProps> = ({
	onClickCloseItem
}) => {
	return (
		<button
			className="sm:absolute sm:right-0 sm:bottom-1/2 sm:translate-y-1/2 p-[5px] cursor-pointer"
			type="button"
			onClick={onClickCloseItem}
		>
			<svg
				width="20"
				height="20"
			>
				<use
					href="sprite.svg#closeIcon"
					className="fill-custom-dark-gray hoverBehavior hover:fill-black"
				/>
			</svg>
		</button>
	)
}

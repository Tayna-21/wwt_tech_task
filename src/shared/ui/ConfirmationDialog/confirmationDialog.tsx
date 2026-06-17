import React from 'react'
import ReactDOM from 'react-dom'
import { useTranslation } from 'react-i18next'

import { CloseButton } from '../CloseButton'
import { PrimaryButton } from '../PrimaryButton'
import { SecondaryButton } from '../SecondaryButton'
import { ConfirmationDialogProps } from './types'

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
	onClickCloseModal,
	resetNewFilters
}) => {
	const { t } = useTranslation('filter')

	return ReactDOM.createPortal(
		<div className="modalBackground z-150">
			<div className="backgroundBlurred" />
			<div className="modalWrapper items-center gap-30">
				<div className="relative flex flex-col-reverse sm:flex-row gap-6 w-full justify-center items-center">
					<h3 className="heading text-center">
						{t('confirmationDialog.title')}
					</h3>
					<CloseButton onClickCloseItem={onClickCloseModal} />
				</div>
				<div className="flex flex-col sm:flex-row gap-8">
					<SecondaryButton
						value={t('confirmationDialog.buttons.cancel')}
						onClick={resetNewFilters}
					/>
					<PrimaryButton
						type={'submit'}
						value={t('confirmationDialog.buttons.applyAll')}
						form={'filters-form'}
					/>
				</div>
			</div>
		</div>,
		document.body
	)
}

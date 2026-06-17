import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useSelectedFilters } from '@/app/store'
import { ModalWithFilters } from '@/features/ModalWithFilters'
import { PrimaryButton } from '@/shared/ui/PrimaryButton'

export const App = () => {
	const savedFilters = useSelectedFilters(state => state.selectedFilters)
	const [isModalOpen, setModalOpen] = useState(false)
	const { t } = useTranslation('filter')

	const openModal = () => {
		setModalOpen(true)
	}

	const closeModal = () => {
		setModalOpen(false)
	}

	return (
		<>
			<section className="flex flex-col gap-6 items-start w-full h-dvh p-30 bg-slate-400">
				<PrimaryButton
					type={'button'}
					value={t('modal.title')}
					onClick={openModal}
				/>
				{isModalOpen && <ModalWithFilters closeModal={closeModal} />}
				<div>{savedFilters.length > 0 && JSON.stringify(savedFilters)}</div>
			</section>
		</>
	)
}

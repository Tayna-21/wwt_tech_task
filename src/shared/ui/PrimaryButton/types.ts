export interface PrimaryButtonProps {
	type: 'button' | 'submit'
	value: string
	form?: string
	onClick?: () => void
}

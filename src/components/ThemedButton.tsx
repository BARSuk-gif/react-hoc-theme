import type { ThemeType } from '../types';
import { forwardRef } from 'react';

export interface ThemedButtonProps {
  theme: ThemeType;
}

const ThemedButton = forwardRef<HTMLButtonElement, ThemedButtonProps>(
	({ theme }, ref) => {
		return (
			<button ref={ref} type="button" className={`${theme} btn`}>
				Кнопка с темой
			</button>
		);
	}
)

export default ThemedButton
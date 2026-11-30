import type { ThemedButtonProps } from '../components/ThemedButton';
import {
  forwardRef,
  type ComponentType,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';

type Props = ThemedButtonProps

export default function withTheme(
  Component: ComponentType<Props>
): ForwardRefExoticComponent<Props & RefAttributes<HTMLButtonElement>> {
  const displayName = Component.displayName || Component.name || 'Component';

  const WrappedComponent = forwardRef<HTMLButtonElement, Props>((props, ref) => {
		const Comp = Component as ComponentType<Props & RefAttributes<HTMLButtonElement>>;
    return <Comp {...props} ref={ref} />;
  });

  WrappedComponent.displayName = `withTheme(${displayName})`;

  return WrappedComponent;
}
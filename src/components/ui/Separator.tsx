import * as RadixSeparator from '@radix-ui/react-separator'
import { cn } from '../../lib/cn'

/** Hairline divider. Vertical in toolbars and header clusters. */
export function Separator({ orientation = 'horizontal', className }: { orientation?: 'horizontal' | 'vertical'; className?: string }) {
  return <RadixSeparator.Root decorative orientation={orientation} className={cn('bg-line', orientation === 'horizontal' ? 'h-px w-full' : 'mx-1 hidden h-6 w-px sm:block', className)} />
}

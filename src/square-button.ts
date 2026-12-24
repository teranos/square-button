import { pressFrom, type SquareHandle } from '@teranos/elements';
import { providerMark } from './marks';

export { providerMark };

/** Who a square button is the way in of: `id` picks the logo, `label` is what it is called. */
export interface Provider {
    id: string;
    label: string;
}

/**
 * The square button of one provider, wearing that provider's own logo.
 * 「[Opus 5.6] It is a press of @teranos/elements: what `does` throws is said beside it, `hold` says why it waits, `pick` keeps its colours.」
 */
export function squareButton(provider: Provider, does: () => void | Promise<void>): SquareHandle {
    return pressFrom({
        id: `square-button-${provider.id}`,
        title: provider.label,
        square: true,
        // A provider nobody has drawn a mark for still has to be
        // pressable, so it falls back to wearing its name.
        mark: providerMark(provider.id) ?? provider.label,
        does,
    });
}

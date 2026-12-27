import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Visual height of the tab labels + icons row (excluding system inset). */
export const TAB_BAR_BASE_HEIGHT = 56;

export function useScreenChrome() {
  const insets = useSafeAreaInsets();

  const tabBarPaddingBottom = Math.max(insets.bottom, 10);
  const tabBarHeight = TAB_BAR_BASE_HEIGHT + tabBarPaddingBottom;

  /** Space below scroll content: tab bar + FAB clearance (tab screens). */
  const tabScrollBottomPadding = tabBarHeight + 80;

  /** FAB sits above the tab bar inside the tab content area. */
  const fabBottom = 16;

  return {
    insets,
    tabBarHeight,
    tabBarPaddingBottom,
    tabScrollBottomPadding,
    fabBottom,
  };
}
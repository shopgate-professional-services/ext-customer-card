import { useCallback } from 'react';
import { useAppSelector } from '@shopgate/engage/core/hooks';
import { getCurrentPathname } from '@shopgate/engage/core/selectors';
import { registerNavigationAction } from '@shopgate/engage/navigation';
import { useOpenCustomerCard } from './hooks/useOpenCustomerCard';
import { CUSTOMER_CARD, CUSTOMER_CARD_ACTION, CUSTOMER_CARD_ICON } from './constants';
import { textMenuEntry } from './texts';

/**
 * Resolves the customer card action: opens the card and is active on its page. On the card page
 * itself a tap does nothing, so a header button doesn't open the card again on top of itself.
 * @returns {Object} The resolved action.
 */
const useCustomerCardAction = () => {
  const openCustomerCard = useOpenCustomerCard();
  const isActive = useAppSelector(state => getCurrentPathname(state) === CUSTOMER_CARD);
  const onClick = useCallback(() => {
    if (!isActive) {
      openCustomerCard();
    }
  }, [isActive, openCustomerCard]);

  return {
    available: true,
    icon: CUSTOMER_CARD_ICON,
    label: textMenuEntry,
    onClick,
    isActive,
  };
};

const ADMIN_LABEL = {
  'en-us': 'Customer card',
  'de-de': 'Kundenkarte',
};

/**
 * Registers the customer card action, which merchants can add to the tab bar and to the header
 * buttons. The header button shows only the icon and is named by `textMenuEntry`.
 */
export const registerNavigationActions = () => {
  registerNavigationAction(CUSTOMER_CARD_ACTION, useCustomerCardAction, {
    tabBar: {
      label: textMenuEntry,
      icon: CUSTOMER_CARD_ICON,
      adminLabel: ADMIN_LABEL,
    },
    appBar: {
      icon: CUSTOMER_CARD_ICON,
      adminLabel: ADMIN_LABEL,
    },
  });
};

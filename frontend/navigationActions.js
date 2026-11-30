import { useAppSelector } from '@shopgate/engage/core/hooks';
import { getCurrentPathname } from '@shopgate/engage/core/selectors';
import { registerNavigationAction } from '@shopgate/engage/navigation';
import { useOpenCustomerCard } from './hooks/useOpenCustomerCard';
import {
  CUSTOMER_CARD,
  CUSTOMER_CARD_ACTION,
  CUSTOMER_CARD_HEADER_ACTION,
  CUSTOMER_CARD_ICON,
} from './constants';
import { textMenuEntry } from './texts';

/**
 * Resolves the customer card action of the tab: opens the card and is active on its page.
 * @returns {Object} The resolved action.
 */
const useCustomerCardAction = () => ({
  available: true,
  icon: CUSTOMER_CARD_ICON,
  label: textMenuEntry,
  onClick: useOpenCustomerCard(),
  isActive: useAppSelector(state => getCurrentPathname(state) === CUSTOMER_CARD),
});

/**
 * Resolves the customer card action of the header buttons. It is unavailable on the card page
 * itself, so the button hides there instead of opening the card on top of itself.
 * @returns {Object} The resolved action.
 */
const useCustomerCardHeaderAction = () => {
  const action = useCustomerCardAction();

  return {
    ...action,
    available: !action.isActive,
  };
};

const ADMIN_LABEL = {
  'en-us': 'Customer card',
  'de-de': 'Kundenkarte',
};

/**
 * Registers the customer card actions: one that merchants can add to the tab bar, and one for the
 * header buttons, which shows only the icon and is named by `textMenuEntry`. They are separate
 * because the header button hides on the card page while the tab stays.
 */
export const registerNavigationActions = () => {
  registerNavigationAction(CUSTOMER_CARD_ACTION, useCustomerCardAction, {
    tabBar: {
      label: textMenuEntry,
      icon: CUSTOMER_CARD_ICON,
      adminLabel: ADMIN_LABEL,
    },
  });
  registerNavigationAction(CUSTOMER_CARD_HEADER_ACTION, useCustomerCardHeaderAction, {
    appBar: {
      icon: CUSTOMER_CARD_ICON,
      adminLabel: ADMIN_LABEL,
    },
  });
};

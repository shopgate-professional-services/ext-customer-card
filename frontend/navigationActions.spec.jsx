import { render } from '@testing-library/react';
import { getCurrentPathname } from '@shopgate/engage/core/selectors';
import { registerNavigationAction } from '@shopgate/engage/navigation';
import {
  CUSTOMER_CARD,
  CUSTOMER_CARD_ACTION,
  CUSTOMER_CARD_HEADER_ACTION,
  CUSTOMER_CARD_ICON,
} from './constants';
import { icons } from './icons';
import { registerNavigationActions } from './navigationActions';

const mockPush = jest.fn();

jest.mock('./config.json', () => ({ textMenuEntry: 'Meine Karte' }), { virtual: true });
jest.mock('@shopgate/engage/navigation', () => ({ registerNavigationAction: jest.fn() }));
jest.mock('@shopgate/engage/core/selectors', () => ({ getCurrentPathname: jest.fn() }));
jest.mock('@shopgate/engage/core/hooks', () => ({
  useAppSelector: selector => selector({}),
  useNavigation: () => ({ push: mockPush }),
}));

/**
 * Renders the hook of a registered action and returns what it resolved.
 * @param {string} pathname The path of the current route.
 * @param {string} action The name the action is registered under.
 * @returns {Object} The resolved action.
 */
const resolve = (pathname = '/', action = CUSTOMER_CARD_ACTION) => {
  getCurrentPathname.mockReturnValue(pathname);
  const [, useAction] = registerNavigationAction.mock.calls.find(([name]) => name === action);
  let result;

  /**
   * Calls the hook of the action.
   * @returns {null}
   */
  const Consumer = () => {
    result = useAction({
      action,
      icon: '',
      link: '',
    });
    return null;
  };

  render(<Consumer />);

  return result;
};

describe('navigation actions', () => {
  beforeAll(() => {
    registerNavigationActions();
  });

  it('registers a tab bar action and a header action with the same icon and admin labels', () => {
    const adminLabel = {
      'en-us': 'Customer card',
      'de-de': 'Kundenkarte',
    };

    expect(registerNavigationAction).toHaveBeenCalledTimes(2);
    expect(registerNavigationAction).toHaveBeenCalledWith(
      '@shopgate-project/customer-card/card',
      expect.any(Function),
      {
        tabBar: {
          label: 'Meine Karte',
          icon: CUSTOMER_CARD_ICON,
          adminLabel,
        },
      }
    );
    expect(registerNavigationAction).toHaveBeenCalledWith(
      '@shopgate-project/customer-card/card-header',
      expect.any(Function),
      {
        appBar: {
          icon: CUSTOMER_CARD_ICON,
          adminLabel,
        },
      }
    );
  });

  it('uses the registered customer card icon', () => {
    const [[, , meta]] = registerNavigationAction.mock.calls;

    expect(icons[meta.tabBar.icon]).toMatch(/^<svg /);
  });

  it('resolves an available action with the merchant text and the tab icon', () => {
    expect(resolve()).toMatchObject({
      available: true,
      icon: CUSTOMER_CARD_ICON,
      label: 'Meine Karte',
    });
  });

  it('opens the customer card', () => {
    resolve().onClick();

    expect(mockPush).toHaveBeenCalledWith({ pathname: CUSTOMER_CARD });
  });

  it('is active only on the customer card page', () => {
    expect(resolve(CUSTOMER_CARD).isActive).toBe(true);
    expect(resolve('/cart').isActive).toBe(false);
  });

  it('keeps the tab available on the customer card page', () => {
    expect(resolve(CUSTOMER_CARD).available).toBe(true);
  });

  it('hides the header button only on the customer card page', () => {
    expect(resolve(CUSTOMER_CARD, CUSTOMER_CARD_HEADER_ACTION).available).toBe(false);
    expect(resolve('/cart', CUSTOMER_CARD_HEADER_ACTION)).toMatchObject({
      available: true,
      icon: CUSTOMER_CARD_ICON,
      label: 'Meine Karte',
    });
  });

  it('opens the customer card from the header button', () => {
    mockPush.mockClear();
    resolve('/cart', CUSTOMER_CARD_HEADER_ACTION).onClick();

    expect(mockPush).toHaveBeenCalledWith({ pathname: CUSTOMER_CARD });
  });
});

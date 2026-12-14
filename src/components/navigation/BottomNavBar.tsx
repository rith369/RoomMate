import { NavLink } from 'react-router-dom';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';
import { NavSectionIcon } from './NavSectionIcon';

export function BottomNavBar() {
  const { currentUser } = useAuth();

  return (
    <nav
      aria-label="Bottom primary"
      className="fixed inset-x-0 bottom-0 z-[1050] lg:hidden bg-[#FFFFFF]/95 backdrop-blur-md border-t-2 border-[#242424] shadow-[0_-4px_16px_rgba(32,32,32,0.06)] pb-[max(0.5rem,env(safe-area-inset-bottom,0px))] pl-[max(0.375rem,env(safe-area-inset-left,0px))] pr-[max(0.375rem,env(safe-area-inset-right,0px))]"
    >
      <ul
        role="list"
        className="max-w-lg mx-auto grid grid-cols-5 items-end gap-0.5 pt-1.5"
      >
        {MAIN_NAV_ITEMS.map((item) => {
          const isCenter = item.id === 'find-roommates';
          const badgeCount =
            item.id === 'my-bookings' ? currentUser.bookings.length : 0;

          if (isCenter) {
            return (
              <li key={item.id} className="flex justify-center">
                <NavLink
                  to={item.path}
                  className="relative -mt-7 flex flex-col items-center justify-end py-1 px-0.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] rounded-2xl"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`h-13 w-13 sm:h-14 sm:w-14 rounded-2xl border-2 border-[#242424] ring-4 ring-[#FFFFFF] flex items-center justify-center transition-all duration-150 ${
                          isActive
                            ? 'bg-[#B9E769] text-[#202020] shadow-[3px_3px_0px_#242424] -translate-y-1'
                            : 'bg-[#FFD166] text-[#202020] shadow-[3px_3px_0px_#242424] group-hover:-translate-y-1 group-hover:bg-[#B9E769] group-hover:shadow-[4px_4px_0px_#242424] active:translate-y-0 active:shadow-[1px_1px_0px_#242424]'
                        }`}
                      >
                        <NavSectionIcon
                          name={item.iconName}
                          className="h-5 w-5 sm:h-6 sm:w-6"
                        />
                      </span>
                      <span className="mt-1 text-[10px] sm:text-xs font-bold text-[#202020] leading-tight text-center">
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          }

          return (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className="min-h-[52px] py-1 px-0.5 flex flex-col items-center justify-center gap-1 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`relative inline-flex items-center justify-center px-2.5 py-1 rounded-xl transition-all duration-150 ${
                        isActive
                          ? 'bg-[#B9E769] text-[#202020] border-[1.5px] border-[#242424] shadow-[1.5px_1.5px_0px_#242424] -translate-y-0.5'
                          : 'text-[#737373] border-[1.5px] border-transparent hover:text-[#202020] hover:bg-[#F8F7F2]'
                      }`}
                    >
                      <NavSectionIcon
                        name={item.iconName}
                        className="h-4 w-4 sm:h-5 sm:w-5"
                      />
                      {badgeCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 text-[10px] font-bold leading-none rounded-full bg-[#FFD166] text-[#202020] border border-[#242424]">
                          {badgeCount}
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-[10px] sm:text-xs leading-tight text-center ${
                        isActive
                          ? 'font-bold text-[#202020]'
                          : 'font-medium text-[#737373]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

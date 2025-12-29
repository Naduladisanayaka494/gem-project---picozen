import TicketSignInModal from '@/components/modals/TicketSignInModal';
import MainNavFragment from '@/components/fragments/main-nav-fragment';
import SearchFilterDrawer from '@/components/drawers/search-filter-drawer';
import NewPostDrawer from '@/components/drawers/new-post-drawer';

export default function TabLayout() {
    return (
        <>
            <MainNavFragment />
            {/* ---- Modals and Drawers */}
            <>
                <TicketSignInModal />
                <SearchFilterDrawer />
                <NewPostDrawer />
            </>
        </>
    );
}

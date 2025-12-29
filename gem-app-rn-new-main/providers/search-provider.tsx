import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
    useEffect
} from 'react';
import { usePathname, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { typesenseInstantSearchAdapter } from '@/typesense';
import { InstantSearch, useSearchBox } from 'react-instantsearch-core';
import { useClearRefinements } from 'react-instantsearch';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TypesenseCollectionTypes } from '@/types/typesense-collections';

type SearchCategory = 'gem' | 'jewellery';
type BarMode = 'empty' | 'typing' | 'results';

export type SearchBarContextType = {
    // ---- Bar Mode -----
    barMode: BarMode;
    // ---- Search Category -----
    searchCategory: SearchCategory;
    setSearchCategory: (mode: SearchCategory) => void;
    // ---- Go to Typing Window -----
    goToTypingWindow: () => void;
    // ---- Query -----
    tempQuery: string;
    setTempQuery: (tempQuery: string) => void;
    query: string;
    // ---- Perform Search -----
    performSearch: () => void;
    // ---- Filter Drawer -----
    isFilterDrawerOpen: boolean;
    setIsFilterDrawerOpen: (isOpen: boolean) => void;
    // ---- Recent Searches -----
    recentSearches: string[];
};

export const SearchBarContext = createContext<SearchBarContextType>({
    // ---- Bar Mode -----
    barMode: 'empty',
    // ---- Search Category -----
    searchCategory: 'gem',
    setSearchCategory: () => {},
    // ---- Go to Typing Window -----
    goToTypingWindow: () => {},
    // ---- Query -----
    tempQuery: '',
    setTempQuery: () => {},
    query: '',
    // ---- Perform Search -----
    performSearch: () => {},
    // ---- Filter Drawer -----
    isFilterDrawerOpen: false,
    setIsFilterDrawerOpen: (isOpen: boolean) => {},
    // ---- Recent Searches -----
    recentSearches: []
});

function TypesenseBridge(props: { children: ReactNode }) {
    const { query } = useContext(SearchBarContext);
    const { refine } = useSearchBox();

    useEffect(() => {
        refine(query);
    }, [query, refine]);

    const { refine: clearRefinements } = useClearRefinements();

    useEffect(() => {
        // clearRefinements();
    }, [query]);

    return <>{props.children}</>;
}

function useRecentSearches() {
    const RECENT_SEARCH_KEY = 'recent-search';
    const [recentSearches, setRecentSearches] = useState<string[]>([]);

    const addRecentSearch = useCallback(
        async (query: string) => {
            const newSearches = [query, ...recentSearches].slice(0, 5);
            setRecentSearches(newSearches);
            await AsyncStorage.setItem(
                RECENT_SEARCH_KEY,
                JSON.stringify(newSearches)
            );
        },
        [recentSearches, setRecentSearches]
    );

    useEffect(() => {
        AsyncStorage.getItem(RECENT_SEARCH_KEY)
            .then((data) => {
                if (data) {
                    try {
                        const dd = JSON.parse(data);
                        setRecentSearches(dd);
                    } catch (e) {
                        console.error(e);
                    }
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, []);

    return { recentSearches, addRecentSearch };
}

function useSearchBarSettings(
    addRecentSearch: (query: string) => Promise<void>
) {
    // Region ------------- States --------------
    const [barMode, setBarMode] = useState<BarMode>('empty');

    const [searchCategory, setSearchCategory] = useState<SearchCategory>('gem');
    const [tempQuery, setTempQuery] = useState('');
    const [query, setQuery] = useState('');

    // Region ------------- Hooks --------------
    const router = useRouter();
    const pathName = usePathname();

    //Region ------------- Callbacks --------------

    // this is used to adjust routing according to the current barMode
    const routeAdjustment = useCallback(() => {
        console.log('barMode Adj', barMode);
        if (barMode === 'results' && pathName !== '/search/results') {
            router.navigate('/search/results');
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        } else if (barMode === 'typing' && pathName !== '/search/typing') {
            if (pathName.startsWith('/search')) {
                router.replace('/search');
            } else {
                router.navigate('/search');
            }
        } else {
            // do nothing
        }
    }, [barMode, pathName, router]);

    // This is used to adjust barMode according to the current pathName
    const barModeAdjustment = useCallback(() => {
        if (pathName === '/search/results') {
            setBarMode('results');
        } else if (pathName === '/search') {
            setBarMode('typing');
        } else {
            setBarMode('empty');
        }
    }, [pathName, setBarMode]);

    const onSearchCategoryUpdate = useCallback(
        (searchMode: SearchCategory) => {
            setBarMode('results');
            setSearchCategory(searchMode);
            setTempQuery('');
        },
        [setSearchCategory]
    );

    const goToTypingWindow = useCallback(() => {
        setBarMode('typing');
    }, [setBarMode]);

    const performSearch = useCallback(() => {
        setQuery(tempQuery);
        setBarMode('results');
        addRecentSearch(tempQuery);
    }, [tempQuery, setQuery]);

    //Region ------------- Effects --------------
    useEffect(() => {
        console.log('pathName', pathName);
        barModeAdjustment();
    }, [pathName]);

    useEffect(() => {
        console.log('barMode', barMode);
        routeAdjustment();
    }, [barMode]);

    return {
        barMode,
        searchCategory,
        setSearchCategory: onSearchCategoryUpdate,
        query,
        tempQuery,
        setTempQuery,
        goToTypingWindow,
        performSearch
    };
}

function useFilterDrawer() {
    const [filtersOpen, setFiltersOpen] = useState(false);

    return {
        filtersOpen,
        setFiltersOpen
    };
}
export default function SearchProvider(props: { children: ReactNode }) {
    // Region ------------- States -------------

    // Region ------------- Hooks --------------

    const { recentSearches, addRecentSearch } = useRecentSearches();
    const {
        barMode,
        searchCategory,
        setSearchCategory,
        query,
        tempQuery,
        setTempQuery,
        goToTypingWindow,
        performSearch
    } = useSearchBarSettings(addRecentSearch);
    const { filtersOpen, setFiltersOpen } = useFilterDrawer();

    return (
        <SearchBarContext.Provider
            value={{
                barMode,
                searchCategory,
                setSearchCategory,
                goToTypingWindow,
                query,
                tempQuery,
                setTempQuery,
                performSearch,
                isFilterDrawerOpen: filtersOpen,
                setIsFilterDrawerOpen: setFiltersOpen,
                recentSearches
            }}
        >
            <InstantSearch
                searchClient={typesenseInstantSearchAdapter.searchClient}
                indexName={
                    searchCategory === 'gem'
                        ? TypesenseCollectionTypes.GEM_ADVERTS
                        : TypesenseCollectionTypes.JEWELLERY_ADVERTS
                }
            >
                <TypesenseBridge>{props.children}</TypesenseBridge>
            </InstantSearch>
        </SearchBarContext.Provider>
    );
}

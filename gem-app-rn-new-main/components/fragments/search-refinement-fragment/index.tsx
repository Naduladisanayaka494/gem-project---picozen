import { useContext } from 'react';
import { Box } from '@/components/ui/box';
import { SearchBarContext } from '@/providers/search-provider';
import GemRefinements from '@/components/fragments/search-refinement-fragment/gem-refinements';
import JewelleryRefinements from '@/components/fragments/search-refinement-fragment/jewellery-refinements';

export default function SearchRefinementFragment() {
    const { searchCategory } = useContext(SearchBarContext);

    return (
        <Box className={'flex flex-col gap-y-5'}>
            {searchCategory === 'gem' && <GemRefinements />}
            {searchCategory === 'jewellery' && <JewelleryRefinements />}
        </Box>
    );
}

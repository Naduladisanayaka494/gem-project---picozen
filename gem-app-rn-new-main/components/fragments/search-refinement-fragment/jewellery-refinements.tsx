import { useCallback } from 'react';
import { RefinementListItem } from 'instantsearch.js/es/connectors/refinement-list/connectRefinementList';
import { sentenceCase, capitalCase } from 'change-case';
import { useNumericMenu, useRefinementList } from 'react-instantsearch';
import { Box } from '@/components/ui/box';
import PillBasedRefinement from '@/components/inputs/search-filters/pill-based-refinement';
import CheckboxBasedRefinement from '@/components/inputs/search-filters/checkbox-based-refinement';
import GridBasedRefinement from '@/components/inputs/search-filters/grid-based-refinement';

export default function JewelleryRefinements() {
    const { items: priceItems, refine: priceRefine } = useNumericMenu({
        attribute: 'price',
        items: [
            { label: 'All' },
            { label: 'Less than 10K', end: 10000 },
            { label: 'Between 10K - 100K', start: 10000, end: 100000 },
            { label: 'More than 100K', start: 100000 }
        ]
    });

    const categoryTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => ({
            ...i,
            label: sentenceCase(i.label)
        }));
    }, []);

    const { items: categoryItems, refine: categoryRefine } = useRefinementList({
        attribute: 'category',
        operator: 'and',
        transformItems: categoryTransform
    });

    const sizeTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => ({
            ...i,
            label: sentenceCase(i.label)
        }));
    }, []);

    const { items: sizeItems, refine: sizeRefine } = useRefinementList({
        attribute: 'size',
        operator: 'and',
        transformItems: sizeTransform
    });

    const materialTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => ({
            ...i,
            label: sentenceCase(i.label)
        }));
    }, []);

    const { items: materialItems, refine: materialRefine } = useRefinementList({
        attribute: 'material',
        operator: 'and',
        transformItems: materialTransform
    });

    // const materialQualityTransform = useCallback((items:RefinementListItem[])=>{
    //     return items.map(i=>({
    //         ...i,
    //         label: sentenceCase(i.label)
    //     }))
    // },[])

    // const {
    //     items:materialQualityItems,
    //     refine:materialQualityRefine
    // } = useRefinementList({
    //     attribute:"material",
    //     operator:"and",
    //     transformItems: materialQualityTransform
    // });

    return (
        <Box className={'flex flex-col gap-y-5'}>
            <PillBasedRefinement
                items={priceItems}
                title={'Price'}
                disableSelectedCount={true}
                onValuePressed={(value) => {
                    priceRefine(value);
                }}
            />
            {categoryItems.length > 0 && (
                <CheckboxBasedRefinement
                    title={'Category'}
                    items={categoryItems}
                    onValuePressed={categoryRefine}
                />
            )}
            {sizeItems.length > 0 && (
                <GridBasedRefinement
                    title={'Size Units'}
                    items={sizeItems}
                    boxClassName={'h-12 max-w-[48%]'}
                    cols={3}
                    onValuePressed={sizeRefine}
                />
            )}
            {materialItems.length > 0 && (
                <GridBasedRefinement
                    title={'Material'}
                    items={materialItems}
                    boxClassName={'h-12'}
                    cols={1}
                    onValuePressed={materialRefine}
                />
            )}
            {/*{materialQualityItems.length > 0 &&*/}
            {/*    <GridBasedRefinement title={"Material Quality"}*/}
            {/*                         items={materialQualityItems}*/}
            {/*                         boxClassName={"h-12 max-w-[48%]"}*/}
            {/*                         cols={2}*/}
            {/*                         onValuePressed={materialQualityRefine}*/}
            {/*    />*/}
            {/*}*/}
        </Box>
    );
}

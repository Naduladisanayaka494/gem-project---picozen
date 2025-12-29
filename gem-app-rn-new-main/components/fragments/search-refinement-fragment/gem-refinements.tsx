import { useCallback } from 'react';
import { RefinementListItem } from 'instantsearch.js/es/connectors/refinement-list/connectRefinementList';
import { sentenceCase, capitalCase } from 'change-case';
import { useNumericMenu, useRefinementList } from 'react-instantsearch';
import { Box } from '@/components/ui/box';
import PillBasedRefinement from '@/components/inputs/search-filters/pill-based-refinement';
import CheckboxBasedRefinement from '@/components/inputs/search-filters/checkbox-based-refinement';
import GridBasedRefinement from '@/components/inputs/search-filters/grid-based-refinement';

export default function GemRefinements() {
    const { items: priceItems, refine: priceRefine } = useNumericMenu({
        attribute: 'price',
        items: [
            { label: 'All' },
            { label: 'Less than 10K', end: 10000 },
            { label: 'Between 10K - 100K', start: 10000, end: 100000 },
            { label: 'More than 100K', start: 100000 }
        ]
    });

    const typeTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => ({
            ...i,
            label: sentenceCase(i.label)
        }));
    }, []);

    const { items: typeItems, refine: typeRefine } = useRefinementList({
        attribute: 'type',
        operator: 'and',
        transformItems: typeTransform
    });

    const caratWeightTransform = useCallback((items: RefinementListItem[]) => {
        return items
            .map((i) => {
                return {
                    ...i,
                    label: sentenceCase(i.label)
                };
            })
            .sort((a, b) => a.label.localeCompare(b.label));
    }, []);

    const { items: caratWeightItems, refine: caratWeightRefine } =
        useRefinementList({
            attribute: 'caratWeight',
            operator: 'and',
            transformItems: caratWeightTransform
        });

    const cutTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => {
            return {
                ...i,
                label: sentenceCase(i.label)
            };
        });
    }, []);

    const { items: cutItems, refine: cutRefine } = useRefinementList({
        attribute: 'cut',
        operator: 'and',
        transformItems: cutTransform
    });

    const treatmentTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => {
            return {
                ...i,
                label: sentenceCase(i.label)
            };
        });
    }, []);

    const { items: treatmentItems, refine: treatmentRefine } =
        useRefinementList({
            attribute: 'treatment',
            operator: 'and',
            transformItems: treatmentTransform
        });

    const qualityTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => {
            return {
                ...i,
                label: capitalCase(i.label)
            };
        });
    }, []);

    const { items: qualityItems, refine: qualityRefine } = useRefinementList({
        attribute: 'quality',
        operator: 'and',
        transformItems: qualityTransform
    });

    const shapeTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => {
            return {
                ...i,
                label: capitalCase(i.label)
            };
        });
    }, []);

    const { items: shapeItems, refine: shapeRefine } = useRefinementList({
        attribute: 'shape',
        operator: 'and',
        transformItems: shapeTransform
    });

    const colorTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => {
            return {
                ...i,
                label: capitalCase(i.label)
            };
        });
    }, []);

    const { items: colorItems, refine: colorRefine } = useRefinementList({
        attribute: 'color',
        operator: 'and',
        transformItems: colorTransform
    });

    const clarityTransform = useCallback((items: RefinementListItem[]) => {
        return items.map((i) => {
            return {
                ...i,
                label: i.label.toUpperCase()
            };
        });
    }, []);

    const { items: clarityItems, refine: clarityRefine } = useRefinementList({
        attribute: 'clarity',
        operator: 'and',
        transformItems: clarityTransform
    });

    const certificationTransform = useCallback(
        (items: RefinementListItem[]) => {
            return items.map((i) => {
                return {
                    ...i,
                    label: i.label.toUpperCase()
                };
            });
        },
        []
    );

    const { items: certificationItems, refine: certificationRefine } =
        useRefinementList({
            attribute: 'certification',
            operator: 'and',
            transformItems: certificationTransform
        });

    const countryTransform = useCallback((items: RefinementListItem[]) => {
        return items
            .map((i) => {
                return {
                    ...i,
                    label: capitalCase(i.label)
                };
            })
            .reverse();
    }, []);

    const { items: countryItems, refine: countryRefine } = useRefinementList({
        attribute: 'origin',
        operator: 'and',
        transformItems: countryTransform
    });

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
            {typeItems.length > 0 && (
                <CheckboxBasedRefinement
                    title={'Gem Type'}
                    items={typeItems}
                    onValuePressed={typeRefine}
                />
            )}
            {caratWeightItems.length > 0 && (
                <CheckboxBasedRefinement
                    title={'Carat Weight'}
                    items={caratWeightItems}
                    onValuePressed={caratWeightRefine}
                />
            )}
            {cutItems.length > 0 && (
                <GridBasedRefinement
                    title={'Cut'}
                    items={cutItems}
                    boxClassName={'h-16 max-w-[23%]'}
                    cols={4}
                    onValuePressed={cutRefine}
                />
            )}
            {treatmentItems.length > 0 && (
                <GridBasedRefinement
                    title={'Gemstone Treatment'}
                    items={treatmentItems}
                    boxClassName={'h-12 max-w-[48%]'}
                    cols={2}
                    onValuePressed={treatmentRefine}
                />
            )}
            {qualityItems.length > 0 && (
                <GridBasedRefinement
                    title={'Gemstone Quality'}
                    items={qualityItems}
                    boxClassName={'h-12 max-w-[31%]'}
                    cols={3}
                    onValuePressed={qualityRefine}
                />
            )}
            {shapeItems.length > 0 && (
                <GridBasedRefinement
                    title={'Shape'}
                    items={shapeItems}
                    boxClassName={'h-12 max-w-[48%]'}
                    cols={2}
                    onValuePressed={shapeRefine}
                />
            )}
            {colorItems.length > 0 && (
                <GridBasedRefinement
                    title={'Color'}
                    items={colorItems}
                    boxClassName={'h-20 max-w-[23%]'}
                    cols={4}
                    onValuePressed={colorRefine}
                ></GridBasedRefinement>
            )}
            {clarityItems.length > 0 && (
                <GridBasedRefinement
                    title={'Clarity'}
                    items={clarityItems}
                    boxClassName={'h-12 max-w-[48%]'}
                    cols={2}
                    onValuePressed={clarityRefine}
                ></GridBasedRefinement>
            )}
            {certificationItems.length > 0 && (
                <GridBasedRefinement
                    title={'Certifications'}
                    items={certificationItems}
                    boxClassName={'h-16 max-w-[23%]'}
                    cols={4}
                    onValuePressed={certificationRefine}
                ></GridBasedRefinement>
            )}
            {countryItems.length > 0 && (
                <GridBasedRefinement
                    title={'Country'}
                    items={countryItems}
                    boxClassName={'h-12 max-w-[48%]'}
                    cols={2}
                    onValuePressed={countryRefine}
                ></GridBasedRefinement>
            )}
        </Box>
    );
}

import { useEffect, useRef } from 'react';

export default function QuoteCardWrapper({ item }) {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            ref.current.data = item;
        }
    }, [item]);

    return <quote-card ref={ref} data-testid={`quote-card-${item.id}`}></quote-card>;
}
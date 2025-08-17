import { useEffect, useRef } from 'react';

export default function TodoCardWrapper({ item }) {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            ref.current.data = item;
        }
    }, [item]);

    return <todo-card ref={ref}></todo-card>;
}
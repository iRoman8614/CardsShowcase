import { useState, useEffect } from 'react';
import styles from './Pagination.module.css';

export const generatePaginationItems = (currentPage, totalPages, delta) => {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = new Set();
    pages.add(1);
    pages.add(totalPages);

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
        pages.add(i);
    }

    const result = [];
    let lastPage = 0;

    for (const page of [...pages].sort((a, b) => a - b)) {
        if (lastPage !== 0 && page - lastPage > 1) {
            result.push('...');
        }
        result.push(page);
        lastPage = page;
    }

    return result;
};

export default function Pagination({ currentPage, totalPages, totalItems, onPageChange }) {
    const [delta, setDelta] = useState(window.innerWidth < 768 ? 1 : 2);

    useEffect(() => {
        const handleResize = () => {
            setDelta(window.innerWidth < 768 ? 1 : 2);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (totalPages <= 1) {
        return (
            <div className={styles.infoContainer}>
                <p>Всего элементов: {totalItems}</p>
            </div>
        );
    }

    const pages = generatePaginationItems(currentPage, totalPages, delta);

    return (
        <div className={styles.paginationContainer}>
            <div className={styles.infoContainer}>
                <p>Всего элементов: {totalItems}</p>
                <p>Страница {currentPage} из {totalPages}</p>
            </div>

            <div className={styles.buttonsContainer}>
                <button
                    className={styles.button}
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    &lt;
                </button>

                {pages.map((page, index) =>
                    typeof page === 'string' ? (
                        <span key={`${page}-${index}`} className={styles.dots}>...</span>
                    ) : (
                        <button
                            key={page}
                            className={`${styles.button} ${currentPage === page ? styles.active : ''}`}
                            onClick={() => onPageChange(page)}
                        >
                            {page}
                        </button>
                    )
                )}

                <button
                    className={styles.button}
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    &gt;
                </button>
            </div>
        </div>
    );
}
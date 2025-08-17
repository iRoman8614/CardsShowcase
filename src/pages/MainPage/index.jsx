import { useState, useEffect, useRef } from 'react';
import styles from './MainPage.module.css';
import { fetchQuotes, fetchTodos } from '../../services/apiService';
import Pagination from '../../components/ui/Pagination';
import Loader from '../../components/ui/Loader';
import Toast from '../../components/ui/Toast';
import QuoteCardWrapper from '../../components/wrappers/QuoteCardWrapper';
import TodoCardWrapper from '../../components/wrappers/TodoCardWrapper';
import '../../components/web-components/ThemeSwitcher.js';
import '../../components/web-components/SourceSwitcher.js';
import '../../components/web-components/QuoteCard.js';
import '../../components/web-components/TodoCard.js';

const ITEMS_PER_PAGE = 12;

const getPageFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const page = parseInt(params.get('page'), 10);
    return !isNaN(page) && page > 0 ? page : 1;
};

export default function MainPage() {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(getPageFromUrl);
    const [dataSource, setDataSource] = useState(() => {
        return localStorage.getItem('dataSource') || 'quotes';
    });

    const sourceSwitcherRef = useRef(null);
    const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const skip = (currentPage - 1) * ITEMS_PER_PAGE;
                const fetchFunction = dataSource === 'quotes' ? fetchQuotes : fetchTodos;
                const response = await fetchFunction(ITEMS_PER_PAGE, skip);
                setItems(response.items);
                setTotal(response.total);
            } catch (e) {
                setError('Не удалось загрузить данные. Попробуйте обновить страницу.');
            } finally {
                setIsLoading(false);
            }
        };

        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
            return;
        }

        window.scrollTo(0, 0);
        loadData();
    }, [dataSource, currentPage, totalPages]);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        params.set('page', currentPage);
        window.history.replaceState({}, '', `${window.location.pathname}?${params}`);
    }, [currentPage]);

    const handleDataSourceChange = (newSource) => {
        if (dataSource !== newSource) {
            setDataSource(newSource);
            setCurrentPage(1);
        }
    };

    useEffect(() => {
        const ref = sourceSwitcherRef.current;
        const eventHandler = (event) => {
            handleDataSourceChange(event.detail.source);
        };
        ref?.addEventListener('source-change', eventHandler);
        return () => {
            ref?.removeEventListener('source-change', eventHandler);
        };
    }, [dataSource]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
            setCurrentPage(page);
        }
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className={styles.loaderContainer}>
                    <Loader />
                </div>
            );
        }
        if (items.length === 0) {
            return (
                <div className={styles.emptyState}>
                    <p>Ничего не найдено</p>
                    <span>Попробуйте изменить источник или номер страницы.</span>
                </div>
            );
        }
        return (
            <div className={styles.cardList}>
                {items.map(item =>
                    dataSource === 'quotes'
                        ? <QuoteCardWrapper key={item.id} item={item} />
                        : <TodoCardWrapper key={item.id} item={item} />
                )}
            </div>
        );
    };

    return (
        <div className={styles.container}>
            {error && <Toast message={error} onClose={() => setError(null)} />}
            <h1 className={styles.title}>Витрина карточек</h1>
            <div className={styles.controls}>
                <source-switcher ref={sourceSwitcherRef}></source-switcher>
                <theme-switcher></theme-switcher>
            </div>

            {renderContent()}

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={total}
                onPageChange={handlePageChange}
            />
        </div>
    );
}
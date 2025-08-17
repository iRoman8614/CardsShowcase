import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import MainPage from './index';
import { fetchQuotes } from '../../services/apiService';

vi.mock('../../services/apiService.js');

describe('Integration Test: MainPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        window.history.replaceState({}, '', window.location.pathname);
        localStorage.clear();
    });

    it('should display loader on initial render and then show a quote-card component', async () => {
        const mockQuotes = {
            items: [{ id: 42, quote: 'Test Quote', author: 'Author' }],
            total: 1,
        };
        fetchQuotes.mockResolvedValue(mockQuotes);

        render(<MainPage />);

        expect(screen.getByTestId('loader')).toBeInTheDocument();

        const quoteCard = await screen.findByTestId('quote-card-42');
        expect(quoteCard).toBeInTheDocument();

        expect(screen.queryByTestId('loader')).not.toBeInTheDocument();
    });

    it('should display a toast notification when API call fails', async () => {
        fetchQuotes.mockRejectedValue(new Error('API Error'));

        render(<MainPage />);

        const toast = await screen.findByText(/Не удалось загрузить данные/i);
        expect(toast).toBeInTheDocument();
    });

    it('should call fetchQuotes on initial render by default', async () => {
        fetchQuotes.mockResolvedValue({ items: [], total: 0 });

        render(<MainPage />);

        await waitFor(() => {
            expect(fetchQuotes).toHaveBeenCalledTimes(1);
        });
    });
});
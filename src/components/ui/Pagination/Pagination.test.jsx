import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Pagination, { generatePaginationItems } from './index.jsx';

describe('Unit Test: generatePaginationItems function', () => {
    const delta = 2;

    it('should generate correct pages for the beginning of the range', () => {
        const pages = generatePaginationItems(3, 26, delta);
        expect(pages).toEqual([1, 2, 3, 4, 5, '...', 26]);
    });

    it('should generate correct pages for the middle of the range with two separators', () => {
        const pages = generatePaginationItems(15, 26, delta);
        expect(pages).toEqual([1, '...', 13, 14, 15, 16, 17, '...', 26]);
    });

    it('should generate correct pages when total pages are few (no separators)', () => {
        const pages = generatePaginationItems(3, 7, delta);
        expect(pages).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });
});

describe('Component Test: Pagination UI', () => {
    it('should disable the "Previous" button on the first page', () => {
        render(<Pagination currentPage={1} totalPages={10} onPageChange={() => {}} />);
        const prevButton = screen.getByRole('button', { name: /</i });
        expect(prevButton).toBeDisabled();
    });

    it('should disable the "Next" button on the last page', () => {
        render(<Pagination currentPage={10} totalPages={10} onPageChange={() => {}} />);
        const nextButton = screen.getByRole('button', { name: />/i });
        expect(nextButton).toBeDisabled();
    });

    it('should call onPageChange with the correct page number when a page button is clicked', async () => {
        const user = userEvent.setup();
        const onPageChangeMock = vi.fn();

        render(<Pagination currentPage={5} totalPages={10} onPageChange={onPageChangeMock} />);

        const pageButton = screen.getByRole('button', { name: '7' });
        await user.click(pageButton);

        expect(onPageChangeMock).toHaveBeenCalledOnce();
        expect(onPageChangeMock).toHaveBeenCalledWith(7);
    });
});
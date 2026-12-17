// Copyright (C) 2022 Cartesi Pte. Ltd.

// This program is free software: you can redistribute it and/or modify it under
// the terms of the GNU General Public License as published by the Free Software
// Foundation, either version 3 of the License, or (at your option) any later
// version.

// This program is distributed in the hope that it will be useful, but WITHOUT ANY
// WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
// PARTICULAR PURPOSE. See the GNU General Public License for more details.

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import {
    StakingWithdrawModal,
    IStakingWithdrawModalProps,
} from '../../../../src/components/stake/modals/StakingWithdrawModal';
import { withChakraTheme } from '../../../test-utilities';

const defaultValue = '100000000000000000000000';

const defaultProps = {
    userBalance: BigInt(defaultValue),
    disclosure: {
        onClose: () => undefined,
    },
    isOpen: true,
    onClose: () => undefined,
    onSave: () => undefined,
};

const EStakingWithdrawModal =
    withChakraTheme<IStakingWithdrawModalProps>(StakingWithdrawModal);

describe('Staking Withdraw Modal', () => {
    // a default configured component
    const renderComponent = () =>
        render(<EStakingWithdrawModal {...defaultProps} />);

    it('Should display withdraw label', async () => {
        renderComponent();

        expect(
            await screen.findByText(
                'Withdraw from the pool balance to your wallet',
            ),
        ).toBeInTheDocument();
    });

    it('Should not display modal when closed', () => {
        render(<EStakingWithdrawModal {...defaultProps} isOpen={false} />);

        expect(() =>
            screen.getByText('Withdraw from the pool balance to your wallet'),
        ).toThrow('Unable to find an element');
    });

    it('Should invoke onClose callback', async () => {
        const mockOnClick = jest.fn();
        const { findByText } = render(
            <EStakingWithdrawModal {...defaultProps} onClose={mockOnClick()} />,
        );

        const button = (await findByText('Cancel')).closest('button');

        fireEvent.click(button);

        expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('Should invoke onSave callback', async () => {
        let isSavedTriggered = false;
        const { findByRole } = render(
            <EStakingWithdrawModal
                {...defaultProps}
                onSave={() => {
                    isSavedTriggered = true;
                }}
            />,
        );

        const button = await findByRole('withdraw-button');

        fireEvent.click(button);

        expect(isSavedTriggered).toBe(true);
    });

    it('Should disable withdraw button when partial amount is selected', async () => {
        const { getByRole, getByText } = render(
            <EStakingWithdrawModal {...defaultProps} />,
        );

        const input = getByText('Partial amount')
            .closest('label')
            .querySelector('input');

        fireEvent.click(input);

        await waitFor(() =>
            expect(getByRole('withdraw-button')).toBeInTheDocument(),
        );

        expect(getByRole('withdraw-button')).toBeDisabled();
    });
});

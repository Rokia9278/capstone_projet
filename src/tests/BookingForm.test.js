import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookingForm from '../components/BookingForm';

describe('BookingForm Component', () => {
    const mockAvailableTimes = ['17:00', '18:00', '19:00'];
    const mockUpdateTimes = jest.fn();
    const mockSubmitForm = jest.fn();

    beforeEach(() => {
        mockSubmitForm.mockClear();
        mockUpdateTimes.mockClear();
    });

    test('renders all form fields', () => {
        render(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
                submitForm={mockSubmitForm}
            />
        );

        expect(screen.getByLabelText(/nom complet/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/téléphone/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/heure/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/nombre de convives/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    });

    test('validates required fields', async () => {
        render(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
                submitForm={mockSubmitForm}
            />
        );

        const submitButton = screen.getByText(/réserver/i);
        fireEvent.click(submitButton);

        expect(await screen.findByText(/la date est requise/i)).toBeInTheDocument();
        expect(screen.getByText(/l'heure est requise/i)).toBeInTheDocument();
        expect(screen.getByText(/le nom doit contenir au moins 2 caractères/i)).toBeInTheDocument();
    });

    test('validates email format', () => {
        render(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
                submitForm={mockSubmitForm}
            />
        );

        const emailInput = screen.getByLabelText(/email/i);
        fireEvent.change(emailInput, { target: { value: 'invalid-email' } });

        const submitButton = screen.getByText(/réserver/i);
        fireEvent.click(submitButton);

        expect(screen.getByText(/email invalide/i)).toBeInTheDocument();
    });

    test('validates guests number range', () => {
        render(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
                submitForm={mockSubmitForm}
            />
        );

        const guestsInput = screen.getByLabelText(/nombre de convives/i);
        fireEvent.change(guestsInput, { target: { value: '15' } });

        const submitButton = screen.getByText(/réserver/i);
        fireEvent.click(submitButton);

        expect(screen.getByText(/le nombre de convives doit être entre 1 et 10/i)).toBeInTheDocument();
    });

    test('calls updateTimes when date changes', () => {
        render(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
                submitForm={mockSubmitForm}
            />
        );

        const dateInput = screen.getByLabelText(/date/i);
        fireEvent.change(dateInput, { target: { value: '2024-12-25' } });

        expect(mockUpdateTimes).toHaveBeenCalledWith('2024-12-25');
    });

    test('submits form with valid data', () => {
        render(
            <BookingForm
                availableTimes={mockAvailableTimes}
                updateTimes={mockUpdateTimes}
                submitForm={mockSubmitForm}
            />
        );

        // Remplir le formulaire avec des données valides
        fireEvent.change(screen.getByLabelText(/nom complet/i), {
            target: { value: 'John Doe' }
        });
        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: 'john@example.com' }
        });
        fireEvent.change(screen.getByLabelText(/téléphone/i), {
            target: { value: '0612345678' }
        });
        fireEvent.change(screen.getByLabelText(/date/i), {
            target: { value: '2024-12-25' }
        });
        fireEvent.change(screen.getByLabelText(/heure/i), {
            target: { value: '18:00' }
        });

        const submitButton = screen.getByText(/réserver/i);
        fireEvent.click(submitButton);

        expect(mockSubmitForm).toHaveBeenCalled();
    });
});
import React, { useState } from 'react';
import './BookingForm.css';

const BookingForm = ({ availableTimes, updateTimes, submitForm }) => {
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        guests: 1,
        occasion: 'birthday',
        name: '',
        email: '',
        phone: ''
    });

    const [errors, setErrors] = useState({});

    const occasions = ['birthday', 'anniversary', 'business', 'other'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Mettre à jour les disponibilités quand la date change
        if (name === 'date') {
            updateTimes(value);
        }

        // Effacer l'erreur pour ce champ
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.date) {
            newErrors.date = 'La date est requise';
        }

        if (!formData.time) {
            newErrors.time = 'L\'heure est requise';
        }

        if (formData.guests < 1 || formData.guests > 10) {
            newErrors.guests = 'Le nombre de convives doit être entre 1 et 10';
        }

        if (!formData.name || formData.name.length < 2) {
            newErrors.name = 'Le nom doit contenir au moins 2 caractères';
        }

        if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email invalide';
        }

        if (!formData.phone || formData.phone.length < 10) {
            newErrors.phone = 'Numéro de téléphone invalide';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const success = submitForm(formData);
            if (success) {
                // Réinitialiser le formulaire
                setFormData({
                    date: '',
                    time: '',
                    guests: 1,
                    occasion: 'birthday',
                    name: '',
                    email: '',
                    phone: ''
                });
            }
        }
    };

    return (
        <div className="booking-form-container">
            <h2>Réserver une table</h2>
            <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                    <label htmlFor="name">Nom complet *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Votre nom"
                        aria-label="Nom complet"
                        required
                    />
                    {errors.name && <span className="error" role="alert">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                        aria-label="Adresse email"
                        required
                    />
                    {errors.email && <span className="error" role="alert">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Téléphone *</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="0612345678"
                        aria-label="Numéro de téléphone"
                        required
                    />
                    {errors.phone && <span className="error" role="alert">{errors.phone}</span>}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="date">Date *</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            aria-label="Date de réservation"
                            required
                        />
                        {errors.date && <span className="error" role="alert">{errors.date}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="time">Heure *</label>
                        <select
                            id="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            aria-label="Heure de réservation"
                            required
                        >
                            <option value="">Sélectionnez une heure</option>
                            {availableTimes.map(time => (
                                <option key={time} value={time}>{time}</option>
                            ))}
                        </select>
                        {errors.time && <span className="error" role="alert">{errors.time}</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="guests">Nombre de convives *</label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            min="1"
                            max="10"
                            value={formData.guests}
                            onChange={handleChange}
                            aria-label="Nombre de convives"
                            required
                        />
                        {errors.guests && <span className="error" role="alert">{errors.guests}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="occasion">Occasion</label>
                        <select
                            id="occasion"
                            name="occasion"
                            value={formData.occasion}
                            onChange={handleChange}
                            aria-label="Type d'occasion"
                        >
                            {occasions.map(occ => (
                                <option key={occ} value={occ}>
                                    {occ.charAt(0).toUpperCase() + occ.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <button type="submit" className="submit-button">
                    Réserver
                </button>
            </form>
        </div>
    );
};

export default BookingForm;
import React from 'react';

const ConfirmedBooking = ({ bookingData }) => {
    return (
        <div className="confirmed-booking">
            <h2>Réservation confirmée !</h2>
            <div className="booking-details">
                <h3>Détails de votre réservation :</h3>
                <p><strong>Nom :</strong> {bookingData?.name}</p>
                <p><strong>Date :</strong> {bookingData?.date}</p>
                <p><strong>Heure :</strong> {bookingData?.time}</p>
                <p><strong>Convives :</strong> {bookingData?.guests}</p>
                <p><strong>Occasion :</strong> {bookingData?.occasion}</p>
                <p><strong>Email :</strong> {bookingData?.email}</p>
                <p><strong>Téléphone :</strong> {bookingData?.phone}</p>
            </div>
            <p className="confirmation-message">
                Un email de confirmation a été envoyé à {bookingData?.email}
            </p>
        </div>
    );
};

export default ConfirmedBooking;
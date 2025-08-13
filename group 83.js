// JavaScript for modals and appointment/payment logic
import { render, screen, fireEvent } from '@testing-library/react';
import Menu from './Menu'; // Adjust the import to your actual component

function toggleAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    modal.classList.toggle('hidden');
}

function confirmAppointment() {
    // Example: Show payment modal
    toggleAppointmentModal();
    togglePaymentModal();
    // Fill payment modal details
    document.getElementById('paymentDoctorName').textContent = document.getElementById('appointmentDoctor').value;
    document.getElementById('paymentDate').textContent = document.getElementById('appointmentDate').value;
    document.getElementById('paymentTime').textContent = document.getElementById('appointmentTime').value;
}

function togglePaymentModal() {
    const modal = document.getElementById('paymentModal');
    modal.classList.toggle('hidden');
}

function processPayment() {
    // Example: Show confirmation modal
    togglePaymentModal();
    toggleConfirmationModal();
    // Fill confirmation details
    document.getElementById('appointmentDetails').innerHTML =
        `<strong>Doctor:</strong> ${document.getElementById('paymentDoctorName').textContent}<br>` +
        `<strong>Date:</strong> ${document.getElementById('paymentDate').textContent}<br>` +
        `<strong>Time:</strong> ${document.getElementById('paymentTime').textContent}`;
}

function toggleConfirmationModal() {
    const modal = document.getElementById('confirmationModal');
    modal.classList.toggle('hidden');
}

function logoutUser() {
    document.getElementById('dashboard').classList.add('hidden');
    // Show login modal or homepage (not implemented)
}

function registerUser() {
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    if (!name || !email || !phone || !password) {
        alert('Please fill all fields.');
        return;
    }
    // Store user data in localStorage
    let users = JSON.parse(localStorage.getItem('eclinicUsers') || '[]');
    if (users.find(u => u.email === email)) {
        alert('User already exists. Please login.');
        return;
    }
    users.push({ name, email, phone, password, memberSince: new Date().getFullYear() });
    localStorage.setItem('eclinicUsers', JSON.stringify(users));
    alert('Registration successful!');
    // Optionally close modal or redirect
    toggleRegisterModal();
}

// ...rest of your code...

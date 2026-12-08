
package com.medicine.medicine_app.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medicine.medicine_app.dto.ReservationRequest;
import com.medicine.medicine_app.dto.ReservationResponse;
import com.medicine.medicine_app.entity.Medicine;
import com.medicine.medicine_app.entity.Pharmacy;
import com.medicine.medicine_app.entity.Reservation;
import com.medicine.medicine_app.entity.ReservationStatus;
import com.medicine.medicine_app.entity.Role;
import com.medicine.medicine_app.entity.User;
import com.medicine.medicine_app.exceptionn.ResourceNotFoundException;
import com.medicine.medicine_app.repository.MedicineRepository;
import com.medicine.medicine_app.repository.ReservationRepository;
import com.medicine.medicine_app.repository.UserRepository;

@Service
@Transactional
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final MedicineRepository medicineRepository;
    private final UserRepository userRepository;

    public ReservationService(
            ReservationRepository reservationRepository,
            MedicineRepository medicineRepository,
            UserRepository userRepository) {

        this.reservationRepository = reservationRepository;
        this.medicineRepository = medicineRepository;
        this.userRepository = userRepository;
    }

    // Get logged-in customer
    private User getCustomer(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new ResourceNotFoundException("User not found")
                );

        if (user.getRole() != Role.USER) {
            throw new AccessDeniedException(
                "Only customers can make reservations"
            );
        }

        return user;
    }

    // Convert reservation entity into response DTO
    private ReservationResponse convertToResponse(
            Reservation reservation) {

        Medicine medicine = reservation.getMedicine();
        Pharmacy pharmacy = medicine.getPharmacy();

        return new ReservationResponse(
                reservation.getId(),
                medicine.getId(),
                medicine.getName(),
                pharmacy.getPharmacyName(),
                reservation.getQuantity(),
                reservation.getReservationDate(),
                reservation.getStatus()
        );
    }

    // Create a medicine reservation
    public ReservationResponse createReservation(
            ReservationRequest request, String email) {

        User customer = getCustomer(email);

        Medicine medicine = medicineRepository
                .findById(request.getMedicineId())
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Medicine not found"
                    )
                );

        if (medicine.getPharmacy() == null) {
            throw new IllegalArgumentException(
                "This medicine is not linked to a pharmacy"
            );
        }

        if (medicine.getExpiryDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                "Cannot reserve an expired medicine"
            );
        }

        if (medicine.getQuantity() < request.getQuantity()) {
            throw new IllegalArgumentException(
                "Insufficient medicine stock"
            );
        }

        // Reduce available stock
        medicine.setQuantity(
                medicine.getQuantity() - request.getQuantity()
        );

        medicineRepository.save(medicine);

        // Create reservation
        Reservation reservation = new Reservation();

        reservation.setMedicine(medicine);
        reservation.setUser(customer);
        reservation.setQuantity(request.getQuantity());
        reservation.setReservationDate(LocalDateTime.now());
        reservation.setStatus(ReservationStatus.RESERVED);

        Reservation savedReservation =
                reservationRepository.save(reservation);

        return convertToResponse(savedReservation);
    }

    // Get reservation history of logged-in customer
    @Transactional(readOnly = true)
    public List<ReservationResponse> getMyReservations(String email) {

        User customer = getCustomer(email);

        return reservationRepository.findByUserId(customer.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Cancel a reservation
    public ReservationResponse cancelReservation(
            Long reservationId, String email) {

        User customer = getCustomer(email);

        Reservation reservation = reservationRepository
                .findById(reservationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Reservation not found"
                    )
                );

        // Verify reservation ownership
        if (!reservation.getUser().getId().equals(customer.getId())) {
            throw new AccessDeniedException(
                "You cannot cancel another customer's reservation"
            );
        }

        if (reservation.getStatus() != ReservationStatus.RESERVED) {
            throw new IllegalArgumentException(
                "Only active reservations can be cancelled"
            );
        }

        // Restore medicine stock
        Medicine medicine = reservation.getMedicine();

        medicine.setQuantity(
                medicine.getQuantity() + reservation.getQuantity()
        );

        medicineRepository.save(medicine);

        // Update reservation status
        reservation.setStatus(ReservationStatus.CANCELLED);

        Reservation updatedReservation =
                reservationRepository.save(reservation);

        return convertToResponse(updatedReservation);
    }
}


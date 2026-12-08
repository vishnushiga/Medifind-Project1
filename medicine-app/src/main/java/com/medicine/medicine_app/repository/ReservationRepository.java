
package com.medicine.medicine_app.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.medicine.medicine_app.entity.Reservation;

public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {

    // Find all reservations made by a customer
    List<Reservation> findByUserId(Long userId);

    // Find reservations for a particular medicine
    List<Reservation> findByMedicineId(Long medicineId);

}


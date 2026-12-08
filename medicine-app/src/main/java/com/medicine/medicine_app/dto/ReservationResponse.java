
package com.medicine.medicine_app.dto;

import java.time.LocalDateTime;

import com.medicine.medicine_app.entity.ReservationStatus;

public class ReservationResponse {

    private Long id;
    private Long medicineId;
    private String medicineName;
    private String pharmacyName;
    private Integer quantity;
    private LocalDateTime reservationDate;
    private ReservationStatus status;

    public ReservationResponse() {
    }

    public ReservationResponse(
            Long id,
            Long medicineId,
            String medicineName,
            String pharmacyName,
            Integer quantity,
            LocalDateTime reservationDate,
            ReservationStatus status) {

        this.id = id;
        this.medicineId = medicineId;
        this.medicineName = medicineName;
        this.pharmacyName = pharmacyName;
        this.quantity = quantity;
        this.reservationDate = reservationDate;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public Long getMedicineId() {
        return medicineId;
    }

    public String getMedicineName() {
        return medicineName;
    }

    public String getPharmacyName() {
        return pharmacyName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public LocalDateTime getReservationDate() {
        return reservationDate;
    }

    public ReservationStatus getStatus() {
        return status;
    }
}


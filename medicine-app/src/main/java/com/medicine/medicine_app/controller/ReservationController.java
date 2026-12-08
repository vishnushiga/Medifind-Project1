
package com.medicine.medicine_app.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.medicine.medicine_app.dto.ReservationRequest;
import com.medicine.medicine_app.dto.ReservationResponse;
import com.medicine.medicine_app.service.ReservationService;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    // Create a medicine reservation
    @PostMapping
    public ResponseEntity<ReservationResponse> createReservation(
            @Valid @RequestBody ReservationRequest request,
            Authentication authentication) {

        ReservationResponse response =
                reservationService.createReservation(
                        request,
                        authentication.getName()
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get reservation history of logged-in customer
    @GetMapping("/my-reservations")
    public ResponseEntity<List<ReservationResponse>> getMyReservations(
            Authentication authentication) {

        List<ReservationResponse> reservations =
                reservationService.getMyReservations(
                        authentication.getName()
                );

        return ResponseEntity.ok(reservations);
    }

    // Cancel a reservation
    @PutMapping("/{id}/cancel")
    public ResponseEntity<ReservationResponse> cancelReservation(
            @PathVariable Long id,
            Authentication authentication) {

        ReservationResponse response =
                reservationService.cancelReservation(
                        id,
                        authentication.getName()
                );

        return ResponseEntity.ok(response);
    }
}


package com.medicine.medicine_app.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.medicine.medicine_app.dto.PharmacyRequest;
import com.medicine.medicine_app.dto.PharmacyResponse;
import com.medicine.medicine_app.entity.Pharmacy;
import com.medicine.medicine_app.service.PharmacyService;

@RestController
@RequestMapping("/api/pharmacies")
public class PharmacyController {

    private final PharmacyService pharmacyService;

    public PharmacyController(PharmacyService pharmacyService) {
        this.pharmacyService = pharmacyService;
    }

    // Register pharmacy details
    @PostMapping
    public ResponseEntity<PharmacyResponse> registerPharmacy(
            @RequestBody PharmacyRequest request,
            Authentication authentication) {

        Pharmacy pharmacy = pharmacyService.registerPharmacy(
                authentication.getName(),
                request
        );

        PharmacyResponse response = new PharmacyResponse(
                pharmacy.getId(),
                pharmacy.getPharmacyName(),
                pharmacy.getLicenseNumber(),
                pharmacy.getAddress(),
                pharmacy.getCity(),
                pharmacy.getState(),
                pharmacy.getPincode(),
                pharmacy.getUser().getId(),
                pharmacy.getUser().getEmail()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all pharmacies
    @GetMapping
    public ResponseEntity<List<PharmacyResponse>> getAllPharmacies() {

        List<PharmacyResponse> pharmacies =
                pharmacyService.getAllPharmacies()
                        .stream()
                        .map(pharmacy -> new PharmacyResponse(
                                pharmacy.getId(),
                                pharmacy.getPharmacyName(),
                                pharmacy.getLicenseNumber(),
                                pharmacy.getAddress(),
                                pharmacy.getCity(),
                                pharmacy.getState(),
                                pharmacy.getPincode(),
                                pharmacy.getUser().getId(),
                                pharmacy.getUser().getEmail()
                        ))
                        .toList();

        return ResponseEntity.ok(pharmacies);
    }

    // Get pharmacy by ID
    @GetMapping("/{id}")
    public ResponseEntity<PharmacyResponse> getPharmacyById(
            @PathVariable Long id) {

        Pharmacy pharmacy = pharmacyService.getPharmacyById(id);

        PharmacyResponse response = new PharmacyResponse(
                pharmacy.getId(),
                pharmacy.getPharmacyName(),
                pharmacy.getLicenseNumber(),
                pharmacy.getAddress(),
                pharmacy.getCity(),
                pharmacy.getState(),
                pharmacy.getPincode(),
                pharmacy.getUser().getId(),
                pharmacy.getUser().getEmail()
        );

        return ResponseEntity.ok(response);
    }
}


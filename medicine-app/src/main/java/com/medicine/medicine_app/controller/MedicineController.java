
package com.medicine.medicine_app.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.medicine.medicine_app.dto.MedicineResponse;
import com.medicine.medicine_app.entity.Medicine;
import com.medicine.medicine_app.entity.Pharmacy;
import com.medicine.medicine_app.service.MedicineService;

@RestController
@RequestMapping("/api/medicines")
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    // Convert Medicine entity into MedicineResponse
    private MedicineResponse convertToResponse(Medicine medicine) {

        Pharmacy pharmacy = medicine.getPharmacy();

        return new MedicineResponse(
                medicine.getId(),
                medicine.getName(),
                medicine.getDescription(),
                medicine.getManufacturer(),
                medicine.getPrice(),
                medicine.getQuantity(),
                medicine.getExpiryDate(),

                pharmacy != null ? pharmacy.getId() : null,
                pharmacy != null ? pharmacy.getPharmacyName() : null,
                pharmacy != null ? pharmacy.getAddress() : null,
                pharmacy != null ? pharmacy.getCity() : null,
                pharmacy != null ? pharmacy.getState() : null,
                pharmacy != null ? pharmacy.getPincode() : null
        );
    }

    // Add medicine under logged-in pharmacy
    @PostMapping
    public ResponseEntity<MedicineResponse> addMedicine(
            @Valid @RequestBody Medicine medicine,
            Authentication authentication) {

        Medicine savedMedicine = medicineService.addMedicine(
                medicine,
                authentication.getName()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(convertToResponse(savedMedicine));
    }

    // Search medicines by name and city
    @GetMapping("/search")
    public ResponseEntity<List<MedicineResponse>> searchMedicines(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String city) {

        List<MedicineResponse> medicines =
                medicineService.searchMedicines(name, city)
                        .stream()
                        .map(this::convertToResponse)
                        .toList();

        return ResponseEntity.ok(medicines);
    }

    // Get all medicines
    @GetMapping
    public ResponseEntity<List<MedicineResponse>> getAllMedicines() {

        List<MedicineResponse> medicines =
                medicineService.getAllMedicines()
                        .stream()
                        .map(this::convertToResponse)
                        .toList();

        return ResponseEntity.ok(medicines);
    }

    // Get medicines belonging to logged-in pharmacy
    @GetMapping("/my-medicines")
    public ResponseEntity<List<MedicineResponse>> getMyMedicines(
            Authentication authentication) {

        List<MedicineResponse> medicines =
                medicineService.getMedicinesByPharmacy(
                        authentication.getName()
                )
                .stream()
                .map(this::convertToResponse)
                .toList();

        return ResponseEntity.ok(medicines);
    }

    // Get medicine by ID
    @GetMapping("/{id}")
    public ResponseEntity<MedicineResponse> getMedicineById(
            @PathVariable Long id) {

        Medicine medicine = medicineService.getMedicineById(id);

        return ResponseEntity.ok(convertToResponse(medicine));
    }

    // Update medicine
    @PutMapping("/{id}")
    public ResponseEntity<MedicineResponse> updateMedicine(
            @PathVariable Long id,
            @Valid @RequestBody Medicine medicine,
            Authentication authentication) {

        Medicine updatedMedicine = medicineService.updateMedicine(
                id,
                medicine,
                authentication.getName()
        );

        return ResponseEntity.ok(convertToResponse(updatedMedicine));
    }

    // Delete medicine
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteMedicine(
            @PathVariable Long id,
            Authentication authentication) {

        medicineService.deleteMedicine(
                id,
                authentication.getName()
        );

        return ResponseEntity.ok(
                "Medicine deleted successfully"
        );
    }
}

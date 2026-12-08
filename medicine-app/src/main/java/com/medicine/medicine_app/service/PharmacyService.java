
package com.medicine.medicine_app.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.medicine.medicine_app.dto.PharmacyRequest;
import com.medicine.medicine_app.entity.Pharmacy;
import com.medicine.medicine_app.entity.Role;
import com.medicine.medicine_app.entity.User;
import com.medicine.medicine_app.repository.PharmacyRepository;
import com.medicine.medicine_app.repository.UserRepository;
import com.medicine.medicine_app.exceptionn.ResourceNotFoundException;

@Service
public class PharmacyService {

    private final PharmacyRepository pharmacyRepository;
    private final UserRepository userRepository;

    public PharmacyService(
            PharmacyRepository pharmacyRepository,
            UserRepository userRepository) {

        this.pharmacyRepository = pharmacyRepository;
        this.userRepository = userRepository;
    }

    // Register pharmacy for an authenticated pharmacy user
    public Pharmacy registerPharmacy(
            String email,
            PharmacyRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new ResourceNotFoundException("User not found")
                );

        if (user.getRole() != Role.PHARMACY) {
            throw new IllegalArgumentException(
                "Only pharmacy users can register a pharmacy"
            );
        }

        if (pharmacyRepository.existsByLicenseNumber(
                request.getLicenseNumber())) {

            throw new IllegalArgumentException(
                "Pharmacy license number already registered"
            );
        }

        if (pharmacyRepository.findByUserId(user.getId()).isPresent()) {
            throw new IllegalArgumentException(
                "This user already has a registered pharmacy"
            );
        }

        Pharmacy pharmacy = new Pharmacy();

        pharmacy.setPharmacyName(request.getPharmacyName());
        pharmacy.setLicenseNumber(request.getLicenseNumber());
        pharmacy.setAddress(request.getAddress());
        pharmacy.setCity(request.getCity());
        pharmacy.setState(request.getState());
        pharmacy.setPincode(request.getPincode());
        pharmacy.setUser(user);

        return pharmacyRepository.save(pharmacy);
    }

    // Get all pharmacies
    public List<Pharmacy> getAllPharmacies() {
        return pharmacyRepository.findAll();
    }

    // Get pharmacy by ID
    public Pharmacy getPharmacyById(Long id) {
        return pharmacyRepository.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Pharmacy not found with ID: " + id
                    )
                );
    }
}


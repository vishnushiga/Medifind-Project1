
package com.medicine.medicine_app.service;

import java.util.List;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import com.medicine.medicine_app.entity.Medicine;
import com.medicine.medicine_app.entity.Pharmacy;
import com.medicine.medicine_app.entity.Role;
import com.medicine.medicine_app.entity.User;
import com.medicine.medicine_app.repository.MedicineRepository;
import com.medicine.medicine_app.repository.PharmacyRepository;
import com.medicine.medicine_app.repository.UserRepository;
import com.medicine.medicine_app.exceptionn.ResourceNotFoundException;

@Service
public class MedicineService {

    private final MedicineRepository medicineRepository;
    private final PharmacyRepository pharmacyRepository;
    private final UserRepository userRepository;

    public MedicineService(
            MedicineRepository medicineRepository,
            PharmacyRepository pharmacyRepository,
            UserRepository userRepository) {

        this.medicineRepository = medicineRepository;
        this.pharmacyRepository = pharmacyRepository;
        this.userRepository = userRepository;
    }

    // Find pharmacy belonging to logged-in user
    private Pharmacy getPharmacyForUser(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new ResourceNotFoundException("User not found")
                );

        if (user.getRole() != Role.PHARMACY) {
            throw new AccessDeniedException(
                "Only pharmacy users can manage medicines"
            );
        }

        return pharmacyRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Pharmacy profile not found"
                    )
                );
    }

    // Check medicine ownership
    private Medicine getMedicineForPharmacy(Long id, String email) {

        Pharmacy pharmacy = getPharmacyForUser(email);
        Medicine medicine = getMedicineById(id);

        if (medicine.getPharmacy() == null ||
                !medicine.getPharmacy().getId().equals(pharmacy.getId())) {

            throw new AccessDeniedException(
                "You cannot access another pharmacy's medicine"
            );
        }

        return medicine;
    }

    // Add medicine under logged-in pharmacy
    public Medicine addMedicine(Medicine medicine, String email) {

        Pharmacy pharmacy = getPharmacyForUser(email);

        medicine.setPharmacy(pharmacy);

        return medicineRepository.save(medicine);
    }

    // Get medicines belonging to logged-in pharmacy
    public List<Medicine> getMedicinesByPharmacy(String email) {

        Pharmacy pharmacy = getPharmacyForUser(email);

        return medicineRepository.findByPharmacyId(pharmacy.getId());
    }

    // Search medicines by name and city
    public List<Medicine> searchMedicines(String name, String city) {

        String medicineName =
                (name == null || name.isBlank()) ? null : name.trim();

        String pharmacyCity =
                (city == null || city.isBlank()) ? null : city.trim();

        return medicineRepository.searchMedicines(
                medicineName,
                pharmacyCity
        );
    }

    // Get medicine by ID for logged-in pharmacy
    public Medicine getMedicineByIdForPharmacy(
            Long id, String email) {

        return getMedicineForPharmacy(id, email);
    }

    // Update medicine belonging to logged-in pharmacy
    public Medicine updateMedicine(
            Long id, Medicine updatedMedicine, String email) {

        Medicine existingMedicine =
                getMedicineForPharmacy(id, email);

        existingMedicine.setName(updatedMedicine.getName());
        existingMedicine.setDescription(updatedMedicine.getDescription());
        existingMedicine.setManufacturer(updatedMedicine.getManufacturer());
        existingMedicine.setPrice(updatedMedicine.getPrice());
        existingMedicine.setQuantity(updatedMedicine.getQuantity());
        existingMedicine.setExpiryDate(updatedMedicine.getExpiryDate());

        return medicineRepository.save(existingMedicine);
    }

    // Delete medicine belonging to logged-in pharmacy
    public void deleteMedicine(Long id, String email) {

        Medicine medicine = getMedicineForPharmacy(id, email);

        medicineRepository.delete(medicine);
    }

    // Get all medicines
    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    // Get medicine by ID
    public Medicine getMedicineById(Long id) {

        return medicineRepository.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Medicine not found with ID: " + id
                    )
                );
    }

    // Existing update method
    public Medicine updateMedicine(
            Long id, Medicine updatedMedicine) {

        Medicine existingMedicine = getMedicineById(id);

        existingMedicine.setName(updatedMedicine.getName());
        existingMedicine.setDescription(updatedMedicine.getDescription());
        existingMedicine.setManufacturer(updatedMedicine.getManufacturer());
        existingMedicine.setPrice(updatedMedicine.getPrice());
        existingMedicine.setQuantity(updatedMedicine.getQuantity());
        existingMedicine.setExpiryDate(updatedMedicine.getExpiryDate());

        return medicineRepository.save(existingMedicine);
    }

    // Existing delete method
    public void deleteMedicine(Long id) {

        Medicine medicine = getMedicineById(id);

        medicineRepository.delete(medicine);
    }
}


package com.medicine.medicine_app.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.medicine.medicine_app.entity.Pharmacy;

public interface PharmacyRepository extends JpaRepository<Pharmacy, Long> {

    Optional<Pharmacy> findByLicenseNumber(String licenseNumber);

    Optional<Pharmacy> findByUserId(Long userId);

    boolean existsByLicenseNumber(String licenseNumber);

}


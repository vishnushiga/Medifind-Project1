
package com.medicine.medicine_app.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.medicine.medicine_app.entity.Medicine;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {

    List<Medicine> findByPharmacyId(Long pharmacyId);

    @Query("""
        SELECT m FROM Medicine m
        LEFT JOIN m.pharmacy p
        WHERE (:name IS NULL OR
               LOWER(m.name) LIKE LOWER(CONCAT('%', :name, '%')))
        AND (:city IS NULL OR
             LOWER(p.city) = LOWER(:city))
        """)
    List<Medicine> searchMedicines(
            @Param("name") String name,
            @Param("city") String city
    );
}

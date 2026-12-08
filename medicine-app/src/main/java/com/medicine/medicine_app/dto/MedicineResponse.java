
package com.medicine.medicine_app.dto;

import java.time.LocalDate;

public class MedicineResponse {

    private Long id;
    private String name;
    private String description;
    private String manufacturer;
    private Double price;
    private Integer quantity;
    private LocalDate expiryDate;

    private Long pharmacyId;
    private String pharmacyName;
    private String address;
    private String city;
    private String state;
    private String pincode;

    public MedicineResponse() {
    }

    public MedicineResponse(
            Long id,
            String name,
            String description,
            String manufacturer,
            Double price,
            Integer quantity,
            LocalDate expiryDate,
            Long pharmacyId,
            String pharmacyName,
            String address,
            String city,
            String state,
            String pincode) {

        this.id = id;
        this.name = name;
        this.description = description;
        this.manufacturer = manufacturer;
        this.price = price;
        this.quantity = quantity;
        this.expiryDate = expiryDate;
        this.pharmacyId = pharmacyId;
        this.pharmacyName = pharmacyName;
        this.address = address;
        this.city = city;
        this.state = state;
        this.pincode = pincode;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public Double getPrice() {
        return price;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public LocalDate getExpiryDate() {
        return expiryDate;
    }

    public Long getPharmacyId() {
        return pharmacyId;
    }

    public String getPharmacyName() {
        return pharmacyName;
    }

    public String getAddress() {
        return address;
    }

    public String getCity() {
        return city;
    }

    public String getState() {
        return state;
    }

    public String getPincode() {
        return pincode;
    }
}

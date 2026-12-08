
package com.medicine.medicine_app.dto;

public class PharmacyResponse {

    private Long id;
    private String pharmacyName;
    private String licenseNumber;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private Long userId;
    private String email;

    public PharmacyResponse() {
    }

    public PharmacyResponse(
            Long id,
            String pharmacyName,
            String licenseNumber,
            String address,
            String city,
            String state,
            String pincode,
            Long userId,
            String email) {

        this.id = id;
        this.pharmacyName = pharmacyName;
        this.licenseNumber = licenseNumber;
        this.address = address;
        this.city = city;
        this.state = state;
        this.pincode = pincode;
        this.userId = userId;
        this.email = email;
    }

    public Long getId() {
        return id;
    }

    public String getPharmacyName() {
        return pharmacyName;
    }

    public String getLicenseNumber() {
        return licenseNumber;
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

    public Long getUserId() {
        return userId;
    }

    public String getEmail() {
        return email;
    }
}


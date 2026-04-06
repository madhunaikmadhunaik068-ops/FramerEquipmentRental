package com.farmer.equipmentrental.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class RentalRequest {
    private Long customerId;
    private Long equipmentId;
    private LocalDate startDate;
    private LocalDate endDate;
}

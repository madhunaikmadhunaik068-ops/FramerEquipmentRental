package com.farmer.equipmentrental.service;

import com.farmer.equipmentrental.entity.Equipment;
import com.farmer.equipmentrental.entity.Rental;
import com.farmer.equipmentrental.entity.User;
import com.farmer.equipmentrental.repository.EquipmentRepository;
import com.farmer.equipmentrental.repository.RentalRepository;
import com.farmer.equipmentrental.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RentalService {

    private final RentalRepository rentalRepository;
    private final UserRepository userRepository;
    private final EquipmentRepository equipmentRepository;

    public Rental createRental(Long customerId, Long equipmentId, LocalDate startDate, LocalDate endDate) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found with id: " + customerId));

        Equipment equipment = equipmentRepository.findById(equipmentId)
                .orElseThrow(() -> new RuntimeException("Equipment not found with id: " + equipmentId));

        if (!equipment.isAvailable()) {
            throw new RuntimeException("Equipment is not available for rental");
        }

        equipment.setAvailable(false);
        equipmentRepository.save(equipment);

        Rental rental = new Rental();
        rental.setCustomer(customer);
        rental.setEquipment(equipment);
        rental.setStartDate(startDate);
        rental.setEndDate(endDate);
        rental.setStatus("RENTED");

        return rentalRepository.save(rental);
    }

    public Rental returnRental(Long rentalId) {
        Rental rental = rentalRepository.findById(rentalId)
                .orElseThrow(() -> new RuntimeException("Rental not found with id: " + rentalId));

        if ("RETURNED".equals(rental.getStatus())) {
            throw new RuntimeException("Rental already returned");
        }

        rental.setStatus("RETURNED");
        rental.getEquipment().setAvailable(true);
        equipmentRepository.save(rental.getEquipment());

        return rentalRepository.save(rental);
    }

    public List<Rental> getAllRentals() {
        return rentalRepository.findAll();
    }

    public Rental getRentalById(Long id) {
        return rentalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rental not found with id: " + id));
    }
}

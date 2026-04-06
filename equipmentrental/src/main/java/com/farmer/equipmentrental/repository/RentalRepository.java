package com.farmer.equipmentrental.repository;

import com.farmer.equipmentrental.entity.Rental;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RentalRepository extends JpaRepository<Rental, Long> {
}

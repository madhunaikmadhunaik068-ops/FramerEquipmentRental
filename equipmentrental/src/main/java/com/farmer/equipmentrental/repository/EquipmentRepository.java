package com.farmer.equipmentrental.repository;

import com.farmer.equipmentrental.entity.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
}

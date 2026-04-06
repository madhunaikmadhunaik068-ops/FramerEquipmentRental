package com.farmer.equipmentrental.service;

import com.farmer.equipmentrental.entity.Equipment;
import com.farmer.equipmentrental.repository.EquipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;

    public List<Equipment> getAllEquipment() {
        return equipmentRepository.findAll();
    }

    public Equipment getEquipmentById(Long id) {
        return equipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipment not found with id: " + id));
    }

    public Equipment addEquipment(Equipment equipment) {
        return equipmentRepository.save(equipment);
    }

    public Equipment updateEquipment(Long id, Equipment updated) {
        Equipment existing = getEquipmentById(id);
        existing.setEquipmentName(updated.getEquipmentName());
        existing.setDescription(updated.getDescription());
        existing.setPricePerDay(updated.getPricePerDay());
        existing.setAvailable(updated.isAvailable());
        return equipmentRepository.save(existing);
    }

    public void deleteEquipment(Long id) {
        equipmentRepository.deleteById(id);
    }
}

package com.workshop.portal.controller;

import com.workshop.portal.entity.Workshop;
import com.workshop.portal.service.WorkshopService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workshops")
public class WorkshopController {

    @Autowired
    private WorkshopService workshopService;

    @GetMapping
    public List<Workshop> getAllWorkshops() {
        return workshopService.getAllWorkshops();
    }

    @GetMapping("/{id}")
    public Workshop getWorkshop(@PathVariable Long id) {
        return workshopService.getWorkshopById(id);
    }

    @PostMapping
    public ResponseEntity<Workshop> createWorkshop(@Valid @RequestBody Workshop workshop) {
        return ResponseEntity.ok(workshopService.createWorkshop(workshop));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Workshop> updateWorkshop(@PathVariable Long id, @Valid @RequestBody Workshop workshop) {
        return ResponseEntity.ok(workshopService.updateWorkshop(id, workshop));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWorkshop(@PathVariable Long id) {
        workshopService.deleteWorkshop(id);
        return ResponseEntity.noContent().build();
    }
}

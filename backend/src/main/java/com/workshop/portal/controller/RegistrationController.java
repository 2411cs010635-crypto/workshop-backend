package com.workshop.portal.controller;

import com.workshop.portal.entity.Registration;
import com.workshop.portal.service.RegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/registrations")
public class RegistrationController {

    @Autowired
    private RegistrationService registrationService;

    @GetMapping
    public List<Registration> getAllRegistrations() {
        return registrationService.getAllRegistrations();
    }

    @GetMapping("/{id}")
    public Registration getRegistration(@PathVariable Long id) {
        return registrationService.getRegistrationById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<Registration> getByStudent(@PathVariable Long studentId) {
        return registrationService.getRegistrationsByStudent(studentId);
    }

    @GetMapping("/workshop/{workshopId}")
    public List<Registration> getByWorkshop(@PathVariable Long workshopId) {
        return registrationService.getRegistrationsByWorkshop(workshopId);
    }

    // body: { "studentId": 1, "workshopId": 2 }
    @PostMapping
    public ResponseEntity<Registration> register(@RequestBody Map<String, Long> body) {
        Long studentId = body.get("studentId");
        Long workshopId = body.get("workshopId");
        return ResponseEntity.ok(registrationService.registerStudentForWorkshop(studentId, workshopId));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Void> cancel(@PathVariable Long id) {
        registrationService.cancelRegistration(id);
        return ResponseEntity.noContent().build();
    }
}

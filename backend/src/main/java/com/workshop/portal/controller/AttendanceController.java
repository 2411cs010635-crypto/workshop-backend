package com.workshop.portal.controller;

import com.workshop.portal.entity.Attendance;
import com.workshop.portal.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @GetMapping("/workshop/{workshopId}")
    public List<Attendance> getByWorkshop(@PathVariable Long workshopId) {
        return attendanceService.getAttendanceByWorkshop(workshopId);
    }

    @GetMapping("/registration/{registrationId}")
    public Attendance getByRegistration(@PathVariable Long registrationId) {
        return attendanceService.getByRegistration(registrationId);
    }

    // body: { "registrationId": 1, "present": true }
    @PostMapping("/mark")
    public ResponseEntity<Attendance> mark(@RequestBody Map<String, Object> body) {
        Long registrationId = Long.valueOf(body.get("registrationId").toString());
        boolean present = Boolean.parseBoolean(body.get("present").toString());
        return ResponseEntity.ok(attendanceService.markAttendance(registrationId, present));
    }
}

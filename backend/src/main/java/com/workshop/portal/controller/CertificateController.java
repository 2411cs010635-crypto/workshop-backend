package com.workshop.portal.controller;

import com.workshop.portal.entity.Certificate;
import com.workshop.portal.service.CertificateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/certificates")
public class CertificateController {

    @Autowired
    private CertificateService certificateService;

    @PostMapping("/generate/{registrationId}")
    public ResponseEntity<Certificate> generate(@PathVariable Long registrationId) {
        return ResponseEntity.ok(certificateService.generateCertificate(registrationId));
    }

    @GetMapping("/registration/{registrationId}")
    public Certificate getByRegistration(@PathVariable Long registrationId) {
        return certificateService.getByRegistration(registrationId);
    }

    @GetMapping("/download/{registrationId}")
    public ResponseEntity<Resource> download(@PathVariable Long registrationId) {
        Resource file = certificateService.loadCertificateFile(registrationId);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + file.getFilename() + "\"")
                .body(file);
    }
}

package com.workshop.portal.controller;

import com.workshop.portal.entity.Payment;
import com.workshop.portal.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/{id}")
    public Payment getPayment(@PathVariable Long id) {
        return paymentService.getPaymentById(id);
    }

    @GetMapping("/registration/{registrationId}")
    public Payment getByRegistration(@PathVariable Long registrationId) {
        return paymentService.getPaymentByRegistration(registrationId);
    }

    // body: { "registrationId": 1, "method": "UPI" }
    @PostMapping("/pay")
    public ResponseEntity<Payment> pay(@RequestBody Map<String, String> body) {
        Long registrationId = Long.valueOf(body.get("registrationId"));
        Payment.PaymentMethod method = Payment.PaymentMethod.valueOf(body.get("method").toUpperCase());
        return ResponseEntity.ok(paymentService.processPayment(registrationId, method));
    }
}

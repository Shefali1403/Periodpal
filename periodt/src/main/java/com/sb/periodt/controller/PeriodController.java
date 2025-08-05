package com.sb.periodt.controller;

import com.sb.periodt.model.Period;
import com.sb.periodt.service.PeriodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/period")
@CrossOrigin(origins = "http://localhost:5173")
public class PeriodController {
  @Autowired
    private PeriodService periodService;
  @PostMapping("/add")
    public ResponseEntity<Period> addPeriod(@RequestBody Period period){
      return ResponseEntity.ok(periodService.addPeriod(period));
  }
  @GetMapping("/all/{userId}")
    public ResponseEntity<List<Period>> getPeriods(@PathVariable Long userId){
      return ResponseEntity.ok(periodService.getAllPeriods(userId));
  }
}

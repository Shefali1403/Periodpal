package com.sb.periodt.controller;
import com.sb.periodt.service.HistoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;


@RestController
@RequestMapping("/api/history")
@CrossOrigin(origins = "http://localhost:5173")
public class HistoryController {
  @Autowired
    private HistoryService historyService;
  @GetMapping("/user/{userId}")
    public ResponseEntity<Map<String, Object>> getHistory(@PathVariable Long userId){
      return ResponseEntity.ok(historyService.getUserHistory(userId));
  }
}

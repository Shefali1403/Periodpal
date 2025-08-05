package com.sb.periodt.controller;

import com.sb.periodt.model.Note;
import com.sb.periodt.service.NoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "http://localhost:5173")
public class NoteController {
   @Autowired
    private NoteService noteService;
   @PostMapping("/add")
    public ResponseEntity<Note> addNote(@RequestBody Note note){
       return ResponseEntity.ok(noteService.addNote(note));
   }
   @GetMapping("/user/{userId}")
    public ResponseEntity<List<Note>> getNotes(@PathVariable Long userId){
       return ResponseEntity.ok(noteService.getUserNotes(userId));
   }
}

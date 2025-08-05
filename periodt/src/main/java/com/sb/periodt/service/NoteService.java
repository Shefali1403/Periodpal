package com.sb.periodt.service;

import com.sb.periodt.model.Note;
import com.sb.periodt.repository.NoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NoteService {
    @Autowired
    NoteRepository noteRepository;
    public Note addNote(Note note){
        return noteRepository.save(note);
    }
    public List<Note> getUserNotes(Long userId){
        return noteRepository.findByUserId(userId);
    }
}

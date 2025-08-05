package com.sb.periodt.service;

import com.sb.periodt.repository.NoteRepository;
import com.sb.periodt.repository.PeriodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class HistoryService {
    @Autowired
    private PeriodRepository periodRepository;
    @Autowired
    private NoteRepository noteRepository;
    public Map<String, Object> getUserHistory(Long userId){
        Map<String, Object> history=new HashMap<>();
        history.put("periods", periodRepository.findByUserId(userId));
        history.put("notes", noteRepository.findByUserId(userId));
        return history;
    }
}


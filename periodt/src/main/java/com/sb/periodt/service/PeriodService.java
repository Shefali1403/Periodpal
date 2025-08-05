package com.sb.periodt.service;

import com.sb.periodt.model.Period;
import com.sb.periodt.repository.PeriodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PeriodService {
    @Autowired
    private PeriodRepository periodRepository;
    public Period addPeriod(Period period){
        return periodRepository.save(period);
    }
    public List<Period> getAllPeriods(Long userId){
        return periodRepository.findByUserId(userId);
    }
}

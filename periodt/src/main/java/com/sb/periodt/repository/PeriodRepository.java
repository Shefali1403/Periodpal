package com.sb.periodt.repository;

import com.sb.periodt.model.Period;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PeriodRepository extends JpaRepository<Period, Long> {
    List<Period> findByUserId(Long userId);
}

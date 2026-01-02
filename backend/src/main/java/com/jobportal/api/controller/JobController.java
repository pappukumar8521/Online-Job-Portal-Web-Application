package com.jobportal.api.controller;

import com.jobportal.api.dto.JobDto;
import com.jobportal.api.model.Application;
import com.jobportal.api.model.Job;
import com.jobportal.api.service.ApplicationService;
import com.jobportal.api.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/jobs")
public class JobController {
    @Autowired
    JobService jobService;

    @Autowired
    ApplicationService applicationService;

    @GetMapping
    public List<Job> getAllJobs() {
        return jobService.getAllJobs();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable Long id) {
        return jobService.getJobById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_RECRUITER')")
    public ResponseEntity<?> postJob(@RequestBody JobDto jobDto) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return ResponseEntity.ok(jobService.postJob(jobDto, email));
    }

    @PostMapping("/apply/{jobId}")
    @PreAuthorize("hasAuthority('ROLE_SEEKER')")
    public ResponseEntity<?> applyJob(@PathVariable Long jobId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        try {
            return ResponseEntity.ok(applicationService.applyForJob(jobId, email));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}

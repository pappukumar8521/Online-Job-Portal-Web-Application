package com.jobportal.api.service;

import com.jobportal.api.model.Application;
import com.jobportal.api.model.Job;
import com.jobportal.api.model.User;
import com.jobportal.api.repository.ApplicationRepository;
import com.jobportal.api.repository.JobRepository;
import com.jobportal.api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {
    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    public Application applyForJob(Long jobId, String email) {
        User seeker = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (applicationRepository.findByJobAndSeeker(job, seeker).isPresent()) {
            throw new RuntimeException("Already applied to this job");
        }

        Application application = new Application();
        application.setJob(job);
        application.setSeeker(seeker);

        return applicationRepository.save(application);
    }

    public List<Application> getMyApplications(String email) {
        User seeker = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return applicationRepository.findBySeeker(seeker);
    }
}

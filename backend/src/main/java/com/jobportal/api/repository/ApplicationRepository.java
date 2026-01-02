package com.jobportal.api.repository;

import com.jobportal.api.model.Application;
import com.jobportal.api.model.Job;
import com.jobportal.api.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findBySeeker(User seeker);

    List<Application> findByJob(Job job);

    Optional<Application> findByJobAndSeeker(Job job, User seeker);
}

package com.jobportal.api.dto;

public class JobDto {
    private String title;
    private String description;
    private String skills;
    private String location;

    // Constructors
    public JobDto() {
    }

    public JobDto(String title, String description, String skills, String location) {
        this.title = title;
        this.description = description;
        this.skills = skills;
        this.location = location;
    }

    // Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}

package com.example.StudentHub.controller;

import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class StudentController {

    // Static lists holding sample data for classes, assignments, and announcements.
    // In a real application, this data would typically be fetched from a database or external service.
    private static final List<Map<String, Object>> CLASSES = Arrays.asList(
        Map.of(
            "id", 1,
            "name", "Computer Science 101",
            "time", "9:00 AM",
            "location", "Room B201",
            "instructor", "Dr. Smith"
        ),
        Map.of(
            "id", 2,
            "name", "Advanced Mathematics",
            "time", "11:30 AM",
            "location", "Room A105",
            "instructor", "Prof. Johnson"
        ),
        Map.of(
            "id", 3,
            "name", "Web Development Workshop",
            "time", "2:00 PM",
            "location", "Lab C301",
            "instructor", "Dr. Garcia"
        )
    );

    private static final List<Map<String, Object>> ASSIGNMENTS = Arrays.asList(
        Map.of(
            "id", 1,
            "title", "Research Paper",
            "course", "Computer Science 101",
            "dueDate", "2025-04-13",
            "status", "Due in 2 days"
        ),
        Map.of(
            "id", 2,
            "title", "Problem Set 3",
            "course", "Advanced Mathematics",
            "dueDate", "2025-04-12",
            "status", "Due tomorrow"
        ),
        Map.of(
            "id", 3,
            "title", "Project Milestone",
            "course", "Web Development Workshop",
            "dueDate", "2025-04-16",
            "status", "Due in 5 days"
        )
    );

    private static final List<Map<String, Object>> ANNOUNCEMENTS = Arrays.asList(
        Map.of(
            "id", 1,
            "title", "Spring Break Schedule",
            "author", "Campus Admin",
            "date", "2025-04-09",
            "timeAgo", "2 days ago",
            "content", "All classes will be suspended during spring break from April 18-26. Campus facilities will remain open with limited hours."
        ),
        Map.of(
            "id", 2,
            "title", "Library Extended Hours",
            "author", "Library Services",
            "date", "2025-04-04",
            "timeAgo", "1 week ago",
            "content", "The main library will extend hours until midnight during finals week. Study rooms can be reserved online."
        )
    );

    /**
     * Retrieves combined data for the student dashboard, including current classes,
     * upcoming assignments, and recent announcements.
     * @return A map containing lists of classes, assignments, and announcements.
     */
    @GetMapping("/student/dashboard")
    public Map<String, Object> getDashboard() {
        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("classes", CLASSES);
        dashboard.put("assignments", ASSIGNMENTS);
        dashboard.put("announcements", ANNOUNCEMENTS);
        return dashboard;
    }

    /**
     * Retrieves a list of all classes the student is enrolled in.
     * @return A list of maps, where each map represents a class.
     */
    @GetMapping("/student/classes")
    public List<Map<String, Object>> getClasses() {
        return CLASSES;
    }

    /**
     * Retrieves a list of all assignments for the student.
     * @return A list of maps, where each map represents an assignment.
     */
    @GetMapping("/student/assignments")
    public List<Map<String, Object>> getAssignments() {
        return ASSIGNMENTS;
    }

    /**
     * Retrieves a list of all campus announcements.
     * @return A list of maps, where each map represents an announcement.
     */
    @GetMapping("/student/announcements")
    public List<Map<String, Object>> getAnnouncements() {
        return ANNOUNCEMENTS;
    }

    /**
     * Provides a simple health check endpoint for monitoring the API status.
     * @return A map indicating the service status ('UP') and name.
     */
    @GetMapping("/health")
    public Map<String, String> healthCheck() {
        return Map.of("status", "UP", "service", "Student Hub API");
    }
}
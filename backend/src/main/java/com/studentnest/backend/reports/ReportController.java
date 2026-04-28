package com.studentnest.backend.reports;

import com.studentnest.backend.auth.CurrentUserService;
import com.studentnest.backend.auth.UserIdentity;
import com.studentnest.backend.users.UserService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reports")
public class ReportController
{
    private final CurrentUserService currentUserService;
    private final ReportRepository reportRepository;
    private final UserService userService;

    public ReportController(
            CurrentUserService currentUserService,
            ReportRepository reportRepository,
            UserService userService
    ) {
        this.currentUserService = currentUserService;
        this.reportRepository = reportRepository;
        this.userService = userService;
    }

    @PostMapping
    public Map<String, Object> submitReport(@RequestBody Report report, HttpServletRequest request)
    {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        userService.upsert(identity);

        report.setReporterUid(identity.uid());
        report.setReporterEmail(identity.email().toLowerCase());
        Report savedReport = reportRepository.save(report);

        return Map.of("ok", true, "id", savedReport.getId());
    }
}

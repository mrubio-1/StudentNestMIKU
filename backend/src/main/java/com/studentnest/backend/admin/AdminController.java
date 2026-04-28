package com.studentnest.backend.admin;

import com.studentnest.backend.listings.Listing;
import com.studentnest.backend.listings.ListingRepository;
import com.studentnest.backend.messages.Conversation;
import com.studentnest.backend.messages.ConversationRepository;
import com.studentnest.backend.messages.Message;
import com.studentnest.backend.messages.MessageRepository;
import com.studentnest.backend.profiles.Profile;
import com.studentnest.backend.profiles.ProfileRepository;
import com.studentnest.backend.reports.Report;
import com.studentnest.backend.reports.ReportRepository;
import com.studentnest.backend.users.User;
import com.studentnest.backend.users.UserRepository;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController
{
    private final ConversationRepository conversationRepository;
    private final ListingRepository listingRepository;
    private final MessageRepository messageRepository;
    private final ProfileRepository profileRepository;
    private final ReportRepository reportRepository;
    private final UserRepository userRepository;

    public AdminController(
            ConversationRepository conversationRepository,
            ListingRepository listingRepository,
            MessageRepository messageRepository,
            ProfileRepository profileRepository,
            ReportRepository reportRepository,
            UserRepository userRepository
    ) {
        this.conversationRepository = conversationRepository;
        this.listingRepository = listingRepository;
        this.messageRepository = messageRepository;
        this.profileRepository = profileRepository;
        this.reportRepository = reportRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/users")
    public List<User> getUsers()
    {
        return userRepository.findAll();
    }

    @GetMapping("/profiles")
    public List<Profile> getProfiles()
    {
        return profileRepository.findAll();
    }

    @GetMapping("/listings")
    public List<Listing> getListings()
    {
        return listingRepository.findAll();
    }

    @GetMapping("/conversations")
    public List<Conversation> getConversations()
    {
        return conversationRepository.findAll();
    }

    @GetMapping("/messages")
    public List<Message> getMessages()
    {
        return messageRepository.findAll();
    }

    @GetMapping("/reports")
    public List<Report> getReports()
    {
        return reportRepository.findAll();
    }

    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable Long id)
    {
        userRepository.deleteById(id);
    }

    @DeleteMapping("/profiles/{id}")
    public void deleteProfile(@PathVariable Long id)
    {
        profileRepository.deleteById(id);
    }

    @DeleteMapping("/listings/{id}")
    public void deleteListing(@PathVariable Long id)
    {
        listingRepository.deleteById(id);
    }

    @DeleteMapping("/conversations/{id}")
    public void deleteConversation(@PathVariable Long id)
    {
        conversationRepository.deleteById(id);
    }

    @DeleteMapping("/messages/{id}")
    public void deleteMessage(@PathVariable Long id)
    {
        messageRepository.deleteById(id);
    }

    @DeleteMapping("/reports/{id}")
    public void deleteReport(@PathVariable Long id)
    {
        reportRepository.deleteById(id);
    }

    @DeleteMapping("/reset")
    public Map<String, Boolean> deleteAllData()
    {
        reportRepository.deleteAll();
        conversationRepository.deleteAll();
        listingRepository.deleteAll();
        profileRepository.deleteAll();
        userRepository.deleteAll();

        return Map.of("ok", true);
    }
}

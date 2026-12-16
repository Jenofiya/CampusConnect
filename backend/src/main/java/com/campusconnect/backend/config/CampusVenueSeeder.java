package com.campusconnect.backend.config;

import java.util.List;
import java.util.Random;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.campusconnect.backend.entity.CampusVenue;
import com.campusconnect.backend.repository.CampusVenueRepository;

@Component
public class CampusVenueSeeder implements CommandLineRunner {

    private final CampusVenueRepository repository;

    public CampusVenueSeeder(CampusVenueRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {

        List<Location> locations = List.of(

            // ADMINISTRATION
            new Location("Administrative Block", "Administrative Zone", "ADMINISTRATION"),
            new Location("Colonel Dr. Jeppiaar Memorial", "Administrative Zone", "ADMINISTRATION"),
            new Location("Reception Block", "Administrative Zone", "ADMINISTRATION"),
            new Location("Controller of Examination", "Administrative Zone", "ADMINISTRATION"),
            new Location("Auditorium Block", "Administrative Zone", "AUDITORIUM"),
            new Location("Central Library", "Library", "LIBRARY"),

            // RESEARCH
            new Location("International Research Centre", "Research Zone", "RESEARCH"),
            new Location("Colonel Dr. Jeppiaar Research Park", "Research Zone", "RESEARCH"),

            // ACADEMIC BLOCKS AND DEPARTMENTS
            new Location("Class Room Block 01", "Academic Zone", "ACADEMIC"),
            new Location("Department of Computer Science and Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Department of Electronics and Communication Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Computer Science Laboratory", "Laboratory Zone", "LABORATORY"),
            new Location("Department of Electrical and Electronics Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Department of Mechanical Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Machine Shop and Drawing Hall", "Laboratory Zone", "LABORATORY"),
            new Location("Bio Medical Laboratory", "Laboratory Zone", "LABORATORY"),
            new Location("Department of Information Technology", "Academic Zone", "ACADEMIC"),
            new Location("Fluid Mechanics Laboratory", "Laboratory Zone", "LABORATORY"),
            new Location("Computer Aided Manufacturing Laboratory", "Laboratory Zone", "LABORATORY"),
            new Location("Thermal Laboratory", "Laboratory Zone", "LABORATORY"),
            new Location("Department of Chemical Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Department of Aeronautical Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 02", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 03", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 04", "Academic Zone", "ACADEMIC"),
            new Location("Student Activity Centre", "Academic Zone", "ACTIVITY"),
            new Location("Class Room Block 06", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 07", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 08", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 14", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 15", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 16", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 18", "Academic Zone", "ACADEMIC"),
            new Location("Class Room Block 19", "Academic Zone", "ACADEMIC"),
            new Location("Department of Physics, Chemistry and Mathematics", "Academic Zone", "ACADEMIC"),
            new Location("Department of Civil Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Department of Visual Communication", "Academic Zone", "ACADEMIC"),
            new Location("Department of Biotechnology and Biomedical Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Department of Automobile Engineering", "Academic Zone", "ACADEMIC"),
            new Location("Law Moot Court and Classrooms", "Academic Zone", "ACADEMIC"),
            new Location("School of Law", "Academic Zone", "ACADEMIC"),
            new Location("School of Pharmacy", "Academic Zone", "ACADEMIC"),
            new Location("School of Management Studies", "Academic Zone", "ACADEMIC"),
            new Location("Department of Architecture", "Academic Zone", "ACADEMIC"),
            new Location("Department of Fashion Design", "Academic Zone", "ACADEMIC"),
            new Location("School of Nursing", "Academic Zone", "ACADEMIC"),
            new Location("Dental College and Hospital", "Medical Zone", "MEDICAL"),

            // BANK
            new Location("Indian Bank", "Banking Zone", "BANK"),

            // HOSTELS AND FOOD FACILITIES
            new Location("Boys Mess Hall", "Mess Zone", "FOOD"),
            new Location("Girls Mess Hall", "Mess Zone", "FOOD"),
            new Location("Canteen", "Food Zone", "FOOD"),
            new Location("Dr. M. Gopalakrishnan Boys Hostel and Indoor Court", "Boys Hostel Zone", "HOSTEL"),
            new Location("Dr. MGR Illam Boys Hostel", "Boys Hostel Zone", "HOSTEL"),
            new Location("Col. Dr. Jeppiaar Illam Boys Hostel", "Boys Hostel Zone", "HOSTEL"),
            new Location("St. Antony's Illam Boys Hostel", "Boys Hostel Zone", "HOSTEL"),
            new Location("Second Year Boys Hostel", "Boys Hostel Zone", "HOSTEL"),
            new Location("Final Year Boys Hostel", "Boys Hostel Zone", "HOSTEL"),
            new Location("Dental UG and PG Hostel", "Hostel Zone", "HOSTEL"),
            new Location("International Hostel", "Hostel Zone", "HOSTEL"),
            new Location("Panimallar Illam Girls Hostel", "Girls Hostel Zone", "HOSTEL"),
            new Location("Final Year Girls Hostel", "Girls Hostel Zone", "HOSTEL"),
            new Location("Immaculate Mary Illam Girls Hostel", "Girls Hostel Zone", "HOSTEL"),
            new Location("St. Mother Teresa Illam Girls Hostel", "Girls Hostel Zone", "HOSTEL"),
            new Location("Janakkiammal Illam Girls Hostel", "Girls Hostel Zone", "HOSTEL"),
            new Location("Mother of Rosary Illam Girls Hostel", "Girls Hostel Zone", "HOSTEL"),
            new Location("Second Year Girls Hostel", "Girls Hostel Zone", "HOSTEL"),

            // OTHER FACILITIES
            new Location("Open Air Theatre", "Campus Grounds", "AUDITORIUM"),
            new Location("Church", "Campus Grounds", "RELIGIOUS"),
            new Location("Transport Block", "Transport Zone", "TRANSPORT"),
            new Location("Meteorological Tower", "Research Zone", "RESEARCH"),
            new Location("Aero Hangar", "Aeronautical Zone", "LABORATORY"),
            new Location("Sewage Treatment Plant", "Utility Zone", "UTILITY")
        );

        int added = 0;

        // STEP 1: Seed campus locations
        for (Location location : locations) {

            if (repository.existsByVenueName(location.name())) {
                continue;
            }

            CampusVenue venue = new CampusVenue();

            venue.setVenueName(location.name());
            venue.setBuilding(location.building());

            venue.setDescription(
                "Official campus location listed in the Sathyabama campus map."
            );

            venue.setCategory(location.category());
            venue.setLocationType("FACILITY");
            venue.setCapacity(1);
            venue.setAvailable(false);

            venue.setLatitude(null);
            venue.setLongitude(null);

            repository.save(venue);
            added++;
        }

        // STEP 2: Assign demonstration coordinates
        Random random = new Random(20261216L);

        List<CampusVenue> allVenues = repository.findAll();

        int coordinatesAdded = 0;

        for (CampusVenue venue : allVenues) {

            if (venue.getLatitude() == null ||
                venue.getLongitude() == null) {

                double latitude =
                    12.872 + (random.nextDouble() * 0.003 - 0.0015);

                double longitude =
                    80.221 + (random.nextDouble() * 0.003 - 0.0015);

                venue.setLatitude(latitude);
                venue.setLongitude(longitude);

                repository.save(venue);
                coordinatesAdded++;
            }
        }

        // STEP 3: Print results
        System.out.println("------------------------------------");
        System.out.println("CAMPUS VENUE SEEDING COMPLETED");
        System.out.println("New locations added: " + added);
        System.out.println("Demo coordinates assigned: " + coordinatesAdded);
        System.out.println("Total campus venues: " + repository.count());
        System.out.println("------------------------------------");
    }

    private record Location(
        String name,
        String building,
        String category
    ) {}
}
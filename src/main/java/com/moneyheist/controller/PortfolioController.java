package com.moneyheist.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@Controller
public class PortfolioController {

    @GetMapping("/")
    public String portfolio(Model model) {

        // ── Personal Info ──────────────────────────────────────
        model.addAttribute("name", "BADAL RAJPUT");
        model.addAttribute("role", "Software Developer");
        model.addAttribute("email", "rajputbadal597@gmail.com");
        model.addAttribute("phone", "+91 8957704610");
        model.addAttribute("location", "Tirwa, Kannauj 209732");
        model.addAttribute("summary",
            "Motivated and detail-oriented Computer Science Engineering student with a strong " +
            "foundation in programming, data structures, and software development principles. " +
            "Skilled in C, C++, Java, Python, HTML and web technologies, with hands-on experience " +
            "in building academic and personal projects. Passionate about problem-solving, learning " +
            "new technologies, and applying theoretical knowledge to real-world applications.");

        // ── Social Links ──────────────────────────────────────
        model.addAttribute("github",    "https://github.com/Badalrajput2006");
        model.addAttribute("linkedin",  "https://linkedin.com/in/badal-rajput-ab8a15289");
        model.addAttribute("instagram", "https://www.instagram.com/badal_rajput_4_5");

        // ── Technical Skills ──────────────────────────────────
        model.addAttribute("techSkills", List.of(
            new Skill("Java",       "☕", 85),
            new Skill("C",          "©",  80),
            new Skill("C++",        "⚙",  80),
            new Skill("HTML",       "🌐", 75),
            new Skill("CSS",        "🎨", 70),
            new Skill("Python",     "🐍", 65),
            new Skill("A.I. Tools", "🤖", 70),
            new Skill("MySQL",      "🗄", 65)
        ));

        // ── Soft Skills ──────────────────────────────────────
        model.addAttribute("softSkills", List.of(
            "Team Work", "Leadership", "Quick Learner", "Problem Solving", "Adaptability"
        ));

        // ── Projects ─────────────────────────────────────────
        model.addAttribute("projects", List.of(
            new Project(
                "01",
                "Library Management System",
                "Java • JSP • Servlet • MySQL • Bootstrap",
                "A full-stack web-based system to manage books, users, and book assignments. " +
                "Implements authentication, role-based access, and book issue/return features. " +
                "Built a responsive UI with JSP, JSTL, Bootstrap and integrated MySQL. " +
                "Applied MVC architecture and modular programming for maintainable code.",
                "https://github.com/Badalrajput2006/Library_Management_Project_By_Badal_Rajput.git",
                new String[]{"Java", "JSP", "Servlet", "MySQL", "MVC", "Bootstrap"}
            ),
            new Project(
                "02",
                "La Casa de Papel — Portfolio",
                "React • Vite • CSS Animations • Canvas API",
                "A Money Heist themed interactive portfolio website featuring a custom canvas-based " +
                "mouse-trail image reveal effect, smooth CSS animations, and a cinematic red/gold " +
                "design language. Built with React and Vite, later converted to Java Spring Boot.",
                "https://github.com/Badalrajput2006",
                new String[]{"React", "Vite", "Canvas API", "CSS", "Spring Boot"}
            )
        ));

        // ── Education ────────────────────────────────────────
        model.addAttribute("education", List.of(
            new Education(
                "Krishna Institute of Technology",
                "B.Tech — Computer Science & Engineering",
                "2023 – 2027",
                "CGPA: 8.43"
            ),
            new Education(
                "Saraswati Vidhya Mandir Inter College",
                "Intermediate — U.P. Board",
                "2022 – 2023",
                ""
            ),
            new Education(
                "Saraswati Vidhya Mandir Inter College",
                "High School — U.P. Board",
                "2020 – 2021",
                ""
            )
        ));

        // ── Certifications ────────────────────────────────────
        model.addAttribute("certs", List.of(
            new Cert("Advance C Programming",      "RCPL",    "Apr 2024 – Jun 2024"),
            new Cert("Programming in C++",         "RCPL",    "Sept 2024 – Jan 2025"),
            new Cert("Python Programming",         "RCPL",    "Apr 2025 – Jul 2025"),
            new Cert("Software Development",       "Prodigy", "Apr 2025"),
            new Cert("C++ Programming",            "CodSoft", "Jan 2025"),
            new Cert("Advance Java",               "RCPL",    "Aug 2025 – Dec 2025"),
            new Cert("Clash Of Coders Hackathon",  "—",       "2025")
        ));
        model.addAttribute("bottomImage", "/images/badal-money-hiest.jpeg");
        model.addAttribute("topImage",    "/images/twoo.png");
        return "index";
    }

    // ── Inner record classes ──────────────────────────────────

    public record Skill(String name, String icon, int level) {}

    public record Project(String number, String title, String stack,
                          String description, String github, String[] tags) {}

    public record Education(String institution, String degree,
                            String year, String grade) {}

    public record Cert(String name, String issuer, String period) {}
}

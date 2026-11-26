/* ===== ΕΔΩ ΣΥΜΠΛΗΡΩΝΕΙΣ / ΑΛΛΑΖΕΙΣ ΤΑ ΚΕΙΜΕΝΑ ΣΟΥ =====
   (Μπορείς να τα αλλάζεις και μέσα από τη σελίδα, από το μενού ✎ Edit.)

   Κάθε περιοχή έχει ένα id (ίδιο σε όλα τα θέματα):
     personal, experience, education, soft, hard, languages, writing (νησί), repos
   Η "σκοτεινή" περιοχή (dark) είναι ανενεργή: δεν έχει κείμενο, εμφανίζει τον κακό του κάθε θέματος όταν πλησιάσεις.

   Σύνταξη κειμένου (ανάμεσα σε backticks `...`):
     ## Υπότιτλος   - στοιχείο λίστας (2 κενά στην αρχή = συνέχεια)   **έντονο**  *πλάγιο*  [κείμενο](https://...)  */
const OWNER = "Georgios Chatzipapas";

/* ---- Όνομα και υπότιτλος του site ---- */
const SITE_NAME = "Realms of George";
const SITE_SUB = "Interactive CV";

/* ---- GitHub: το username σου (προσυμπληρώνει το Sync στο ✎ Edit) ---- */
const GITHUB_USER = "";

/* ---- Χιόνι: αυτόματα από 1 Δεκεμβρίου έως 6 Ιανουαρίου [μήνας, μέρα] ---- */
const SNOW = { from: [12, 1], to: [1, 6] };

const SECTIONS = [
{ id: "personal", title: "Personal Info", text: `**Georgios Chatzipapas**
Computer Science Tutor │ Junior BI/Data Analyst

📍 Athens, Greece

Computer Science Tutor providing students tailored study programs meant to enhance their academic results. Passionate about extracting insights from data and well versed in data querying with SQL and visualization tools such as Tableau and Power BI. Skilled in cleaning and transforming large datasets for analysis, with strong analytical and problem-solving abilities that help identify trends and patterns.

Excellent communication and collaboration skills, facilitating effective cross-functional partnerships.

Seeking a junior data analyst role to apply my skills, learn from experienced professionals and contribute to data-driven decision-making processes.` },

{ id: "experience", title: "Work Experience", text: `- **Computer Science Tutor** – Positive Sign Tutorial Center
  *2026 – Present*
  Prepares lesson plans for each student’s individualized study plan and keeps a robust calendar of sessions.
- **Computer Science Tutor** – Evgnosia Tutorial Center
  *2025 – Present*
  Prepares lesson plans for each student’s individualized study plan and keeps a robust calendar of sessions.
- **Computer Science Tutor** – NIKA Educational Organization
  *2025 – Present*
  Prepares lesson plans for each student’s individualized study plan and keeps a robust calendar of sessions.
- **Computer Science Tutor** – Akadimos Tutorial Centers
  *2025 – 2026*
  Prepared lesson plans for each student’s individualized study plan and kept a robust calendar of sessions.
- **Computer Science Tutor** – Mentor Tutorial Center
  *2024 – Present*
  Prepares lesson plans for each student’s individualized study plan and keeps a robust calendar of sessions.
- **Computer Science Tutor** – Drimaropoulou Educational Center
  *2024 – Present*
  Prepares lesson plans for each student’s individualized study plan and keeps a robust calendar of sessions.
- **Computer Science Tutor** – Epignwsis, Athens
  *2022-09 – Present*
  Adjusts wording to students’ abilities, breaking technical information into easily understood terms; tracks and analyzes progress to give feedback to students, parents and educators.
- **Professor of Information Technology (part-time)** – Diakrotima, Athens
  *2022-09 – 2023-05*
  Organized schedules and tailored lessons to individual strengths and knowledge.
- **Computer Science Tutor** – En Taksi Education Centers, Athens
  *2020-06 – 2022-08*
  Tracked and analyzed student progress; explored software and online tools to enhance learning.
- **IT Professor** – Poukamisas Educational Group, Athens
  *2019-09 – 2020-05*
  Reviewed class material with students and incorporated technology into lessons of other subjects.
- **IT Professor (part-time)** – Self-employed, Athens
  *2016-09 – Present*
  Teaches the nationally examined courses AEPP (Informatics) of the General High School and Computer Networks, Computer Programming and Digital Systems of EPAL; prepares candidates from 2nd to 3rd High School; teaches university IT courses and ECDL modules.
- **Computer Science Tutor (part-time)** – Knowledge Tutorials, Athens
  *2015-09 – 2017-12*
  Prepared lesson plans for individualized study plans and organized the session calendar.` },

{ id: "education", title: "Education", text: `- **BSc Information Engineering**
  Technological Educational Institute of Athens, Greece
  *2009-03 – 2014-05*
  Thesis: “Cracking Wireless Networks”
  Courses: Computer Networks, Programming, Operating Systems

## Certifications & Digital Badges
- **Sports Data Analyst** (04 – 08/2023)
  Reatcode-Workearly, IT Consulting Services, Athens (remote)
  [View digital badge](https://www.credly.com/badges/fb6d59e0-d50f-4d12-92b0-38bb5e9b7b70)
- **Modern Digital Marketing Pro**
  [View digital badge](https://www.credly.com/badges/b4e1365f-9f3f-45f4-af98-e2e08ca146b1)
- **AI Automation**
  [View digital badge](https://www.credly.com/badges/e69cbed3-b5d9-42e6-9495-48d07ab6e0a1)
- **Time Management**
  [View digital badge](https://www.credly.com/badges/14a3d4ff-e43d-4762-a80f-c0807244a618)
- **Critical Thinking & Problem Solving**
  [View digital badge](https://www.credly.com/badges/c131726a-3bc8-485b-b992-cd570c86b476)
- **Build Data & AI Skills**
  [View digital badge](https://www.credly.com/badges/6d552351-0162-4bab-98f5-4f370f98cc62)` },

{ id: "soft", title: "Soft Skills", text: `- Problem-solving
- Empathy and kindness
- Keen attention to detail
- Work ethic
- Fast learner
- Critical thinking
- Self-motivated
- Consistency
- Agility and adaptability` },

{ id: "hard", title: "Hard Skills", text: `- **Programming languages:** SQL, Python, C++
- **Data analysis & visualization:** Tableau, Microsoft Power BI, Excel
- **Libraries & frameworks:** NumPy, Pandas, Matplotlib, Pygame
- **Development & package management:** pip, pip-tools
- **Industry skills:** Business Intelligence (BI), Data Analysis, Data Cleaning and Preparation, Data Modeling and Visualization, Applied Statistical Modeling for Data Analysis, Python for Data Science and Machine Learning, Big Data Analytics, Artificial Intelligence
- **Sports related:** Sports Predictive Analytics & Forecasting, Football Analytics, Sports Data Reporting & Visualization Tools, Sports Datasets & Databases, Python for Sports
- **Industry tools:** InStat Scout, Movavi Video Editor, Wyscout` },

{ id: "languages", title: "Languages", text: `- **Greek:** Excellent
- **English:** Very Good` },

{ id: "writing", title: "Writing Experience", text: `Author of supplementary tutoring textbooks for the Computer Science courses of the 2nd and 3rd grades of the Greek Lyceum.

- **Supplementary tutoring textbook** – Computer Science, 2nd grade of Lyceum
- **Supplementary tutoring textbook** – Computer Science, 3rd grade of Lyceum` },

{ id: "repos", title: "GitHub Repositories", text: `Open-source projects and experiments live on GitHub.

*Repository list coming soon.*` }
];

const CONTACT = { title: "Contact", text: `The white ship has reached the Havens. Send word to me:

- ✉️ [gchatzipapas@gmail.com](mailto:gchatzipapas@gmail.com)
- 📞 [+30 690 9577 190](tel:+306909577190)
- 💼 [LinkedIn](https://www.linkedin.com/in/georgios-chatzipapas-431398239/)
- 📍 Athens, Greece` };

/* Μηνύματα της επιγραφής στην αρχή του δρόμου (εμφανίζονται με τη σειρά καθώς πλησιάζεις) */

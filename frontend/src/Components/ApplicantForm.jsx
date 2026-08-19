import { useState } from "react";

const educationOptions = [
  "B.Tech",
  "B.E",
  "M.Tech",
  "MCA",
  "BCA",
  "M.Sc",
  "MBA",
  "Other",
];

const branchesByEducation = {
  "B.Tech": [
    "Computer Science Engineering",
    "Information Technology",
    "Artificial Intelligence and Machine Learning",
    "Data Science",
    "Electronics and Communication Engineering",
    "Electrical and Electronics Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
  ],

  "B.E": [
    "Computer Science Engineering",
    "Information Technology",
    "Electronics and Communication Engineering",
    "Electrical Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
  ],

  "M.Tech": [
    "Computer Science",
    "Artificial Intelligence",
    "Data Science",
    "Software Engineering",
    "Cyber Security",
    "VLSI",
    "Other",
  ],

  "MCA": [
    "Computer Applications",
    "Software Development",
    "Data Science",
    "Artificial Intelligence",
  ],

  "BCA": [
    "Computer Applications",
    "Software Development",
    "Data Science",
    "Artificial Intelligence",
  ],

  "M.Sc": [
    "Computer Science",
    "Data Science",
    "Information Technology",
    "Mathematics",
    "Physics",
  ],

  "MBA": [
    "Finance",
    "Marketing",
    "Human Resources",
    "Business Analytics",
    "Operations",
    "Information Technology",
  ],

  "Other": ["Other"],
};

const skillsByBranch = {
  "Computer Science Engineering": [
    "Java",
    "Python",
    "C",
    "C++",
    "JavaScript",
    "React",
    "Angular",
    "Node.js",
    "Spring Boot",
    "SQL",
    "MongoDB",
    "AWS",
    "Docker",
    "Git",
  ],

  "Information Technology": [
    "Java",
    "Python",
    "JavaScript",
    "React",
    "Angular",
    "Node.js",
    "Spring Boot",
    "SQL",
    "MongoDB",
    "AWS",
    "Cloud Computing",
    "Networking",
    "Git",
  ],

  "Artificial Intelligence and Machine Learning": [
    "Python",
    "Machine Learning",
    "Deep Learning",
    "TensorFlow",
    "PyTorch",
    "Data Science",
    "SQL",
    "Statistics",
    "NLP",
  ],

  "Data Science": [
    "Python",
    "SQL",
    "Pandas",
    "NumPy",
    "Machine Learning",
    "Statistics",
    "Power BI",
    "Tableau",
    "Data Visualization",
  ],

  "Electronics and Communication Engineering": [
    "Embedded Systems",
    "C",
    "C++",
    "MATLAB",
    "VLSI",
    "Verilog",
    "Microcontrollers",
    "IoT",
    "PCB Design",
  ],

  "Electrical and Electronics Engineering": [
    "MATLAB",
    "AutoCAD",
    "PLC",
    "Embedded Systems",
    "Electrical Machines",
    "Power Systems",
    "Circuit Design",
  ],

  "Electrical Engineering": [
    "MATLAB",
    "AutoCAD",
    "PLC",
    "Embedded Systems",
    "Electrical Machines",
    "Power Systems",
    "Circuit Design",
  ],

  "Mechanical Engineering": [
    "AutoCAD",
    "SolidWorks",
    "CATIA",
    "ANSYS",
    "MATLAB",
    "CNC",
    "3D Modeling",
    "Thermodynamics",
  ],

  "Civil Engineering": [
    "AutoCAD",
    "Revit",
    "STAAD Pro",
    "Primavera",
    "Structural Analysis",
    "Quantity Surveying",
    "Construction Management",
  ],

  "Finance": [
    "Financial Analysis",
    "Financial Modeling",
    "Accounting",
    "Excel",
    "Tally",
    "Investment Analysis",
    "Power BI",
  ],

  "Marketing": [
    "Digital Marketing",
    "SEO",
    "SEM",
    "Content Marketing",
    "Social Media Marketing",
    "Google Analytics",
    "Market Research",
  ],

  "Human Resources": [
    "Recruitment",
    "Talent Acquisition",
    "HR Analytics",
    "Employee Relations",
    "Payroll",
    "Performance Management",
  ],

  "Business Analytics": [
    "Excel",
    "SQL",
    "Power BI",
    "Tableau",
    "Data Analysis",
    "Statistics",
    "Python",
  ],

  "Operations": [
    "Supply Chain Management",
    "Operations Management",
    "Excel",
    "Inventory Management",
    "Logistics",
    "Project Management",
  ],

  "Computer Applications": [
    "Java",
    "Python",
    "JavaScript",
    "React",
    "SQL",
    "MongoDB",
    "Web Development",
  ],

  "Software Development": [
    "Java",
    "Python",
    "JavaScript",
    "React",
    "Node.js",
    "Spring Boot",
    "SQL",
    "Git",
  ],

  "Computer Science": [
    "Java",
    "Python",
    "C++",
    "JavaScript",
    "React",
    "SQL",
    "Machine Learning",
    "AWS",
  ],

  "Cyber Security": [
    "Network Security",
    "Ethical Hacking",
    "Linux",
    "Penetration Testing",
    "Cyber Security",
    "Cryptography",
  ],

  "Artificial Intelligence": [
    "Python",
    "Machine Learning",
    "Deep Learning",
    "TensorFlow",
    "PyTorch",
    "NLP",
    "Computer Vision",
  ],

  "Other": [
    "Communication",
    "Problem Solving",
    "Microsoft Office",
    "Project Management",
  ],
};

const locationOptions = [
  "Hyderabad",
  "Bengaluru",
  "Chennai",
  "Pune",
  "Mumbai",
  "Delhi NCR",
  "Noida",
  "Gurugram",
  "Kolkata",
  "Ahmedabad",
  "Remote",
  "Any Location",
];

const salaryOptions = [
  "Below ₹3 LPA",
  "₹3 - ₹5 LPA",
  "₹5 - ₹7 LPA",
  "₹7 - ₹10 LPA",
  "₹10 - ₹15 LPA",
  "₹15+ LPA",
  "Any Salary",
];

function ApplicantForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    education: "",
    branch: "",
    skills: [],
    experience: "",
    yearOfPassout: "",
    location: "",
    salary: "",
  });

  const [skillsOpen, setSkillsOpen] = useState(false);

  const handleEducationChange = (event) => {
    setFormData({
      ...formData,
      education: event.target.value,
      branch: "",
      skills: [],
    });

    setSkillsOpen(false);
  };

  const handleBranchChange = (event) => {
    setFormData({
      ...formData,
      branch: event.target.value,
      skills: [],
    });

    setSkillsOpen(false);
  };

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const toggleSkill = (skill) => {
    setFormData((previous) => {
      const exists = previous.skills.includes(skill);

      return {
        ...previous,
        skills: exists
          ? previous.skills.filter((item) => item !== skill)
          : [...previous.skills, skill],
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.skills.length === 0) {
      alert("Please select at least one skill.");
      return;
    }

    onSubmit(formData);
  };

  const branches =
    branchesByEducation[formData.education] || [];

  const skills =
    skillsByBranch[formData.branch] || [];

  return (
    <div className="applicant-form-container">

      <div className="form-title">
        <span className="form-step">
          JOB PREFERENCES
        </span>

        <h2>
          Tell us what you're looking for
        </h2>

        <p>
          Enter your background and preferences to
          discover jobs that match you.
        </p>
      </div>

      <form
        className="applicant-form"
        onSubmit={handleSubmit}
      >

        {/* Education */}

        <div className="form-group">
          <label>Education</label>

          <select
            value={formData.education}
            onChange={handleEducationChange}
            required
          >
            <option value="">
              Select your education
            </option>

            {educationOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Branch */}

        <div className="form-group">
          <label>
            Branch / Specialization
          </label>

          <select
            value={formData.branch}
            onChange={handleBranchChange}
            disabled={!formData.education}
            required
          >
            <option value="">
              {formData.education
                ? "Select branch / specialization"
                : "Select education first"}
            </option>

            {branches.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Skills */}

        <div className="form-group full-width">
          <label>Skills</label>

          <div className="multi-select">

            <button
              type="button"
              className="multi-select-button"
              disabled={!formData.branch}
              onClick={() =>
                setSkillsOpen(!skillsOpen)
              }
            >
              <div className="selected-skill-list">

                {formData.skills.length === 0 ? (
                  <span className="placeholder">
                    {formData.branch
                      ? "Select your skills"
                      : "Select branch first"}
                  </span>
                ) : (
                  formData.skills.map((skill) => (
                    <span
                      className="skill-chip"
                      key={skill}
                    >
                      {skill}

                      <span
                        className="remove-skill"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleSkill(skill);
                        }}
                      >
                        ×
                      </span>
                    </span>
                  ))
                )}

              </div>

              <span className="dropdown-arrow">
                ▼
              </span>
            </button>

            {skillsOpen && formData.branch && (
              <div className="skills-dropdown">

                {skills.map((skill) => {
                  const selected =
                    formData.skills.includes(skill);

                  return (
                    <button
                      type="button"
                      key={skill}
                      className={
                        selected
                          ? "skill-dropdown-item selected"
                          : "skill-dropdown-item"
                      }
                      onClick={() =>
                        toggleSkill(skill)
                      }
                    >
                      <span>{skill}</span>

                      {selected && (
                        <span>✓</span>
                      )}
                    </button>
                  );
                })}

              </div>
            )}

          </div>
        </div>

        {/* Experience */}

        <div className="form-group">
          <label>Experience</label>

          <select
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          >
            <option value="">
              Select experience
            </option>

            <option value="Fresher">
              Fresher
            </option>

            <option value="0-1">
              0 - 1 years
            </option>

            <option value="1-2">
              1 - 2 years
            </option>

            <option value="2-3">
              2 - 3 years
            </option>

            <option value="3+">
              3+ years
            </option>
          </select>
        </div>

        {/* Year */}

        <div className="form-group">
          <label>Year of Passout</label>

          <select
            name="yearOfPassout"
            value={formData.yearOfPassout}
            onChange={handleChange}
            required
          >
            <option value="">
              Select year
            </option>

            {Array.from(
              { length: 15 },
              (_, index) => 2026 - index
            ).map((year) => (
              <option
                key={year}
                value={year}
              >
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}

        <div className="form-group">
          <label>
            Preferred Location
          </label>

          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          >
            <option value="">
              Select preferred location
            </option>

            {locationOptions.map((location) => (
              <option
                key={location}
                value={location}
              >
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Salary */}

        <div className="form-group">
          <label>
            Expected Salary
          </label>

          <select
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            required
          >
            <option value="">
              Select expected salary
            </option>

            {salaryOptions.map((salary) => (
              <option
                key={salary}
                value={salary}
              >
                {salary}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="find-jobs-button"
        >
          Find My Jobs
        </button>

      </form>
    </div>
  );
}

export default ApplicantForm;
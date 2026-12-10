export default function SkillsPage() {
  const skills = {
    "Programming Languages": [
      { name: "Python (Advanced)", description: "My most extensively used programming language. Python has been used in application development, data processing, web scraping, and automation across personal projects, academic work, and professional work." },
      { name: "Java (Intermediate)", description: "Used extensively during my coursework in Åbo Akademi University." },
      { name: "JavaScript (Intermediate)", description: "Used in both personal and academic web development projects, including in the development of this portfolio website." },
      { name: "Kotlin (Intermediate)", description: "Used in the development of Readflow." },
      { name: "C++ (Beginner)", description: "Used in university coursework." },
      { name: "C (Beginner)", description: "Used in university coursework." },
    ],
    "Frameworks & Libraries": [
      { name: "React (Intermediate)", description: "Used in both academic, and personal web development projects, including in the development of this portfolio website." },
      { name: "Node.js / Express.js (Intermediate)", description: "Used in web development projects during my studies at Åbo Akademi University." },
      { name: "Flask (Beginner)", description: "Used in smaller personal projects to develop Python-based web applications." },
      { name: "Tailwind CSS (Beginner)", description: "Used across both personal and academic web development projects to style responsive user interfaces." },
      { name: "PyQt6 (Beginner)", description: "Used extensively in the development of BudgetBarshelf."},
      { name: "Pandas (Beginner)", description: "Used for data processing and analysis in both personal and academic projects." },
      { name: "Jetpack Compose (Beginner)", description: "Used to build the user interface of Readflow, an Android application developed with Kotlin." },
      { name: "Readium Kotlin Toolkit (Beginner)", description: "Used in Readflow to handle EPUB publications and provide ebook reading and navigation functionality." },
    ],
    "Databases": [
      { name: "MongoDB (Beginner)", description: "Used for academic projects during my studies at Åbo Akademi University." },
      { name: "MySQL / SQLite (Beginner)", description: "Used for university coursework and smaller personal projects." },
    ],
    "Tools & Platforms": [
      { name: "Git / GitHub (Advanced)", description: "Used extensively for version control, code management, and collaboration across personal, academic, and professional projects." },
      { name: "UiPath (Advanced)", description: "Used extensively during my work at Wärtsilä to develop and maintain RPA solutions for marine fluid report processing." },
      { name: "Steve The Clerk (Advanced)", description: "Used extensively during my work at Javian." },
      { name: "Databricks (Beginner)", description: "Gained introductory experience with Databricks through university coursework, and further familiarized myself with the platform at Wärtsilä." },
      { name: "Qlik Sense (Beginner)", description: "Used for data analytics and visualization work during my time working at Wärtsilä." },
      { name: "AWS (Beginner)", description: "Gained foundational knowledge of cloud computing and AWS services through university coursework." },
      { name: "WordPress (Beginner)", description: "Used professionally at Javian for website development and maintenance." },
    ],
  }

  return (
    <div className="p-8 bg-gray-900 text-white min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-12">Skills</h1>

      <div className="max-w-4xl mx-auto space-y-8">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-5">{category}</h2>
            <ul className="space-y-5">
              {items.map((skill) => (
                <li key={skill.name} className="text-left">
                  <p className="font-medium">{skill.name}</p>
                  <p className="text-gray-300 text-base mt-1">{skill.description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
import aq1 from './assets/aq_1.png';
import aq2 from './assets/aq_2.png';
import aq3 from './assets/aq_3.png';
import aq4 from './assets/aq_4.png';
import aq5 from './assets/aq_5.png';
import aq6 from './assets/aq_6.png';
import aq7 from './assets/aq_7.png';
import diseaseImg from './assets/disease_trend.png';
import aqCover from './assets/aq_cover.png';
import hrAnalyticsImg from './assets/hr_dashboard.png';
import certPythonGoogle from './assets/cert_python_google.png';
import certJavaOop from './assets/cert_java_oop.png';

// All portfolio data for Raunak Kumar
export const data = {
  name: "Raunak Kumar",
  initials: "RK",
  title: "Aspiring Software Developer",
  bio: "Hi, I'm Raunak Kumar, a Computer Science and Engineering student at Lovely Professional University with a strong foundation in problem-solving and full-stack development. I enjoy building applications that solve real-world problems and diving into data analysis.",
  journey: `My journey into technology revolves around exploring diverse domains from full-stack development to data analysis. I am currently pursuing an engineering degree at LPU, where I focus on honing my skills in C/C++, Java, and Python.

I am an active competitive programmer with a 5-star rating on LeetCode, continually solving problems to improve my algorithmic thinking. I also have hands-on experience in building secure Java backend systems and Python-based data analytics projects.

My objective is to become a proficient software developer capable of delivering optimized and scalable solutions.`,
  approach: "I focus on problem-solving, writing efficient code, and understanding the core requirements of a project to deliver optimal solutions. Adaptability and quick learning are my key strengths.",
  location: "Punjab, India",
  email: "raunakkumar634@gmail.com",
  phone: "+91-9267932841",
  web3formsKey: "2577b650-aa8f-46c0-99da-d2e114f7e2aa", // Get your key from https://web3forms.com/
  experience: "Fresher",
  hobbies: ["Competitive Programming", "Problem Solving", "Data Analysis"],
  github: "https://github.com/Raunak106",
  linkedin: "https://linkedin.com/in/raunakkumar756",

  quickSkills: ["Java", "Python", "C/C++", "HTML/CSS", "JavaScript", "SQL"],

  skills: {
    Languages: [
      { name: "C/C++", level: 85 },
      { name: "Python", level: 85 },
      { name: "Java", level: 85 },
      { name: "JavaScript", level: 75 },
    ],
    "Frameworks & libraries": [
      { name: "Node JS", level: 75 },
      { name: "Tailwind CSS", level: 80 },
      { name: "Python Libraries", level: 85 },
    ],
    "Tools/Platforms": [
      { name: "MySQL", level: 80 },
      { name: "Power BI", level: 75 },
      { name: "MS Excel", level: 85 },
      { name: "Jupyter Notebook", level: 80 },
      { name: "Figma", level: 70 },
      { name: "VS Code", level: 90 },
    ],
    "Soft Skills": [
      { name: "Problem-Solving", level: 90 },
      { name: "Leadership", level: 85 },
      { name: "Adaptability", level: 85 },
      { name: "Quick Learner", level: 90 },
    ],
  },

  projects: [
    {
      name: "Air Quality Monitoring for Agriculture",
      description: "Developed an IoT-based air quality monitoring system tailored for agricultural environments to ensure crop health. Utilized hardware sensors (MQ series, DHT11) with an ESP32 microcontroller to gather real-time data and send insights to a cloud dashboard.",
      tech: ["IoT", "ESP32", "Sensors", "C++", "Cloud"],
      categories: ["IoT", "Hardware"],
      github: "https://github.com/Raunak106/Air-Quality-Monitoring-For-Agriculture",
      live: "https://www.linkedin.com/posts/raunakkumar756_python-datascience-airquality-ugcPost-7316801482987565056-ng3F?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEWwPrIBDNzzXJcpXfFscynHhBx8r1C1NHw",
      type: "IoT Development",
      period: "2024",
      color: "#10b981",
      featured: true,
      images: [aqCover, aq1, aq2, aq3, aq4, aq5, aq6, aq7] 
    },
    {
      name: "Infectious Disease Trend",
      description: "Analyzed regional disease data using MS Excel to track critical infection rates and long-term yearly trends. Generated dynamic charts and pivot tables to visualize disease trends across gender and county demographics. Derived actionable insights on infection growth and demographics for health analysis.",
      tech: ["MS Excel", "Pivot Tables", "Charts", "Data Cleaning"],
      categories: ["Data Analysis", "Dashboard"],
      github: "https://github.com/Raunak106/Python_employment_data_analysis.git",
      live: "https://www.linkedin.com/posts/raunakkumar756_dataanalytics-exceldashboard-publichealth-activity-7316806151029866496-Wsmf?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEWwPrIBDNzzXJcpXfFscynHhBx8r1C1NHw",
      type: "Data Analysis",
      period: "Feb '25 – Apr '25",
      color: "#f59e0b",
      images: [diseaseImg] 
    },
    {
      name: "HR Analytics Dashboard",
      description: "Built an interactive HR Analytics Dashboard in Power BI to analyze workforce salary distribution, attrition trends, and departmental insights. Visualized key KPIs including average salary (69.02K), salary band distribution across High/Medium/Very High brackets, and salary vs. attrition correlation across departments like IT/IS, Sales, and Software Engineering.",
      tech: ["Power BI", "Data Analysis", "HR Analytics", "DAX", "Data Visualization"],
      categories: ["Data Analysis", "Dashboard"],
      github: "https://github.com/Raunak106/HR-Analytics-Dashboard",
      live: "https://www.linkedin.com/posts/raunakkumar756_powerbi-hranalytics-dataanalyst-activity-7406753126138941440-2B3E?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEWwPrIBDNzzXJcpXfFscynHhBx8r1C1NHw",
      type: "Data Analysis",
      period: "2025",
      color: "#3b82f6",
      featured: true,
      images: [hrAnalyticsImg]
    }
  ],

  certifications: [
    {
      name: "Master Generative AI & Generative AI Tools",
      issuer: "Udemy, Infosys Springboard",
      platform: "Infosys",
      date: "Aug '25",
      description: "Learning advanced generative AI concepts and tools.",
      skills: ["Generative AI", "AI Tools"],
      icon: "🤖",
      hasCert: true
    },
    {
      name: "Java with OOPs - Programming Language",
      issuer: "CipherSchools",
      platform: "CipherSchools",
      date: "Jul '25",
      description: "Successfully completed 70 hours of training in Java with OOPs - Programming Language with satisfactory performance.",
      skills: ["Java", "OOPs"],
      icon: "☕",
      hasCert: true,
      image: certJavaOop
    },
    {
      name: "Data Structure and Algorithm in Java",
      issuer: "Lovely Professional University",
      platform: "iammneo",
      date: "Dec '24",
      description: "Strengthened proficiency in core and advanced Data Structures and Algorithms in Java.",
      skills: ["Java", "Data Structures", "Algorithms"],
      icon: "📊",
      hasCert: true
    },
    {
      name: "Crash Course on Python",
      issuer: "Google",
      platform: "Coursera",
      date: "Dec '23",
      description: "Completed an in-depth online non-credit course authorized by Google and offered through Coursera.",
      link: "https://coursera.org/verify/XQNQEVCL8ZCM",
      skills: ["Python", "Programming Basics"],
      icon: "🐍",
      hasCert: true,
      image: certPythonGoogle
    },
  ],

  achievements: [
    { title: "Top Performer – IBM Hardware and Operating System Essentials", description: "Completed the Hardware and Operating System Essentials course offered by IBM Developer Skills Network, powered by Coursera, gaining foundational knowledge of computer hardware and operating systems.", icon: "🌟", date: "July 2024" },
    { title: "5-Star Rating on HackerRank", description: "Achieved a 5-star rating on HackerRank, demonstrating strong problem-solving skills in competitive programming.", icon: "⭐", date: "Feb 2026" },
    { title: "150+ LeetCode Questions Solved", description: "Solved 150+ coding questions on LeetCode in March 2026, strengthening problem-solving and algorithmic thinking.", icon: "💡", date: "March 2026" },
    { title: "30+ Days Streak on LeetCode", description: "Maintained a 30+ days daily problem-solving streak on LeetCode, showcasing consistency and dedication.", icon: "🔥", date: "March 2026" }
  ],

  education: [
    {
      school: "Lovely Professional University",
      degree: "Bachelor of Technology – Computer Science and Engineering",
      grade: "CGPA: 7.30",
      location: "Phagwara, Punjab",
      period: "Since Aug '23",
    },
    {
      school: "Trident Public School",
      degree: "Intermediate",
      grade: "Percentage: 68.8%",
      location: "Muzaffarpur, Bihar",
      period: "Apr '21 – Mar '22",
    },
    {
      school: "G. D. Mother International School",
      degree: "Matriculation",
      grade: "Percentage: 80.9%",
      location: "Muzaffarpur, Bihar",
      period: "Apr '19 – Mar '20",
    },
  ],

  extracurricular: [
    "Solved extensive LeetCode problems focusing on algorithmic thinking and performance optimization.",
    "Data Structure & Algorithm in Java Training at Cipher School (Jul '25).",
  ],
};

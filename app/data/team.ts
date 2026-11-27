/**
 * Team data. To roll over to a new season: add the new season at the top of `coreTeams`,
 * set `currentSeason`, and update `leadership` and `managers`.
 * No personal emails or phone numbers belong in this file.
 */
export const currentSeason = "2026-27";

export interface Person {
  name: string;
  role: string;
  division: Division;
  linkedin?: string;
}

export type Division = "Leadership" | "Mechanical" | "Electrical" | "Driverless" | "Business";

export const leadership: Person[] = [
  { name: "Siddhesh Sonawane", role: "Project Manager · CTO Dynamics · CFO", division: "Leadership" },
  { name: "Aarya Kshirsagar", role: "Team Lead · CTO Powertrain", division: "Leadership" },
  { name: "Prarthana Mittal", role: "CTO Structural", division: "Mechanical" },
  { name: "Manya Shah", role: "CTO AMS & ESI · COO", division: "Electrical" },
  { name: "Hrishikesh Mavily", role: "CTO CCD", division: "Electrical" },
  { name: "Atharav Sonawane", role: "CTO Autonomous Systems & Controls · CMO", division: "Driverless" },
  { name: "Aryan Kayande", role: "CTO Autonomous Vision & Motion Planning", division: "Driverless" },
];

export const managers: Person[] = [
  { name: "Anurag Desai", role: "Creatives Manager", division: "Business" },
  { name: "Narayana Malla", role: "Web & Tech Manager", division: "Business" },
  { name: "Vedant Deshmukh", role: "Marketing & Operations Manager", division: "Business" },
];

export interface Subteam {
  name: string;
  short?: string;
  division: Exclude<Division, "Leadership">;
  does: string;
  skills: string[];
}

export const subteams: Subteam[] = [
  { name: "Structures & Composites", division: "Mechanical", does: "Designs and lays up the carbon monocoque, crash structure and bodywork.", skills: ["FEA", "Composites", "CAD"] },
  { name: "Aerodynamics", division: "Mechanical", does: "Wings, diffusers and sidefins, from CFD to wind-tunnel validation.", skills: ["CFD", "SimScale", "Wind tunnel"] },
  { name: "Vehicle Dynamics", division: "Mechanical", does: "Suspension kinematics, steering, brakes and tyre modelling.", skills: ["Kinematics", "MATLAB", "Tyre data"] },
  { name: "Powertrain", division: "Mechanical", does: "Planetary gearbox, motor mounts, wheel assemblies and cooling.", skills: ["Gear design", "Thermal", "Machining"] },
  { name: "Accumulator", division: "Electrical", short: "AMS", does: "The high-voltage pack: cells, segments, cooling and the in-house BMS.", skills: ["Battery design", "BMS", "PCB"] },
  { name: "Controls, Comms & Data", division: "Electrical", short: "CCD", does: "Vehicle control unit, torque vectoring, CAN networks and live telemetry.", skills: ["Embedded C", "ROS 2", "CAN"] },
  { name: "Electronic System Integration", division: "Electrical", short: "ESI", does: "Low-voltage system, harness, safety circuits and the dashboard.", skills: ["Harness", "Safety systems", "PCB"] },
  { name: "Perception", division: "Driverless", does: "Finds cones with LiDAR and stereo cameras at ~98% accuracy.", skills: ["Computer vision", "Deep learning", "LiDAR"] },
  { name: "SLAM", division: "Driverless", does: "Builds the track map and localises the car in real time.", skills: ["State estimation", "C++", "ROS 2"] },
  { name: "Planning & Controls", division: "Driverless", does: "Turns the map into a racing line and steers, throttles and brakes.", skills: ["MPC", "Path planning", "Control"] },
  { name: "Simulation", short: "SIM-DEV", division: "Driverless", does: "CARLA-based simulator and CarMaker models to test before the track.", skills: ["Simulation", "Python", "CarMaker"] },
  { name: "Business & Marketing", division: "Business", does: "Business plan presentation, partnerships, outreach and finance.", skills: ["Strategy", "Pitching", "Finance"] },
  { name: "Creatives", division: "Business", does: "Livery, merch, photography, video and social media.", skills: ["Design", "Video", "Storytelling"] },
  { name: "Web & Tech", division: "Business", does: "This website and the team's internal tools.", skills: ["React", "TypeScript", "Design"] },
];

/** Core team by season, transcribed from the team's season slides. 2008-09 to 2011-12 are not on record. */
export const coreTeams: { season: string; members: [string, string][] }[] = [
  { season: "2026-27", members: [["Siddhesh Sonawane", "PM, CFO, VD"], ["Aarya Kshirsagar", "TL, Accumulator, Drivetrain"], ["Manya Shah", "COO, ESI"], ["Atharav Sonawane", "CMO, Autonomous"], ["Prarthana Mittal", "Aero & Structures"], ["Hrishikesh Mavily", "CCD"], ["Aryan Kayande", "Autonomous"]] },
  { season: "2025-26", members: [["Abhinav Jayachandran", "PM, CFO"], ["Atharva Kasar", "TL, Accumulator"], ["Rahil Dedhia", "COO, Drivetrain"], ["Shubham Agarwal", "CMO, Autonomous"], ["Nikhil Meena", "VD, Structures"], ["Ruchi Jain", "BMS, ESI"], ["Suyash Majhi", "CCD"], ["Ajinkya Pawar", "Autonomous"], ["Vishwam Patel", "Autonomous"]] },
  { season: "2024-25", members: [["Prakhar Tiwari", "PM"], ["Harsh Nikam", "TL, VD"], ["Aryan Chauhan", "COO, CMO"], ["Ayush Raj", "Aero & Structures"], ["Fahad Ahmad", "Drivetrain"], ["Himanshu Poonia", "Accumulator"], ["Saurabh Prajapati", "BMS, ESI"], ["Aman Kumar", "CFO"], ["Deep Boliya", "CCD, Autonomous"], ["Yash Rampuria", "Autonomous"], ["Shreyash Gupta", "Autonomous"]] },
  { season: "2023-24", members: [["Tharun Mahesh", "PM"], ["Gade Chandramouli", "TL"], ["Atharva Chodankar", "COO, CMO"], ["Ronak Kumar Pandey", "Aero & Structures"], ["Praharshitha", "VD"], ["Rohan Patil", "Drivetrain, Accumulator"], ["Soham Joshi", "BMS"], ["Anirudh Kansal", "CCD, ESI"], ["Ayush Rohila", "Autonomous"]] },
  { season: "2022-23", members: [["Gagan Singh", "PM"], ["Varun Pathak", "TL, Aero & Structures"], ["Subodh Wankhade", "COO, CMO"], ["Sumit Surekha", "VD"], ["Vikhyath Vagolu", "VD"], ["Danish", "Drivetrain, Accumulator"], ["Arush Tadikonda", "BMS, CCD"], ["Ishaan Shende", "ESI"], ["Gopalan Iyengar", "Autonomous"]] },
  { season: "2021-22", members: [["Barath Krishna", "PM, TL, COO"], ["Imran Afreed", "CMO"], ["Saksham Garg", "Aero & Structures"], ["Akhilesh Katdare", "VD"], ["Parth Tawarawala", "Drivetrain, Accumulator"], ["Varad Mane", "Accumulator, BMS"], ["Akshat Jain", "CCD, Autonomous"], ["Prashant", "ESI"]] },
  { season: "2020-21", members: [["Shaurya Sarna", "TL"], ["Prasanth", "Aero & Structures"], ["Gourav Chopra", "Aero & Structures"], ["Sagar Chirania", "VD"], ["Sagar Singh", "Drivetrain"], ["Shiva Teja", "Accumulator, BMS"], ["Charan Eswar", "CCD, Autonomous"], ["Ram", "ESI"], ["Ajit", ""], ["Meet Mehta", ""]] },
  { season: "2019-20", members: [["Viral Shah", "PM"], ["Namya Bagree", "TL, Aero & Structures"], ["Ankur Gurjar", "COO"], ["Jasdeep Singh", "CMO"], ["Vinayak Gupta", "Aero & Structures, Drivetrain"], ["Shashank Kumar Sahu", "VD, Drivetrain"], ["Indrajeet Mohite", "Accumulator, BMS, CCD, ESI"], ["Rahul Manglik", ""]] },
  { season: "2018-19", members: [["Devansh Chourasiya", "PM, TL, CMO"], ["Arundhoti Nayak", "COO"], ["Vishal Singh", "Aero & Structures"], ["Jay Wagh", "VD"], ["Karthik Kalidas", "Drivetrain"], ["Parth Shah", "Accumulator, BMS"], ["Saurabh Kolambe", "CCD, ESI"], ["Devansh", ""], ["Prakhar Joshi", ""]] },
  { season: "2017-18", members: [["Roshail Gerard", "PM, TL"], ["Shivam Garg", "COO"], ["Archit Sanadhya", "CMO"], ["Kanishka Panda", "Aero & Structures, Drivetrain"], ["Yashraj Gurumukhi", "VD"], ["Shivam Garg", "Accumulator, BMS"], ["Tejeshwar", "CCD"], ["Achyuth", "ESI"], ["Sushil Varma", ""]] },
  { season: "2016-17", members: [["Mukul Jangid", "PM"], ["Chahal Neema", "TL, Aero & Structures"], ["Kumud Acharya", "COO, Drivetrain, ESI"], ["Hemesh Gera", "CMO, CCD"], ["Vardhan Patankar", "VD"], ["Abhay Singh", "Accumulator, BMS"]] },
  { season: "2015-16", members: [["Nilesh Bansod", "PM"], ["Rushabh Kapasi", "TL, COO"], ["Divyanshu Sharma", "CMO"], ["Shreyans Tejawat", "Aero & Structures"], ["Prahlad Kumar", "VD"], ["Manthan Mahajan", "Drivetrain"], ["Shardul Jade", "Accumulator"], ["Siddhesh Wani", "BMS"], ["Atishay Jain", "CCD"], ["Gagan Makhija", "ESI"]] },
  { season: "2014-15", members: [["Amit Sarkar", "PM"], ["Pratyush Nalla", "TL, CCD"], ["Dharmendra Maurya", "COO"], ["Teja Maruvada", "CMO"], ["Milan Agnani", "Aero & Structures"], ["Mani Sankar Namaduri", "VD"], ["Soovadeep Bakshi", "Drivetrain"], ["Sundaram Prasad", "Accumulator"], ["Urvesh Patil", "BMS"]] },
  { season: "2013-14", members: [["Siddhesh Sakhalkar", "PM, TL, Drivetrain"], ["Puneet Arora", "COO"], ["Shashank Nagrale", "CMO"], ["Lalit Patidar", "Aero & Structures"], ["Akshat Jain", "VD"], ["Prasanna Thengodkar", "Accumulator"], ["Rachit Aggarwal", "BMS"], ["Akshay Goyal", "CCD"], ["Kapil Yadav", "ESI"]] },
  { season: "2012-13", members: [["Vallari Gore", "PM"], ["Sonam Motwani", "TL, CCD"], ["Deshraj Jat", "CMO"], ["Devesh Bharti", "VD"], ["Mudit Dandwate", "VD"], ["Pushkar Limaye", "BMS"], ["Urmil Shah", ""]] },
  { season: "2007-08", members: [["Rishabh Bhandari", "Founder"]] },
];

/** Testimonials as published on the team's current site. */
export const testimonials = [
  {
    quote:
      "It gives valuable hands-on experience which enables them to be better engineers and succeed in their chosen careers. There are examples of team members who joined Tesla, Altair Engineering and published in SAE, ASME.",
    name: "Prof. Ramesh Singh",
    role: "Former Faculty Advisor",
  },
  {
    quote:
      "I used my time in ICU to design my own prosthetic hand, brain controlled. My plan was to build it out of the materials I used to create my 'race cars', a throwback to my high adrenaline life at IITB Racing.",
    name: "Mudit Dandwate",
    role: "Team Leader '13 · Co-founder, Dozee",
  },
  {
    quote:
      "Becoming a IITB Racing team member helped me apply engineering knowledge in real life. Participation in tech activities and practical work mold and grows you.",
    name: "Bharat Krishna",
    role: "Team Leader '22 · CMU Robotics '26",
  },
];

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

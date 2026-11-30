import { FacultyCard } from "@/components/FacultyCard";

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  subject: string;
  years: number;
  email: string;
  phone: string;
  image?: string;
}

const faculty: FacultyMember[] = [
  {
    id: "f1",
    name: "Kavitha Nair",
    role: "Principal",
    subject: "School Leadership",
    years: 18,
    email: "kavitha.nair@kinbridgedemoschool.example",
    phone: "+91 98450 12340",
    image: "/images/faculty/kavitha.jpg",
  },
  {
    id: "f2",
    name: "Rohan Mehta",
    role: "Senior Teacher",
    subject: "Mathematics",
    years: 12,
    email: "rohan.mehta@kinbridgedemoschool.example",
    phone: "+91 98450 12341",
    image: "/images/faculty/rohan.jpg",
  },
  {
    id: "f3",
    name: "Fatima Sheikh",
    role: "Senior Teacher",
    subject: "Science",
    years: 9,
    email: "fatima.sheikh@kinbridgedemoschool.example",
    phone: "+91 98450 12342",
    image: "/images/faculty/fatima.jpg",
  },
  {
    id: "f4",
    name: "Arjun Desai",
    role: "Teacher",
    subject: "Social Studies",
    years: 6,
    email: "arjun.desai@kinbridgedemoschool.example",
    phone: "+91 98450 12343",
    image: "/images/faculty/arjun.jpg",
  },
  {
    id: "f5",
    name: "Priya Iyer",
    role: "Teacher",
    subject: "English",
    years: 7,
    email: "priya.iyer@kinbridgedemoschool.example",
    phone: "+91 98450 12344",
    image: "/images/faculty/priya.jpg",
  },
  {
    id: "f6",
    name: "Suresh Kumar",
    role: "Teacher",
    subject: "Computer Science",
    years: 5,
    email: "suresh.kumar@kinbridgedemoschool.example",
    phone: "+91 98450 12345",
    image: "/images/faculty/suresh.jpg",
  },
  {
    id: "f7",
    name: "Meera Pillai",
    role: "Teacher",
    subject: "Hindi & Sanskrit",
    years: 11,
    email: "meera.pillai@kinbridgedemoschool.example",
    phone: "+91 98450 12346",
    image: "/images/faculty/meera.jpg",
  },
  {
    id: "f8",
    name: "Daniel Thomas",
    role: "Sports Coordinator",
    subject: "Physical Education",
    years: 8,
    email: "daniel.thomas@kinbridgedemoschool.example",
    phone: "+91 98450 12347",
    image: "/images/faculty/daniel.jpg",
  },
];

export default function FacultyPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      {/* Header section — inspired by Image 2 "LET'S TALK RESULTS" */}
      <section className="mb-16">
        <div className="bg-bridgewater/90 dark:bg-bridgewareDark/90 backdrop-blur-glass rounded-2xl p-8 md:p-12 border border-bridgewater/20 dark:border-mist/10 shadow-glass">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <div>
              <h1 className="font-display font-semibold text-4xl md:text-5xl text-mist mb-2 tracking-tight">
                Meet Our Faculty
              </h1>
              <p className="text-bridgewater/20 dark:text-bridgewareDark/20 text-lg">
                Every section has one class teacher as a consistent point of contact,
                backed by subject specialists from Grade 6 onward.
              </p>
            </div>
          </div>
          <div className="md:grid md:grid-cols-4 gap-4 pt-4 border-t border-bridgewater/30 dark:border-mist/20">
            <div className="text-center">
              <span className="block text-2xl font-display font-bold text-marigold">{faculty.length}</span>
              <span className="block text-xs text-mist/80 uppercase tracking-wider">Faculty Members</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-display font-bold text-marigold">
                {Math.max(...faculty.map((f) => f.years))}
              </span>
              <span className="block text-xs text-mist/80 uppercase tracking-wider">Max Experience</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-display font-bold text-marigold">
                {new Set(faculty.map((f) => f.subject)).size}
              </span>
              <span className="block text-xs text-mist/80 uppercase tracking-wider">Subjects</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-display font-bold text-marigold">
                {new Set(faculty.map((f) => f.role)).size}
              </span>
              <span className="block text-xs text-mist/80 uppercase tracking-wider">Roles</span>
            </div>
          </div>
        </div>
      </section>

      <p className="text-ink/60 dark:text-mist/60 text-center mb-12 max-w-2xl mx-auto">
        Click on any faculty member to email or call them directly.
      </p>

      {/* Faculty grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {faculty.map((member) => (
          <FacultyCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

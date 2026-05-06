export default function Tech() {
  const technologySections = [
    {
      category: "Frontend",
      technologies: [
        {
          name: "React",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
        },
        {
          name: "Next.js",
          img: "https://cdn.worldvectorlogo.com/logos/next-js.svg",
        },
        {
          name: "Angular",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg",
        },
      ],
    },
    {
      category: "Backend",
      technologies: [
        {
          name: "Node.js",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
        },
        {
          name: "Python",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
        },
        {
          name: "FastAPI",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg",
        },
        {
          name: "Java",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg",
        },
      ],
    },
    {
      category: "Cloud & DevOps",
      technologies: [
        {
          name: "AWS",
          img: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
        },
        {
          name: "Azure",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg",
        },
        {
          name: "Google Cloud",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/googlecloud/googlecloud-original.svg",
        },
        {
          name: "Docker",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
        },
        {
          name: "Kubernetes",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg",
        },
        {
          name: "Jenkins",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg",
        },
      ],
    },
    {
      category: "Databases",
      technologies: [
        {
          name: "MySQL",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
        },
        {
          name: "MongoDB",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
        },
        {
          name: "PostgreSQL",
          img: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
        },
      ],
    },
    {
      category: "SAP Technologies",
      technologies: [
        {
          name: "SAP CPI",
          img: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg",
        },
        {
          name: "SAP ABAP",
          img: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg",
        },
        {
          name: "SAP UI5 / Fiori",
          img: "https://upload.wikimedia.org/wikipedia/commons/5/59/SAP_2011_logo.svg",
        },
      ],
    },
    {
      category: "AI & Automation",
      technologies: [
        {
          name: "NLP",
          img: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png",
        },
        {
          name: "GPT Models",
          img: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png",
        },
        {
          name: "Automation Pipelines",
          img: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png",
        },
      ],
    },
  ];

  return (
  <section
    id="tech"
    className="py-16 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
  >
    <div className="max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
          Our Technology Expertise
        </span>

        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
          Technologies We Use to Build
          <span className="block text-blue-600">
            Scalable Solutions
          </span>
        </h2>

        <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto mt-6 leading-relaxed">
          We use modern and reliable technologies to build secure, scalable,
          and high-performance applications. Our tech stack ensures faster
          development, better performance, and long-term stability for your
          business.
        </p>
      </div>

      {/* TECHNOLOGY SECTIONS */}
      <div className="space-y-10">
        {technologySections.map((section, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-md border border-white rounded-3xl shadow-xl p-8"
          >
            {/* CATEGORY TITLE */}
            <div className="flex items-center mb-8">
              <div className="w-2 h-10 bg-blue-600 rounded-full mr-4"></div>
              <h3 className="text-2xl font-bold text-gray-800">
                {section.category}
              </h3>
            </div>

            {/* TECHNOLOGY GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {section.technologies.map((tech, i) => (
                <div
                  key={i}
                  className="group bg-gradient-to-br from-white to-blue-50 border border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[150px] transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 hover:border-blue-400"
                >
                  <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-white shadow-md group-hover:scale-110 transition duration-300">
                    <img
                      src={tech.img}
                      alt={tech.name}
                      className="w-10 h-10 object-contain"
                    />
                  </div>

                  <p className="mt-4 text-gray-700 text-sm font-semibold text-center leading-snug">
                    {tech.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
}
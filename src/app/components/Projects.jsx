export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-100 px-6">

      {/* PAGE WRAPPER */}
      <div className="max-w-7xl mx-auto space-y-7">

        {/* =================== PRODUCTS BANNER =================== */}
        <div className="relative bg-white p-10 md:p-16 rounded-3xl shadow-xl overflow-hidden">

          {/* BLUE SHAPE — HIDDEN ON MOBILE, VISIBLE ON DESKTOP */}
          <div className="absolute top-0 right-0 w-32 h-80 bg-blue-500 opacity-90 clip-path-polygon z-0 hidden md:block"></div>
          <style>{`
            .clip-path-polygon {
              
            clip-path: polygon(100% 0, 100% 60%, 40% 100%, 0 100%, 0 0);
            }


            
          `}</style>

          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-600">
              Our Products
            </h1>
            <p className="mt-4 text-gray-600 text-lg max-w-2xl">
              Crafting high-impact digital products that combine 
              cutting-edge technology, optimized workflows, 
              and enterprise reliability.
            </p>
          </div>
        </div>

        {/* =====================================================
            PROJECTS (ALTERNATING SLIDES)
        ===================================================== */}


        {/*<ProjectItem
  image="/project_assets/SAP-cpi.avif"
  title="SAP CPI Integration Services"
  description="We design and implement SAP CPI integrations to seamlessly connect your business systems. Our solutions enable secure data exchange, real-time processing, and efficient workflow automation helping your business operate faster and more reliably."
  points={[
    "Custom SAP CPI iFlow Development",
    "Secure Cloud Integration (SAP Cloud Platform Integration)",
    "End-to-End System Connectivity (SAP & Third-Party Systems)",
    "Real-Time Monitoring & Error Handling",
  ]}
  reversed={true}
/>*/}

<ProjectItem
  image="/project_assets/AI-Automation.png"
  title="AI Automation Solutions"
  description="We help businesses automate repetitive tasks and improve efficiency using AI-powered solutions. Our AI automation systems streamline workflows, enhance customer interactions, and provide valuable insights to support smarter decision-making."
  points={[
    "Intelligent Document Processing (NLP-based data extraction)",
    "AI Chatbots for Customer Support & Engagement",
    "Automated Workflow & Task Management",
    "Data Insights & Smart Decision Support",
  ]}
  reversed={false}
/>

<ProjectItem
  image="/project_assets/online_booking.png"
  title="Online Booking System"
  description="A smart and efficient online booking system that allows customers to schedule services anytime, while helping businesses manage bookings, reduce manual work, and improve customer experience."
  points={[
    "24/7 Online Booking & Scheduling",
    "Simple and User-Friendly Booking Flow",
    "Automated Customer Notifications & Reminders",
    "Error-Free Booking Management",
  ]}
  reversed={true}
/>

<ProjectItem
  image="/project_assets/time_management.jpg"
  title="Smart Time Slot Management System"
  description="Optimize your scheduling with an intelligent system that automatically assigns time slots based on demand, staff availability, and peak hours reducing conflicts and improving operational efficiency."
  points={[
    "Intelligent Peak Hour & Demand Management",
    "Zero Booking Conflicts & Overlaps",
    "Automatic Time Slot Adjustments",
    "Increased Efficiency & Resource Utilization",
  ]}
  reversed={false}
/>

<ProjectItem
  image="/project_assets/crm.png"
  title="Customer & User CRM System"
  description="Manage and understand your customers better with a powerful CRM system that tracks user behavior, preferences, and interactions helping you improve engagement, retention, and overall business growth."
  points={[
    "Centralized Customer Profiles",
    "User Preferences & Behavior Tracking",
    "Complete Visit & Interaction History",
    "Loyalty Insights & Customer Retention Tools",
  ]}
  reversed={true}
/>

<ProjectItem
  image="/project_assets/ERPs-for-service.jpg"
  title="Multi-Branch & Enterprise Management System"
  description="Manage and monitor all your business branches from a single, centralized platform. Gain real-time visibility into operations, staff performance, customer data, and revenue helping you make faster and smarter business decisions."
  points={[
    "Centralized Dashboard for All Branches",
    "Secure Role-Based Access Control",
    "Unified Operations & Data Management",
    "Scalable System for Growing Enterprises",

    
  ]}
  reversed={false}
/>

<ProjectItem
  image="/project_assets/staff_recruiting.jpg"
  title="Staff & Resource Management System"
  description="Efficiently manage your workforce with a centralized system that tracks staff availability, assignments, and performance in real time. Improve productivity, balance workloads, and ensure smooth operations across your organization."
  points={[
    "Staff Shift & Availability Tracking",
    "Real-Time Performance Monitoring",
    "Smart Workload Distribution",
    "Complete Resource Visibility",
  ]}
  reversed={true}
/>

      </div>
    </section>
  );
}


/* =====================================================
   REUSABLE COMPONENT — ALTERNATING SLIDE (LEFT / RIGHT)
===================================================== */
function ProjectItem({ image, title, subtitle, description, points, reversed }) {
  return (
    <div className="relative bg-white p-12 rounded-3xl shadow-lg">
      <div className={`md:flex gap-6 items-center ${reversed ? "flex-row-reverse" : ""}`}>

        {/* IMAGE */}
        <img
          src={image}
          className="rounded-xl shadow-md w-full md:w-1/2 h-72 object-cover"
          alt={title}
        />

        {/* TEXT */}
        <div className="mt-8 md:mt-0 md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          <p className="text-blue-600 font-semibold mt-1">{subtitle}</p>

          <p className="text-gray-600 mt-4 leading-relaxed">{description}</p>

          <ul className="mt-6 text-gray-700 space-y-2">
            {points.map((p, i) => (
              <li key={i}>✔ {p}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

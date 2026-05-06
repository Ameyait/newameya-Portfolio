"use client";
import { useState } from "react";

/* -----------------------------------------
   IMAGE CONSTANTS
------------------------------------------*/
const SERVICE_IMAGES = {
  customSoftware: "/assets/Custom-Software-Development.png",

  webApp: "/assets/Web-Application.webp",

  WebApplication: "/assets/Complete-Web-Development.png",

  mobileApp: "/assets/mobile-app-development.jpg",

  aiDev: "/assets/aidev.jpg",

  softwareProduct: "/assets/MVP.jpg",

  enterpriseSoftware: "/assets/Capabilities-devops.png",

  saasDev: "/assets/API-Integration.png",

  integration: "/assets/API-Integration.png",

  mvp: "/assets/MVP.jpg",

  poc: "/assets/MVP.jpg",

  devops: "/assets/Capabilities-devops.png",

  cloudMigration: "/assets/Web-Application.webp",

  backend: "/assets/Custom-Software-Development.png",

  frontend: "/assets/Web-Application.webp",

  maintenance: "/assets/Software-Maintenance.png",
};

/* -----------------------------------------
   SERVICES COMPONENT


   
------------------------------------------*/
export default function Services() {
  return (
    <div className="w-full bg-white py-16">
      <h1 className="text-center text-4xl font-extrabold text-blue-600">
        Services We Offer
      </h1>

      <p className="text-center text-gray-600 max-w-3xl mx-auto mt-4">
      </p>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-12 px-6">
        {servicesList.map((s, i) => (
          <HoverCard key={i} service={s} />
        ))}
      </div>
    </div>
  );
}

/* -----------------------------------------
   SERVICE LIST DATA
------------------------------------------*/
const servicesList = [
  {
    title: "Full-Stack Development",
    img: SERVICE_IMAGES.webApp,
    detail:
      "We build complete web applications with modern frontend and backend technologies. Includes responsive UI development, secure APIs, authentication, microservices and scalable architectures. Built using React, Next.js, FastAPI and Node.js for high performance and smooth user experience. Ideal for portals, dashboards, enterprise systems and SaaS platforms.",
  },
  {
    title: "Mobile App Development",
    img: SERVICE_IMAGES.mobileApp,
    detail:
      "Beautiful mobile apps for both iOS and Android platforms. Built using Flutter, React Native and advanced native technologies. Ensures smooth, fast and intuitive user experience. Supports push notifications, payments, and authentication. Ideal for service apps, ecommerce, and on-demand businesses.",
  },
  {
    title: "AI Development Services",
    img: SERVICE_IMAGES.aiDev,
    detail:
      "AI-powered chatbots, automation engines and intelligent workflows. Uses NLP, machine learning and predictive analytics. Reduces manual operations with smart automation. Enhances customer experience through instant responses. Ideal for enterprises adopting AI transformation.",
  },
  { title: "Web Application Development", 
    img: SERVICE_IMAGES.WebApplication, 
    detail: 
      "Modern, responsive and secure web applications for all industries. Developed using enterprise-grade technologies. Designed for fast performance and smooth user experience. Supports scaling as your business grows. Ideal for SaaS platforms, portals, and enterprise dashboards.", },
  {
    title: "Custom Software & SaaS Development",
    img: SERVICE_IMAGES.customSoftware,
    detail:
      "We design and develop custom software and cloud-based SaaS platforms tailored to your business workflows. Includes scalable architectures, subscription systems, user roles, billing modules and secure multi-tenant environments. Built for speed, security and long-term performance. Ideal for businesses looking for digital transformation and commercial software solutions.",
  },
  {
    title: "Software Integration Services",
    img: SERVICE_IMAGES.integration,
    detail:

    
      "Seamless integration of ERP, CRM, API and cloud systems. Enables smooth communication between all your platforms. Removes data silos and synchronization issues. Automates workflows across multiple apps. Perfect for companies expanding their digital ecosystem.",
  },
  {
    title: "MVP & PoC Development",
    img: SERVICE_IMAGES.mvp,
    detail:
      "We build MVPs and Proof-of-Concept solutions to validate your ideas before full-scale development. Helps test technical feasibility, user interest and product-market fit with minimal investment. Reduces risk, saves time and supports faster decision-making. Ideal for startups and businesses exploring innovative product ideas.",
  },
  {
    title: "DevOps Development Services",
    img: SERVICE_IMAGES.devops,
    detail:
      "Automation of CI/CD pipelines, builds and deployments. Enhances release speed with reliable workflows. Uses Docker, Kubernetes and monitoring tools. Reduces downtime and improves deployment stability. Ideal for modern cloud-based development teams.",
  },
  {
    title: "Software Maintenance & Support",
    img: SERVICE_IMAGES.maintenance,
    detail:
      "Continuous monitoring and maintenance for your applications. Includes bug fixes, updates and performance improvements. Ensures long-term stability and security. Reduces system downtime through proactive support. Ideal for businesses requiring reliable long-term assistance.",
  },
 
];

/* -----------------------------------------
   HOVER CARD COMPONENT
------------------------------------------*/
function HoverCard({ service }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-2xl cursor-pointer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* IMAGE (visible only when NOT hovered) */}
      {!hover && (
        <div className="h-56 w-full overflow-hidden">
          <img
            src={service.img}
            className="w-full h-full object-cover"
            alt={service.title}
          />
        </div>
      )}

      {/* CONTENT */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {service.title}
        </h3>

        {/* SHOW DETAILS ONLY ON HOVER */}
        {hover && (
          <p className="mt-4 text-gray-600 text-sm leading-relaxed border-t pt-4">
            {service.detail}
          </p>
        )}
      </div>
    </div>
  );
}

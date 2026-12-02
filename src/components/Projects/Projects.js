import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import nglApp from "../../Assets/Projects/ngl-app.svg";
import dealhub from "../../Assets/Projects/shots/dealhub.png";
import freshcart from "../../Assets/Projects/shots/freshcart.png";
import weather from "../../Assets/Projects/shots/weather.png";
import alntsar from "../../Assets/Projects/shots/alntsar.png";
import mpco from "../../Assets/Projects/mpco.svg";
import elfaris from "../../Assets/Projects/shots/elfaris.png";
import elnagawy from "../../Assets/Projects/shots/elnagawy.png";
import ecommerce from "../../Assets/Projects/shots/ecommerce.png";
import yummy from "../../Assets/Projects/shots/yummy.png";
import gameapp from "../../Assets/Projects/shots/gameapp.png";

function Projects() {
  const projects = [
    {
      imgPath: nglApp,
      isBlog: false,
      title: "Ngl App",
      description:
        "Scalable RESTful API for an anonymous Q&A and messaging platform. Secure authentication with JWT in HTTP-only cookies, plus Redis-backed two-step verification (2FA) and OTP rate limiting. Built with the Repository and Singleton patterns over Mongoose, strict request validation with Zod, and hardened with rate limiting, Helmet, CORS and centralized error handling.",
      techStack:
        "Node.js, Express.js, TypeScript, MongoDB, Mongoose, Redis, JWT, Zod",
      demoLink: "",
      githubLink: "https://github.com/Muhammed3tef/ngl-app.git",
    },
    {
      imgPath: dealhub,
      isBlog: false,
      title: "Deal Hub",
      description:
        "Production-ready e-commerce platform with a full shopping experience: product catalog, cart, wishlist, checkout and order management. Bilingual (English/Arabic) with automatic RTL/LTR layout switching, secure authentication and a scalable feature-based architecture with reusable UI components.",
      techStack: "Next.js 16, TypeScript, NextAuth v5, Zod, App Router",
      demoLink: "https://deal-hub-v1.vercel.app/en",
      githubLink: "",
    },
    {
      imgPath: freshcart,
      isBlog: false,
      title: "Fresh Cart",
      description:
        "Single-page e-commerce app with client-side routing, lazy loading for code splitting, and Context API state for cart and wishlist. Includes a complete auth flow: login, signup, password reset with email verification, and protected/guest route guards.",
      techStack: "React 18, Vite, React Router v7, Context API, Formik, Yup, JWT",
      demoLink: "https://react-e-commarce-green.vercel.app/",
      githubLink: "",
    },
    {
      imgPath: weather,
      isBlog: false,
      title: "Weather App",
      description:
        "Modular app that shows live weather and time for the user's current location using the Geolocation and Date APIs. Features a custom debounce utility to cut down API calls while searching, with reusable utilities and a clear file structure.",
      techStack: "JavaScript, Geolocation API, REST API, HTML, CSS",
      demoLink: "https://muhammed3tef.github.io/Weather-app/",
      githubLink: "https://github.com/Muhammed3tef/Weather-app.git",
    },
    {
      imgPath: alntsar,
      isBlog: false,
      title: "Alntsar",
      description:
        "Business website for a used furniture and appliances buying company in Riyadh. Covers services like buying used furniture, sofas, AC units, electrical appliances and restaurant equipment, plus moving and assembly. Multi-page (Services, Areas, About, Contact), fully responsive, with an FAQ section.",
      techStack: "React, Tailwind CSS, React Router",
      demoLink: "https://www.elantsar.com/",
      githubLink: "",
    },
    {
      imgPath: mpco,
      isBlog: false,
      title: "Mpco",
      description:
        "Live production website with a responsive, high-performance UI, clean component structure and reusable React components, deployed on a real server.",
      techStack: "React, Tailwind CSS",
      demoLink: "https://mpcojo.com/",
      githubLink: "",
    },
    {
      imgPath: elfaris,
      isBlog: false,
      title: "El Faris",
      description:
        "Responsive business website for a used furniture and appliances buying company in Riyadh, with service pages, coverage areas, about and contact sections, smooth navigation and an FAQ.",
      techStack: "React, Tailwind CSS, React Router",
      demoLink: "https://www.elfarisfurniture.com/",
      githubLink: "",
    },
    {
      imgPath: elnagawy,
      isBlog: false,
      title: "El Nagawy",
      description:
        "Business website for a used furniture buying and modern kitchen selling company in Riyadh. Multiple pages (services, locations, about, contact) with a fully responsive design and clean component structure.",
      techStack: "React, Tailwind CSS, React Router",
      demoLink: "https://www.elnagawy.com/",
      githubLink: "",
    },
    {
      imgPath: ecommerce,
      isBlog: false,
      title: "E-Commerce App",
      description:
        "Shopping site across categories and brands with product listing, shopping cart, card checkout, order tracking and a wishlist.",
      techStack:
        "React, Redux, Context API, React Hook Form, Axios, React Router, Tailwind CSS",
      demoLink: "https://e-commerce-app-ivory-eight.vercel.app/",
      githubLink: "https://github.com/Muhammed3tef/E-Commerce-app.git",
    },
    {
      imgPath: yummy,
      isBlog: false,
      title: "Yummy",
      description:
        "Food discovery website showcasing meals and how they're prepared in different countries around the world, powered by a public API.",
      techStack: "JavaScript, jQuery, Bootstrap, Font Awesome, REST API",
      demoLink: "https://muhammed3tef.github.io/Yummy-app/",
      githubLink: "",
    },
    {
      imgPath: gameapp,
      isBlog: false,
      title: "Game App",
      description:
        "Gaming site with a first-time login that remembers returning users, a browsable games list, and a details page for each game with a link to play it.",
      techStack: "JavaScript, Bootstrap, Font Awesome, REST API",
      demoLink: "https://muhammed3tef.github.io/Game-app/",
      githubLink: "",
    },
  ];
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((project) => (
            <Col md={4} className="project-card" key={project.title}>
              <ProjectCard
                imgPath={project.imgPath}
                isBlog={project.isBlog}
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                demoLink={project.demoLink}
                ghLink={project.githubLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;

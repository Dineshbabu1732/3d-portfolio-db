import React from "react";
import { projects } from "../constants";
import { arrow } from "../assets/icons";
import CTA from "../Components/CTA";

const Projects = () => {
  return (
    <section className="max-container">
      <h1 className="head-text">
        My {""}
        <span className="text-red-600 font-semibold drop-shadow">
          Projects{" "}
        </span>
      </h1>
      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          A selection of products I've designed and built end-to-end, from
          real-time 3D configurators to mobile apps and e-commerce platforms.
        </p>
      </div>
      <div className="flex flex-wrap my-20 gap-16">
        {projects.map((project) => (
          <div className="lg:w-[400px] w-full" key={project.name}>
            <div className="block-container w-12 h-12">
              <div className={`btn-back rounded-xl ${project.theme}`} />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={project.iconUrl}
                  alt="Project Icon"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
            <div className="mt-5 flex flex-col">
             <h4 className="text-2xl font-poppins font-semibold">{project.name}</h4> 
             <p className="mt-2 text-slate-500">{project.description}</p>
             {project.link && (
              <div className="mt-5 flex items-center gap-2 font-poppins">
                <a href={project.link}
                target='_blank' rel='noopener noreferrer' className="font-semibold text-blue-600">
                  Live Link
                </a>
                <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
              </div>
             )}
            </div>
          </div>
        ))}
      </div>
      <hr className="border-slate-300"/>
      <CTA />
    </section>
  );
};

export default Projects;

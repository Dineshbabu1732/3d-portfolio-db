import React from 'react'
import { VerticalTimeline, VerticalTimelineElement } from  'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { skills, experiences, education, certifications } from '../constants'
import CTA from '../Components/CTA';

const About = () => {
  return (
    <section className="max-container">
      <h1 className="head-text">
        Hello, I'm{" "}
        <span className="text-red-600 font-semibold drop-shadow">
          Dinesh Babu
        </span>
      </h1>
      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          Creative Technologist and Agentic Engineer based in Dubai. I build
          production web, mobile and 3D products end-to-end with Claude Code
          and an AI-SDLC method (scope → spec → build → test → verify → review).
        </p>
        <p>
          I've solo-built native iOS and Android apps, a Godot 3D app on the
          App Store, a real-time marine and automotive 3D configurator, and
          e-commerce and operations platforms on the MERN stack, Next.js and
          Three.js. Google AI Certified, and currently pursuing an MBA.
        </p>
      </div>
      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills</h3>
        <div className="mt-16 flex flex-wrap gap-12">
          {skills.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center gap-3 w-20">
              <div className="block-container w-20 h-20">
                <div className="btn-back rounded-xl"></div>
                <div className="btn-front rounded-xl flex justify-center items-center">
                  {skill.imageUrl ? (
                    <img
                      src={skill.imageUrl}
                      alt={skill.name}
                      className="w-1/2 h-1/2 object-contain"
                    />
                  ) : (
                    <span className="font-poppins font-bold text-lg text-slate-700">
                      {skill.short}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs text-center text-slate-500 leading-tight">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="py-16">
        <h3 className="subhead-text">Experience</h3>
        <div className="mt-5 flex flex-col gap-3 text-slate-500">
          <p>
            From UI/UX design to shipping full products end-to-end. Here's the rundown:
          </p>
        </div>
        <div className="mt-12 flex">
        <VerticalTimeline>
          {experiences.map((experience) => (
            <VerticalTimelineElement key={experience.company_name} 
            date={experience.date} icon={<div className='flex justify-center items-center w-full h-full font-poppins font-bold text-slate-800'>
              {experience.initials}
            </div>}
            iconStyle={{background:experience.iconBg}}
            contentStyle={{
              borderBottom:'8px',
              borderStyle:'solid',
              borderColor:experience.iconBg,
              boxShadow:'none,'
            }}>
              <div>
                <h3>
                  {experience.title}
                </h3>
                <p className='text-black-500 font-medium font-base'>{experience.company_name}</p>
              </div>
              <ul className='my-5 list-disc ml-5 space-y-2 '>
{experience.points.map((point,index) => (
  <li key={`experience-point-${index}`} className='text-black-500/50 font-normal pl-1 text-sm'>
    {point}
  </li>
))}
              </ul>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
        </div>
      </div>
      <div className="pb-16 grid md:grid-cols-2 gap-12">
        {[
          { heading: "Education", items: education },
          { heading: "Certifications", items: certifications },
        ].map(({ heading, items }) => (
          <div key={heading}>
            <h3 className="subhead-text">{heading}</h3>
            <ul className="mt-6 flex flex-col gap-5">
              {items.map((item) => (
                <li key={item.title} className="border-l-4 border-red-600 pl-4">
                  <p className="font-semibold text-black-500">{item.title}</p>
                  <p className="text-slate-500 text-sm">{item.place} · {item.date}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <hr className='border-slate-300'/>
      <CTA />
    </section>
  );
}

export default About

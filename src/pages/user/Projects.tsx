import React from 'react'
import ProjectCard from '../../components/ProjectCard'

const Projects = () => {
  return (
    <div className="w-full h-full bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
      {/* Header */}
      <div className='w-full h-auto flex flex-col justify-center items-start'>
        <p className="text-white text-[18px] font-semibold">Projects</p>
        <p className="text-gray2 text-[14px] font-normal">View yor all projects here</p>
      </div>
      {/* Content */}
      <div className="w-full h-auto flex flex-col justify-start items-center gap-4">
        <ProjectCard/>
        <ProjectCard/>
        <ProjectCard/>
      </div>
    </div>
  )
}

export default Projects

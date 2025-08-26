import { useState, useEffect } from 'react';
import ProjectCard from '../../components/ProjectCard';
import { getProjectsByUserId, type Project } from '../../services/projectService';
import axios from 'axios';
import { Spinner } from "@heroui/react";

const Projects = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [noProjectsMessage, setNoProjectsMessage] = useState<string | null>(null);

    const userId = localStorage.getItem('userId') || '';

    useEffect(() => {
        const fetchProjects = async () => {
            if (!userId) {
                setError('User ID not found');
                setLoading(false);
                return;
            }
            try {
                const data = await getProjectsByUserId(userId);
                setProjects(data);
                if (data.length === 0) {
                    setNoProjectsMessage("You don't have any assigned projects yet");
                }
                setLoading(false);
            } catch (err) {
                if (axios.isAxiosError(err) && err.response?.status === 404) {
                    setNoProjectsMessage("You don't have any assigned projects yet");
                    setProjects([]);
                } else {
                    setError('Failed to load projects');
                }
                setLoading(false);
            }
        };
        fetchProjects();
    }, [userId]);

    return (
        <div className="w-full h-full bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
            {/* Header */}
            <div className="w-full h-auto flex flex-col justify-center items-start">
                <p className="text-white text-[18px] font-semibold">Projects</p>
                <p className="text-gray2 text-[14px] font-normal">View all your projects here</p>
            </div>

            {/* Content */}
            <div className="w-full flex flex-col justify-start items-center gap-4">
                {loading ? (
                    <div className="w-full h-[650px] flex justify-center items-center">
                        <Spinner color="primary" style={{ transform: 'scale(1.5)' }} />
                    </div>
                ) : error ? (
                    <p className="text-red-500 text-[16px] text-center w-full">{error}</p>
                ) : noProjectsMessage ? (
                    <div className="w-full h-40 flex justify-center items-center text-gray2 text-sm border border-dashed border-stroke rounded-xl">
                        {noProjectsMessage}
                    </div>
                ) : (
                    <div className="w-full h-auto flex flex-col justify-start items-center gap-4">
                        {projects.map((project) => (
                            <ProjectCard key={project._id} project={project} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;

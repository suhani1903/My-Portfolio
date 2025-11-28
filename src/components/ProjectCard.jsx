import React from 'react';

const ProjectCard = ({ project }) => {
  // Safety check in case project is undefined
  if (!project) return null;

  const { title, description, image, tech } = project;

  return (
    <div className="bg-dark-300 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer">
      
      <img 
        src={image || '/default-image.jpg'} // fallback image
        alt={title}
        className="w-full h-60 object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>

        {tech && tech.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tech.map((item, index) => (
              <span 
                key={index} 
                className="px-3 py-1 bg-dark-400 rounded-full text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2">
           <a 
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300"
            >
              View Demo
            </a>

            <a 
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-4 py-2 border border-purple text-purple font-medium rounded-lg hover:bg-purple/20 transition duration-300"
            >
              Code
            </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

//components/Bio.js

function Bio() {
    const bioText = " passionate fullstack developer with a strong background in building scalable web applications. With expertise in both frontend and backend technologies, I thrive on creating seamless user experiences and efficient server-side solutions. My commitment to continuous learning and problem-solving drives me to stay updated with the latest industry trends and best practices. I am dedicated to delivering high-quality code and collaborating effectively within teams to achieve project goals.";
    const skills = ["JavaScript", "React", "python", "FastAPI","Git"];

    return (
        <div className = "bio-container">
            <h3>About Me</h3>
            <p className = "bio-text">{bioText}</p>
            <h3>Skills</h3>
            <div className = "skills-container">
                {skills.map((skill, index) => (
                    <span key = {index} className = "skill-tag">{skill}</span> // span used to display different css styling within the same div or line.
                ))}
            </div>
        </div>
    );
}


export default Bio;
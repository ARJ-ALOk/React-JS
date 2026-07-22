// components/PersonalInfo.js

function PersonalInfo() {
    const name = "Alok Raj";
    const role = "full stack Engineer";
    const location = "India";
    const email = "alok.raj@gamil.com";
    return (
        <div className = "personal-info">
            <h2 className = "name"> {name} 
            <p className = "role"> {role}</p>
            <p className = "location"> {location}</p>
            <p className = "email"> {email}</p>
            </h2>
        </div>
    );
}

export default PersonalInfo;
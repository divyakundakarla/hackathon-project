document.getElementById("careerForm").addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const career = document.getElementById("career").value;
const skills = document.getElementById("skills").value;

let roadmap = "";

if(career === "Frontend Developer"){
roadmap = `
<h3>🚀 Frontend Developer Roadmap</h3>

<p><b>Step 1:</b> Learn basics of HTML, CSS, JavaScript</p>
<p><b>Step 2:</b> Build simple websites (portfolio, landing page)</p>
<p><b>Step 3:</b> Learn React.js</p>
<p><b>Step 4:</b> Practice projects (To-do app, weather app)</p>
<p><b>Step 5:</b> Learn Git & GitHub</p>
<p><b>Step 6:</b> Apply for internships/jobs</p>
`;
}

else if(career === "Backend Developer"){
roadmap = `
<h3>🚀 Backend Developer Roadmap</h3>

<p><b>Step 1:</b> Learn Node.js / Python</p>
<p><b>Step 2:</b> Learn databases (MongoDB / SQL)</p>
<p><b>Step 3:</b> Build APIs</p>
<p><b>Step 4:</b> Learn authentication & security</p>
<p><b>Step 5:</b> Deploy projects</p>
`;
}

else if(career === "Data Analyst"){
roadmap = `
<h3>📊 Data Analyst Roadmap</h3>

<p><b>Step 1:</b> Learn Excel</p>
<p><b>Step 2:</b> Learn SQL</p>
<p><b>Step 3:</b> Learn Python (Pandas, NumPy)</p>
<p><b>Step 4:</b> Learn Power BI / Tableau</p>
<p><b>Step 5:</b> Work on datasets</p>
`;
}

else {
roadmap = `<p>⚠️ Please select a valid role</p>`;
}

document.getElementById("result").innerHTML = `
<h2>✨ Hello ${name}</h2>
<p><b>Your Skills:</b> ${skills}</p>
${roadmap}
`;

});
import React,{usetate}from "react";
function App() {
  const name[Name ,setName]=usestate(" ");
  const email[Email,setEmail]=usestate(" ");
  const resume [Resume,setResume]=usestate("");
  const role[Role,setRole]=usestate(" ");
  const privatepolicy [Privatepolicy,setPrivatepolicy]=usestate(" ");
  const handleSubmit=(e)=>{
    e.preventDefault();
    console.log({
      name,
      email,
      resume,
      role,
      privatepolicy
    });
  }
  return (
    <div className="App">
      <h1>Job Application Form</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>
        </label>
        <br/>
        <label>
          Email:
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
        </label>
        <br/>
        <label>
          Resume:
          <input type="file" onChange={(e)=>setResume(e.target.files[0])} required/>
        </label>
        <br/>
        <label>
          Role:
          <select value={role} onChange={(e)=>setRole(e.target.value)} required>
            <option value="">Select a role</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
          </select>
        </label>
        <br/>
        <label>
          <input type="checkbox" checked={privatepolicy} onChange={(e)=>setPrivatepolicy(e.target.checked)} required/>
          I agree to the private policy
        </label>
        <br/>
        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}
export default App;
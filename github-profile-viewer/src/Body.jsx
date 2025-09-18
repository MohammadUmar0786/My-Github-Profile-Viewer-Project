import { useState, useEffect, useCallback } from "react";

function Body(){

    // useState hook

    const[profile, setProfile] = useState([]);
    const[nameofprofile,setnameofProfile] = useState("");
    const[loading, setLoading] = useState(false);
    const[error, setError] = useState(null);

    // fn to generate cards
  async function generateProfile(name){

     if (!nameofprofile) return; // don't fetch if input is empty
     
    setLoading(true);  // start loading
    setError(null);   // reset error (To clear err message)
    setProfile([]);   // clear old profile before new fetch 

     // try & catch used
     try{
       const response = await fetch(`https://api.github.com/users/${name}`);
       if(!response.ok){
        throw new Error("User not found");
       }
       const data = await response.json(); 
       // call useState fn
       setProfile([data]);
      }
      catch(err){
        setError(err.message);
       // finally used
      }finally{
        setLoading(false); // stop loading
      }
    }
      
      // call generateProfile fn using in useEffect hook
      useEffect(()=>{
        generateProfile(name)
      },[]);

      // fn call for dynamic count input filed

      return(
        <>
         <div className="searchbar">
                <input type="text" placeholder="Search by name of user" value={nameofprofile} onChange={(e)=> setnameofProfile(e.target.value)}/>
                <button onClick={()=> generateProfile(nameofprofile)}>Search</button>
            </div>
        <div className="profiles">
           
           {loading && (
            <div className="loader">  
                <div className="loading">
                    <p>Fetching Data...</p>
                </div>
            </div>
        )}

            
            {error && ( 
                <div className="error_message"> 
                    <p>{error}</p>
                </div>
            )}

            {
                profile.map((value)=>{
                    return(
                        <div key={value.id} className="card">
                            <img src={value.avatar_url} alt="profile-image"/>
                            <h2>{value.login}</h2>
                            <a href={value.html_url} target="_blank">Profile</a>
                        </div>
                    )
                })
            }
        </div>
     
         </>
       )
    }


export default Body
import React, { useState } from "react";
import { Works } from "../../Utils/Work";

// Shows the company logo; falls back to the company name if the image is missing.
const CompanyLogo = ({ work }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !work.logo) {
    return (
      <span className="fw-bold ff-popins" style={{ color: "#FD6F00", fontSize: "18px" }}>
        {work.logoText || work.Company_name}
      </span>
    );
  }
  return <img src={work.logo} alt={work.Company_name} width={150} onError={() => setFailed(true)} />;
};

const Work = ({ getTheme }) => {
  const [theme] = useState(getTheme);
  return (
    <div className="postition-relative my-5 m-auto px-2" data-bs-theme={theme}  style={{ maxWidth: "1180px" }}>
      <div
        className={`d-flex row m-md-auto my-xl-5 p-0 m-0 ${
          theme !== "dark" && "text-dark-blue"
        }`}
        style={{ maxWidth: "1180px" }}
      >
        <h1 className="pt-4 w-auto fw-bold mx-auto p-0 m-0">
          My Work Experience{" "}
        </h1>
      </div>
      <div>
        {
            Works.map((work,index)=>(
                <div className="d-block text-center py-4 py-lg-0 d-lg-flex justify-content-between  w-100 my-3" key={work._id}>
                    <div style={{flex:"1"}}>
                        <h3 className="fw-bold ff-popins my-1" >{work.Company_name}</h3>
                        <p style={{fontSize:"10px",color:'#bfbaba'}} className="ff-popins">{work.date}</p>
                    </div>
                    <div className="d-flex py-4 py-lg-0 flex-column align-items-center position-relative" style={{flex:"1"}}>{index!==0&&<div className="bar d-none d-lg-block"></div>}<div className={`rounded-circle p-3 z-3 d-flex align-items-center justify-content-center ${work.logoBg ? "" : "bg-white"}`} style={{border:"5px solid #FD6F00",minWidth:"120px",minHeight:"120px",backgroundColor:work.logoBg}}><CompanyLogo work={work} /></div></div>
                    
                    <div  style={{flex:"1"}}>
                        <h3 className="fw-bold ff-popins my-1">{work.stack}</h3>
                        <p style={{fontSize:"10px",color:'#bfbaba'}} className="ff-popins">{work.Experience}</p>
                    </div>
                </div>
            ))
        }
      </div>
    </div>
  );
};

export default Work;

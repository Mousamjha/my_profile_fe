import { useEffect, useState } from "react";
import apiService from "./api/apiService";
import type { Marks, SkillsResponse } from "./Types";
import MarksTable from "./components/MarksTable/MarksTable";
import Header from "./components/Header/Header";
import { Card } from 'primereact/card';
import './App.css'
import { Divider } from "primereact/divider";
import SkillSet from "./components/Skills/SkillSet";
function App() {
  const [ name, setName ] = useState<string>("Loading...");
  const [ aboutMe, setAboutMe ] = useState<string>("Loading...")
  const [ error, setError ] = useState<string>("");
  const [ obtainedMarks, setObtainedMarks ] = useState<Marks[]>([]);
  const [ marksApiErr, setMarksApiErr] = useState<string>("");
  const [ mySkills, setMySkills ] = useState<SkillsResponse>({skills: []});
  const [ mySkilError, setMySkillError ] = useState<string>("")
    const loadMessage = async () => {
      try {
        const data = await apiService.getMainMessage();
        setName(data.name);
        setAboutMe(data.about_me)
      } catch (err) {
        console.error(err);
        setError("Failed to connect to backend");
      }
    };

    const loadMarks = async () => {
      try {
        const marksData = await apiService.getMarks();
        setObtainedMarks(marksData.marks_grade)
      } catch (err) {
        console.error(err)
        setMarksApiErr("Failed to Load Marks Data")
      }
    }

    const loadSkillsData = async () => {
      try {
        const skillsData = await apiService.getSkills();
        setMySkills(skillsData);
      }
      catch (err) {
        console.error(err);
        setMySkillError("Failed to load skills data")
      }
    }
    useEffect(() => {
      loadMessage();
      loadMarks();
      loadSkillsData();
    }, []);
    console.log(obtainedMarks);
    console.log(mySkills);

  return (
    <div>
      <div className="header-items">
        <Header/>
      </div>
      <hr></hr> 
      <div className="about-me-section">
        <div className="left-menu">
          <ul className="left-menu-list">
            <li className="menu-item">Personal</li>
            <li className="menu-item">Educational</li>
            <li className="menu-item">Professional</li>            
            <li className="menu-item">Achievements</li>
            
          </ul>
        </div>
        <div className="right-text">
          
          <Card className="md:w-25rem">
            {
            error ? 
              <p>{error}</p>
            : <p dangerouslySetInnerHTML= {{__html:aboutMe}}/>
            }
          </Card>
          <Divider></Divider>
          <div className="skillset-section">
            <SkillSet skills = {mySkills.skills}/>
          </div>
        </div>
      </div>     
      
      {/* <MarksTable marks_grade = {obtainedMarks }/> */}
    </div>
  );
}

export default App;
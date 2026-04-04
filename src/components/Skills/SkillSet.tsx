import React from "react";
import type { SkillsResponse } from "../../Types";
import './SkillSet.scss'

const SkillSet: React.FC<SkillsResponse> = ({ skills }) => {
    return (
        <>
            <div className="skills-set">
                {
                    skills.map((item, idx) => 
                        <span key = {idx}
                              className="skill-set-pills">
                            {item}
                        </span>
                )}
            </div>
        </>
    )
}

export default SkillSet


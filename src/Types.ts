
export interface mainResponse {
    name: string;
    about_me: string;
} 

export interface Marks {
    class: string;
    board: string;
    school: string;
    obtained_pct: number;
}

export interface MarksResponse {
    marks_grade: Marks[];
}

export interface SkillsResponse {
    skills: string[];
}
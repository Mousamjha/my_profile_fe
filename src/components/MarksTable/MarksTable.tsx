import React from "react";
import type { MarksResponse } from "../../Types";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";


const MarksTable: React.FC<MarksResponse> = ( { marks_grade } ) => {

    return (
        <>
            <div className="card">
                <DataTable value={marks_grade} tableStyle={{ minWidth: '50rem' }}>
                    <Column field="class" header="Class"></Column>
                    <Column field="board" header="Board"></Column>
                    <Column field="school" header="School"></Column>
                    <Column field="obtained_pct" header="Percentage"></Column>
                </DataTable>
            </div>
        </>
    )
}

export default MarksTable
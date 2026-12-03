import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPython } from '@fortawesome/free-brands-svg-icons';
import { faDiagramProject, faDatabase } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "BPMN",
    "EFGP BPM",
    "ERP",
    "ISO 9001",
    "ISO 14001",
];

const labelsSecond = [
    "Airflow",
    "dbt",
    "ETL",
    "SCD2",
    "PostgreSQL",
    "SQL Server",
    "Superset",
];

const labelsThird = [
    "Python",
    "Django REST Framework",
    "TypeScript",
    "Docker",
    "Nginx",
    "Cloudflare",
    "Git",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faDiagramProject} size="3x"/>
                    <h3>Process Digitalization & BPM</h3>
                    <p>I map manual, paper-based ISO processes into BPMN and implement them as digital workflows in a BPM system. I have digitalized 20 processes across 5 departments, eliminating about 2,500 paper forms a month and cutting repeated data entry to a single entry.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDatabase} size="3x"/>
                    <h3>Data Engineering & BI</h3>
                    <p>I build ELT pipelines that load ERP and BPM data into a warehouse (20+ tables) using Airflow and dbt, modeled with Kimball and SCD2. On top of it I deliver 25+ dashboards that track sales, order fulfillment, scrap rate and turnaround time.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>Internal Software Development</h3>
                    <p>I design, build and deploy internal web applications end to end. One of them serves about 100 field technicians and 10 drivers for daily reports and trip logs, and replaced copy-paste reporting with real-time visibility for managers.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
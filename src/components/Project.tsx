import React, { useState } from "react";
import Button from '@mui/material/Button';
import { caseStudies, CaseStudy, Figure } from '../data/caseStudies';
import '../assets/styles/Project.scss';
import '../assets/styles/CaseStudy.scss';

function Figures({ figures }: { figures: Figure[] }) {
    return (
        <div className="cs-figures">
            {figures.map((figure, index) => (
                <figure key={index} className="cs-figure">
                    {figure.src ? (
                        <img src={figure.src} alt={figure.caption} />
                    ) : (
                        <div className="cs-figure-placeholder">{figure.caption}</div>
                    )}
                    {figure.src && <figcaption>{figure.caption}</figcaption>}
                </figure>
            ))}
        </div>
    );
}

function CaseStudyDetail({ study }: { study: CaseStudy }) {
    return (
        <div className="cs-detail">
            <section>
                <h3>Context and problem</h3>
                <p>{study.problem.summary}</p>
                <h4>Pain points</h4>
                <ul>
                    {study.problem.painPoints.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
                <h4>Constraints</h4>
                <ul>
                    {study.problem.constraints.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h3>Approach</h3>
                <ol>
                    {study.approach.steps.map((step, index) => (
                        <li key={index}>{step}</li>
                    ))}
                </ol>
                <Figures figures={study.approach.figures} />
            </section>

            <section>
                <h3>Before and after</h3>
                <div className="cs-table-wrapper">
                    <table className="cs-table">
                        <thead>
                            <tr>
                                <th>Criterion</th>
                                <th>Before</th>
                                <th>After</th>
                            </tr>
                        </thead>
                        <tbody>
                            {study.beforeAfter.map((row, index) => (
                                <tr key={index}>
                                    <td>{row.criterion}</td>
                                    <td>{row.before}</td>
                                    <td>{row.after}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h3>Key decisions</h3>
                {study.decisions.map((decision, index) => (
                    <div key={index} className="cs-decision">
                        <h4>{decision.title}</h4>
                        <p>{decision.question}</p>
                        <p><strong>Options:</strong></p>
                        <ul>
                            {decision.options.map((option, optionIndex) => (
                                <li key={optionIndex}>
                                    <strong>{option.name}:</strong> {option.description}
                                </li>
                            ))}
                        </ul>
                        <p><strong>Choice:</strong> {decision.choice}</p>
                        <p><strong>Why:</strong> {decision.reasoning}</p>
                        {decision.examples && (
                            <>
                                <p><strong>Examples:</strong></p>
                                <ul>
                                    {decision.examples.map((example, exampleIndex) => (
                                        <li key={exampleIndex}>{example}</li>
                                    ))}
                                </ul>
                            </>
                        )}
                        {decision.tradeoff && (
                            <p><strong>Trade-off:</strong> {decision.tradeoff}</p>
                        )}
                    </div>
                ))}
            </section>

            <section>
                <h3>Implementation highlights</h3>
                <ul>
                    {study.implementation.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
                <Figures figures={study.implementationFigures} />
            </section>

            <section>
                <h3>Rollout, training and support</h3>
                <ul>
                    {study.rollout.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h3>Results</h3>
                <ul>
                    {study.results.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h3>What I learned</h3>
                <ul>
                    {study.learned.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h3>My role</h3>
                <p>{study.role}</p>
            </section>
        </div>
    );
}

function Project() {
    const [openId, setOpenId] = useState<string | null>(null);

    return (
    <div className="projects-container" id="projects">
        <h1>Case Studies</h1>
        <div className="cs-list">
            {caseStudies.map((study) => {
                const isOpen = openId === study.id;
                return (
                    <article key={study.id} className="cs-card">
                        <h2>{study.title}</h2>
                        <p className="cs-tagline">{study.tagline}</p>
                        <dl className="cs-facts">
                            {study.facts.map((fact, index) => (
                                <div key={index} className="cs-fact">
                                    <dt>{fact.label}</dt>
                                    <dd>{fact.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <Button
                            variant="contained"
                            onClick={() => setOpenId(isOpen ? null : study.id)}
                            aria-expanded={isOpen}
                        >
                            {isOpen ? 'Hide case study' : 'Read case study'}
                        </Button>
                        {isOpen && <CaseStudyDetail study={study} />}
                    </article>
                );
            })}
        </div>
    </div>
    );
}

export default Project;
const bio = [
    "Fullstackutvecklare med 4 års erfarenhet av att bygga och förvalta skalbara webbapplikationer i hela stacken, från komplex SQL och legacysystem i C#/ASP.NET till moderna React-applikationer. Jag omsätter affärskrav till ren, underhållbar kod och har praktisk erfarenhet av agil leverans (SAFe, Scrum och Kanban), versionshantering och produktionssupport.",
    "Som konsult på Accelerate har jag bidragit till Skatteverkets ärendehanteringssystem genom att uppgradera Platina-plattformen med anpassade komponenter, bygga mailimportörer och optimera SQL-funktioner och lagrade procedurer. Vid sidan av det utvecklar jag Greppmästerskapen Scoreboard, en webbapp för klättertävlingar byggd i React och TypeScript med ett FastAPI-backend. På Sleep Cycle byggde jag Cough Radar, en interaktiv karta som visualiserar hostmönster från över en miljon användare, samt webbsidor som förbättrade laddningstiden med 40 procent.",
    "Jag använder AI-verktyg som Claude, Cursor och GitHub Copilot dagligen för att snabba upp utveckling, felsökning och dokumentation, och utforskar just nu agentisk utveckling, där AI-agenter tar sig an kodningsuppgifter i flera steg under noggrann mänsklig granskning. Jag trivs i nära samarbete med kunder och intressenter och levererar stabila, väldokumenterade lösningar.",
];

const skills = [
    "JavaScript",
    "C#",
    "React",
    "TypeScript",
    "T-SQL",
    "ASP.NET",
    "Tailwind CSS",
    "Figma",
    "Azure DevOps",
    "Git",
];

const whyMe = [
    "Jag är en passionerad och dedikerad systemutvecklare som brinner för att skapa användarvänliga och effektiva lösningar. Med erfarenhet inom både frontend och backend, samt inom support och felsökning, är jag en mångsidig utvecklare som kan ta ansvar för hela utvecklingscykeln, från idé till färdig produkt.",
    "Jag arbetar ofta med ett helikopterseende, vilket innebär att jag ser till helheten innan jag går in i detaljerna. Genom att sätta mig in i förutsättningarna i varje specifikt fall kan jag ta fram lösningar som inte bara fungerar tekniskt, utan som också passar verksamhetens verkliga behov och långsiktiga mål.",
    "Min nyfikenhet driver mig att ständigt utveckla mina färdigheter och hålla mig uppdaterad med nya teknologier, alltid med målet att leverera högkvalitativa produkter. För mig handlar systemutveckling inte bara om kod, det handlar om att förstå problemet, se sammanhanget och bygga lösningar som gör verklig skillnad.",
];

const AboutCard = ({ id, title, paragraphs, footer }) => (
    <div id={id} className="flex flex-col items-center justify-center h-full p-4 text-center">
        <div className="max-w-2xl bg-[#60958f] text-white p-6 rounded-lg shadow-lg space-y-4">
            <h1 className="text-4xl font-bold mb-6 text-center">{title}</h1>
            {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base">
                    {paragraph}
                </p>
            ))}
            {footer}
        </div>
    </div>
);

const About = () => (
    <>
        <AboutCard
            id="about-section"
            title="Om mig"
            paragraphs={bio}
            footer={
                <p className="text-base italic">
                    {skills.join(", ")}
                </p>
            }
        />
        <AboutCard
            id="why-me-section"
            title="Varför mig"
            paragraphs={whyMe}
        />
    </>
);

export default About;
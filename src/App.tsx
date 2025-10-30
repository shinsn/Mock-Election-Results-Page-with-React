import "./App.css"
import Header from "./components/Header"
import { candidates } from "./data/mockData"
import CandidateCard from "./components/CandidateCard"
import { Candidate } from "./types/Candidate.type"
import PopUp from "./components/PopUp"
import { useState } from "react"
import CandidatePolls from "./components/CandidatePolls"
import { votes } from "./data/mockData"
import { getVoteResults } from "./lib/votes.lib"
// import { getWinner } from "./lib/votes.lib"
import ViewVotes from "./components/ViewVotes"
import { Page } from "./types/Page.type"



function App() {
    const candidateElements = candidates.map(candidate => {
        return <CandidateCard
            kay={candidate.candidateId} name={candidate.name} party={candidate.party}
            pictureUrl={candidate.pictureUrl}
            candidateId={candidate.candidateId}
            onClick={handleCanClick} />
    })

    const results = getVoteResults(votes);
    const totalVotes = results.totalVotes;

    const sortedCandidates = candidates.map(candidate => {
        const candidateResult = results.candidates.find(can => can.candidateId === candidate.candidateId);
        const candidateVotes = candidateResult ? candidateResult.votes : 0;
        
        return { ...candidate, votes: candidateVotes }}).sort((a, b) => b.votes - a.votes); 

    const candidatePollElements = sortedCandidates.map((candidate, index) => (
        <CandidatePolls
            key={candidate.candidateId}
            name={candidate.name}
            party={candidate.party}
            pictureUrl={candidate.pictureUrl}
            candidateId={candidate.candidateId}
            votes={candidate.votes}
            totalVotes={totalVotes}
            onClick={handleCanClick}
            style={{
                background: index === 0 ? "#0a8c15" : "#242424", 
            }}
            index={index}
        />
    ));

    const [selectCan, setSelectCan] = useState<Candidate | null>(null)
    const [currPage, setCurrPage] = useState<Page>("candidates");

    function handleCanClick(candidateId: number) {
        const candidate = candidates.find(can => can.candidateId === candidateId);
        if (candidate !== undefined) {
            setSelectCan(candidate)
        }
    }

    function closePopUp() {
        setSelectCan(null);
    }

    return (
        <>
            {/* <Header /> */}
            <Header setCurrPage={setCurrPage} currPage={currPage} />
            {currPage === "candidates" && (
                <>
                    <h1 style={{
                        textAlign: "center", marginTop: "15px", fontSize: "18px"
                        }}>
                        Current Candidates
                    </h1>
                    <div style={{
                        display: "flex", justifyContent: "center", gap: "15px"
                        }}>
                        {candidateElements}
                    </div>
                    {selectCan && (
                        <PopUp candidate={selectCan} close={closePopUp} />
                    )}
                </>
            )}
            {currPage === "results" && (
                <>
                    <h1 style={{
                        textAlign: "center", marginTop: "15px", fontSize: "18px"
                        }}>
                        Total Votes: {totalVotes}
                    </h1>
                    <div style={{
                        display: "flex", justifyContent: "center", gap: "15px"
                        }}>
                        {candidatePollElements}
                    </div>
                    {selectCan && (
                        <PopUp candidate={selectCan}
                            close={closePopUp}
                            style={{
                                marginTop: "-345px"
                            }}/>
                    )}
                </>
            )}
            {currPage === "votes" && (
                <>
                    <h1 style={{
                        textAlign: "center", marginTop: "15px", fontSize: "18px"
                        }}>
                        Voting Records
                    </h1>
                    <ViewVotes
                    votes={votes}
                    candidates={candidates}
                    />
                </>
            )}
        </>
    )
}



export default App

import { Vote } from "../types/Vote.type";
import { Candidate } from "../types/Candidate.type";

export default function ViewVotes(props: React.Dispatch<React.SetStateAction<Candidate | null>>) {
    return <table style={{
        margin: "auto",
        marginBottom: "30px",
        border: "1px solid white",
        width: "800px",
        height: "30px",
        borderCollapse: "collapse",
    }}>
        <thead>
            <tr>
                <th className="tableTitle">Voter ID</th>
                <th className="tableTitle">Voter Name</th>
                <th className="tableTitle">Candidate ID</th>
                <th className="tableTitle">Candidate Name</th>
                <th className="tableTitle">Candidate Party</th>
                <th className="tableTitle">Vote Date</th>
            </tr>
        </thead>
        <tbody>
            {props.votes.map((vote:Vote) => {
                const candidate = props.candidates.find(
                    (cand: Vote) => cand.candidateId === vote.candidateId
                );

                const dateOfVote = new Date(vote.voteDate)
                    .toISOString().slice(0, 16)
 
                const hovering = new Date(vote.voteDate).toLocaleDateString("en-US", {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                });

                return (
                    <tr>
                        <td className="tableData">{vote.voterId}</td>
                        <td className="tableData">{vote.voterName}</td>
                        <td className="tableData">{vote.candidateId}</td>
                        <td className="tableData">{candidate.name}</td>
                        <td className="tableData">{candidate.party}</td>
                        <td className="tableData" id="dateTime">
                            <input
                                type="datetime-local"
                                value={dateOfVote}
                                disabled    // no editing
                                title={hovering}
                            />
                        </td>
                    </tr>
                );
            })}
        </tbody>
    </table>
}
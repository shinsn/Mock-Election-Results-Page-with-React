

export default function Header({ setCurrPage, currPage }) {     // specified type of currPage in App..
    const h1Title = currPage === "candidates" ? "Current Candidates" 
                 : currPage === "results" ? "Election Results" 
                 : currPage === "votes" ? "Voting Records"
                 : ""
    
    return <header style={{
        width: "100%",
        height: "60px",
        background: "#3b3f40",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    }}>
        <h1 style={{
            fontSize: "23px",
            marginLeft: "30px"
        }}>{h1Title}</h1>
        <nav style={{
            width: "320px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginRight: "30px"
        }}>
            <a className="links" href="#" onClick={() => setCurrPage("candidates")}>View Candidates</a>
            <a className="links" href="#" onClick={() => setCurrPage("results")}>View Results</a>
            <a className="links" href="#" onClick={() => setCurrPage("votes")}>View Votes</a>
        </nav>
    </header>
}
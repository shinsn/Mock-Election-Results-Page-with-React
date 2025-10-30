import { Candidate } from "../types/Candidate.type";

export default function CandidateCard(props: Candidate | any) { // fix: type any is not good
    return <div
        style={{
            marginTop: "30px",
            // marginLeft: "35px",
            width: "160px",
            height: "225px",
            background: "#3b3f40",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: "8px",
            cursor: "pointer"
        }}
        onClick={() => props.onClick(props.candidateId)}
        >
        <section style={{
            width: "145px",
            height: "60px",
            background: "#242424",
            marginTop: "8px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center"
        }} >
            <h1 style={{
                margin: "0",
                padding: "0",
                fontSize: "15px"
            }}>{props.name}</h1>
            <h2 style={{
                margin: "0",
                padding: "0",
                fontSize: "10px",
                fontWeight: "400"
            }}>{props.party}</h2>
        </section>
        <section>
            <img style={{
                width: "140px",
                marginTop: "8px",
                borderRadius: "8px",
            }} src={props.pictureUrl} alt="candidate picture" />
            <aside style={{
                width: "fit-content",
                position: "absolute",
                background: "red",
                border: "2px solid white",
                borderRadius: "100%",
                padding: "4px",
                fontSize: "11px",
                marginTop: "-42px",
                marginLeft: "100px"
            }}>{props.candidateId}</aside>
        </section>
    </div>
}
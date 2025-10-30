export default function CandidatePolls(props) {

    const voteWidth = (props.votes / props.totalVotes) * 100;
    const winner = props.index === 0;
    return <div
        style={{
            marginTop: "30px",
            width: "160px",
            height: "270px",
            background: "#3b3f40",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: "8px",
            cursor: "pointer",
        }}
        onClick={() => props.onClick(props.candidateId)}
    >
        {winner && (
            <div style={{
                width: "45px",
                height: "23px",
                background: "red",
                borderRadius: "5px",
                border: "2px solid white",
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "11px",
                margin: "-8px 0 0 -140px"
            }}>
                Winner
            </div>
        )}

        <section style={{
            width: "145px",
            height: "60px",
            background: "#242424",
            marginTop: "8px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            ...props.style,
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
                borderRadius: "50%",
                padding: "4px",
                fontSize: "11px",
                marginTop: "-42px",
                marginLeft: "100px"
            }}>{props.candidateId}</aside>
        </section>
        <section style={{
            // background: "pink",
            width: "140px",
            height: "40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px"
        }}>
            <div style={{
                width: "140px",
                minHeight: "4px",
                background: "white",
                display: "flex",
                borderRadius: "5px",
                border: "1px solid black",
                marginTop: "3px"
            }}>
                <span style={{
                    width: `${voteWidth}%`,
                    background: "blue"
                }}></span>
            </div>
            <h3 style={{
                padding: "0",
                margin: "0",
                fontWeight: "400",
                fontSize: "12px"
            }}>{props.votes}/{props.totalVotes}</h3>
        </section>
    </div>
}
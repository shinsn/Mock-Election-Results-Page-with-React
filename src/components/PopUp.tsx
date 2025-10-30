export default function PopUp(props) {

    return <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: "5px",
        border: "1px solid white",
        borderRadius: "15px",
        width: "680px",
        height: "180px",
        background: "#1a1818",
        position: "absolute",
        margin: "-300px 0 0 300px",
        ...props.style,
    }}>
        <nav className="closeButton" onClick={props.close}
            style={{
            width: "30px",
            height: "15px",
            border: "1px solid white",
            // background: "#3b3f40",
            fontSize: "10px",
            textAlign: "center",
            borderRadius: "2px",
            marginRight: "13px",
            cursor: "default",
            padding: "0 5px"
        }}>Close</nav>
        <section style={{
            // background: "pink",
            width: "655px",
            height: "140px",
            marginRight: "10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
        }}>
            <img style={{
                width: "140px",
                borderRadius: "10px"
            }} src={props.candidate.pictureUrl} alt="candidate-image" />
            <aside style={{
                // background: "red",
                width: "485px",
                height: "130px",
                paddingRight: "18px"
            }}>
                <h1 style={{
                    padding: "0",
                    margin: "0",
                }}>{props.candidate.name}</h1>
                <h3 style={{
                    padding: "0",
                    margin: "0",
                    fontWeight: "400",
                    fontSize: "13px",
                }}>{props.candidate.description}</h3>
            </aside>
        </section>
    </div>
}
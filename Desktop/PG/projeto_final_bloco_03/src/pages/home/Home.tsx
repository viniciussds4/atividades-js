

function Home() {
    return (
        <>
            <div
                style={{
                    backgroundColor: "#086ca7",
                    display: "flex",
                    justifyContent: "center"
                }}
            >
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        color: "white",
                        width: "100%",
                        maxWidth: "1280px",
                    }}
                >
                    <h2
                        style={{
                            fontSize: "3rem",
                            fontWeight: "bold"
                        }}
                    >
                        FarmaGen
                    </h2>

                    <p
                        style={{
                            fontSize: "1.25rem"
                        }}
                    >
                        A farmácia que acompanha Gerações.
                    </p>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-around",
                            gap: "1rem"
                        }}
                    >

                    </div>
                </div>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center"
                    }}
                >
                    
                </div>
            </div>
        </>
    )
}

export default Home
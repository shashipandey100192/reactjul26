export const Changesetting = {
    general: {
        primaryColor: "#005a66",
        secondaryColor: "#ff0000",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', " +
            "'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', " +
            "sans-serif",
        showHeader: true,
        showFooter: false,
        showInputRow: true,
        embedded: false,
        flowStartTrigger: "ON_LOAD",
    },
    tooltip: {
        mode: "CLOSE",
        text: "Search In",
    },
    header: {
        title: (
            <div style={{ cursor: "pointer", margin: 0, fontSize: 20, fontWeight: "bold" }} onClick={
                () => window.open("http://yarpadlo.in")
            }>
                search here
            </div>
        ),
        showAvatar: true,
    },
    audio: {
        disabled: false,
        language: "hi-IN",
    },
    voice: {
        disabled: false
    }
}
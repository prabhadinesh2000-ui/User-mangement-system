function Popup({ message }) {
    return (
        <>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div style={{
                position: "fixed",
                top: "30px",
                right: "30px",
                background: "#4f46e5",
                color: "white",
                padding: "16px 28px",
                borderRadius: "12px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                fontSize: "16px",
                fontWeight: "600",
                zIndex: 9999,
                animation: "fadeIn 0.3s ease"
            }}>
                {message}
            </div>
        </>
    );
}

export default Popup;
function Header() {
  return (
    <header
      style={{
        background: "linear-gradient(90deg, #2563eb, #1e40af)",
        color: "white",
        padding: "25px",
        borderRadius: "12px",
        textAlign: "center",
        marginBottom: "25px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <h1 style={{ margin: 0 }}>
        💼 Job Application Tracker
      </h1>

      <p style={{ marginTop: "10px", fontSize: "17px" }}>
        Manage all your job applications in one place
      </p>
    </header>
  );
}

export default Header;
import './App.css';

function App() {
  return (
    <div style={{ backgroundColor: "#dbeafe", minHeight: "100vh", padding: 20 }}>
      <h1>Hello, raman!</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Props passed using curly braces like in your screenshot */}
        <PostComponent
          name={"harkirat"}
          followerCount={20}
          time={"2m ago"}
          image={"https://appx-wsb-gcp-mcdn.akamaized.net.in/subject/2023-01-17-0.17044360120951185.jpg"}
          description={"What to know how to win big? Check out how these folks won $6000 in bounties."}
        />

        <PostComponent
          name={"raman"}
          followerCount={"Promoted"}
          image={"https://appx-wsb-gcp-mcdn.akamaized.net.in/subject/2023-01-17-0.17044360120951185.jpg"}
          description={"How to get hired in 2024? I lost my job in 2023, this is the roadmap I followed to get a job."}
        />
      </div>
    </div>
  );
}

const postStyle = {
  backgroundColor: "white",
  border: "1px solid #ccc",
  borderRadius: 10,
  padding: 15,
  width: 350,
  display: "flex",
  alignItems: "flex-start",
  gap: 10,
  boxShadow: "0px 2px 4px rgba(0,0,0,0.1)"
};

function PostComponent({ name, followerCount, time, image, description }) {
  return (
    <div style={postStyle}>
      <img
        src={image}
        alt="user"
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%"
        }}
      />
      <div style={{ fontSize: 14 }}>
        <b>{name}</b>
        <div style={{ fontSize: 12, color: "gray" }}>
          {followerCount} followers
        </div>

        {/* Conditional rendering only if time exists */}
        {time && (
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "gray" }}>
            <div>{time}</div>
            <img
              src="https://imgs.search.brave.com/1QWoKiPL_Aku3S3RII5dpGypE9eYcLeweUgqgYypF5c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE3LzAz/L0xpbmtlZGluLUxv/Z28tMjAwMy01MDB4/MjgxLnBuZw"
              alt="icon"
              style={{ width: 12, height: 12 }}
            />
          </div>  
        )}

        <p style={{ marginTop: 5 }}>{description}</p>
      </div>
    </div>
  );
}

export default App;

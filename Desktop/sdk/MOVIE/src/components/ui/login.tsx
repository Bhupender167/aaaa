import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const navigate = useNavigate()

  // ✅ Responsive handler
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(isSignup ? "Signup successful 🎉" : "Login successful 🎬");
    navigate("/")
  };

  return (
    <div
      style={{
        ...styles.container,
        flexDirection: isDesktop ? "row" : "column",
      }}
    >
      {/* LEFT PANEL */}
      <div
        style={{
          ...styles.left,
          minHeight: isDesktop ? "100vh" : "40vh",
        }}
      >
        <div style={styles.overlay}></div>

        <div style={styles.leftContent}>
          <h1
            style={{
              ...styles.logo,
              fontSize: isDesktop ? "50px" : "32px",
            }}
          >
            BETAFLIX
          </h1>

          <p
            style={{
              ...styles.tagline,
              fontSize: isDesktop ? "18px" : "14px",
            }}
          >
            {isSignup
              ? "Join the world of unlimited entertainment."
              : "Unlimited movies, TV shows and more."}
          </p>

          <button
            style={{
              ...styles.switchBtn,
              fontSize: isDesktop ? "14px" : "12px",
            }}
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup
              ? "Already have an account? Sign In"
              : "New here? Sign Up"}
          </button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.title}>
            {isSignup ? "Create Account" : "Sign In"}
          </h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            {isSignup && (
              <input
                type="text"
                placeholder="Full Name"
                style={styles.input}
              />
            )}

            <input type="email" placeholder="Email" style={styles.input} />

            <input
              type="password"
              placeholder="Password"
              style={styles.input}
            />

            <button type="submit" style={styles.button}>
              {isSignup ? "Sign Up" : "Login"}
            </button>
          </form>

          <p style={styles.footer}>
            {isSignup
              ? "Already have an account?"
              : "New to Betaflix?"}
            <span
              style={styles.link}
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? " Sign In" : " Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;

// 🎨 Styles
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },

  left: {
    flex: 1,
    position: "relative" as const,
    backgroundImage:
      "url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },

  overlay: {
    position: "absolute" as const,
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(to right, rgba(0,0,0,0.8), rgba(229,9,20,0.6))",
  },

  leftContent: {
    position: "relative" as const,
    zIndex: 2,
    textAlign: "center" as const,
    padding: "20px",
  },

  logo: {
    fontWeight: "bold" as const,
    color: "#e50914",
  },

  tagline: {
    marginTop: "10px",
    maxWidth: "300px",
  },

  switchBtn: {
    marginTop: "20px",
    padding: "10px 20px",
    borderRadius: "20px",
    border: "1px solid white",
    background: "transparent",
    color: "white",
    cursor: "pointer",
  },

  right: {
    flex: 1,
    backgroundColor: "#141414",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "350px",
    padding: "30px",
    borderRadius: "12px",
    background: "rgba(31,31,31,0.9)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.7)",
    color: "white",
  },

  title: {
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #444",
    backgroundColor: "#2b2b2b",
    color: "white",
    outline: "none",
  },

  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#e50914",
    color: "white",
    fontWeight: "bold" as const,
    cursor: "pointer",
  },

  footer: {
    marginTop: "20px",
    fontSize: "14px",
    color: "#aaa",
    textAlign: "center" as const,
  },

  link: {
    color: "#fff",
    cursor: "pointer",
    marginLeft: "5px",
  },
};
import React from 'react'
import "./home.css"
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>React CRUD Application</h1>
      <p style={styles.subtitle}>
        Create, Read, Update and Delete your data easily
      </p>

      <div style={styles.card}>
        <h2>Welcome 👋</h2>
        <p>
          This application helps you manage records efficiently using CRUD
          operations.
        </p>

        <div style={styles.buttons}>
          <Link to="/create" style={styles.btnPrimary}>
            Add New Record
          </Link>
          <Link to="/read" style={styles.btnSecondary}>
            View Records
          </Link>
                    <Link to="/read" style={styles.btnSecondary}>
            Update Records
          </Link>
        </div>
      </div>
      <br />
      <br />
      <p>This CRUD application allows users to efficiently manage data using Create, Read, Update, and Delete operations. It provides a clean and user-friendly interface to add new records, view existing data, modify details, and remove unwanted entries. The system is designed to simplify data management and improve productivity.This is a simple React-based CRUD application developed to perform basic data operations. Users can create new records, view stored data, update existing information, and delete records when needed. The application demonstrates the core concepts of React and routing in a practical way.</p>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "80vh",
    backgroundImage: "url('/reactp_image.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",


    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    // background: "#f4f6f8",
  },
  title: {
    fontSize: "50px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "30px",
    color: "#555",
    marginBottom: "30px",
  },
  card: {
    background: "#fff",
    padding: "50px",
    borderRadius: "10px",
    width: "700px",
    // minHeight: "70vh",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  buttons: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "space-around",
  },
  btnPrimary: {
    textDecoration: "none",
    background: "#0d6efd",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "5px",
  },
  btnSecondary: {
    textDecoration: "none",
    background: "#198754",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "5px",
  },
};

export default Home;

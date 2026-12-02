
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Acc() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");

  // Demo profile information
  const [user, setUser] = useState({
    fullName: "John Anderson",
    username: "johnanderson",
    email: "john@example.com",
    phone: "+234 000 000 0000",
    country: "Nigeria",
    memberSince: "December 2026"
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
    alert("Profile updated for this demonstration.");
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to sign out?"
    );

    if (confirmLogout) {
      navigate("/login");
    }
  };

  return (
    <main className="pagani-account">

      {/* ACCOUNT HERO */}
      <section className="account-hero">
        <div className="account-hero-content">
          <span>PAGANI AUTOMOBILI</span>
          <h1>MY ACCOUNT</h1>
          <p>
            Welcome to your personal Pagani experience.
            Manage your profile and explore your account.
          </p>
        </div>
      </section>

      {/* ACCOUNT CONTENT */}
      <section className="account-section">

        {/* SIDEBAR */}
        <aside className="account-sidebar">

          <div className="account-profile">
            <div className="account-avatar">
              {user.fullName.charAt(0).toUpperCase()}
            </div>

            <h3>{user.fullName}</h3>
            <p>@{user.username}</p>
          </div>

          <nav className="account-navigation">

            <button
              className={activeTab === "overview" ? "active" : ""}
              onClick={() => setActiveTab("overview")}
            >
              <span>01</span> Overview
            </button>

            <button
              className={activeTab === "profile" ? "active" : ""}
              onClick={() => setActiveTab("profile")}
            >
              <span>02</span> Personal Information
            </button>

            <button
              className={activeTab === "activity" ? "active" : ""}
              onClick={() => setActiveTab("activity")}
            >
              <span>03</span> Account Activity
            </button>

            <button
              className={activeTab === "settings" ? "active" : ""}
              onClick={() => setActiveTab("settings")}
            >
              <span>04</span> Settings
            </button>

          </nav>

          <button
            className="account-logout"
            onClick={handleLogout}
          >
            SIGN OUT
          </button>

        </aside>

        {/* MAIN CONTENT */}
        <div className="account-main">

          {activeTab === "overview" && (
            <div className="account-overview">

              <span className="account-label">
                PERSONAL DASHBOARD
              </span>

              <h2>Welcome, {user.fullName.split(" ")[0]}</h2>

              <p className="account-description">
                Your Pagani account gives you a personal
                space to manage your information and
                explore the world of Pagani Automobili.
              </p>

              <div className="account-stat-grid">

                <div className="account-stat">
                  <span>MEMBER SINCE</span>
                  <h3>{user.memberSince}</h3>
                </div>

                <div className="account-stat">
                  <span>ACCOUNT STATUS</span>
                  <h3>Demo Profile</h3>
                </div>

                <div className="account-stat">
                  <span>USERNAME</span>
                  <h3>@{user.username}</h3>
                </div>

              </div>

              <div className="account-feature">
                <div>
                  <span>EXPLORE THE COLLECTION</span>
                  <h3>Discover Pagani Creations</h3>
                  <p>
                    Explore the Zonda, Huayra, Utopia
                    and other remarkable creations.
                  </p>

                  <Link to="/cars">
                    EXPLORE CARS
                  </Link>
                </div>

                <img
                  src="/images/account-pagani.jpg"
                  alt="Pagani hypercar"
                />
              </div>

            </div>
          )}

          {activeTab === "profile" && (
            <div className="account-profile-content">

              <span className="account-label">
                YOUR DETAILS
              </span>

              <h2>Personal Information</h2>

              <p className="account-description">
                View and manage your personal details.
              </p>

              <form onSubmit={handleSave}>

                <div className="account-form-grid">

                  <div className="account-field">
                    <label>Full Name</label>
                    <input
                      name="fullName"
                      value={user.fullName}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>

                  <div className="account-field">
                    <label>Username</label>
                    <input
                      name="username"
                      value={user.username}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>

                  <div className="account-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={user.email}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>

                  <div className="account-field">
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      value={user.phone}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>

                  <div className="account-field">
                    <label>Country</label>
                    <input
                      name="country"
                      value={user.country}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>

                </div>

                {editing ? (
                  <div className="account-actions">
                    <button type="submit">
                      SAVE CHANGES
                    </button>

                    <button
                      type="button"
                      className="account-cancel"
                      onClick={() => setEditing(false)}
                    >
                      CANCEL
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                  >
                    EDIT PROFILE
                  </button>
                )}

              </form>

            </div>
          )}

          {activeTab === "activity" && (
            <div className="account-activity">

              <span className="account-label">
                YOUR HISTORY
              </span>

              <h2>Account Activity</h2>

              <p className="account-description">
                A summary of activity associated with
                your Pagani account.
              </p>

              <div className="activity-item">
                <span>01</span>
                <div>
                  <h3>Account Created</h3>
                  <p>Your account profile was created.</p>
                </div>
              </div>

              <div className="activity-item">
                <span>02</span>
                <div>
                  <h3>Pagani Collection</h3>
                  <p>Explore the available Pagani models.</p>
                </div>
              </div>

              <div className="activity-item">
                <span>03</span>
                <div>
                  <h3>Account Dashboard</h3>
                  <p>You are viewing your personal dashboard.</p>
                </div>
              </div>

            </div>
          )}

          {activeTab === "settings" && (
            <div className="account-settings">

              <span className="account-label">
                ACCOUNT PREFERENCES
              </span>

              <h2>Settings</h2>

              <div className="settings-item">
                <div>
                  <h3>Personal Information</h3>
                  <p>Update your profile information.</p>
                </div>

                <button onClick={() => setActiveTab("profile")}>
                  MANAGE
                </button>
              </div>

              <div className="settings-item">
                <div>
                  <h3>Account Security</h3>
                  <p>Manage your password and security.</p>
                </div>

                <Link to="/login">
                  LOGIN
                </Link>
              </div>

              <div className="settings-item">
                <div>
                  <h3>Sign Out</h3>
                  <p>Leave your current account session.</p>
                </div>

                <button onClick={handleLogout}>
                  SIGN OUT
                </button>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="account-bottom">
        <h2>THE PAGANI EXPERIENCE</h2>
        <p>Art. Science. Passion. Excellence.</p>
      </section>

    </main>
  );
}

export default Acc;

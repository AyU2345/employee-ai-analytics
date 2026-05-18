import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import AIRecommendation from "../components/AIRecommendation";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="navbar">

        <div className="logo">
          AI Employee Analytics
        </div>

        <div className="nav-links">
          <span>Dashboard</span>
          <span>Employees</span>
          <span>Analytics</span>
          <span>AI Insights</span>
        </div>

      </div>

      <div className="hero">

        <div className="hero-left">

          <h1>
            Smart Employee
            <br />
            Performance Dashboard
          </h1>

          <p>
            Track employee productivity,
            generate AI recommendations,
            manage workforce performance
            and analyze employee growth
            using intelligent analytics.
          </p>

          <button className="hero-btn">
            Explore Dashboard
          </button>

        </div>

        <div className="hero-right">

          <div className="chart-card">

            <div className="chart-top">

              <div>
                <h3>Performance Analytics</h3>
                <p>Monthly Employee Growth</p>
              </div>

              <div className="chart-badge">
                +24%
              </div>

            </div>

            <div className="bars">

              <div className="bar bar1"></div>
              <div className="bar bar2"></div>
              <div className="bar bar3"></div>
              <div className="bar bar4"></div>
              <div className="bar bar5"></div>

            </div>

            <div className="chart-labels">

              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>

            </div>

          </div>

        </div>

      </div>

      <div className="stats-grid">

        <div className="stat-card blue">
          <h2>150+</h2>
          <p>Total Employees</p>
        </div>

        <div className="stat-card purple">
          <h2>92%</h2>
          <p>Performance Rate</p>
        </div>

        <div className="stat-card green">
          <h2>45</h2>
          <p>Promotion Recommendations</p>
        </div>

        <div className="stat-card orange">
          <h2>30+</h2>
          <p>AI Skill Suggestions</p>
        </div>

      </div>

      <EmployeeForm />

      <EmployeeList />

      <AIRecommendation />

    </div>
  );
}

export default Dashboard;
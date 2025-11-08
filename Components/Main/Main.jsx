import "./Main.css";
import upArrow from "../../assets/upparrow.svg";

function Main() {
  return (
    <>
      <nav>
        <ul>
          <li className="logo">
            <img
              src="https://i.postimg.cc/WzkCM20g/logo1.png"
              alt="CampurCare Logo"
            />
          </li>
          <li>
            <a href="index.html">
              <i className="fa fa-home"></i> Home
            </a>
          </li>
          <li>
            <a
              href="https://www.utp.edu.my/Pages/PCS.aspx"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa fa-university"></i> Visit UTP PCS
            </a>
          </li>
          <li>
            <a href="mental-health.html">
              <i className="fa fa-heartbeat"></i> Mental Health
            </a>
          </li>
        </ul>
      </nav>

      {/* 🌸 Background animation */}
      <div className="bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>

      {/* 💬 Chat section */}
      <div className="chat-section">
        <div className="question">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio officiis
          neque saepe quidem qui doloribus nihil repellat culpa voluptatum optio
          delectus quisquam molestiae esse, ipsa nesciunt facilis.
          Necessitatibus, tenetur eum.
        </div>

        <div className="answer">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio officiis
          neque saepe quidem qui doloribus nihil repellat culpa voluptatum optio
      
        </div>

        <div className="enter-input-section">
          <div className="input-box">
            <input
              type="text"
              placeholder="Ask me anything about Mental Health"
            />
            <button className="submit">
                <img src={upArrow} alt="Up Arrow" className="icon" />
            </button>
          </div>
          
        </div>
      </div>
    </>
  );
}

export default Main;

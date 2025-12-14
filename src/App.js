import React from 'react';
import './App.css';
import Profile from './Components/Profile';


class App extends React.Component {
  state = {
    preson: {
      Fullname: "Ismail Cherif",
      Bio: "Student",
      Imagesrc: "https://gomycodelearn.blob.core.windows.net/profiles/7dcb38ca-5f93-4e5a-98b6-92876540ccec-134042278886088943.JPG",
      Profession: "Freelancer",
    },
    show: false
  }

  render() {
    return(
      <div>
        <h1> Profile Card</h1>
        <button onClick={()=>this.setState({show: !this.state.show})}> Show Proile</button>
        {this.state.show && <Profile preson={this.state.person} />}
      </div>
    )
  }
}

export default App;

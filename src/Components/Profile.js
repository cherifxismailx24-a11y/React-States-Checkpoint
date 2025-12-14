import React from "react";

class Profile extends React.Component {
    constructor(props) {
        super(props);
        this.state ={
            count : 0
        };
    }
    componentDidMount() {
        setInterval(() => {this.setState({ count: this.state.count + 1})}, 1000);
    }

    render() {
        return (
            <div>
                <h1>
                    count : {this.state.count}
                </h1>
                <h2> My Profile</h2>
                <h3>Full Name : {this.props.preson.Fullname}</h3>
                <h3>Bio : {this.props.person.Bio}</h3>
                <h3>Profeddion : {this.props.person.Profession}</h3>
                <img src={this.props.person.Image} alt="Profile Photo" />
            </div>
        )
    }
}

export default Profile;
import dp from '../assets/night.jpg'

function ProfileComponent() {
    return (
        <div className="profile">
            <div className="profile-box">
                <div className="profile-img">
                    <img src={dp} alt="Profile image" />
                </div>
<br />
                <p>First name:Denis </p>
                <p>Lastname: Ondeyo</p>
                <p>Email:den@gmail.com</p>
                <p>Phone:0726534460</p>
                <p>House:R2</p>
            </div>
<br /><br />
            <button id='update'>Update Account</button>
        </div>
    );
}

export default ProfileComponent;
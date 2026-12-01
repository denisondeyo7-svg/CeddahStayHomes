import room_image from '../assets/rooms.webp'

function Indexrooms() {
    return (
        <div className="rooms">
            <h1>Our <span className="den">Rooms</span></h1>
            <button id="Explore">Explore Rooms <i className="fas fa-arrow-right"></i></button>
            <div className="rooms-wrapper">
                <div className="room-img">
                    <img src={room_image} alt="Room at Ceddah Stay Homes" />
                </div>
                <div className="index-rooms-container">
                    <h1>Ceddah has a place for you.</h1>
                    <h2>looking for a quiet place to study or a welcoming space to call home?</h2>
                    <br />
                    <p>Explore our comfortable , well - maintained rooms designed to give you the peace , convinience and comfort you derserve. </p>
                    <br />
                    
                </div>
            </div>
        </div>
    );
}

export default Indexrooms;
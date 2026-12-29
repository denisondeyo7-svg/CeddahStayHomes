import room_image from '../assets/rooms.webp'

function Indexrooms() {
    return (
        <div className="rooms">
        
<br />
            <div className="rooms-content">
                    <h1>Our <span className='den'>Rooms</span></h1>
                    <br />
                <div className="rooms-wrapper">
                    <div className="room-img">
                        <img src={room_image} alt="Room at Ceddah Stay Homes" />
                    </div>
                    <div className="index-rooms-container">
                        
                        <h2>looking for a quiet place to study or a welcoming space to call home?</h2>
                        <br />
                        <p>Explore our comfortable , well - maintained rooms designed to give you the peace , convinience and comfort you derserve. </p>
                        <br />
                        <button id="Explore">View Our Rooms <i className="fas fa-arrow-right"></i></button>
                        
                    </div>
                    
                </div>
            </div>
            <br />
        </div>
    );
}

export default Indexrooms;
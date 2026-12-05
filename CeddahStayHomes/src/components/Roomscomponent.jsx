import roomimg from '../assets/rooms.webp'
import FeedTop from '../components/FeedTop'
import Footer from '../Footer.jsx'
function Roomscomponent() {

    const rooms =[
        {
            no:"1",
            name:"L1",
            image:roomimg,
        },
        {
            no:"2",
            name:"L2",
            price:"3000",
            image:roomimg,
        },
        {
            no:"3",
            name:"L3",
            price:"3000",
            image:roomimg,
        },
        {
            no:"4",
            name:"L4",
            price:"3000",
            image:roomimg,
        },
        {
            no:"5",
            name:"L5",
            price:"3000",
            image:roomimg,
        },
        {
            no:"6",
            name:"L6",
            price:"3000",
             image:roomimg,
        },
        {
            no:"7",
            name:"L7",
            price:"3000",
             image:roomimg,
        },
        {
            no:"8",
            name:"L8",
            price:"3000",
             image:roomimg,
        },
        {
            no:"9",
            name:"L9",
            price:"3000",
             image:roomimg,

        }
    ]


    const Mrooms =[
        {
            no:"1",
            name:"M1",
             image:roomimg,
             price:"3000",
        },
        {
            no:"2",
            name:"M2",
             image:roomimg,
             price:"3000",
        },
        {
            no:"3",
            name:"M3",
             image:roomimg,
             price:"3000",
        },
        {
            no:"4",
            name:"M4",
             image:roomimg,
             price:"3000",
        },
        {
            no:"5",
            name:"M5",
             image:roomimg,
             price:"3000",
        },
        {
            no:"6",
            name:"M6",
             image:roomimg,
             price:"3000",
        }
       
    ]

    const Rrooms =[
        {
            no:"1",
            name:"R1",
             image:roomimg,
             price:"3000",
        },
        {
            no:"2",
            name:"R2",
             image:roomimg,
             price:"3000",
        },
        {
            no:"3",
            name:"R3",
             image:roomimg,
             price:"3000",
        },
        {
            no:"4",
            name:"R4",
             image:roomimg,
             price:"3000",
        },
        {
            no:"5",
            name:"R5",
             image:roomimg,
             price:"3000",
        },
        {
            no:"6",
            name:"R6",
             image:roomimg,
             price:"3000",
        }
       
    ]

    return (
        <div className="rooms">

            <FeedTop/>

            <br />
            <h1 className='animate'>Rooms</h1>
            <div className="nav">
                <a href="#L">L series</a>
                <a href="#M">M series</a>
                <a href="#R">R series</a>
            </div>
            <h2 className="den">L series</h2>
            <div className="all-rooms-wrapper">
                {rooms.map((room)=>(
                    <div className="rooms-card"key={room.no}id='L'>
                        <div className="room-image">
                            <img src={room.image} alt="rooms at ceddah stay homes" />
                        </div>
                        <div className='p'>
                            <h2> {room.name}
                                <small>Occupied</small>
                            </h2>
                            <p>Ksh {room.price} Monthly</p>

                            
                        </div>
                    </div>
                ))}
            </div>
            <br /><br />
        
<h2 className="den">M series</h2>
            <div className="all-rooms-wrapper">
                {Mrooms.map((room)=>(
                    <div className="rooms-card"key={room.no}id='M'>
                        <div className="room-image">
                            <img src={room.image} alt="rooms at ceddah stay homes" />
                        </div>
                        <div className='p'>
                            <h2> {room.name}
                                <small>Occupied</small>
                            </h2>
                            <p>Ksh {room.price} Monthly</p>
                            
                        </div>
                    </div>
                ))}
            </div>
<br /><br />
<h2 className="den">R series</h2>
            <div className="all-rooms-wrapper">
                {Rrooms.map((room)=>(
                    <div className="rooms-card"key={room.no}id='R'>
                        <div className="room-image">
                            <img src={room.image} alt="rooms at ceddah stay homes" />
                        </div>
                        <div className='p'>
                            <h2> {room.name}
                                <small>Occupied</small>
                            </h2>
                            <p>Ksh {room.price} Monthly</p>
                            
                        </div>
                    </div>
                ))}
            </div>

            <br /><br />
            <Footer/>
        </div>
    );
}

export default Roomscomponent;
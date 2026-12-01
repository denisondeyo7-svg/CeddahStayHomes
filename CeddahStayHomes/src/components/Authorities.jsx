import img from '../assets/morning.jpg'
function Authorities() {
    const communities =[
        {no:"1",name:"Mary Nanjala",role:"Landlady"},
        {no:"2",name:"Michael Wambayi",role:"Caretaker"},
        {no:"3",name:"Denis Ondeyo",role:"Admin"}
    ]
    return (
        <div className="authority-container">
            <h1>Ceddah <span className="den">Community</span></h1>
            <button id='Explore'>Explore more <i className='fas fa-arrow-right'></i></button>
            <div className="authority-wrapper">
                {communities.map((community)=>(
                    <div className="authority-cards"key={community.no}>
                        <div className="img">
                            <img src={img} alt="Community image" />
                        </div>

                        <div className="details">
                            <small>{community.name}</small>
                            <h2>{community.role}</h2>
                        </div>
                    </div>
                ))}

            </div>

               
            
        </div>
    );
}

export default Authorities;
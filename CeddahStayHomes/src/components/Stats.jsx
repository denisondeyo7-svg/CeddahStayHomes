

function Stats() {
    const ecosystem =[
        {
            number:"1",
            i:"fas fa-house",
            title:"Rooms",
            no:"21"
        },

        {
            number:"2",
            i:"fas fa-door-open",
            title:"Vacancy",
            no:"0"
        },

        {
            number:"3",
            i:"fas fa-couch",
            title:"Occupied",
            no:"21"
        },

        {
            number:"4",
            i:"fas fa-users",
            title:"Tenants",
            no:"21"
        }
    ]
    return (
        <div className="stats">
            <div className="stats-container">
                {ecosystem.map((stat)=>(
                    <div className="stats-card"key={stat.number}>
                        <div className="topbar">
                            <i className={stat.i}></i>
                            <p>{stat.no}</p>
                        </div>
                        <p className="card-title">{stat.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Stats;
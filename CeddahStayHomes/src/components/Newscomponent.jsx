

function Newscomponent() {
    const news=[
        {
            no:"1",
            p:"Pay rent on time to avoid any inconviniences .",
        },

        {
            no:"2",
            p:"Pay rent on time to avoid any inconviniences .",
        },

        {
            no:"3",
            p:"Pay rent on time to avoid any inconviniences .",
        }
    ]
    return (
        <div className="news-component">
            <h1>Stay Informed</h1>

            <button id="Explore">Explore news <i className="fas fa-arrow-right"></i></button>
            <div className="news-card-container">
                {news.map((neW)=>(
                    <div className="news-card"key={neW.no}>
                        <div className="avatar">D</div>
                        <p>{neW.p}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Newscomponent;
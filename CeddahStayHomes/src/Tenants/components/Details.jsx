

function Details() {

    const items=[
        {no:1,title:"Welcome Back, Denis",value:"It’s great to see you back at Ceddah. Your property overview is up to date. Dive in and keep Ceddah running seamlessly today!"},
        {no:2,title:"Assigned House",value:"R2"},
       
    ]

    const rent=[
         {no:1,title:"Rent",date:"12/2/2027",status:"Active",value:"3000",rm:"0"}
    ]
    return (
        <div className="tenant-details">
           
            {items.map((item)=>(
                <div className="box"key={item.no}>
                    <h2>{item.title}</h2>
                    <div className="box-detail">
                        <p>{item.value}</p>
                    </div>


                </div>
            ))}

            {rent.map((info)=>(
                <div className="box"key={info.no}>
                    <div className="top">
                        <h2>{info.title}</h2>
                        <p className="status">{info.status}</p>
                    </div>
                    <div className="box-detail">
                        <p>Paid: {info.value}</p>
                        <small>Balance: {info.rm}</small>
                        <small>Paid on :{info.date}</small>
                    </div>


                </div>
            ))}

        </div>
    );
}

export default Details;
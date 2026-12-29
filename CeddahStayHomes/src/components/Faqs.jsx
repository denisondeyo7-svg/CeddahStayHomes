import { useState } from "react";

function Faqs() {

    const [drop,setdrop]=useState(false);

    const questions=[
        {
            no:"1",question:"1. Where is Ceddah Stay Homes located?",answer:"Ceddah Stay Homes is conveniently located along the Bungoma–Chwele Highway, next to Tutii Police Station."
        
        },
        {
            no:"2",question:"2. Who can stay at Ceddah Stay Homes?",answer:"Our accommodation is ideal for students looking for a comfortable, convenient and welcoming place to stay."
        
        },
        {
            no:"3",question:"3. Are the rooms furnished?",answer:"Please contact our management for details about room furnishings and available facilities."
        
        },
        {
            no:"4",question:"4. Is the property secure?",answer:"Yes. We prioritize residents' safety through security arrangements within the property. "
        
        },
        {
            no:"5",
            question:"5. How can I check room availability?",
            answer:"You can contact our management directly to enquire about available rooms and make arrangements for accommodation."
        },

        {
            no:"6",
            question:"6. How do I book a room?",
            answer:"Get in touch with our management to discuss availability, rental terms and the booking process."
        },
        {
            no:"7",
            question:"7. Can I visit the premises before booking?",
            answer:"Yes. Prospective residents are encouraged to contact management and arrange a visit before making their accommodation decision."
        },
        
        {
            no:"8",
            question:"9. How do I contact Ceddah Stay Homes?",
            answer:"You can reach our management through the contact details provided on this website for enquiries, bookings and assistance."
        }
        
    ]
    return (
        <div className="faqs">
             <br />
            <h2>Frequently Asked <span className="den">Questions</span></h2>
            <br />
            <div className="faqs-container">
                {questions.map((query) => (
                    <div className="faqs-card" key={query.no}>

                        <p onClick={() => setdrop(
                            drop === query.no ? null : query.no
                        )}>
                            {query.question}

                            <i className={drop ? "fas fa-angle-up":"fas fa-angle-down"}></i>
                        </p>

                        <br />

                        {drop === query.no && (
                            <p className="opinion">{query.answer}</p>
                        )}

                    </div>
                ))}
            </div>
            <br /><br />
        </div>
    );
}

export default Faqs;
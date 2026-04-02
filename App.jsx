import { motion } from "framer-motion";
import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-black text-white font-sans">

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold leading-tight"
        >
          GovernIT Global Security Platform
        </motion.h1>

        <p className="mt-6 text-xl text-gray-400 max-w-2xl">
          AI-powered governance + biometric identity for governments and enterprises.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 bg-white text-black rounded-xl">
            Explore Platform
          </button>
          <button 
            onClick={()=>setOpen(true)}
            className="px-6 py-3 border border-white rounded-xl"
          >
            Request Investor Deck
          </button>
        </div>
      </section>

      {/* MODAL FORM */}
      {open && (
        <div style={{
          position:"fixed", top:0,left:0,right:0,bottom:0,
          background:"rgba(0,0,0,0.8)", display:"flex",
          alignItems:"center", justifyContent:"center"
        }}>
          <div style={{background:"#111", padding:30, borderRadius:12, width:400}}>
            <h2>Investor Request</h2>

            <form action="https://formsubmit.co/cauesoto@gmail.com" method="POST">
              <input name="name" placeholder="Name" required style={{width:"100%",padding:10,margin:5}}/>
              <input name="email" type="email" placeholder="Email" required style={{width:"100%",padding:10,margin:5}}/>
              <input name="company" placeholder="Company" style={{width:"100%",padding:10,margin:5}}/>
              <textarea name="message" placeholder="Message" style={{width:"100%",padding:10,margin:5}}/>

              <input type="hidden" name="_captcha" value="false"/>
              <input type="hidden" name="_subject" value="GovernIT Investor Lead"/>

              <button type="submit" style={{width:"100%",padding:12,background:"white",color:"black"}}>
                Submit
              </button>
            </form>

            <button onClick={()=>setOpen(false)} style={{marginTop:10,width:"100%"}}>
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

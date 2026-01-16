import React from 'react';
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import PageIntro from '../Components/PageIntro';
import Interested from '../Components/Interested'

function Graphics() {
  return (
    <div className='page-wrapper'>      
        <header>
            <Nav />
        </header>
        <main>
            <PageIntro title="Graphic design" desc="Here you can find some of the graphic design projects that I made. I try to add to this portfolio regularly so make sure you check back for the latest projects." />
            <p>Graphics</p>
        </main>
        <footer>
            <Interested />
            <Footer />
        </footer>
    </div>
  )
}

export default Graphics
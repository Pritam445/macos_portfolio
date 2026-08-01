import React from 'react'
import {Navbar, Welcome, Dock } from "#components/index.jsx";
import { Draggable } from "gsap/Draggable";
import gsap from "gsap";
import {Contact, Finder, Image, Resume, Safari, Terminal, Text} from "#windows/index.js";



gsap.registerPlugin(Draggable);

const App = () => {
    return (
        <div className="">
            <Navbar />
            <Welcome />
            <Dock />

            <Terminal />
            <Safari />
            <Resume />
            <Text />
            <Image />
            <Finder />
            <Contact />


        </div>
    )
}
export default App

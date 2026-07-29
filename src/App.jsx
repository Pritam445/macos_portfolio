import React from 'react'
import {Navbar, Welcome, Dock } from "#components/index.jsx";
import { Draggable } from "gsap/Draggable";
import gsap from "gsap";
import {Terminal} from "#windows/index.js";



gsap.registerPlugin(Draggable);

const App = () => {
    return (
        <div className="">
            <Navbar />
            <Welcome />
            <Dock />

            <Terminal />

        </div>
    )
}
export default App
